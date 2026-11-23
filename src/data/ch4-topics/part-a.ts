// ════════════════════════════════════════════════════════════════════════════
// CAPÍTULO 4 — Parte A: §4.1 Schrödinger en 3D y el pozo esférico + §4.3
// Momento angular (operadores escalera)
// ════════════════════════════════════════════════════════════════════════════
// Contenido pedagógico ORIGINAL (español). Las ecuaciones son las estándar
// de la mecánica cuántica. Formato de texto: markdown ligero + LaTeX
// (mismo convenio que las pistas de los problemas: $...$ inline,
// $$...$$ en línea propia para ecuaciones destacadas).
// ESTE ARCHIVO ES LA REFERENCIA DE FORMATO/TONO/DENSIDAD para las partes B–D.

import type { Ch4Topic } from './types'

export const PART_A_TOPICS: Ch4Topic[] = [
  // ════════════════════════════════════════════════════════════════════════
  // §4.1 — SCHRÖDINGER EN 3D: SEPARACIÓN Y POZO ESFÉRICO
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch4-41',
    sectionId: '4.1',
    order: 1,
    title: 'Schrödinger en 3D y el pozo esférico',
    tagline: 'La puerta del capítulo: cómo se separa la ecuación en coordenadas esféricas cuando el potencial es central, y el primer problema exacto en tres dimensiones — una partícula encerrada en una esfera de paredes duras.',
    difficulty: 2,
    figure: 'spherical-well',
    vignette:
      'Es **la aduana entre el capítulo 2 y el mundo real**. Los átomos son 3D y sus potenciales son centrales, $V=V(r)$: para esos problemas las coordenadas esféricas no son un lujo, son el idioma correcto. Toda la maquinaria que aprendas aquí — separar $\\psi=R\\,Y$, el cambio $u=rR$, el potencial efectivo — la reutilizas **tal cual** en el átomo de hidrógeno (§4.2), que es el plato fuerte del capítulo.\n\nEl pozo esférico infinito es el examen de entrada: una partícula encerrada en $r<a$ con paredes infinitas. Para $l=0$ es literalmente el pozo de §2.2 disfrazado; para $l>0$ aparece la **barrera centrífuga** y las Bessel esféricas. Y trae una sorpresa que los profesores adoran: el segundo nivel de energía **no** es el $n=2$ de $l=0$, sino el primero de $l=1$.',
    setup: [
      'La ecuación de Schrödinger independiente del tiempo en tres dimensiones:',
      '$$-\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi=E\\psi.$$',
      'Si el potencial es **central**, $V=V(r)$, conviene el laplaciano en esféricas:',
      '$$\\nabla^2=\\frac{1}{r^2}\\frac{\\partial}{\\partial r}\\!\\left(r^2\\frac{\\partial}{\\partial r}\\right)+\\frac{1}{r^2\\sin\\theta}\\frac{\\partial}{\\partial\\theta}\\!\\left(\\sin\\theta\\frac{\\partial}{\\partial\\theta}\\right)+\\frac{1}{r^2\\sin^2\\theta}\\frac{\\partial^2}{\\partial\\varphi^2}.$$',
      '**Ansatz de separación**: $\\psi(r,\\theta,\\varphi)=R(r)\\,Y(\\theta,\\varphi)$. La parte angular resulta ser la de los **armónicos esféricos**, autoestados de $L^2$:',
      '$$L^2Y_l^m=\\hbar^2l(l+1)\\,Y_l^m,\\qquad l=0,1,2,\\dots$$',
      'Con el cambio $u(r)=r\\,R(r)$, la ecuación radial se convierte en una EDO unidimensional sobre el semieje $r\\ge 0$:',
      '$$-\\frac{\\hbar^2}{2m}\\frac{d^2u}{dr^2}+\\left[V(r)+\\frac{\\hbar^2l(l+1)}{2mr^2}\\right]u=Eu,$$',
      'es decir, la EDE 1D con el **potencial efectivo** $V_\\text{ef}=V+\\hbar^2l(l+1)/2mr^2$ (la **barrera centrífuga**).',
      '**El pozo esférico infinito**: $V(r)=0$ para $r<a$ y $V=\\infty$ para $r\\ge a$. Condiciones de frontera: $u(0)=0$ (regularidad de $R$ en el origen) y $u(a)=0$ (pared dura).',
    ],
    derivation: {
      intro:
        'Primero la maquinaria de separación (que reutilizas tal cual en §4.2), después la resolución del pozo: caso $l=0$ con álgebra elemental y caso $l$ general con Bessel esféricas. Intenta anticipar cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Inserta ψ = R(r)·Y(θ,φ) y separa',
          text: 'Sustituye el ansatz en la EDE 3D, divide entre $R\\,Y$ y agrupa: todo lo que depende de $(\\theta,\\varphi)$ queda igual a todo lo que depende de $r$. Como variables independientes no pueden ser iguales para todo $(r,\\theta,\\varphi)$, ambos lados valen una constante. La elección estándar es $l(l+1)$, y así nacen **dos ecuaciones**: la angular (para $Y$) y la radial (para $R$).',
        },
        {
          title: 'La parte angular ya está resuelta',
          text: 'La ecuación angular es exactamente la ecuación de autovalores de $L^2$, y sus soluciones son los **armónicos esféricos** $Y_l^m(\\theta,\\varphi)$, con $l=0,1,2,\\dots$ y $m=-l,\\dots,l$ (§4.3 los deriva con operadores escalera). Para el pozo solo necesitas una cosa de ellos: **el número $l$ entra en la ecuación radial** como parámetro.',
        },
        {
          title: 'El cambio u = rR: la 3D se vuelve 1D',
          text: 'La ecuación para $R$ trae un término molesto $\\frac{2}{r}R\'$. Con $u\\equiv rR$ (y $R=u/r$) ese término desaparece y queda\n$$-\\frac{\\hbar^2}{2m}\\frac{d^2u}{dr^2}+\\left[V+\\frac{\\hbar^2l(l+1)}{2mr^2}\\right]u=Eu,$$\nque es la EDE 1D con potencial efectivo, sobre el semieje $r\\ge 0$. **Todo lo que sabías del capítulo 2 se aplica a $u$**, no a $R$.',
        },
        {
          title: 'Por qué u(0) = 0',
          text: '$R$ debe ser **finita** en el origen (si no, $\\psi$ diverge y no es normalizable). Como $u=rR$, en $r=0$ tienes $u(0)=0\\cdot R(0)=0$ **siempre**. Moraleja operativa: para $u$, el origen actúa como una **pared dura** — igual que la pared exterior del pozo.',
        },
        {
          title: 'Dentro de la esfera: partícula libre (para u)',
          text: 'Con $V=0$ en $0<r<a$, la ecuación de $u$ es\n$$\\frac{d^2u}{dr^2}=\\left[\\frac{l(l+1)}{r^2}-k^2\\right]u,\\qquad k\\equiv\\frac{\\sqrt{2mE}}{\\hbar}.$$\nPara $l=0$ es la ecuación del seno/coseno de §2.2. Para $l>0$, el término $l(l+1)/r^2$ la curva cerca del origen.',
        },
        {
          title: 'Caso l = 0: el capítulo 2 otra vez',
          text: 'Con $l=0$: $u\'\'=-k^2u$, así que $u=A\\sin(kr)+B\\cos(kr)$. La condición $u(0)=0$ mata el coseno ($u(0)=B=0$). La condición $u(a)=0$ exige $\\sin(ka)=0$:\n$$ka=n\\pi\\quad\\Longrightarrow\\quad \\boxed{\\,E_{n,\\,l=0}=\\frac{n^2\\pi^2\\hbar^2}{2ma^2}\\,},\\qquad n=1,2,3,\\dots$$\nEs **literalmente** el pozo infinito 1D de §2.2 con $x\\to r$: mismas condiciones, misma fórmula.',
        },
        {
          title: 'Caso l general: entran las Bessel esféricas',
          text: 'Para $l>0$ la solución regular en el origen de $u\'\'=[l(l+1)/r^2-k^2]u$ es $u\\propto r\\,j_l(kr)$, donde $j_l$ es la **Bessel esférica** de orden $l$:\n$$j_0(x)=\\frac{\\sin x}{x},\\qquad j_1(x)=\\frac{\\sin x}{x^2}-\\frac{\\cos x}{x}.$$\n(La otra solución, $r\\,n_l(kr)$ con la Neumann $n_l$, diverge en $r=0$ y se descarta.) La autofunción completa: $\\psi=A\\,j_l(kr)\\,Y_l^m(\\theta,\\varphi)$.',
        },
        {
          title: 'La frontera cuantiza: j_l(ka) = 0',
          text: 'La pared exige $\\psi(a)=0$, y como $Y_l^m\\not\\equiv 0$:\n$$j_l(ka)=0.$$Los valores permitidos de $k$ son los **ceros** $\\alpha_{l,n}$ de $j_l$ (el $n$-ésimo cero), con $k=\\alpha_{l,n}/a$. Los primeros: $j_0$ se anula en $n\\pi$ (3.142, 6.283…); $j_1$ en 4.493, 7.725…; $j_2$ en 5.763, 9.095…',
        },
        {
          title: 'Las energías completas',
          text: 'Con $k=\\alpha_{l,n}/a$:\n$$\\boxed{\\,E_{l,n}=\\frac{\\hbar^2\\alpha_{l,n}^2}{2ma^2}\\,}$$\nEn unidades de $\\hbar^2/2ma^2$: $(l=0)$: 9.87, 39.5, 88.8…; $(l=1)$: 20.2, 59.7…; $(l=2)$: 33.2… Ahora la energía depende de $l$ **y** de $n$ (aquí $n=1,2,\\dots$ cuenta los ceros, no es el $n$ principal del hidrógeno).',
        },
        {
          title: 'La sorpresa del orden de niveles',
          text: 'Compara: el primer nivel de $l=1$ vale $20.2$ y el segundo de $l=0$ vale $4\\pi^2\\approx 39.5$. ¡**El segundo nivel del pozo esférico es $l=1$**, no el $n=2$ de $l=0$! El estado fundamental es $l=0$ (sin barrera centrífuga, la partícula puede usar toda la esfera), y encima viene el trío de $l=1$.',
        },
        {
          title: 'La degeneración 2l + 1',
          text: 'Para cada $(l,n)$, la energía no depende de $m$: los $2l+1$ valores $m=-l,\\dots,l$ comparten nivel. No es casualidad: el potencial es **isótropo** (no distingue direcciones), y $m$ etiqueta la orientación. Un campo magnético externo rompería la simetría y separaría los $m$ (efecto Zeeman, capítulo 6).',
        },
        {
          title: 'Moraleja: el potencial efectivo',
          text: 'Todo el efecto de la geometría 3D quedó empaquetado en $\\hbar^2l(l+1)/2mr^2$: la **barrera centrífuga**. Es la misma $L^2/2mr^2$ clásica del problema de fuerzas centrales, y hace que los estados con $l>0$ se alejen del origen ($u\\sim r^{l+1}$ cerca de $0$). La volverás a ver dentro del potencial efectivo del hidrógeno (§4.2).',
        },
      ],
    },
    keyResults: [
      { label: 'Separación (V central)', latex: '\\psi(r,\\theta,\\varphi)=R(r)\\,Y_l^m(\\theta,\\varphi)', note: 'La parte angular son los armónicos esféricos (§4.3).' },
      { label: 'Ecuación radial (u = rR)', latex: '-\\frac{\\hbar^2}{2m}\\frac{d^2u}{dr^2}+\\left[V(r)+\\frac{\\hbar^2l(l+1)}{2mr^2}\\right]u=Eu' },
      { label: 'Potencial efectivo', latex: 'V_\\text{ef}(r)=V(r)+\\frac{\\hbar^2l(l+1)}{2mr^2}', note: 'Barrera centrífuga: empuja a los estados l > 0 lejos del origen.' },
      { label: 'Pozo esférico, l = 0', latex: 'E_n=\\frac{n^2\\pi^2\\hbar^2}{2ma^2},\\qquad u_n\\propto\\sin\\!\\left(\\frac{n\\pi r}{a}\\right)', note: 'Idéntico al pozo 1D de §2.2 (para u).' },
      { label: 'Pozo esférico, l general', latex: '\\psi=A\\,j_l(kr)\\,Y_l^m,\\qquad j_l(ka)=0' },
      { label: 'Energías con los ceros de j_l', latex: 'E_{l,n}=\\frac{\\hbar^2\\alpha_{l,n}^2}{2ma^2}', note: 'α_{l,n} = n-ésimo cero de j_l: α_{0,n}=nπ, α_{1,1}=4.493, α_{2,1}=5.763.' },
      { label: 'Degeneración', latex: 'g=2l+1\\ \\text{(los valores de }m\\text{)}', note: 'E no depende de m: simetría rotacional.' },
      { label: 'Primeros niveles (unidades ħ²/2ma²)', latex: 'l=0:\\ 9.87;\\quad l=1:\\ 20.2;\\quad l=2:\\ 33.2;\\quad l=0\\,(n=2):\\ 39.5', note: 'El segundo nivel es l = 1 (trío), no el n = 2 de l = 0.' },
    ],
    hints: [
      {
        id: 'pesf-1',
        kind: 'reconocimiento',
        title: '¿Cuándo separar en coordenadas esféricas?',
        text: 'Señales del enunciado: el potencial depende solo de la distancia al origen ($V(r)$, esfera, «partícula en una esfera de radio $a$»), o el problema menciona $l$, $m$, armónicos esféricos, momento angular. Si en cambio el problema es una caja rectangular, separa en cartesianas: $V=V_x+V_y+V_z$ da $\\psi=X\\,Y\\,Z$ y energías que **suman**.',
        application: {
          intro: 'Checklist de reconocimiento:',
          steps: [
            { title: 'Clasifica el potencial', text: '¿$V=V(r)$ (central → esféricas) o $V$ separable en cartesianas (caja → $X\\,Y\\,Z$)? El pozo esférico de este tema es el caso central más simple.' },
            { title: 'Identifica qué piden', text: '¿(i) el espectro completo? ¿(ii) solo $l=0$? ¿(iii) la degeneración de un nivel? ¿(iv) explicar la separación? Cada uno tiene su ruta corta en esta escalera.' },
            { title: 'Cuenta las condiciones de frontera', text: 'Esfera: $u(0)=0$ (origen) y $u(a)=0$ (pared). Dos condiciones para $u$ — la cuantización vendrá de ellas, como en §2.2.' },
            { title: 'Localiza $l$', text: '¿El enunciado fija $l$ (p. ej. «estado con $l=0$»)? Entonces ni te acerques a las Bessel: es el camino del seno. ¿Lo deja libre? Prepara la condición $j_l(ka)=0$.' },
          ],
        },
      },
      {
        id: 'pesf-2',
        kind: 'planteamiento',
        title: 'La separación ψ = R·Y, pieza por pieza',
        text: 'El movimiento que nunca debes improvisar: sustituir $\\psi=R(r)Y(\\theta,\\varphi)$ en la EDE, dividir entre $RY$ y agrupar términos de $r$ a un lado y de $(\\theta,\\varphi)$ al otro. Como $r$ y $(\\theta,\\varphi)$ son variables independientes, cada lado debe valer una constante. Se elige $l(l+1)$ para que la ecuación angular sea la de $L^2$.',
        application: {
          steps: [
            { title: 'Escribe el ansatz', text: '$\\psi(r,\\theta,\\varphi)=R(r)\\,Y(\\theta,\\varphi)$. No metas tres funciones de una vez: separa primero lo radial de lo angular; si necesitaras más, la parte angular se separa después en $\\Theta(\\theta)\\Phi(\\varphi)$.' },
            { title: 'Divide y agrupa', text: 'Todo/$RY$ deja a la izquierda funciones de $r$ y a la derecha funciones de $(\\theta,\\varphi)$. «Función de $r$ = función de ángulos para todo punto» solo es posible si ambas son la misma constante.' },
            { title: 'Bautiza la constante', text: 'Se llama $l(l+1)$. La ecuación angular con esa constante es $L^2Y=\\hbar^2l(l+1)Y$: sus soluciones son los $Y_l^m$ ya tabulados.' },
            { title: 'Qué cuantiza cada número', text: 'La frontera exterior cuantiza $k$ (y por tanto $E$); la regularidad y el techo de $m$ fijan $l=0,1,2,\\dots$; la unicidad de $e^{im\\varphi}$ fija $m$ entero. Tres números, tres mecanismos distintos — no los mezcles.' },
          ],
        },
      },
      {
        id: 'pesf-3',
        kind: 'planteamiento',
        title: 'El cambio u = rR y la condición u(0) = 0',
        text: 'El truco que convierte el problema 3D en un problema del capítulo 2: define $u(r)=r\\,R(r)$. El término $\\frac{2}{r}R\'$ se cancela solo y la ecuación de $u$ es una EDE 1D con potencial efectivo. Bonus: $u(0)=0$ **gratis**, porque $R$ finita en el origen implica $rR\\to 0$.',
        application: {
          steps: [
            { title: 'Haz el cambio con calma', text: 'Con $R=u/r$: $R\'=u\'/r-u/r^2$ y $\\frac{1}{r^2}(r^2R\')\'=u\'\'/r$. Multiplica la ecuación radial por $r$ y queda la forma 1D sin término de primer orden.' },
            { title: 'Justifica u(0) = 0 en voz alta', text: '«$\\psi$ debe ser normalizable, así que $R$ es finita en $r=0$; entonces $u=rR$ se anula en el origen.» Esta frase de una línea vale puntos: es la condición de frontera interior.' },
            { title: 'El origen es una pared (para u)', text: 'Con $u(0)=0$ y $u(a)=0$, el problema de $u$ vive en $[0,a]$ con dos paredes — exactamente el pozo de §2.2. Ojo: $R=u/r$ **no** se anula en el origen para $l=0$ ($R$ es finita ahí); la que se anula es $u$.' },
            { title: 'Dominio: solo r ≥ 0', text: '$r$ es una distancia: el semieje $[0,\\infty)$. No intentes prolongar $u$ a $r<0$ ni usar paridad como en el pozo simétrico — aquí la «simetría» es rotacional, no de reflexión.' },
          ],
        },
      },
      {
        id: 'pesf-4',
        kind: 'tecnica',
        title: 'Resuelve l = 0 de principio a fin',
        text: 'El caso que cae en examen una y otra vez porque se resuelve con álgebra de §2.2: para $l=0$ no hay barrera centrífuga y $u\'\'=-k^2u$. Reproducirlo completo te da también la plantilla del hidrógeno radial ($u$ con dos fronteras).',
        application: {
          intro: 'La mini-derivación completa (dos minutos con lápiz):',
          steps: [
            { title: 'Escribe la ecuación de u', text: 'Dentro de la esfera ($V=0$, $l=0$): $u\'\'=-k^2u$ con $k=\\sqrt{2mE}/\\hbar$. Solución general: $u=A\\sin(kr)+B\\cos(kr)$.' },
            { title: 'Aplica u(0) = 0', text: '$u(0)=B=0$: muere el coseno. Queda $u=A\\sin(kr)$.' },
            { title: 'Aplica u(a) = 0', text: '$\\sin(ka)=0\\Rightarrow ka=n\\pi$, $n=1,2,\\dots$ (con $n=0$ la función es $\\equiv 0$: no normalizable).' },
            { title: 'Despeja E y normaliza', text: '$E_n=n^2\\pi^2\\hbar^2/2ma^2$. Normalización con $\\int_0^a|u|^2dr=1$ (equivalente a $\\int|R|^2r^2dr=1$): $A=\\sqrt{2/a}$. La autofunción: $\\psi_n=\\frac{1}{\\sqrt{a\\pi}}\\dots$ — mejor dicho: $R_n=u_n/r$ con $u_n=\\sqrt{2/a}\\,\\sin(n\\pi r/a)$.' },
          ],
        },
      },
      {
        id: 'pesf-5',
        kind: 'tecnica',
        title: 'La barrera centrífuga: de dónde sale y qué hace',
        text: 'El término $\\hbar^2l(l+1)/2mr^2$ del potencial efectivo no es un adorno: es la energía cinética rotacional $L^2/2mr^2$ clásica. Cerca del origen diverge, así que los estados con $l>0$ son **expulsados** de la zona $r\\to 0$ ($u\\sim r^{l+1}$). Solo los $l=0$ tocan el centro.',
        application: {
          steps: [
            { title: 'Reconoce el término', text: 'En la ecuación de $u$, el corchete $[V+\\hbar^2l(l+1)/2mr^2]$ se lee como un potencial 1D efectivo. La pieza nueva es la centrífuga: crece con $l$ y estorba cerca de $r=0$.' },
            { title: 'Conecta con la mecánica clásica', text: 'En el problema de Kepler, escribir la energía con $L$ fijo también produce $L^2/2mr^2$ en el potencial efectivo: es la misma física (giro con momento angular fijo). Los planetas con mucho $L$ tampoco visitan el Sol.' },
            { title: 'Predice el comportamiento en el origen', text: 'En $u\'\'\\approx \\frac{l(l+1)}{r^2}u$ (término dominante cuando $r\\to 0$), las soluciones son $u\\sim r^{l+1}$ (aceptable) y $u\\sim r^{-l}$ (divergente: prohibida). Por eso $R\\sim r^l$ cerca del origen.' },
            { title: 'Úsalo para ordenar niveles', text: 'Más $l$ ⇒ más barrera ⇒ energía repulsiva extra ⇒ (con igual $n$ radial) nivel más alto. Por eso el fundamental siempre es $l=0$.' },
          ],
        },
      },
      {
        id: 'pesf-6',
        kind: 'tecnica',
        title: 'Bessel esféricas sin miedo',
        text: 'Para $l>0$, las soluciones regulares de $u\'\'=[l(l+1)/r^2-k^2]u$ son $r\\,j_l(kr)$: las **Bessel esféricas**. No hay que derivarlas: hay que saber pedirlas, escribir las dos primeras y usar sus ceros. $j_0=\\sin x/x$ y $j_1=\\sin x/x^2-\\cos x/x$ bastan para casi todo examen.',
        application: {
          steps: [
            { title: 'Verifica que j₀ funciona', text: 'Con $l=0$, $u=r\\,j_0(kr)=r\\frac{\\sin kr}{kr}=\\frac{\\sin kr}{k}$: el seno de siempre con una constante de más. La maquinaria Bessel es la generalización elegante del caso $l=0$.' },
            { title: 'Anota los ceros que sí se memorizan', text: '$j_0$ se anula en $x=n\\pi$ (3.142, 6.283…). $j_1$ en 4.493, 7.725… (soluciones de $\\tan x=x$). $j_2$ en 5.763, 9.095…. Con la tabla del libro en la mano, el examen te deja usarlas.' },
            { title: 'Escribe la condición de frontera con propiedad', text: '«$\\psi(a)=0$ con $\\psi=A\\,j_l(kr)Y_l^m$ ⇒ $j_l(ka)=0$ ⇒ $k=\\alpha_{l,n}/a$». Esa cadena de tres eslabones es la respuesta completa; no hace falta más.' },
            { title: 'No las confundas', text: 'Son $j_l$ **esféricas** (minúscula), no las cilíndricas $J_l$. Y la solución descartada es $n_l$ (Neumann esférica), que diverge en el origen: regularidad la elimina.' },
          ],
        },
      },
      {
        id: 'pesf-7',
        kind: 'interpretacion',
        title: 'Por qué E no depende de m (la degeneración 2l+1)',
        text: 'La energía del pozo esférico depende de $l$ y $n$, pero **no de $m$**. Razón física: el pozo es una esfera perfecta — no distingue direcciones — y $m$ etiqueta la **orientación** del estado ($L_z=m\\hbar$). Rotar el estado no cuesta energía.',
        application: {
          steps: [
            { title: 'Cuenta los compañeros de nivel', text: 'Para $(l,n)$ fijos, $m=-l,\\dots,l$: exactamente $2l+1$ estados con la misma energía. El nivel $l=1$ es un trío; el $l=2$, un quinteto.' },
            { title: 'Aprende el contraejemplo', text: 'Un campo magnético $\\vec B$ en el eje $z$ **sí** distingue direcciones: el término $-\\vec\\mu\\cdot\\vec B$ desplaza la energía según $m$ y rompe la degeneración (Zeeman, capítulo 6). Si el examen pregunta «¿qué rompería la degeneración 2l+1?», esa es la respuesta.' },
            { title: 'Contrasta con el hidrógeno', text: 'En §4.2 la degeneración será $n^2$ (¡mucho mayor!): allí $E$ ni siquiera depende de $l$. Aquí la barrera centrífuga hace que cada $l$ viva a su altura. Dos potenciales, dos degeneraciones: no las cruzes.' },
          ],
        },
      },
      {
        id: 'pesf-8',
        kind: 'interpretacion',
        title: 'El orden de niveles: la sorpresa 3D',
        text: 'En el pozo 1D, el segundo nivel es «el $n=2$». En el pozo esférico, el segundo nivel es **el primero de $l=1$** (20.2 < 39.5 en unidades $\\hbar^2/2ma^2$). La geometría extra da a la partícula nuevas formas de caber en la esfera — con un bulto radial más ($l=0$, $n=2$) o girando ($l=1$) — y girar sale más barato.',
        application: {
          steps: [
            { title: 'Ordena los cuatro primeros', text: '$E(l{=}0,n{=}1)=9.87$ (1 estado) → $E(l{=}1,n{=}1)=20.2$ (3 estados) → $E(l{=}2,n{=}1)=33.2$ (5 estados) → $E(l{=}0,n{=}2)=39.5$ (1 estado). Con degeneración: 1, 3, 5, 1.' },
            { title: 'Explica el porqué en una frase', text: '«El estado $l=1$ con un solo bulto radial cuesta menos energía que meter un segundo bulto radial en $l=0$, porque la barrera centrífuga es repulsiva pero pequeña frente a $4\\pi^2-a$-de-esferas-de-energía-extra». En el examen basta con comparar los números $\\alpha^2$.' },
            { title: 'Contrasta con la caja 1D', text: 'En §2.2 no hay $l$ ni $m$: niveles no degenerados, $E_n\\propto n^2$. La 3D no es «la 1D con degeneración pegada»: la secuencia misma cambia. Ese contraste es una pregunta de examen favorita.' },
          ],
        },
      },
      {
        id: 'pesf-9',
        kind: 'interpretacion',
        title: 'Puente con §2.2 (y con §4.2)',
        text: 'Para $l=0$, el pozo esférico ES el pozo de §2.2: $u$ con dos paredes, senos, $ka=n\\pi$. Para $l>0$ es «§2.2 + barrera centrífuga + Bessel». Y el esqueleto completo — separar, cambiar a $u$, fronteras en $0$ y $a$, condición de cuantización — es el del hidrógeno, solo que con $V=-e^2/4\\pi\\varepsilon_0r$ el interior ya no son senos.',
        application: {
          steps: [
            { title: 'Haz la traducción explícita', text: 'Mapeo: $x\\leftrightarrow r$, $\\psi\\leftrightarrow u$, pared izquierda ($x=0$) $\\leftrightarrow$ origen ($r=0$), pared derecha ($x=a$) $\\leftrightarrow$ pared esférica ($r=a$). Con $l=0$ la tabla es una identidad.' },
            { title: '¿Y el pozo finito esférico?', text: 'Si la pared fuese finita (§2.6 en 3D): dentro Bessel, fuera decaimiento exponencial, empalme de $u$ y $u\'$ en $r=a$. Mismo idioma de empalme del capítulo 2 — la barrera es que aparezca en examen.' },
            { title: '¿Y el hidrógeno?', text: 'Misma separación y misma $u$; el potencial coulombiano hace que las soluciones sean $e^{-r/na_0}$ por asociados de Laguerre en vez de senos, y que $E$ dependa solo de $n$. §4.2 es este tema con otro $V(r)$.' },
          ],
        },
      },
      {
        id: 'pesf-10',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de entregar: **unidades** de $E_{l,n}$ ($\\hbar^2/ma^2$: Julios ✓); $l=0$ reproduce la fórmula de §2.2 ✓; la degeneración de cada nivel es $2l+1$; $j_0(\\pi)=\\sin(\\pi)/\\pi=0$ ✓ (tu condición de frontera es sana); y el número de nodos radiales de $u$ es $n-1$.',
        application: {
          steps: [
            { title: 'Test del límite l = 0', text: 'Pon $l=0$ en tu resultado general: debe colapsar a $E_n=n^2\\pi^2\\hbar^2/2ma^2$ con $u\\propto\\sin(n\\pi r/a)$. Si no, algo se rompió en la cadena Bessel.' },
            { title: 'Test de conteo de estados', text: 'Suma las degeneraciones de tus niveles: $1+3+5+1=10$ estados en los cuatro primeros niveles. Recuenta siempre: $2l+1$ por nivel.' },
            { title: 'Test de nodos', text: 'El $n$-ésimo estado radial de cada $l$ tiene $n-1$ nodos en $0<r<a$. Dibuja $u$ para $(l=0,n=2)$: un nodo intermedio. Si tu $u$ no cruza cero, o es $n=1$ o está mal.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'e41-1', q: 'Deriva el espectro completo del pozo esférico para $l=0$, con la normalización de $u$ y de $R$.', hintIndex: 3 },
      { id: 'e41-2', q: 'Explica la separación de variables en esféricas: qué ecuación gobierna cada pieza y qué cuantiza cada número ($n$, $l$, $m$).', hintIndex: 1 },
      { id: 'e41-3', q: '¿Por qué $u(0)=0$? Justifícalo desde la regularidad de $R$ y explica qué papel juega el origen para $u$.', hintIndex: 2 },
      { id: 'e41-4', q: 'Ordena los cuatro primeros niveles del pozo esférico (en unidades $\\hbar^2/2ma^2$) con su degeneración y explica por qué el segundo es de $l=1$.', hintIndex: 7 },
      { id: 'e41-5', q: '¿Qué es el potencial efectivo? Dibuja la barrera centrífuga y explica su efecto sobre los estados $l>0$ cerca del origen.', hintIndex: 4 },
      { id: 'e41-6', q: '¿Por qué la energía no depende de $m$? ¿Qué la rompería y cómo se llama ese efecto?', hintIndex: 6 },
    ],
    commonMistakes: [
      'Confundir $r$ con una coordenada cartesiana: el dominio es $r\\ge 0$ y el origen es una frontera para $u$, no un punto interior.',
      'Olvidar $u(0)=0$ y aceptar el coseno en $u$ — o al revés: exigir $R(0)=0$ (¡$R$ es finita en el origen para $l=0$; la que se anula es $u$!).',
      'Tratar el pozo esférico como «el pozo 1D con degeneración añadida»: la secuencia de niveles cambia (el segundo nivel es $l=1$, no $n=2$).',
      'Escribir $j_l(ka)=0$ y luego usar los ceros de $j_0$ ($n\\pi$) para todo $l$ — cada $l$ tiene sus propios ceros.',
      'Atribuir degeneración $n^2$ al pozo esférico: esa es del hidrógeno (§4.2); aquí es $2l+1$.',
      'Usar las Bessel cilíndricas $J_l$ en lugar de las esféricas $j_l$, o no descartar la solución Neumann $n_l$ (diverge en $r=0$).',
    ],
    prerequisites: [],
    ch2Connections: [
      { sectionId: '2.2', note: 'Para l = 0, la ecuación de u es literalmente la del pozo infinito 1D: mismas dos paredes, misma fórmula de energías.' },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // §4.3 — MOMENTO ANGULAR: LA MÁQUINA ALGEBRAICA
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'ch4-43',
    sectionId: '4.3',
    order: 3,
    title: 'Momento angular: la máquina algebraica',
    tagline: 'La táctica de operadores escalera del oscilador (§2.3), aplicada a las rotaciones: los autovalores de L² y L_z salen sin resolver una sola ecuación diferencial.',
    difficulty: 2,
    figure: 'ladder',
    vignette:
      'Esta sección es **pura táctica de examen**. La ecuación angular de §4.1 (armónicos esféricos) se puede resolver con ecuaciones diferenciales… o se puede atacar con **operadores escalera** $L_\\pm=L_x\\pm iL_y$, como hiciste con $a$ y $a^\\dagger$ en el oscilador de §2.3. El resultado sale en media página y sin una sola integral.\n\n¿Por qué es importante de verdad? Porque el **álgebra no sabe** si el momento angular es orbital o de otra clase. El día que llegue el espín (§4.4), que no tiene función de onda espacial ni ecuación diferencial, **esta misma máquina** dará sus autovalores. Aquí descubres que el álgebra permite $l=\\tfrac12$ (y que el orbital lo prohíbe por unicidad de $e^{im\\varphi}$): esa es la puerta por la que entra el espín.',
    setup: [
      'El momento angular orbital: $\\vec L=\\vec r\\times\\vec p$. Sus componentes no conmutan entre sí:',
      '$$[L_x,L_y]=i\\hbar L_z\\quad(\\text{y cíclicas}),$$',
      'pero el cuadrado sí conmuta con todas: $[L^2,L_i]=0$. Por eso **podemos** pedir estados comunes de $L^2$ y una componente (eligiendo $L_z$).',
      '**Operadores escalera**: $L_\\pm\\equiv L_x\\pm iL_y$, con',
      '$$[L_z,L_\\pm]=\\pm\\hbar L_\\pm,\\qquad [L^2,L_\\pm]=0.$$',
      'Objetivo: encontrar los autovalores de $L^2$ y $L_z$ **solo con álgebra**, usando estados $|l,m\\rangle$ con',
      '$$L^2|l,m\\rangle=\\hbar^2l(l+1)\\,|l,m\\rangle,\\qquad L_z|l,m\\rangle=m\\hbar\\,|l,m\\rangle.$$',
      '(La notación $|l,m\\rangle$ es de kets, capítulo 3; piensa «estado con tales números cuánticos» y ya.)',
    ],
    derivation: {
      intro:
        'La derivación estrella del capítulo: techo, suelo y conteo de peldaños. Aprende a reproducirla con lápiz — es una de las más pedidas en oral.',
      steps: [
        {
          title: 'Estados comunes de L² y L_z',
          text: 'Como $[L^2,L_z]=0$, existen estados $|f\\rangle$ simultáneamente autoestados: $L^2|f\\rangle=f|f\\rangle$ y $L_z|f\\rangle=m\\hbar|f\\rangle$ (escribimos el autovalor de $L_z$ como $m\\hbar$ desde ya, y $f$ tiene unidades de $\\hbar^2$).',
        },
        {
          title: 'L± cambia m sin tocar L²',
          text: 'De $[L^2,L_\\pm]=0$: si $|f\\rangle$ tiene autovalor $f$ de $L^2$, también $L_\\pm|f\\rangle$ lo tiene. Y de $[L_z,L_\\pm]=\\pm\\hbar L_\\pm$:\n$$L_z(L_\\pm|f\\rangle)=(m\\pm1)\\hbar\\,(L_\\pm|f\\rangle).$$\nEs decir: **$L_+$ sube $m$ en uno, $L_-$ lo baja** — una escalera de estados con el mismo $l$.',
        },
        {
          title: 'La norma acota la escalera',
          text: 'Todo estado físico tiene norma $\\ge 0$, y $\\|L_\\pm|f\\rangle\\|^2=\\langle f|L_\\mp L_\\pm|f\\rangle$. Con la identidad $L_\\mp L_\\pm=L^2-L_z^2\\mp\\hbar L_z$:\n$$\\|L_\\pm|f\\rangle\\|^2=f-\\hbar^2m(m\\pm1)\\ \\ge\\ 0.$$\nSi la escalera no tuviera fin, $m$ crecería tanto que la norma se volvería **negativa**: absurdo. La escalera debe tener techo y suelo.',
        },
        {
          title: 'El techo: nace el número l',
          text: 'Existe un estado máximo $|f_\\text{top}\\rangle$ que $L_+$ aniquila: $\\|L_+|f_\\text{top}\\rangle\\|^2=0$, es decir $f=\\hbar^2m_\\text{top}(m_\\text{top}+1)$. **Definimos** $l\\equiv m_\\text{top}$ (el $m$ más alto del multiplete):\n$$f=\\hbar^2l(l+1).$$',
        },
        {
          title: 'El suelo: m llega hasta −l',
          text: 'Igual con $L_-$: el estado más bajo cumple $f=\\hbar^2m_\\text{bot}(m_\\text{bot}-1)$. Igualando con el techo: $l(l+1)=m_\\text{bot}(m_\\text{bot}-1)$, cuyas raíces son $m_\\text{bot}=-l$ y $m_\\text{bot}=l+1$. La segunda es absurda (¡el suelo por encima del techo!), así que $m_\\text{bot}=-l$.',
        },
        {
          title: 'Cuenta de peldaños: 2l + 1',
          text: 'Desde $m=l$ hasta $m=-l$ bajamos de uno en uno: el número de estados es $l-(-l)+1=2l+1$, que debe ser **entero**. Por tanto\n$$2l\\in\\mathbb{Z}\\quad\\Longrightarrow\\quad l=0,\\tfrac12,1,\\tfrac32,2,\\dots$$\n¡El álgebra **permite** semienteros! (Espéralos: son el espín.)',
        },
        {
          title: 'Los autovalores, recogidos',
          text: 'Resumen de la cosecha:\n$$L^2|l,m\\rangle=\\hbar^2l(l+1)|l,m\\rangle,\\qquad L_z|l,m\\rangle=m\\hbar|l,m\\rangle,\\qquad m=-l,\\dots,l.$$',
        },
        {
          title: 'La fórmula exacta del peldaño',
          text: 'Con la misma cuenta de normas (ahora con $f=\\hbar^2l(l+1)$ fijo):\n$$\\boxed{\\,L_\\pm|l,m\\rangle=\\hbar\\sqrt{l(l+1)-m(m\\pm1)}\\;|l,m\\pm1\\rangle\\,}$$\nCon convención de fase positiva. Verifícala en los extremos: con $m=l$, $L_+|l,l\\rangle=\\hbar\\sqrt{l(l+1)-l(l+1)}\\,\\dots=0$ ✓ (el techo funciona).',
        },
        {
          title: 'Para el orbital: l entero, obligatorio',
          text: 'Los estados orbitales tienen representación de posición $Y_l^m(\\theta,\\varphi)\\propto e^{im\\varphi}$. La función debe ser **univaluada**: dar lo mismo tras $\\varphi\\to\\varphi+2\\pi$, y eso exige $m$ entero ⇒ $l$ entero. Los semienteros **no existen como momento angular orbital**… pero la naturaleza los usa para el espín (§4.4), donde no hay ángulo $\\varphi$ que exija unicidad.',
        },
        {
          title: 'Los armónicos esféricos',
          text: 'En representación de posición, los autoestados son\n$$Y_l^m(\\theta,\\varphi)=N\\,e^{im\\varphi}\\,P_l^m(\\cos\\theta),$$\ncon $P_l^m$ los polinomios asociados de Legendre y $N$ la normalización. Los dos que sí hay que saber: $Y_0^0=1/\\sqrt{4\\pi}$ (uniforme) y $Y_1^0=\\sqrt{3/4\\pi}\\cos\\theta$ (dos lóbulos). Son ortonormales sobre la esfera.',
        },
        {
          title: 'Regalos de la maquinaria',
          text: 'Como $L_x=\\tfrac12(L_++L_-)$ y los $|l,m\\rangle$ solo conectan con $m\\pm1$, en un estado $|l,m\\rangle$ sale **gratis**: $\\langle L_x\\rangle=\\langle L_y\\rangle=0$ y $\\langle L_x^2\\rangle=\\langle L_y^2\\rangle=\\tfrac12\\hbar^2[l(l+1)-m^2]$. Además, para $V$ central $[H,L^2]=[H,L_z]=0$: el momento angular **se conserva** (versión cuántica de la conservación clásica).',
        },
      ],
    },
    keyResults: [
      { label: 'Conmutadores base', latex: '[L_x,L_y]=i\\hbar L_z\\ (\\text{y cíclicas}),\\qquad [L^2,L_i]=0' },
      { label: 'Escalera', latex: 'L_\\pm=L_x\\pm iL_y,\\qquad [L_z,L_\\pm]=\\pm\\hbar L_\\pm' },
      { label: 'Autovalores', latex: 'L^2|l,m\\rangle=\\hbar^2l(l+1)|l,m\\rangle,\\quad L_z|l,m\\rangle=m\\hbar|l,m\\rangle' },
      { label: 'Acción exacta del peldaño', latex: 'L_\\pm|l,m\\rangle=\\hbar\\sqrt{l(l+1)-m(m\\pm1)}\\,|l,m\\pm1\\rangle' },
      { label: 'Valores permitidos', latex: 'l=0,\\tfrac12,1,\\tfrac32,\\dots;\\quad m=-l,\\dots,l', note: '2l + 1 valores de m para cada l.' },
      { label: 'Orbital: solo enteros', latex: 'l=0,1,2,\\dots\\ \\text{(unicidad de }e^{im\\varphi}\\text{)}', note: 'Los semienteros son el espín (§4.4).' },
      { label: 'Armónicos esféricos', latex: 'Y_l^m=N\\,e^{im\\varphi}P_l^m(\\cos\\theta),\\qquad \\int(Y_l^m)^*Y_{l\'}^{m\'}\\,d\\Omega=\\delta_{ll\'}\\delta_{mm\'}' },
      { label: 'Los dos que hay que saber', latex: 'Y_0^0=\\frac{1}{\\sqrt{4\\pi}},\\qquad Y_1^0=\\sqrt{\\frac{3}{4\\pi}}\\cos\\theta' },
      { label: 'Módulo del momento angular', latex: '|\\vec L|=\\hbar\\sqrt{l(l+1)}', note: 'Nunca lħ ni mħ.' },
    ],
    hints: [
      {
        id: 'pma-1',
        kind: 'reconocimiento',
        title: '¿Cuándo ataca el álgebra de escalera?',
        text: 'Señales: el enunciado pide «los autovalores de $L^2$ y $L_z$» o «usando operadores escalera», o habla de momento angular sin dar un potencial. También es la herramienta interna de §4.1 (ecuación angular) y la **única** vía para el espín (§4.4). Si en cambio te dan $Y_l^m$ y piden integrales, eso es otro juego (ortogonalidad, valores esperados directos).',
        application: {
          steps: [
            { title: 'Clasifica la pregunta', text: '¿(i) derivar autovalores (esta escalera)? ¿(ii) aplicar la fórmula del peldaño a un estado dado? ¿(iii) construir $Y_l^m$ o verificar normalización? ¿(iv) degeneración y conteo de estados?' },
            { title: 'Detecta el «olor» a escalera', text: 'Palabras clave: «por métodos algebraicos», «sin resolver la ecuación diferencial», «muestre que $m$ está acotado». Todo eso es §4.3 puro.' },
            { title: '¿Orbital o genérico?', text: 'Si el problema menciona $\\varphi$ o $Y_l^m$, es orbital ($l$ entero). Si menciona «partícula de espín», la misma máquina con $S$ y semienteros permitidos.' },
          ],
        },
      },
      {
        id: 'pma-2',
        kind: 'planteamiento',
        title: 'El repertorio mínimo de conmutadores',
        text: 'Solo necesitas tres: $[L_x,L_y]=i\\hbar L_z$ (y sus ciclas), $[L^2,L_i]=0$ y $[L_z,L_\\pm]=\\pm\\hbar L_\\pm$. Los dos primeros son la letra pequeña de la teoría; el tercero es el motor de la escalera y **se demuestra en una línea** desde el primero.',
        application: {
          steps: [
            { title: 'Memoriza el patrón cíclico', text: '$[L_x,L_y]=i\\hbar L_z$, $[L_y,L_z]=i\\hbar L_x$, $[L_z,L_x]=i\\hbar L_y$: $(x,y,z)$ en orden alfabético cíclico. Un solo $i\\hbar$ de premio por cada conmutador.' },
            { title: 'Deriva el del motor', text: '$[L_z,L_+]=[L_z,L_x]+i[L_z,L_y]=i\\hbar L_x+i(i\\hbar L_y)=i\\hbar(L_x+iL_y)=\\hbar L_+$. Dos líneas: tenla lista para el examen.' },
            { title: 'Cuida los ħ', text: 'El paso de $m$ a $m\\pm1$ lleva su $\\hbar$ pegado: $L_z(L_\\pm|f\\rangle)=(m\\hbar\\pm\\hbar)(L_\\pm|f\\rangle)$. Perderlo aquí rompe toda la cuenta posterior.' },
          ],
        },
      },
      {
        id: 'pma-3',
        kind: 'planteamiento',
        title: 'El esqueleto de la derivación (para reproducir en oral)',
        text: 'La derivación completa son cinco movimientos fijos: **(1)** estados comunes $|l,m\\rangle$; **(2)** $L_\\pm$ sube/baja $m$ sin tocar $L^2$; **(3)** la norma $\\|L_\\pm|f\\rangle\\|^2=f-\\hbar^2m(m\\pm1)\\ge0$ acota la escalera; **(4)** techo y suelo fijan $f=\\hbar^2l(l+1)$ y $m=-l,\\dots,l$; **(5)** conteo $2l+1$ ⇒ $l$ entero o semientero.',
        application: {
          intro: 'Los cinco movimientos, en el orden del examen:',
          steps: [
            { title: '1 · Estados comunes', text: '«Como $[L^2,L_z]=0$, tomo $|f\\rangle$ autoestados de ambos: $L^2|f\\rangle=f|f\\rangle$, $L_z|f\\rangle=m\\hbar|f\\rangle$.' },
            { title: '2 · La escalera', text: '«$[L_z,L_\\pm]=\\pm\\hbar L_\\pm$ implica que $L_\\pm|f\\rangle$ tiene $m\\pm1$; y $[L^2,L_\\pm]=0$ conserva $f$.»' },
            { title: '3 · La norma', text: '«$\\|L_\\pm|f\\rangle\\|^2=\\langle f|L_\\mp L_\\pm|f\\rangle=f-\\hbar^2m(m\\pm1)$, que no puede hacerse negativa: la escalera tiene techo y suelo.»' },
            { title: '4 · Techo y suelo', text: '«En el techo ($L_+$ aniquila): $f=\\hbar^2l(l+1)$ con $l=m_\\text{top}$. En el suelo: $m_\\text{bot}=-l$.»' },
            { title: '5 · Conteo', text: '«De $l$ a $-l$ hay $2l+1$ peldaños enteros ⇒ $l=0,\\tfrac12,1,\\dots$; para el orbital, la unicidad de $e^{im\\varphi}$ exige $l$ entero.»' },
          ],
        },
      },
      {
        id: 'pma-4',
        kind: 'tecnica',
        title: 'La norma que acota la escalera (el paso estrella)',
        text: 'El movimiento donde todos se atascan: $\\|L_\\pm|f\\rangle\\|^2=\\langle f|L_\\mp L_\\pm|f\\rangle$. La identidad clave es $L_\\mp L_\\pm=L^2-L_z^2\\mp\\hbar L_z$ (verifícala expandiendo $L_\\mp L_\\pm$ en términos de $L_x,L_y$). Al aplicarla a un autoestado, todo se vuelve autovalores.',
        application: {
          steps: [
            { title: 'Escribe la norma bien', text: '$\\|L_+|f\\rangle\\|^2=(L_+|f\\rangle)^\\dagger(L_+|f\\rangle)=\\langle f|L_+^\\dagger L_+|f\\rangle=\\langle f|L_-L_+|f\\rangle$. Ojo al orden: al bajar el adjunto, $L_+$ queda a la **izquierda** convertida en $L_-$.' },
            { title: 'Usa la identidad', text: '$L_-L_+=L^2-L_z^2-\\hbar L_z$. Entonces $\\langle f|L_-L_+|f\\rangle=f-(m\\hbar)^2-\\hbar(m\\hbar)=f-\\hbar^2m(m+1)$.' },
            { title: 'Interpreta la desigualdad', text: 'Esa norma es $\\ge0$ para **cualquier** $m$ de la escalera. Si $m$ pudiera crecer sin límite, $m(m+1)$ la volvería negativa: contradicción. Ahí está el techo.' },
            { title: 'Repite para L−', text: 'Con $L_+L_-=L^2-L_z^2+\\hbar L_z$: $\\|L_-|f\\rangle\\|^2=f-\\hbar^2m(m-1)\\ge0$ — el mismo argumento para el suelo.' },
          ],
        },
      },
      {
        id: 'pma-5',
        kind: 'tecnica',
        title: 'De techo y suelo a l(l+1) y al conteo 2l+1',
        text: 'Del techo: $0=\\|L_+|l,l\\rangle\\|^2=\\hbar^2l(l+1)-\\hbar^2l(l+1)$ — consistente. Del suelo: $f=\\hbar^2m_\\text{bot}(m_\\text{bot}-1)$; igualar con $\\hbar^2l(l+1)$ da $m_\\text{bot}=-l$ (la raíz $l+1$ sobra). Y el número de estados $l-(-l)+1=2l+1$ debe ser entero: de ahí la familia de $l$.',
        application: {
          steps: [
            { title: 'Resuelve la ecuación del suelo', text: '$m_\\text{bot}^2-m_\\text{bot}-l(l+1)=0$ tiene raíces $m_\\text{bot}=-l$ y $m_\\text{bot}=l+1$. Descarta la segunda **en una frase**: «el estado más bajo no puede tener $m$ mayor que el más alto».' },
            { title: 'Cuenta los estados', text: 'Para $l=2$: $m=2,1,0,-1,-2$ → cinco estados. Regla: $2l+1$. Este conteo es la respuesta estándar a «¿cuántos estados hay con $l$ dado?».' },
            { title: 'Extrae la familia de l', text: '$2l+1\\in\\mathbb{N}\\Rightarrow l\\in\\{0,\\tfrac12,1,\\tfrac32,\\dots\\}$. Y con $l$ fijo, $m$ va de $-l$ a $l$ en pasos de **uno** (no de $\\tfrac12$).' },
          ],
        },
      },
      {
        id: 'pma-6',
        kind: 'tecnica',
        title: 'El coeficiente del peldaño, calculado',
        text: 'La fórmula $L_\\pm|l,m\\rangle=\\hbar\\sqrt{l(l+1)-m(m\\pm1)}\\,|l,m\\pm1\\rangle$ no se memoriza: **se recalcula** con la norma del paso estrella, ahora con $f=\\hbar^2l(l+1)$ conocido.',
        application: {
          steps: [
            { title: 'Plantea la norma con f conocido', text: '$\\|L_+|l,m\\rangle\\|^2=\\hbar^2l(l+1)-\\hbar^2m(m+1)=\\hbar^2[l(l+1)-m(m+1)]$. El módulo del coeficiente es la raíz de eso.' },
            { title: 'Elige la fase', text: 'El coeficiente podría llevar una fase $e^{i\\gamma}$ arbitraria; la convención estándar la toma positiva y real. En el examen basta decirlo.' },
            { title: 'Chequea los extremos', text: 'Con $m=l$: coeficiente $\\hbar\\sqrt{l(l+1)-l(l+1)}=0$ ✓ (techo). Con $m=-l$ para $L_-$: $\\hbar\\sqrt{l(l+1)-l(l-1)}=\\hbar\\sqrt{2l}$ — el peldaño hacia arriba desde el suelo.' },
            { title: 'Úsalo para bajar del techo', text: 'Aplicar $L_-$ repetidamente a $|l,l\\rangle$ genera todos los $|l,m\\rangle$ con coeficientes conocidos: así se construyen los estados sin tocar ecuaciones diferenciales.' },
          ],
        },
      },
      {
        id: 'pma-7',
        kind: 'interpretacion',
        title: 'Por qué l = ½ no es orbital pero SÍ existe',
        text: 'El álgebra permitió $l=\\tfrac12,\\tfrac32,\\dots$ ¿Por qué el momento angular **orbital** los prohíbe? Porque sus estados tienen representación de posición con factor $e^{im\\varphi}$, y $\\varphi$ es un ángulo: girar $2\\pi$ debe devolver la **misma** función. Con $m=\\tfrac12$, $e^{i\\varphi/2}$ cambia de signo: prohibido. El espín (§4.4) no vive en el espacio físico, no hay $\\varphi$, y $s=\\tfrac12$ es realidad.',
        application: {
          steps: [
            { title: 'Enuncia la condición de unicidad', text: '«$Y_l^m(\\theta,\\varphi+2\\pi)=Y_l^m(\\theta,\\varphi)$ exige $e^{im\\cdot2\\pi}=1$, o sea $m\\in\\mathbb{Z}$, y entonces $l\\in\\mathbb{Z}$.» Esa cadena es la respuesta completa.' },
            { title: 'Conecta con §4.4 antes de que llegue', text: 'El espín usa exactamente la misma álgebra de este tema con $\\vec S$ en lugar de $\\vec L$: mismo $[S_x,S_y]=i\\hbar S_z$, mismas escaleras, misma cuenta $2s+1$. Con $s=\\tfrac12$: dos estados, $m_s=\\pm\\tfrac12$.' },
            { title: 'No mezcles los repertorios', text: 'Orbital: $l$ entero, hay $Y_l^m$. Espín: $s$ puede ser semientero, hay espinores. El examen pregunta «¿puede una partícula tener $l=\\tfrac12$?» — la respuesta fina es «no como orbital; sí como espín».' },
          ],
        },
      },
      {
        id: 'pma-8',
        kind: 'interpretacion',
        title: 'Los armónicos esféricos como piezas de ψ',
        text: 'El $Y_l^m$ no es un adorno matemático: es **la mitad angular de la función de onda** de cualquier problema central (§4.1) y del hidrógeno (§4.2). Pictóricamente: $Y_0^0$ es uniforme (simétrica total), $Y_1^0\\propto\\cos\\theta$ tiene dos lóbulos (positivo arriba, negativo abajo), y a mayor $l$, más lóbulos — los famosos orbitales $s$, $p$, $d$.',
        application: {
          steps: [
            { title: 'Verifica la normalización de Y₀⁰', text: '$\\int|Y_0^0|^2d\\Omega=\\frac{1}{4\\pi}\\int d\\Omega=\\frac{1}{4\\pi}\\cdot4\\pi=1$ ✓ (el área total de la esfera unidad es $4\\pi$). El examen adora este chequeo de 20 segundos.' },
            { title: 'Reconoce los orbitales', text: '$l=0,1,2,3$ se llaman $s,p,d,f$. $Y_1^0$ es el $p_z$: dos lóbulos along $z$. Los $Y_1^{\\pm1}\\propto\\sin\\theta\\,e^{\\pm i\\varphi}$ combinados dan los $p_x,p_y$ reales.' },
            { title: 'Úsalos como pieza de ψ', text: 'En §4.1 y §4.2: $\\psi=R(r)Y_l^m$. Al integrar sobre ángulos, la ortonormalidad de los $Y$ se come los términos cruzados: por eso la normalización radial usa solo $\\int|R|^2r^2dr$.' },
          ],
        },
      },
      {
        id: 'pma-9',
        kind: 'interpretacion',
        title: 'Regalos: ⟨Lx⟩ = 0 y conservación de L',
        text: 'Del álgebra salen valores esperados gratis: $L_x=\\tfrac12(L_++L_-)$ solo conecta $m$ con $m\\pm1$, y $|l,m\\rangle$ es ortogonal a sus vecinos ⇒ $\\langle L_x\\rangle=\\langle L_y\\rangle=0$ **sin integrar**. Y para potencial central, $[H,L^2]=[H,L_z]=0$: el momento angular se conserva — la razón profunda de que podamos etiquetar los estados del hidrógeno con $l$ y $m$.',
        application: {
          steps: [
            { title: 'Calcula ⟨Lx⟩ sin sudar', text: '$\\langle L_x\\rangle=\\tfrac12\\langle l,m|(L_++L_-)|l,m\\rangle=\\tfrac12(0+0)=0$, porque $L_\\pm|l,m\\rangle\\propto|l,m\\pm1\\rangle$ y $\\langle l,m|l,m\\pm1\\rangle=0$.' },
            { title: 'Sube a ⟨Lx²⟩', text: 'Por simetría $\\langle L_x^2\\rangle=\\langle L_y^2\\rangle$; y su suma más $\\langle L_z^2\\rangle$ debe dar $\\hbar^2l(l+1)$: $\\langle L_x^2\\rangle=\\tfrac12\\hbar^2[l(l+1)-m^2]$.' },
            { title: 'Argumenta la conservación', text: '«Si $V=V(r)$, $H$ solo involucra $L^2$ (vía el laplaciano angular) y funciones de $r$, así que $[H,L^2]=[H,L_z]=0$ y $l,m$ son constantes del movimiento.» Es la versión cuántica de la conservación del momento angular central.' },
          ],
        },
      },
      {
        id: 'pma-10',
        kind: 'verificacion',
        title: 'Comprobaciones de bolsillo (10 segundos)',
        text: 'Antes de entregar: cuenta $2l+1$ estados para tu $l$; el módulo es $\\hbar\\sqrt{l(l+1)}$ (nunca $l\\hbar$); con $l=\\tfrac12$ salen **dos** estados (¡el espín!); $\\langle L_x^2\\rangle+\\langle L_y^2\\rangle+\\langle L_z^2\\rangle$ debe sumar $\\hbar^2l(l+1)$; y la normalización de $Y_0^0$ vale $1$.',
        application: {
          steps: [
            { title: 'Test de conteo', text: 'Para $l=3$: $m=-3,\\dots,3$ → 7 estados, y $|\\vec L|=\\hbar\\sqrt{12}\\approx3.46\\hbar$ (¡no $3\\hbar$!). Si te dio $l\\hbar$, revisaste mal el techo.' },
            { title: 'Test de los extremos', text: 'El coeficiente de $L_+$ con $m=l$ debe anularse, y el de $L_-$ con $m=-l$ también. Si no, tu fórmula del peldaño tiene mal el signo del $\\mp$.' },
            { title: 'Test de unidades', text: 'Autovalor de $L^2$: unidades $\\hbar^2$ ✓. Autovalor de $L_z$: $\\hbar$ ✓. Si te aparecen $\\hbar$ cuadrados en $L_z$, revisa el paso del conmutador.' },
          ],
        },
      },
    ],
    examQuestions: [
      { id: 'ema-1', q: 'Deriva por métodos algebraicos los autovalores de $L^2$ y $L_z$ (escalera completa: norma, techo, suelo y conteo).', hintIndex: 2 },
      { id: 'ema-2', q: 'Calcula $\\|L_\\pm|l,m\\rangle\\|$ y deduce la fórmula exacta del coeficiente del peldaño.', hintIndex: 5 },
      { id: 'ema-3', q: '¿Por qué el momento angular orbital solo admite $l$ entero? ¿Dónde sí aparecen los semienteros?', hintIndex: 6 },
      { id: 'ema-4', q: '¿Cuántos estados hay con $l=3$? Escribe sus valores de $m$ y el módulo de $\\vec L$.', hintIndex: 4 },
      { id: 'ema-5', q: 'Calcula $\\langle L_x\\rangle$ y $\\langle L_x^2\\rangle$ en el estado $|l,m\\rangle$ sin resolver ninguna integral.', hintIndex: 8 },
      { id: 'ema-6', q: 'Escribe $Y_0^0$ y $Y_1^0$ y verifica la normalización del primero sobre la esfera.', hintIndex: 9 },
    ],
    commonMistakes: [
      'Escribir $|\\vec L|=\\hbar l$ (o peor, $m\\hbar$): el módulo es $\\hbar\\sqrt{l(l+1)}$, siempre un poquito más que $l\\hbar$.',
      'Admitir $l=\\tfrac12$ para el momento angular **orbital**: la unicidad de $e^{im\\varphi}$ lo prohíbe; los semienteros son territorio del espín.',
      'Perder el $\\hbar$ del conmutador $[L_z,L_\\pm]=\\pm\\hbar L_\\pm$: sin él, los peldaños no miden lo que deben.',
      'Usar $m(m+1)$ en el peldaño que baja: al bajar es $m(m-1)$ (el signo va con el $\\pm$ de $L_\\pm$).',
      'Aceptar la raíz $m_\\text{bot}=l+1$ al resolver el suelo: contradice que sea el estado más bajo.',
      'Creer que $L_x$ y $L_y$ tienen valores definidos en $|l,m\\rangle$: solo $L^2$ y UNA componente son compatibles (por eso el vector «cone» tiene $L_z$ fijo pero $L_x,L_y$ fluctuando).',
    ],
    prerequisites: [],
    ch2Connections: [
      { sectionId: '2.3', note: 'La táctica es la misma del oscilador: en vez de resolver la EDO, sube y baja estados con operadores (a y a† allá; L± aquí).' },
    ],
  },
]
