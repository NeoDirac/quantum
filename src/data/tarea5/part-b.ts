// ════════════════════════════════════════════════════════════════════════════
// TAREA 5 · parte B — Problemas 4.46, 4.48 y 4.53 (Griffiths 1.ª ed., 1994)
// ════════════════════════════════════════════════════════════════════════════
// Enunciados parafraseados del libro; soluciones verificadas contra el
// solucionario del usuario (numeración de la 2.ª ed.: 4.52, 4.55 y 4.61) y
// recomprobadas por cálculo directo. Los dos primeros necesitan el repaso
// exprés de espín (§4.4). Texto pedagógico original.

import type { Tarea5Problem } from './types'

export const PART_B_PROBLEMS: Tarea5Problem[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 4.46 · La matriz S_x para espín 3/2
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't5-4',
    order: 4,
    number: '4.46',
    title: 'La matriz S_x para una partícula de espín 3/2',
    tagline: 'Los operadores de escalera construyen la matriz 4×4 sin tocar un autovector, y la ecuación característica μ⁴ − 10μ² + 9 = 0 entrega el espectro completo.',
    difficulty: 2,
    bookPage: 172,
    solutionManual: { problemNumber: '4.52', page: 122 },
    needsSpin: true,
    topics: ['espín', 'matrices', 'operadores de escalera', 'autovalores'],

    statement: [
      'Encuentra la matriz que representa $S_x$ para una partícula de **espín 3/2**, trabajando en la base de autoestados de $S_z$ (la base $\\{|\\tfrac{3}{2},\\tfrac{3}{2}\\rangle,\\ |\\tfrac{3}{2},\\tfrac{1}{2}\\rangle,\\ |\\tfrac{3}{2},-\\tfrac{1}{2}\\rangle,\\ |\\tfrac{3}{2},-\\tfrac{3}{2}\\rangle\\}$, en ese orden).',
      'Resuelve la **ecuación característica** para determinar los autovalores de $S_x$.',
    ],

    vignette: 'Si aún no has visto el espín en clase, este problema es tu bautismo de fuego — y es mejor de lo que parece: **no pide autovectores**, solo la matriz y sus autovalores. La táctica estándar: $S_x = (S_+ + S_-)/2$, y los operadores de escalera actúan sobre la base de $S_z$ con la fórmula que ya conoces de $L_\\pm$ (misma álgebra, letra distinta). La sorpresa final es hermosa: los autovalores de $S_x$ son $\\{\\frac{3}{2}\\hbar, \\frac{1}{2}\\hbar, -\\frac{1}{2}\\hbar, -\\frac{3}{2}\\hbar\\}$ — **exactamente los mismos que los de $S_z$**. Tenía que ser así: una rotación lleva el eje $z$ al eje $x$, y los espectros no se enteran de rotaciones. El espín 3/2 no es un capricho: los bariones $\\Delta$ (como el $\\Delta^{++}$) lo tienen.',

    derivation: {
      intro: 'Cuatro movimientos: montar la base, activar la escalera, ensamblar S_x, resolver el determinante. Intenta cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Monta la base de S_z',
          text: 'Para $s = \\frac{3}{2}$ hay $2s+1 = 4$ estados, $m = \\frac{3}{2}, \\frac{1}{2}, -\\frac{1}{2}, -\\frac{3}{2}$. Como vectores columna (en ese orden):\n$$\\left|\\tfrac{3}{2},\\tfrac{3}{2}\\right\\rangle = \\begin{pmatrix}1\\\\0\\\\0\\\\0\\end{pmatrix},\\quad \\left|\\tfrac{3}{2},\\tfrac{1}{2}\\right\\rangle = \\begin{pmatrix}0\\\\1\\\\0\\\\0\\end{pmatrix},\\quad \\left|\\tfrac{3}{2},-\\tfrac{1}{2}\\right\\rangle = \\begin{pmatrix}0\\\\0\\\\1\\\\0\\end{pmatrix},\\quad \\left|\\tfrac{3}{2},-\\tfrac{3}{2}\\right\\rangle = \\begin{pmatrix}0\\\\0\\\\0\\\\1\\end{pmatrix}.$$\nEn esta base $S_z = \\frac{\\hbar}{2}\\,\\mathrm{diag}(3, 1, -1, -3)$ — diagonal, gratis.',
        },
        {
          title: 'El puente hacia S_x: la escalera',
          text: '$S_x$ no es diagonal en la base de $S_z$; el camino práctico es\n$$S_\\pm = S_x \\pm i S_y \\quad\\Longleftrightarrow\\quad S_x = \\frac{1}{2}(S_+ + S_-).$$\nLos operadores de escalera **sí saben** actuar sobre $|s\\,m\\rangle$ — con la misma fórmula del momento angular orbital.',
        },
        {
          title: 'La fórmula de la escalera, con s = 3/2',
          text: '$$S_\\pm\\,|s\\,m\\rangle = \\hbar\\sqrt{s(s+1) - m(m\\pm 1)}\\;\\,|s, m\\pm 1\\rangle.$$Con $s = \\frac{3}{2}$: $s(s+1) = \\frac{15}{4}$. Calcula los tres saltos de $S_+$ (el cuarto es cero: el tope de la escalera).',
        },
        {
          title: 'Los tres saltos exactos',
          text: '$$S_+\\left|\\tfrac{3}{2},\\tfrac{1}{2}\\right\\rangle = \\hbar\\sqrt{\\tfrac{15}{4}-\\tfrac{3}{4}}\\left|\\tfrac{3}{2},\\tfrac{3}{2}\\right\\rangle = \\sqrt{3}\\,\\hbar\\left|\\tfrac{3}{2},\\tfrac{3}{2}\\right\\rangle,$$\n$$S_+\\left|\\tfrac{3}{2},-\\tfrac{1}{2}\\right\\rangle = \\hbar\\sqrt{\\tfrac{15}{4}+\\tfrac{1}{4}}\\left|\\tfrac{3}{2},\\tfrac{1}{2}\\right\\rangle = 2\\hbar\\left|\\tfrac{3}{2},\\tfrac{1}{2}\\right\\rangle,$$\n$$S_+\\left|\\tfrac{3}{2},-\\tfrac{3}{2}\\right\\rangle = \\sqrt{3}\\,\\hbar\\left|\\tfrac{3}{2},-\\tfrac{1}{2}\\right\\rangle, \\qquad S_+\\left|\\tfrac{3}{2},\\tfrac{3}{2}\\right\\rangle = 0.$$\nObserva la simetría $\\sqrt{3}, 2, \\sqrt{3}$: subir desde el fondo cuesta lo mismo que llegar al tope.',
        },
        {
          title: 'Ensambia S₊ y S₋ como matrices',
          text: 'Cada salto de $S_+$ es un elemento de matriz: $\\langle\\tfrac{3}{2},\\tfrac{3}{2}|S_+|\\tfrac{3}{2},\\tfrac{1}{2}\\rangle = \\sqrt{3}\\hbar$ va a la fila 1, columna 2. Resultado (diagonal superior):\n$$S_+ = \\hbar\\begin{pmatrix}0 & \\sqrt{3} & 0 & 0\\\\ 0 & 0 & 2 & 0\\\\ 0 & 0 & 0 & \\sqrt{3}\\\\ 0 & 0 & 0 & 0\\end{pmatrix}, \\qquad S_- = S_+^{\\dagger} \\;\\text{(diagonal inferior)}.$$\\nOjo: el factor que acompaña a la matriz de saltos es $\\hbar$ (entero), **no** $\\frac{\\hbar}{2}$ — el $\\frac{1}{2}$ de $S_x = (S_+ + S_-)/2$ aparece solo al final, al promediar.',
        },
        {
          title: 'Suma y obtén S_x',
          text: '$$S_x = \\frac{S_+ + S_-}{2} = \\frac{\\hbar}{2}\\begin{pmatrix}0 & \\sqrt{3} & 0 & 0\\\\ \\sqrt{3} & 0 & 2 & 0\\\\ 0 & 2 & 0 & \\sqrt{3}\\\\ 0 & 0 & \\sqrt{3} & 0\\end{pmatrix}.$$Es real y simétrica, como corresponde a un observable. **Esta es la respuesta de la primera mitad.**',
        },
        {
          title: 'La ecuación característica',
          text: 'Con $S_x = \\frac{\\hbar}{2}A$ y $A$ la matriz de $\\sqrt{3}$-es y $2$-es, busca $\\det(A - \\mu I) = 0$. Expandiendo (por la primera fila, o con el truco de bloques):\n$$\\det(A-\\mu I) = \\mu^{4} - 10\\mu^{2} + 9 = (\\mu^{2}-9)(\\mu^{2}-1) = 0.$$',
        },
        {
          title: 'Los autovalores de S_x',
          text: 'De $(\\mu^2-9)(\\mu^2-1) = 0$: $\\mu = \\pm 3, \\pm 1$, y por tanto\n$$\\lambda = \\frac{\\hbar}{2}\\mu \\;\\Longrightarrow\\; \\boxed{\\;\\tfrac{3}{2}\\hbar,\\ \\tfrac{1}{2}\\hbar,\\ -\\tfrac{1}{2}\\hbar,\\ -\\tfrac{3}{2}\\hbar\\;}$$\nIdéntico espectro que $S_z$ — como exigía la física (rotaciones).',
        },
        {
          title: 'Dos chequeos baratos',
          text: '(1) Traza: $\\mathrm{tr}(S_x) = 0$ ✓ (suma de autovalores $\\frac{3}{2}-\\frac{1}{2}-\\frac{1}{2}+\\ldots = 0$ ✓ — una matriz de traza cero con autovalores simétricos). (2) $\\mathrm{tr}(S_x^2)$: con la matriz, $\\left(\\frac{\\hbar}{2}\\right)^2\\cdot 2(3+4) = 5\\hbar^2$; con los autovalores, $\\frac{\\hbar^2}{4}(9+9+1+1) = 5\\hbar^2$ ✓ — y $\\mathrm{tr}(S_z^2) = 5\\hbar^2$ también: **la norma del espín no depende del eje** ($|\\vec S| = \\sqrt{s(s+1)}\\,\\hbar$).',
        },
      ],
    },

    keyResults: [
      { label: 'Escalera de espín', latex: 'S_{\\pm}|s\\,m\\rangle = \\hbar\\sqrt{s(s+1)-m(m\\pm1)}\\;|s, m\\pm1\\rangle', note: 'La misma fórmula de L± — el espín comparte toda el álgebra.' },
      { label: 'La matriz S_x (s = 3/2)', latex: 'S_x = \\frac{\\hbar}{2}\\begin{pmatrix}0 & \\sqrt{3} & 0 & 0\\\\ \\sqrt{3} & 0 & 2 & 0\\\\ 0 & 2 & 0 & \\sqrt{3}\\\\ 0 & 0 & \\sqrt{3} & 0\\end{pmatrix}', note: 'Real y simétrica; construida sin tocar autovectores.' },
      { label: 'Ecuación característica', latex: '\\mu^{4} - 10\\mu^{2} + 9 = (\\mu^{2}-9)(\\mu^{2}-1) = 0,\\qquad \\mu = \\frac{2\\lambda}{\\hbar}', note: 'Cociente de la forma λ⁴ − 10λ² + 9 = 0 con λ en unidades de ħ/2.' },
      { label: 'Autovalores de S_x', latex: '\\lambda = \\pm\\frac{3}{2}\\hbar,\\ \\pm\\frac{1}{2}\\hbar', note: 'El mismo espectro que S_z: rotaciones no cambian espectros.' },
      { label: 'Norma del espín', latex: '\\mathrm{tr}(S_x^2) = \\mathrm{tr}(S_z^2) = 5\\hbar^{2} = s(s+1)\\hbar^{2}\\cdot\\frac{2s+1}{2s+1}', note: 'S² = s(s+1)ħ² = 15ħ²/4: el módulo es el mismo mirado desde cualquier eje.' },
    ],

    hints: [
      {
        id: 'p46-1',
        kind: 'reconocimiento',
        title: 'Qué significa «base de autoestados de S_z»',
        text: 'Para espín $s$, el espacio de estados esférico de espín tiene **dimensión $2s+1$**: aquí $4$. La base natural etiqueta $|s\\,m\\rangle$ con $m$ descendente. «Representar $S_x$ en esa base» = calcular los 16 elementos de matriz $\\langle s m\'|S_x|s m\\rangle$ — y la escalera los produce de cuatro en cuatro sin resolver nada.',
        application: {
          intro: 'El vocabulario mínimo de espín para este problema:',
          steps: [
            { title: 'Los números que fijan todo', text: '$s = \\frac{3}{2}$ fijo (partícula dada): $S^2 = s(s+1)\\hbar^2 = \\frac{15}{4}\\hbar^2$ **siempre**. $m = -s, \\dots, s$: cuatro valores → base de 4 vectores.' },
            { title: 'S_z es la base misma', text: 'Por construcción, $S_z|s\\,m\\rangle = m\\hbar|s\\,m\\rangle$: diagonal con $\\frac{3}{2}\\hbar, \\frac{1}{2}\\hbar, -\\frac{1}{2}\\hbar, -\\frac{3}{2}\\hbar$. No hay que calcular nada.' },
            { title: 'S_x NO es diagonal aquí', text: '$S_x$ mezcla estados de $m$ distinto (piensa en $\\sigma_x$: intercambia arriba y abajo). La pregunta es *cómo* mezcla → escalera.' },
            { title: 'Por qué NO autovectores', text: 'El problema solo pide la matriz y los autovalores: puedes evitar completamente resolver $(S_x - \\lambda I)v = 0$ para $v$.' },
          ],
        },
      },
      {
        id: 'p46-2',
        kind: 'planteamiento',
        title: 'La táctica: S_x = (S₊ + S₋)/2',
        text: 'El puente universal entre «quiero $S_x$» y «sé actuar con escaleras»:\n$$S_\\pm = S_x \\pm iS_y \\quad\\Rightarrow\\quad S_x = \\tfrac{1}{2}(S_+ + S_-),\\quad S_y = \\frac{1}{2i}(S_+ - S_-).$$\nLos escalones $S_\\pm|sm\\rangle \\propto |s, m\\pm1\\rangle$ pueblan las diagonales adyacentes de la matriz; sumar $S_+$ y $S_-$ (y dividir por 2) da $S_x$ directa.',
        application: {
          intro: 'La estrategia en tres líneas:',
          steps: [
            { title: 'Calcula los saltos de S₊', text: 'Aplica la fórmula de la escalera a los tres estados que pueden subir: $m = \\frac{1}{2}, -\\frac{1}{2}, -\\frac{3}{2}$. (Desde $m = \\frac{3}{2}$, $S_+$ da cero: tope.)' },
            { title: 'Convierte saltos en elementos de matriz', text: 'Cada $S_+|m\\rangle = c|m+1\\rangle$ escribe $c$ en la fila de $|m+1\\rangle$, columna de $|m\\rangle$ — diagonal **superior**.' },
            { title: 'Cierra con S₋ y la suma', text: '$S_-$ es la transpuesta (coeficientes reales), y $S_x = (S_+ + S_-)/2$. El factor $\\frac{\\hbar}{2}$ global se coloca una sola vez al final.' },
          ],
        },
      },
      {
        id: 'p46-3',
        kind: 'tecnica',
        title: 'La fórmula de la escalera, aplicada sin errores',
        text: 'Con $s = \\frac{3}{2}$: los radicandos son $\\frac{15}{4} - m(m+1)$ para $S_+$. Hazlos **exactos**:\n- desde $m=\\frac{1}{2}$: $\\frac{15}{4} - \\frac{3}{4} = 3$ → coeficiente $\\sqrt{3}\\hbar$;\n- desde $m=-\\frac{1}{2}$: $\\frac{15}{4} + \\frac{1}{4} = 4$ → coeficiente $2\\hbar$;\n- desde $m=-\\frac{3}{2}$: $\\frac{15}{4} - \\frac{3}{4} = 3$ → $\\sqrt{3}\\hbar$.',
        application: {
          intro: 'La tabla de saltos completa (para copiar a la tarea):',
          steps: [
            { title: 'S₊ sube', text: '$S_+|\\frac{3}{2},\\frac{1}{2}\\rangle = \\sqrt{3}\\hbar|\\frac{3}{2},\\frac{3}{2}\\rangle$; $S_+|\\frac{3}{2},-\\frac{1}{2}\\rangle = 2\\hbar|\\frac{3}{2},\\frac{1}{2}\\rangle$; $S_+|\\frac{3}{2},-\\frac{3}{2}\\rangle = \\sqrt{3}\\hbar|\\frac{3}{2},-\\frac{1}{2}\\rangle$; $S_+|\\frac{3}{2},\\frac{3}{2}\\rangle = 0$.' },
            { title: 'S₋ baja (transpuesto)', text: '$S_-|\\frac{3}{2},\\frac{3}{2}\\rangle = \\sqrt{3}\\hbar|\\frac{3}{2},\\frac{1}{2}\\rangle$; etc. — mismos coeficientes, dirección opuesta.' },
            { title: 'La simetría √3, 2, √3', text: 'No es casual: $S_+S_-|sm\\rangle = \\hbar^2[s(s+1)-m(m-1)]|sm\\rangle$ fija «longitudes de escalón» simétricas alrededor del centro. Bello y útil para auto-chequeo.' },
          ],
        },
      },
      {
        id: 'p46-4',
        kind: 'tecnica',
        title: 'El determinante 4×4 sin dolor',
        text: 'Con $A - \\mu I$ tridiagonal (solo diagonales adyacentes no nulas), expande **por la primera fila**: quedan dos menores de 3×3 tridiagonales que se expanden igual. El resultado se factoriza perfecto:\n$$\\mu^4 - 10\\mu^2 + 9 = (\\mu^2-9)(\\mu^2-1).$$Y puedes **predecir** el polinomio antes de expandirlo: para una matriz simétrica de traza cero, $\\det(A - \\mu I) = \\mu^4 - \\frac{1}{2}\\mathrm{tr}(A^2)\\,\\mu^2 + \\det A$. Aquí $\\mathrm{tr}(A^2) = 20$ (cuadrados de TODAS las entradas: $3+3+4+4+3+3$) da el coeficiente 10, y $\\det A = 9$ (producto $(3)(-3)(1)(-1)$) da el término independiente.',
        application: {
          intro: 'Dos caminos al mismo polinomio:',
          steps: [
            { title: 'Camino 1: expansión directa', text: 'Cofactor sobre la fila 1: $\\det(A-\\mu I) = -\\mu\\det(3\\times3) - \\sqrt{3}\\det(\\text{menor con } \\sqrt{3})$; cada 3×3 tridiagonal se expande de nuevo. Reúne: $\\mu^4 - 10\\mu^2 + 9$.' },
            { title: 'Camino 2: atajos de matriz', text: 'Para matrices simétricas de traza cero: $\\det(A - \\mu I) = \\mu^4 - \\frac{1}{2}\\mathrm{tr}(A^2)\\,\\mu^2 + \\det A$. Con $A$ de entradas $\\sqrt{3}, 2, \\sqrt{3}$ en ambas diagonales: $\\mathrm{tr}(A^2) = 2(3+4+3) = 20$ → coeficiente $\\frac{20}{2} = 10$ ✓, y $\\det A = (3)(-3)(1)(-1) = 9$ ✓ (producto de autovalores).' },
            { title: 'Sanidad del factor 10', text: 'Si tu polinomio no tiene el 10, revisa si olvidaste algún cuadrado de escalón: $\\mathrm{tr}(A^2)$ suma los cuadrados de TODAS las entradas ($3+3+4+4+3+3 = 20$).' },
          ],
        },
      },
      {
        id: 'p46-5',
        kind: 'verificacion',
        title: 'El espectro tenía que salir simétrico',
        text: 'Antes de expandir el determinante puedes apostar: los autovalores de $S_x$ para $s=\\frac{3}{2}$ **deben** ser $\\{\\pm\\frac{3}{2}\\hbar, \\pm\\frac{1}{2}\\hbar\\}$ — los mismos de $S_z$. Razón física: existe una rotación que lleva $\\hat z$ a $\\hat x$, y $S_x = R S_z R^{-1}$: matrices semejantes → mismo espectro. Si tu polinomio diera otra cosa, hay un error de matriz, no una «nueva física».',
        application: {
          intro: 'Chequeos espectrales en 30 segundos:',
          steps: [
            { title: 'Suma (traza)', text: '$\\frac{3}{2} - \\frac{1}{2} - \\frac{1}{2} - \\frac{3}{2} = 0$ ✓ = traza de tu matriz.' },
            { title: 'Suma de cuadrados', text: '$\\frac{\\hbar^2}{4}(9+9+1+1) = 5\\hbar^2$ ✓ = $\\mathrm{tr}(S_x^2)$ calculado de la matriz. (También $= \\mathrm{tr}(S_z^2)$: norma de $\\vec S$ independiente del eje.)' },
            { title: 'Máximo y mínimo', text: 'El autovalor más alto de CUALQUIER componente es $s\\hbar = \\frac{3}{2}\\hbar$: no podría aparecer $2\\hbar$ — el espín total es $\\sqrt{15}/2\\hbar$ pero ninguna proyección supera $\\frac{3}{2}\\hbar$.' },
          ],
        },
      },
      {
        id: 'p46-6',
        kind: 'interpretacion',
        title: 'La anatomía del espín: escalones y módulo',
        text: 'La escalera $\\sqrt{3}\\hbar, 2\\hbar, \\sqrt{3}\\hbar$ no es decoración: los escalones **largos** en el centro y cortos en los extremos compensan exactamente para que $|\\vec S| = \\sqrt{s(s+1)}\\hbar$ sea constante. Si todos los escalones midieran igual, $S_x^2 + S_z^2$ no podría dar $\\frac{15}{4}\\hbar^2$ para todo estado. La escalera es la firma geométrica del cono de espín.',
        application: {
          intro: 'La lectura geométrica:',
          steps: [
            { title: 'El cono de espín', text: 'Para $m = \\frac{3}{2}$ (tope), $S_z$ es máximo pero $S_x, S_y$ fluctúan: $\\langle S_x^2\\rangle + \\langle S_y^2\\rangle = \\frac{15}{4}\\hbar^2 - \\frac{9}{4}\\hbar^2 = \\frac{3}{2}\\hbar^2$ — el estado «apunta» en promedio según $z$ pero con transversal no nula.' },
            { title: 'Por qué el escalón central es 2ħ', text: 'Desde el centro, subir o bajar es «fácil»: los estados $m = \\pm\\frac{1}{2}$ tienen la mayor incertidumbre transversal → escalones máximos. En los polos, el estado está «alineado»: escalones mínimos.' },
            { title: 'Frase de oral', text: '«Los coeficientes de la escalera codifican la geometría del cono de espín: módulo fijo $\\sqrt{s(s+1)}\\hbar$, proyección $m\\hbar$, transversal repartida.»' },
          ],
        },
      },
      {
        id: 'p46-7',
        kind: 'tecnica',
        title: '¿Y S_y? (la pregunta del millón)',
        text: 'Con la misma maquinaria: $S_y = \\frac{1}{2i}(S_+ - S_-)$ — mismos módulos de entradas, pero **imaginarios antisimétricos**: $\\frac{\\hbar}{2}\\begin{pmatrix}0 & -i\\sqrt{3} & 0 & 0\\\\ i\\sqrt{3} & 0 & -2i & 0\\\\ 0 & 2i & 0 & -i\\sqrt{3}\\\\ 0 & 0 & i\\sqrt{3} & 0\\end{pmatrix}$. Hermitiana (no simétrica), mismo espectro $\\{\\pm\\frac{3}{2}\\hbar, \\pm\\frac{1}{2}\\hbar\\}$.',
        application: {
          intro: 'Construcción de S_y en dos movimientos:',
          steps: [
            { title: 'Resta con 1/2i', text: '$S_y = \\frac{S_+ - S_-}{2i}$: el elemento $(S_+)_{ij}$ va con $+\\frac{1}{2i}$ y el $(S_-)_{ij}$ con $-\\frac{1}{2i}$ — como $\\frac{1}{i} = -i$, la diagonal superior sale $-i\\times$(coeficiente).' },
            { title: 'Verifica hermiticidad', text: '$(S_y)_{ji} = (S_y)_{ij}^*$: entrada $(1,2) = -i\\frac{\\sqrt{3}\\hbar}{2}$ y $(2,1) = +i\\frac{\\sqrt{3}\\hbar}{2}$ ✓ — conjugadas.' },
            { title: 'Mismo espectro, distinta base de autovectores', text: 'El determinante es idéntico (las $i$ se cancelan en pares): $\\mu^4 - 10\\mu^2 + 9$. Tres ejes, tres matrices, un solo espectro — la lección del problema.' },
          ],
        },
      },
      {
        id: 'p46-8',
        kind: 'interpretacion',
        title: '¿Espín 3/2? Existe en la naturaleza',
        text: 'El electrón es $\\frac{1}{2}$ (2 componentes), pero el espín es un número cuántico como cualquier otro: $0, \\frac{1}{2}, 1, \\frac{3}{2}, \\dots$ según la partícula. El espín $\\frac{3}{2}$ lo tienen los bariones $\\Delta$ (uuu, udd… excitaciones del protón) y los gravitinos teóricos. Para $s = \\frac{3}{2}$ el espacio de espín tiene 4 dimensiones: **exactamente** la matriz que acabas de construir describe a un $\\Delta^{++}$ en reposo.',
        application: {
          intro: 'El mapa de dimensiones:',
          steps: [
            { title: 's = 1/2 (electrón, protón, quarks)', text: '2 componentes — matrices de Pauli: $S_i = \\frac{\\hbar}{2}\\sigma_i$. El caso que dominas primero.' },
            { title: 's = 1 (fotón · W, Z)', text: '3 componentes — matrices 3×3; el fotón masivo sería este, aunque el real es un caso especial por su masa nula.' },
            { title: 's = 3/2 (bariones Δ)', text: '4 componentes — tu matriz de hoy. El patrón «dimensión $2s+1$, escalera simétrica» continúa para siempre.' },
          ],
        },
      },
      {
        id: 'p46-9',
        kind: 'verificacion',
        title: 'Generaliza: el método funciona para cualquier s',
        text: 'Pregunta probable de examen: «¿cómo harías $s = 1$?» Respuesta en una frase: misma escalera con $s = 1$, matriz 3×3 con escalones $\\sqrt{2}\\hbar, \\sqrt{2}\\hbar$, ecuación característica $\\mu^3 - \\mu = 0$ → autovalores $\\{\\hbar, 0, -\\hbar\\}$ — otra vez el espectro de $S_z$. El método es **universal**: solo cambia el tamaño y los escalones.',
        application: {
          intro: 'Haz el s = 1 mentalmente para fijar el método:',
          steps: [
            { title: 'Base', text: '3 estados: $m = 1, 0, -1$. $S_z = \\hbar\\,\\mathrm{diag}(1, 0, -1)$.' },
            { title: 'Escalera', text: '$S_\\pm|1\\,m\\rangle = \\hbar\\sqrt{2 - m(m\\pm1)}|1, m\\pm1\\rangle$: saltos $\\sqrt{2}\\hbar$ desde $m=0$ (en ambas direcciones) y cero desde los polos.' },
            { title: 'S_x y espectro', text: '$S_x = \\frac{\\hbar}{\\sqrt{2}}\\begin{pmatrix}0&1&0\\\\1&0&1\\\\0&1&0\\end{pmatrix}$; $\\det \\propto \\mu(\\mu^2-1)$ → $\\lambda = \\{\\hbar, 0, -\\hbar\\}$ ✓.' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: '$$S_x = \\frac{\\hbar}{2}\\begin{pmatrix}0 & \\sqrt{3} & 0 & 0\\\\ \\sqrt{3} & 0 & 2 & 0\\\\ 0 & 2 & 0 & \\sqrt{3}\\\\ 0 & 0 & \\sqrt{3} & 0\\end{pmatrix}$$\nEcuación característica (con $\\mu = 2\\lambda/\\hbar$): $\\mu^4 - 10\\mu^2 + 9 = 0$ → $\\mu = \\pm3, \\pm1$, es decir\n$$\\lambda = \\left\\{\\tfrac{3}{2}\\hbar,\\ \\tfrac{1}{2}\\hbar,\\ -\\tfrac{1}{2}\\hbar,\\ -\\tfrac{3}{2}\\hbar\\right\\}$$',
      note: 'Solucionario (2.ª ed.): problema 4.52, p. ≈ 122. Mismo espectro que S_z — como debe ser (rotaciones).',
    },

    examQuestions: [
      { id: 'eq46-1', q: 'Escribe la matriz $S_x$ para $s=\\frac{3}{2}$ y señala de dónde sale cada entrada.', hintIndex: 2 },
      { id: 'eq46-2', q: '¿Cómo construirías $S_y$ con la misma información? ¿Es simétrica como $S_x$?', hintIndex: 6 },
      { id: 'eq46-3', q: '¿Por qué los autovalores de $S_x$ coinciden con los de $S_z$? ¿Es casualidad?', hintIndex: 4 },
      { id: 'eq46-4', q: 'Verifica que $\\mathrm{tr}(S_x^2) = 5\\hbar^2$ de dos maneras (matriz y autovalores) e interpreta el resultado.', hintIndex: 4 },
      { id: 'eq46-5', q: 'Repite el método completo para $s = 1$: matriz, escalones y espectro.', hintIndex: 8 },
    ],

    commonMistakes: [
      'Olvidar el factor global $\\frac{\\hbar}{2}$ (o el $\\hbar$ de la escalera): la matriz «numérica» sin unidades pierde la mitad de los puntos.',
      'Colocar $S_+$ en la diagonal **inferior**: $S_+$ sube $m$, y como las filas van de $m$ alto a $m$ bajo, sus elementos viven en la diagonal superior. Revisa la dirección con un solo salto antes de escribir las cuatro.',
      'Esperar autovalores «nuevos»: el espectro de cualquier componente es $\\{-s\\hbar, \\dots, s\\hbar\\}$. Si sale algo distinto, la matriz está mal — no «descubriste» nada.',
      'Errores de signo al expandir el determinante 4×4: hazlo por la primera fila y verifica con $\\frac{1}{2}\\mathrm{tr}(A^2) = 10$ y $\\det A = 9$.',
      'Olvidar que $S_+|\\frac{3}{2},\\frac{3}{2}\\rangle = 0$: el tope de la escalera aniquila el estado — la primera fila no tiene por qué llena.',
    ],

    ch4Prerequisites: ['ch4-44', 'ch4-43'],
    ch2Connections: [
      { sectionId: '2.3', note: 'La escalera $a, a^\\dagger$ del oscilador es la prima algebraica de $S_\\pm$: mismas estructuras de conmutadores, distintos coeficientes.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4.48 · El estado combinado espín–órbita
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't5-5',
    order: 5,
    number: '4.48',
    title: 'El estado combinado de espín y posición',
    tagline: 'Un electrón en Ψ = (1/√3)·R₂₁[Y₁⁰χ₊ + √2·Y₁¹χ₋]: ocho mediciones que enseñan quién actúa sobre qué factor del estado.',
    difficulty: 3,
    bookPage: 172,
    solutionManual: { problemNumber: '4.55', page: 125 },
    needsSpin: true,
    topics: ['espín', 'suma de momentos', 'Clebsch-Gordan', 'probabilidades', 'hidrógeno'],

    statement: [
      'El electrón de un átomo de hidrógeno ocupa el estado combinado de espín y posición',
      '$$\\Psi = \\frac{1}{\\sqrt{3}}\\,R_{21}(r)\\left[\\;Y_1^{0}(\\theta,\\phi)\\,\\chi_+ \\;+\\; \\sqrt{2}\\,Y_1^{1}(\\theta,\\phi)\\,\\chi_-\\;\\right].$$',
      '**(a)** Si midieras el momento angular orbital al cuadrado ($L^2$), ¿qué valores podrías obtener y con qué probabilidad cada uno?',
      '**(b)** Lo mismo para la componente $z$ del momento angular orbital ($L_z$).',
      '**(c)** Lo mismo para el momento angular de espín al cuadrado ($S^2$).',
      '**(d)** Lo mismo para la componente $z$ del espín ($S_z$).',
      'Sea $\\vec J = \\vec L + \\vec S$ el momento angular total.',
      '**(e)** Si midieras $J^2$, ¿qué valores podrías obtener y con qué probabilidad?',
      '**(f)** Lo mismo para $J_z$.',
      '**(g)** Si midieras la posición de la partícula, ¿cuál es la densidad de probabilidad de encontrarla en $r, \\theta, \\phi$?',
      '**(h)** Si midieras **a la vez** la componente $z$ del espín y la distancia al origen (observables compatibles), ¿cuál es la densidad de probabilidad de encontrar la partícula con espín hacia arriba y a distancia $r$ del origen?',
    ],

    vignette: 'El problema más completo de la tarea y el mejor regalo si aún no dominas el espín: te obliga a pensar en el estado como $\\text{(espacial)} \\otimes \\text{(espinorio)}$ y a preguntarte, para cada observable, **sobre qué factor actúa**. Los apartados (a)–(d) son lectura directa (con los pesos $\\frac{1}{3}$ y $\\frac{2}{3}$ del estado); el corazón del problema es (e): para medir $J^2$ hay que **reorganizar la base** con los coeficientes de Clebsch-Gordan de $1 \\otimes \\frac{1}{2}$, y la respuesta $J^2 = \\frac{15}{4}\\hbar^2$ (prob. $\\frac{8}{9}$) o $\\frac{3}{4}\\hbar^2$ (prob. $\\frac{1}{9}$) sale de un álgebra de dos líneas. Sorpresa final: la densidad de posición (g) resulta **isótropa** — un accidente aritmético del $3$ y el $2$ que vale la pena explicar.',

    derivation: {
      intro: 'Ocho apartados, una sola disciplina: identifica el factor sobre el que actúa cada operador. Intenta cada paso antes de revelarlo.',
      steps: [
        {
          title: 'Lee el estado: dos términos, ambos n = 2, l = 1',
          text: 'Cada término es $\\psi_{nlm}\\otimes\\chi$: $R_{21}Y_1^0$ es $\\psi_{210}$ (con espín arriba) y $R_{21}Y_1^1$ es $\\psi_{211}$ (con espín abajo). El $\\frac{1}{\\sqrt{3}}$ normaliza: los pesos son $|\\frac{1}{\\sqrt{3}}|^2 = \\frac{1}{3}$ y $|\\frac{\\sqrt{2}}{\\sqrt{3}}|^2 = \\frac{2}{3}$. Anótalo: **todo el problema usa estos dos números**.',
        },
        {
          title: '(a) L²: actúa solo sobre los Y — y ambos tienen l = 1',
          text: '$L^2$ no toca el espinor. $L^2Y_1^0 = 2\\hbar^2Y_1^0$ y $L^2Y_1^1 = 2\\hbar^2Y_1^1$: **el mismo autovalor en los dos términos**. Cualquiera que sea el resultado de la «moneda», sale $l(l+1)\\hbar^2 = 2\\hbar^2$:\n$$L^2 = 2\\hbar^2 \\;\\text{con probabilidad } 1.$$',
        },
        {
          title: '(b) L_z: dos autovalores, los pesos del estado',
          text: '$L_zY_1^0 = 0$ (m = 0) y $L_zY_1^1 = \\hbar$ (m = 1). El primer término llega con peso $\\frac{1}{3}$, el segundo con $\\frac{2}{3}$:\n$$L_z = 0 \\;(P = \\tfrac{1}{3}), \\qquad L_z = \\hbar \\;(P = \\tfrac{2}{3}).$$Suma de probabilidades: $\\frac{1}{3} + \\frac{2}{3} = 1$ ✓.',
        },
        {
          title: '(c) S²: para un electrón, siempre lo mismo',
          text: 'El espinor de un electrón siempre lleva $s = \\frac{1}{2}$: $S^2\\chi_\\pm = \\frac{3}{4}\\hbar^2\\chi_\\pm$ **para cualquier combinación**. No hay «mezcla de espines» aquí: la partícula es única.\n$$S^2 = \\tfrac{3}{4}\\hbar^2 \\;\\text{con probabilidad } 1.$$',
        },
        {
          title: '(d) S_z: los pesos, ahora en el espinor',
          text: '$S_z\\chi_+ = \\frac{\\hbar}{2}\\chi_+$ y $S_z\\chi_- = -\\frac{\\hbar}{2}\\chi_-$. El término con $\\chi_+$ pesa $\\frac{1}{3}$, el de $\\chi_-$ pesa $\\frac{2}{3}$:\n$$S_z = \\tfrac{\\hbar}{2}\\;(P=\\tfrac{1}{3}), \\qquad S_z = -\\tfrac{\\hbar}{2}\\;(P=\\tfrac{2}{3}).$$',
        },
        {
          title: '(e) J²: reorganiza la base con Clebsch-Gordan',
          text: 'Este es el paso estrella. $J^2$ **no** es diagonal en la base $|l\\,m\\rangle|\\text{espín}\\rangle$ — mezcla los términos. Reescribe cada producto con la tabla de $1\\otimes\\frac{1}{2}$:\n$$|1\\,0\\rangle\\left|\\tfrac{1}{2}\\,\\tfrac{1}{2}\\right\\rangle = \\sqrt{\\tfrac{2}{3}}\\left|\\tfrac{3}{2}\\,\\tfrac{1}{2}\\right\\rangle + \\sqrt{\\tfrac{1}{3}}\\left|\\tfrac{1}{2}\\,\\tfrac{1}{2}\\right\\rangle,$$\n$$|1\\,1\\rangle\\left|\\tfrac{1}{2},-\\tfrac{1}{2}\\right\\rangle = \\sqrt{\\tfrac{1}{3}}\\left|\\tfrac{3}{2}\\,\\tfrac{1}{2}\\right\\rangle - \\sqrt{\\tfrac{2}{3}}\\left|\\tfrac{1}{2}\\,\\tfrac{1}{2}\\right\\rangle.$$',
        },
        {
          title: '(e) Ensambia los coeficientes',
          text: 'Sustituye en $\\Psi$ (el $R_{21}$ no interfiere):\n$$\\Psi \\propto \\tfrac{1}{\\sqrt{3}}\\left[\\sqrt{\\tfrac{2}{3}} + \\sqrt{2}\\sqrt{\\tfrac{1}{3}}\\right]\\left|\\tfrac{3}{2},\\tfrac{1}{2}\\right\\rangle + \\tfrac{1}{\\sqrt{3}}\\left[\\sqrt{\\tfrac{1}{3}} - \\sqrt{2}\\sqrt{\\tfrac{2}{3}}\\right]\\left|\\tfrac{1}{2},\\tfrac{1}{2}\\right\\rangle$$\n$$= \\tfrac{2\\sqrt{2}}{3}\\left|\\tfrac{3}{2},\\tfrac{1}{2}\\right\\rangle - \\tfrac{1}{3}\\left|\\tfrac{1}{2},\\tfrac{1}{2}\\right\\rangle.$$\n(El primer paréntesis: $\\frac{\\sqrt{2}+\\sqrt{2}}{\\sqrt{3}} = \\frac{2\\sqrt{2}}{\\sqrt{3}}$, más el $\\frac{1}{\\sqrt{3}}$ global → $\\frac{2\\sqrt{2}}{3}$. El segundo: $\\frac{1-2}{3} = -\\frac{1}{3}$.)',
        },
        {
          title: '(e) Respuesta de J²',
          text: 'Con $\\left|\\frac{2\\sqrt{2}}{3}\\right|^2 = \\frac{8}{9}$ y $\\left|\\frac{1}{3}\\right|^2 = \\frac{1}{9}$ (suma $= 1$ ✓):\n$$J^2 = \\tfrac{15}{4}\\hbar^{2}\\ \\left(P = \\tfrac{8}{9}\\right), \\qquad J^2 = \\tfrac{3}{4}\\hbar^{2}\\ \\left(P = \\tfrac{1}{9}\\right),$$\ndonde $j(j+1)\\hbar^2$ con $j = \\frac{3}{2}$ y $j = \\frac{1}{2}$.',
        },
        {
          title: '(f) J_z: un solo valor posible',
          text: 'En cada término, $m_j = m_l + m_s$: el primero da $0 + \\frac{1}{2} = \\frac{1}{2}$, el segundo $1 - \\frac{1}{2} = \\frac{1}{2}$. **Coinciden**: $J_z = \\frac{\\hbar}{2}$ con probabilidad 1. (Coherente con (e): los dos estados $|\\frac{3}{2},\\frac{1}{2}\\rangle$ y $|\\frac{1}{2},\\frac{1}{2}\\rangle$ tienen $m_j = \\frac{1}{2}$.)',
        },
        {
          title: '(g) Densidad de posición: los términos cruzados mueren',
          text: '$|\\Psi|^2 = \\frac{1}{3}|R_{21}|^2\\left[|Y_1^0|^2|\\chi_+|^2 + Y_1^{0*}Y_1^1\\chi_+^{\\dagger}\\chi_- + Y_1^{1*}Y_1^0\\chi_-^{\\dagger}\\chi_+ + 2|Y_1^1|^2|\\chi_-|^2\\right]$.\nComo $\\chi_+^{\\dagger}\\chi_- = 0$ (¡espinores ortogonales!), los términos cruzados **desaparecen**:\n$$|\\Psi|^2 = \\tfrac{1}{3}|R_{21}|^2\\left[|Y_1^{0}|^2 + 2|Y_1^{1}|^2\\right].$$',
        },
        {
          title: '(g) La aritmética isótropa',
          text: 'Con $|Y_1^0|^2 = \\frac{3}{4\\pi}\\cos^2\\theta$ y $|Y_1^1|^2 = \\frac{3}{8\\pi}\\sin^2\\theta$:\n$$\\tfrac{1}{3}\\left[\\tfrac{3}{4\\pi}\\cos^2\\theta + 2\\cdot\\tfrac{3}{8\\pi}\\sin^2\\theta\\right] = \\tfrac{1}{3}\\cdot\\tfrac{3}{4\\pi}\\left(\\cos^2\\theta + \\sin^2\\theta\\right) = \\tfrac{1}{4\\pi}.$$\n¡El factor 2 de $|Y_1^1|^2$ compensa el 1/2 relativo de $|Y_1^0|^2$! Con $|R_{21}|^2 = \\frac{r^2e^{-r/a}}{24a^5}$:\n$$|\\Psi(\\vec r)|^2 = \\frac{r^{2}e^{-r/a}}{96\\pi\\,a^{5}} \\;\\text{— isótropa.}$$',
        },
        {
          title: '(h) Espín arriba ∧ radio r',
          text: 'La componente con $\\chi_+$ es $\\frac{1}{\\sqrt{3}}R_{21}Y_1^0\\chi_+$. Su densidad radial conjunta (respecto de $dr$, integrando ángulos):\n$$f(r) = \\int|\\Psi_{\\uparrow}|^2r^2\\,dr\\,d\\Omega = \\tfrac{1}{3}|R_{21}(r)|^2\\,r^{2}\\,dr \\;\\;\\Rightarrow\\;\\; f(r) = \\frac{r^{4}e^{-r/a}}{72\\,a^{5}},$$\nque integra $\\int_0^\\infty f\\,dr = \\frac{24a^5}{72a^5} = \\frac{1}{3}$ = $P(\\text{espín arriba})$ ✓. (El solucionario imprime $\\frac{1}{3}|R_{21}|^2 = \\frac{r^2e^{-r/a}}{72a^5}$ — la misma pieza **sin** el jacobiano $r^2$: si tu curso pide «densidad respecto de $dr$», usa la versión con $r^4$; ambas contienen la misma física.)',
        },
      ],
    },

    keyResults: [
      { label: '(a) L²', latex: 'L^{2} = 2\\hbar^{2} \\;(P = 1)', note: 'Ambos términos tienen l = 1: l(l+1)ħ².' },
      { label: '(b) L_z', latex: 'L_{z} = 0\\;(P=\\tfrac{1}{3}), \\quad L_{z} = \\hbar\\;(P=\\tfrac{2}{3})', note: 'Los pesos del estado, aplicados a m = 0 y m = 1.' },
      { label: '(c) S²', latex: 'S^{2} = \\tfrac{3}{4}\\hbar^{2} \\;(P = 1)', note: 'Electrón: s = 1/2 fijo, cualquier espinor.' },
      { label: '(d) S_z', latex: 'S_{z} = \\tfrac{\\hbar}{2}\\;(P=\\tfrac{1}{3}), \\quad S_{z} = -\\tfrac{\\hbar}{2}\\;(P=\\tfrac{2}{3})', note: 'Mismos pesos, ahora sobre χ±.' },
      { label: '(e) J²', latex: 'J^{2} = \\tfrac{15}{4}\\hbar^{2}\\;(P=\\tfrac{8}{9}), \\quad J^{2} = \\tfrac{3}{4}\\hbar^{2}\\;(P=\\tfrac{1}{9})', note: 'Tras reorganizar con CG de 1⊗½: Ψ = (2√2/3)|3/2,½⟩ − (1/3)|½,½⟩.' },
      { label: '(f) J_z', latex: 'J_{z} = \\tfrac{\\hbar}{2} \\;(P = 1)', note: 'm_l + m_s = ½ en ambos términos: un solo valor posible.' },
      { label: '(g) Densidad de posición', latex: '|\\Psi|^{2} = \\frac{r^{2}e^{-r/a}}{96\\pi a^{5}}', note: 'Isótropa por cancelación exacta de los pesos angulares.' },
      { label: '(h) Espín arriba + radio r', latex: 'f(r) = \\frac{1}{3}|R_{21}|^{2}\\,r^{2} = \\frac{r^{4}e^{-r/a}}{72\\,a^{5}}', note: 'Densidad conjunta (respecto de dr); integra a 1/3 = P(↑) ✓.' },
    ],

    hints: [
      {
        id: 'p48-1',
        kind: 'reconocimiento',
        title: 'Un estado con χ es un estado de dos pisos',
        text: 'La estructura $\\Psi = \\sum c_i\\,(\\text{función espacial})_i\\otimes(\\text{espinor})_i$ vive en el producto $\\text{espacial}\\otimes\\text{espín}$. Los operadores «de arriba» ($L^2, L_z$) solo ven el piso espacial; los «de abajo» ($S^2, S_z$) solo el espinorio; y $J$ es el único que **mezcla pisos**. Ese mapa mental resuelve (a)–(d) por inspección.',
        application: {
          intro: 'El mapa de quién-actúa-sobre-quién:',
          steps: [
            { title: 'Piso espacial', text: '$L^2$ y $L_z$ actúan sobre $Y_l^m$ y **dejan pasar** el espinor: $L_z(Y\\chi) = (L_zY)\\chi$.' },
            { title: 'Piso espinorio', text: '$S^2$ y $S_z$ actúan sobre $\\chi$ y dejan pasar la parte espacial: $S_z(Y\\chi) = Y(S_z\\chi)$.' },
            { title: 'El mezclador', text: '$J^2 = L^2 + S^2 + 2\\vec L\\cdot\\vec S$: el producto cruzado $\\vec L\\cdot\\vec S$ es quien conecta los términos → (e) exige reorganizar la base.' },
            { title: 'Los pesos primero', text: 'Antes de tocar operadores: escribe los pesos $|c_1|^2 = \\frac{1}{3}$ (término $Y_1^0\\chi_+$) y $|c_2|^2 = \\frac{2}{3}$ (término $Y_1^1\\chi_-$). Casi todo el problema son estos dos números.' },
          ],
        },
      },
      {
        id: 'p48-2',
        kind: 'planteamiento',
        title: 'Probabilidades = |coeficiente|², término a término',
        text: 'Cuando el observable es diagonal en los factores del estado (casos (a)–(d), (f)), la probabilidad de cada autovalor es la **suma de los pesos** de los términos compatibles con él. No hay interferencia entre términos con autovalores distintos; y entre términos con el MISMO autovalor, los pesos simplemente se suman.',
        application: {
          intro: 'La receta en los apartados directos:',
          steps: [
            { title: '(b), paso a paso', text: 'Término 1 ($Y_1^0$): $L_z = 0$, peso $\\frac{1}{3}$. Término 2 ($Y_1^1$): $L_z = \\hbar$, peso $\\frac{2}{3}$. Autovalores distintos → sin interferencia → $P(0) = \\frac{1}{3}$, $P(\\hbar) = \\frac{2}{3}$.' },
            { title: '(d), igual', text: 'Término 1 ($\\chi_+$): $S_z = \\frac{\\hbar}{2}$, peso $\\frac{1}{3}$. Término 2 ($\\chi_-$): $-\\frac{\\hbar}{2}$, peso $\\frac{2}{3}$.' },
            { title: 'Sanidad universal', text: 'Tras cada apartado: las probabilidades deben sumar 1. Es el chequeo más barato de toda la tarea.' },
          ],
        },
      },
      {
        id: 'p48-3',
        kind: 'tecnica',
        title: 'La mini-tabla de Clebsch-Gordan 1⊗½',
        text: 'Para (e) necesitas exactamente dos renglones de la tabla $1\\otimes\\frac{1}{2}$ (¡memorízalos!):\n$$|1\\,0\\rangle|\\tfrac{1}{2}\\,\\tfrac{1}{2}\\rangle = \\sqrt{\\tfrac{2}{3}}\\,|\\tfrac{3}{2}\\,\\tfrac{1}{2}\\rangle + \\sqrt{\\tfrac{1}{3}}\\,|\\tfrac{1}{2}\\,\\tfrac{1}{2}\\rangle,$$\n$$|1\\,1\\rangle|\\tfrac{1}{2},-\\tfrac{1}{2}\\rangle = \\sqrt{\\tfrac{1}{3}}\\,|\\tfrac{3}{2}\\,\\tfrac{1}{2}\\rangle - \\sqrt{\\tfrac{2}{3}}\\,|\\tfrac{1}{2}\\,\\tfrac{1}{2}\\rangle.$$\nEl patrón: $j$ puede ser $l \\pm \\frac{1}{2}$; los signos alternan para el $j$ menor.',
        application: {
          intro: 'Cómo usar la tabla en este estado:',
          steps: [
            { title: 'Identifica qué renglones necesitas', text: 'Tu estado tiene $|1\\,0\\rangle\\chi_+$ y $|1\\,1\\rangle\\chi_-$: exactamente los dos renglones de arriba (con $m_j = \\frac{1}{2}$ ambos).' },
            { title: 'Sustituye con los pesos', text: '$\\Psi \\propto \\frac{1}{\\sqrt{3}}(\\text{renglón 1}) + \\frac{\\sqrt{2}}{\\sqrt{3}}(\\text{renglón 2})$ — y agrupa por $|\\frac{3}{2},\\frac{1}{2}\\rangle$ y $|\\frac{1}{2},\\frac{1}{2}\\rangle$.' },
            { title: 'Simplifica antes de elevar al cuadrado', text: 'Coeficiente de $|\\frac{3}{2}\\rangle$: $\\frac{1}{\\sqrt{3}}\\frac{\\sqrt{2}}{\\sqrt{3}} + \\frac{\\sqrt{2}}{\\sqrt{3}}\\frac{1}{\\sqrt{3}} = \\frac{2\\sqrt{2}}{3}$. El de $|\\frac{1}{2}\\rangle$: $\\frac{1}{3} - \\frac{2}{3} = -\\frac{1}{3}$ (¡resta!).' },
            { title: 'Cuadra y listo', text: '$\\frac{8}{9}$ y $\\frac{1}{9}$ — las probabilidades de (e). Suman 1 ✓.' },
          ],
        },
      },
      {
        id: 'p48-4',
        kind: 'verificacion',
        title: '(e) y (f) deben contar la misma historia',
        text: 'Chequeo cruzado elegante: si $J^2$ puede dar $j = \\frac{3}{2}$ o $\\frac{1}{2}$, ambos con $m_j = \\frac{1}{2}$ (porque (f) dice que $J_z = \\frac{\\hbar}{2}$ siempre), entonces $J_z$ debe tener un único valor ✓ — y ningún estado $|j\\,m_j\\rangle$ con $m_j \\neq \\frac{1}{2}$ puede aparecer en la descomposición. Verifica que así fue: **consistencia entre apartados**.',
        application: {
          intro: 'Auditoría de consistencia:',
          steps: [
            { title: 'Suma de m siempre ½', text: 'Término 1: $m_l + m_s = 0 + \\frac{1}{2}$. Término 2: $1 - \\frac{1}{2} = \\frac{1}{2}$. El estado vive enteramente en el sector $m_j = \\frac{1}{2}$ — ni (e) ni (f) podrían salir de ahí.' },
            { title: 'Compatibilidad de operadores', text: '$[L_z, S_z] = 0$: se miden a la vez (por eso (h) es posible). Pero $[L^2, J^2] \\neq 0$: **no** existe estado simultáneo de $L^2$ y $J^2$ — por eso (e) exigió reorganizar la base.' },
            { title: 'Cierre numérico', text: 'P($j = \\frac{3}{2}$) + P($j = \\frac{1}{2}$) = $\\frac{8}{9} + \\frac{1}{9} = 1$ ✓ y ambas ramas tienen $m_j = \\frac{1}{2}$ ✓.' },
          ],
        },
      },
      {
        id: 'p48-5',
        kind: 'tecnica',
        title: '(g): los términos cruzados mueren solos',
          text: 'Al tomar $|\\Psi|^2$ aparecen productos cruzados $Y_1^{0*}Y_1^1\\,\\chi_+^\\dagger\\chi_-$: el «puente» entre un término de espín arriba y otro de espín abajo. Pero $\\chi_+^{\\dagger}\\chi_- = 0$ (¡ortogonalidad de espinores!): los términos cruzados **se anulan**. Queda $|\\Psi|^2 = \\frac{1}{3}|R_{21}|^2\\left(|Y_1^0|^2 + 2|Y_1^1|^2\\right)$ — y ahora la aritmética angular hace su magia.',
        application: {
          intro: 'La aritmética de (g), guiada:',
          steps: [
            { title: 'Escribe los módulos al cuadrado', text: '$|Y_1^0|^2 = \\frac{3}{4\\pi}\\cos^2\\theta$; $|Y_1^1|^2 = \\frac{3}{8\\pi}\\sin^2\\theta$ (el ½ relativo entre ambos es estructural: $|Y_l^m|^2 \\propto $ paridad de $m$).' },
            { title: 'La combinación exacta', text: '$\\frac{3}{4\\pi}\\cos^2\\theta + 2\\cdot\\frac{3}{8\\pi}\\sin^2\\theta = \\frac{3}{4\\pi}(\\cos^2\\theta + \\sin^2\\theta) = \\frac{3}{4\\pi}$ — ¡constante! El peso 2 del estado compensa el ½ de la tabla.' },
            { title: 'Cierra con la radial', text: '$|R_{21}|^2 = \\frac{1}{24a^3}(\\frac{r}{a})^2e^{-r/a} = \\frac{r^2e^{-r/a}}{24a^5}$; con el $\\frac{1}{3}$ global: $|\\Psi|^2 = \\frac{r^2e^{-r/a}}{96\\pi a^5}$ — normalizable e isótropa (∫ = 1 ✓).' },
          ],
        },
      },
      {
        id: 'p48-6',
        kind: 'interpretacion',
        title: '¿Isótropa por simetría o por accidente?',
        text: 'La nube (g) no distingue direcciones — ¡en un estado con $l = 1$! No es simetría: es un **accidente aritmético** (los pesos $1$ y $\\sqrt{2}$ del estado compensan exactamente la asimetría $\\cos^2$ vs $\\sin^2/2$ de los armónicos). Cámbia un peso y la isotropía desaparece. En el oral, saber distinguir «por ley» de «por casualidad numérica» vale puntos.',
        application: {
          intro: 'Cómo argumentar el accidente:',
          steps: [
            { title: 'Prueba del contrafactual', text: 'Con estado $Y_1^0\\chi_+$ puro, $|\\Psi|^2 \\propto \\cos^2\\theta$ — totalmente anisótropa. La isotropía de TU estado depende de la mezcla exacta $1{:}\\sqrt{2}$.' },
            { title: 'El dato estructural', text: 'Lo que SÍ es por ley: la densidad total integra a 1, y la parte radial no se mezcla con la angular (separabilidad de la medida).' },
            { title: 'Frase de examen', text: '«La densidad es isótropa porque los pesos de la superposición cancelan la anisotropía de los armónicos: coincidencia numérica, no obligación de simetría.»' },
          ],
        },
      },
      {
        id: 'p48-7',
        kind: 'tecnica',
        title: '(h): densidad conjunta de (espín, radio)',
          text: 'Mide dos observables compatibles ($[S_z, r] = 0$). La densidad conjunta se construye proyectando al sector de espín arriba y probando la distancia: $f(r)\\,dr = P(\\uparrow \\text{ y } r \\in [r, r+dr])$. La proyección deja $\\frac{1}{\\sqrt{3}}R_{21}Y_1^0$; al integrar ángulos, $|Y_1^0|^2$ integra a 1 y sobrevive la radial con su jacobiano $r^2$.',
        application: {
          intro: 'La construcción, paso a paso:',
          steps: [
            { title: 'Proyecta al sector ↑', text: 'Componente de espín arriba: $\\Psi_\\uparrow = \\frac{1}{\\sqrt{3}}R_{21}Y_1^0\\chi_+$. (¡El término con $\\chi_-$ no contribuye en absoluto!)' },
            { title: 'Integra ángulos', text: '$\\int|Y_1^0|^2\\sin\\theta\\,d\\theta\\,d\\phi = 1$ (normalización del armónico): la dependencia angular se va.' },
            { title: 'Añade el jacobiano', text: '$f(r) = \\frac{1}{3}|R_{21}(r)|^2r^2 = \\frac{r^4e^{-r/a}}{72a^5}$ — densidad respecto de $dr$.' },
            { title: 'Chequeo de integración', text: '$\\int_0^\\infty \\frac{r^4e^{-r/a}}{72a^5}dr = \\frac{4!a^5}{72a^5} = \\frac{1}{3}$ = $P(\\uparrow)$ ✓ — la densidad conjunta integra a la probabilidad del sector.' },
          ],
        },
      },
      {
        id: 'p48-8',
        kind: 'verificacion',
        title: 'La tabla completa de chequeos',
        text: 'Cada apartado tiene su chequeo de 10 segundos: (a)+(b) suman 1; (c) trivial; (d) suman 1; (e) $\\frac{8}{9}+\\frac{1}{9} = 1$; (f) único valor coherente con (e); (g) integra a 1 (con $\\int r^4e^{-r/a}dr = 24a^5$); (h) integra a $\\frac{1}{3}$. Presenta estos chequeos en tu tarea: cuestan una línea y demuestran control total.',
        application: {
          intro: 'Los siete chequeos explotados:',
          steps: [
            { title: '(a)–(d)', text: 'Sumas de probabilidades = 1 en cada uno; (a) y (c) con P = 1 por construcción (un solo autovalor accesible).' },
            { title: '(e)–(f)', text: 'Probabilidades suman 1 y ambos estados tienen $m_j = \\frac{1}{2}$, coincidiendo con $J_z = \\frac{\\hbar}{2}$ único.' },
            { title: '(g)–(h)', text: '(g): $\\frac{1}{96\\pi a^5}\\int r^4e^{-r/a}dr = \\frac{24a^5}{96a^5}\\cdot\\frac{1}{\\pi}\\cdot\\pi$… cuidado con los $4\\pi$ del elemento de volumen: $\\int|\\Psi|^2d^3r = \\frac{4\\pi\\cdot 24a^5}{96\\pi a^5} = 1$ ✓. (h): integra a $\\frac{1}{3}$ ✓.' },
          ],
        },
      },
      {
        id: 'p48-9',
        kind: 'interpretacion',
        title: 'El puente hacia la estructura fina (capítulo 6)',
        text: '¿Por qué importa $J = L + S$? Porque el Hamiltoniano real del átomo contiene $\\vec L\\cdot\\vec S$ (acoplamiento espín-órbita): el $2\\vec L\\cdot\\vec S = J^2 - L^2 - S^2$ de hoy es la herramienta con la que el capítulo 6 partirá los niveles $n$ en $j = l \\pm \\frac{1}{2}$. Tu (e) es, literalmente, el primer cálculo de estructura fina disfrazado de tarea.',
        application: {
          intro: 'La conexión, explícita:',
          steps: [
            { title: 'La identidad clave', text: '$\\vec L\\cdot\\vec S = \\frac{1}{2}(J^2 - L^2 - S^2)$: en el sector $j = \\frac{3}{2}$ vale $\\frac{1}{2}(\\frac{15}{4} - 2 - \\frac{3}{4})\\hbar^2 = \\frac{\\hbar^2}{2}$; en $j = \\frac{1}{2}$: $-\\hbar^2$. ¡Los valores que partirán niveles!' },
            { title: 'Qué midió (e) realmente', text: 'Repartir el estado entre $j = \\frac{3}{2}$ y $\\frac{1}{2}$ es preparar la medición del acoplamiento espín-órbita: cada rama tiene su energía de interacción.' },
            { title: 'Frase de cierre', text: '«Sumar momentos angulares no es burocracia: es diagnosticar cómo el espín conversa con el orbital.»' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: '**(a)** $L^2 = 2\\hbar^2$, $P = 1$ · **(b)** $L_z = 0$ ($P = \\frac{1}{3}$), $\\hbar$ ($P = \\frac{2}{3}$) · **(c)** $S^2 = \\frac{3}{4}\\hbar^2$, $P = 1$ · **(d)** $S_z = \\frac{\\hbar}{2}$ ($P = \\frac{1}{3}$), $-\\frac{\\hbar}{2}$ ($P = \\frac{2}{3}$)\n**(e)** $J^2 = \\frac{15}{4}\\hbar^2$ ($P = \\frac{8}{9}$), $\\frac{3}{4}\\hbar^2$ ($P = \\frac{1}{9}$) — con $\\Psi = \\frac{2\\sqrt{2}}{3}|\\frac{3}{2}\\frac{1}{2}\\rangle - \\frac{1}{3}|\\frac{1}{2}\\frac{1}{2}\\rangle$ (más el $R_{21}$) · **(f)** $J_z = \\frac{\\hbar}{2}$, $P = 1$\n**(g)** $|\\Psi|^2 = \\frac{r^2e^{-r/a}}{96\\pi a^5}$ (isótropa) · **(h)** $\\frac{1}{3}|R_{21}|^2r^2 = \\frac{r^4e^{-r/a}}{72a^5}$ (densidad respecto de $dr$; el solucionario imprime $\\frac{r^2e^{-r/a}}{72a^5}$, la misma pieza sin el jacobiano $r^2$)',
      note: 'Solucionario (2.ª ed.): problema 4.55, p. ≈ 125. Los pesos 1/3 y 2/3 vienen del 1/√3 del enunciado: normalización 1² + (√2)² = 3.',
    },

    examQuestions: [
      { id: 'eq48-1', q: '¿Por qué $S^2$ sale con probabilidad 1 y sin cálculo, mientras que $J^2$ exige reorganizar la base?', hintIndex: 0 },
      { id: 'eq48-2', q: 'Reproduce la descomposición de $J^2$: los dos renglones de Clebsch-Gordan y los coeficientes finales $\\frac{2\\sqrt{2}}{3}$ y $-\\frac{1}{3}$.', hintIndex: 2 },
      { id: 'eq48-3', q: '¿Qué pares de observables de este problema son compatibles y cuáles no? Da la razón con conmutadores.', hintIndex: 3 },
      { id: 'eq48-4', q: '¿Por qué $J_z$ tiene un solo valor posible? Conéctalo con el resultado de (e).', hintIndex: 3 },
      { id: 'eq48-5', q: 'La densidad (g) es isótropa: ¿por ley de simetría o por accidente? Argumenta con un contraejemplo.', hintIndex: 5 },
      { id: 'eq48-6', q: '¿Cómo cambiarían (a)–(f) si el estado fuera $R_{21}Y_1^1\\chi_-$ puro (sin superposición)?', hintIndex: 1 },
    ],

    commonMistakes: [
      'Olvidar el $\\frac{1}{\\sqrt{3}}$ global y usar los pesos «1 y 2» sin normalizar: los pesos correctos son $\\frac{1}{3}$ y $\\frac{2}{3}$ (la normalización $1^2 + (\\sqrt{2})^2 = 3$ lo fija).',
      'Aplicar $L^2$ o $L_z$ sobre el espinor (o $S_z$ sobre el armónico): los operadores de cada «piso» ni ven el otro. Escribe explícitamente $L_z(Y\\chi) = (L_zY)\\chi$ la primera vez.',
      'Signo del Clebsch-Gordan: el renglón $|1\\,1\\rangle|\\frac{1}{2},-\\frac{1}{2}\\rangle$ lleva un **menos** en la componente $j = \\frac{1}{2}$. Sin ese signo, la combinación de (e) no simplifica a $-\\frac{1}{3}$ y las probabilidades salen mal.',
      'En (g), creer que los términos cruzados «deben sumarse»: se anulan por $\\chi_+^\\dagger\\chi_- = 0$. Si no los anulas, obtendrás una densidad con dependencia en $\\phi$ que no existe.',
      'En (h), olvidar el peso $\\frac{1}{3}$ del sector de espín arriba o el jacobiano $r^2$: la respuesta correcta respecto de $dr$ es $\\frac{r^4e^{-r/a}}{72a^5}$ (y el solucionario imprime la versión sin $r^2$ — elige según pida tu curso y di por qué).',
      'Confundir $j$ con $m_j$ en (e)/(f): $j$ etiqueta el módulo ($j(j+1)\\hbar^2$), $m_j$ la proyección. Aquí $j$ toma dos valores, $m_j$ solo uno.',
    ],

    ch4Prerequisites: ['ch4-44', 'ch4-47', 'ch4-42'],
    ch2Connections: [
      { sectionId: '2.2', note: 'La normalización de una superposición (pesos al cuadrado que suman 1) es la misma aritmética del pozo infinito con superposiciones de estados estacionarios.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4.53 · Invariancia de gauge
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 't5-6',
    order: 6,
    number: '4.53',
    title: 'Invariancia de gauge de la ecuación de Schrödinger',
    tagline: 'Los potenciales no son únicos: bajo φ′ = φ − ∂Λ/∂t y A′ = A + ∇Λ los campos no cambian, y la fase local Ψ′ = e^{iqΛ/ħ}Ψ repara exactamente la ecuación de Schrödinger.',
    difficulty: 2,
    bookPage: 175,
    solutionManual: { problemNumber: '4.61', page: 130 },
    needsSpin: false,
    topics: ['potencial vector', 'gauge', 'campos electromagnéticos', 'fase local'],

    statement: [
      '*(Contexto, del problema 4.51 — no entregado pero es el fondo: con campos, el Hamiltoniano clásico es $H = \\frac{1}{2m}(\\vec p - q\\vec A)^2 + q\\phi$, con $\\vec B = \\nabla\\times\\vec A$ y $\\vec E = -\\nabla\\phi - \\partial\\vec A/\\partial t$; la ecuación de Schrödinger correspondiente, tras $\\vec p \\to \\frac{\\hbar}{i}\\nabla$, es)*',
      '$$\\frac{1}{2m}\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A(\\vec r, t)\\right]^{2}\\Psi + q\\phi(\\vec r, t)\\,\\Psi = i\\hbar\\,\\frac{\\partial\\Psi}{\\partial t}.$$',
      'En electrodinámica clásica los potenciales $\\phi$ y $\\vec A$ **no están unívocamente determinados**: las cantidades físicas son los campos $\\vec E$ y $\\vec B$.',
      '**(a)** Muestra que los potenciales transformados',
      '$$\\phi\' = \\phi - \\frac{\\partial\\Lambda}{\\partial t}, \\qquad \\vec A\' = \\vec A + \\nabla\\Lambda$$',
      '(con $\\Lambda(\\vec r, t)$ una función real arbitraria) producen los **mismos campos** que $\\phi$ y $\\vec A$. Esta es una **transformación de gauge**, y se dice que la teoría es *gauge invariante*.',
      '**(b)** En mecánica cuántica los potenciales entran de forma más directa, y conviene saber si la teoría sigue siendo invariante. Muestra que',
      '$$\\Psi\' = e^{iq\\Lambda/\\hbar}\\,\\Psi$$',
      'satisface la ecuación de Schrödinger (la de arriba) con los potenciales transformados $\\phi\'$ y $\\vec A\'$. Como $\\Psi\'$ difiere de $\\Psi$ solo en un **factor de fase**, representa el mismo estado físico (densidades y velocidades sin cambios — valores esperados de $\\vec r$ y $d\\langle\\vec r\\rangle/dt$ idénticos), y la mecánica cuántica es gauge invariante.',
    ],

    vignette: 'El problema más formal de la tarea y, si lo lees bien, el más profundo. Primero, cálculo vectorial puro: el rotacional de un gradiente es cero y las derivadas cruzadas conmutan — los campos no notan la transformación. Después, la pieza central: la ecuación de Schrödinger **con potencial vector** se rompe al cambiar $(\\phi, \\vec A)$… y se repara exactamente multiplicando $\\Psi$ por una fase que **depende del punto**: $e^{iq\\Lambda(\\vec r,t)/\\hbar}$. Esa fase local no es un parche: es la semilla de la electrodinámica cuántica (exigir esta invariancia con el campo cuantizado «engendra» el fotón). Para la tarea, domina el lema operacional: el factor de fase pasa a través de $\\nabla - iq\\vec A\'/\\hbar$ dejando caer y recogiendo exactamente los $\\nabla\\Lambda$ necesarios.',

    derivation: {
      intro: 'Dos partes: (a) es cálculo vectorial de dos líneas; (b) es un lema operacional y tres productos bien llevados. Intenta cada paso antes de revelarlo.',
      steps: [
        {
          title: '(a) El campo B no cambia',
          text: '$$\\vec B\' = \\nabla\\times\\vec A\' = \\nabla\\times\\vec A + \\nabla\\times(\\nabla\\Lambda) = \\vec B,$$porque el rotacional de un gradiente es cero: cada componente es $\\frac{\\partial^2\\Lambda}{\\partial y\\,\\partial z} - \\frac{\\partial^2\\Lambda}{\\partial z\\,\\partial y} = 0$ (igualdad de derivadas cruzadas).',
        },
        {
          title: '(a) El campo E tampoco',
          text: '$$\\vec E\' = -\\nabla\\phi\' - \\frac{\\partial\\vec A\'}{\\partial t} = -\\nabla\\phi + \\nabla\\frac{\\partial\\Lambda}{\\partial t} - \\frac{\\partial\\vec A}{\\partial t} - \\frac{\\partial}{\\partial t}(\\nabla\\Lambda).$$Los dos términos con $\\Lambda$ son idénticos ($\\nabla\\frac{\\partial\\Lambda}{\\partial t} = \\frac{\\partial}{\\partial t}\\nabla\\Lambda$: de nuevo derivadas cruzadas) y **se cancelan**:\n$$\\vec E\' = -\\nabla\\phi - \\frac{\\partial\\vec A}{\\partial t} = \\vec E. \\;\\blacksquare$$',
        },
        {
          title: '(b) El lema del operador: en una dimensión primero',
          text: 'El corazón del asunto. Actúa $\\left(\\frac{\\hbar}{i}\\partial_x - qA_x\'\\right)$ sobre $e^{iq\\Lambda/\\hbar}\\Psi$:\n$$\\frac{\\hbar}{i}\\partial_x\\left(e^{iq\\Lambda/\\hbar}\\Psi\\right) = e^{iq\\Lambda/\\hbar}\\left(\\frac{\\hbar}{i}\\partial_x\\Psi + q\\,\\partial_x\\Lambda\\,\\Psi\\right),$$y al restar $qA_x\'\\Psi = q(A_x + \\partial_x\\Lambda)\\Psi$, el término $q\\partial_x\\Lambda$ **aparece y desaparece**:\n$$\\left(\\frac{\\hbar}{i}\\partial_x - qA_x\'\\right)e^{iq\\Lambda/\\hbar} = e^{iq\\Lambda/\\hbar}\\left(\\frac{\\hbar}{i}\\partial_x - qA_x\\right).$$',
        },
        {
          title: '(b) El lema en las tres componentes (y al cuadrado)',
          text: 'La misma cuenta funciona en $y$ y $z$ — el lema vale componente a componente, y por tanto como operadores:\n$$\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\'\\right]e^{iq\\Lambda/\\hbar} = e^{iq\\Lambda/\\hbar}\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\\right].$$Aplicando dos veces (¡el operador de la derecha vuelve a actuar sobre $\\Psi$!):\n$$\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\'\\right]^{2}\\Psi\' = e^{iq\\Lambda/\\hbar}\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\\right]^{2}\\Psi.$$',
        },
        {
          title: '(b) El potencial escalar',
          text: 'Con $\\phi\' = \\phi - \\partial_t\\Lambda$:\n$$q\\phi\'\\,\\Psi\' = e^{iq\\Lambda/\\hbar}\\left(q\\phi\\,\\Psi - q\\frac{\\partial\\Lambda}{\\partial t}\\Psi\\right).$$Todo el lado izquierdo de la ecuación transformada es $e^{iq\\Lambda/\\hbar}$ por [lado izquierdo original $-\\ q\\partial_t\\Lambda\\,\\Psi$].',
        },
        {
          title: '(b) El lado temporal: regla del producto',
          text: '$$i\\hbar\\frac{\\partial\\Psi\'}{\\partial t} = i\\hbar\\,\\frac{\\partial}{\\partial t}\\left(e^{iq\\Lambda/\\hbar}\\Psi\\right) = e^{iq\\Lambda/\\hbar}\\left(i\\hbar\\frac{\\partial\\Psi}{\\partial t} - q\\frac{\\partial\\Lambda}{\\partial t}\\Psi\\right),$$donde el segundo término nace de $i\\hbar\\cdot\\frac{iq}{\\hbar}\\partial_t\\Lambda = -q\\partial_t\\Lambda$. **Idéntico** al paquete extra del lado izquierdo.',
        },
        {
          title: '(b) Ensamba todo',
          text: 'Juntando: la ecuación para $(\\phi\', \\vec A\')$ con $\\Psi\'$ es\n$$e^{iq\\Lambda/\\hbar}\\left\\{\\frac{1}{2m}\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\\right]^2\\Psi + q\\phi\\Psi - q\\frac{\\partial\\Lambda}{\\partial t}\\Psi\\right\\} = e^{iq\\Lambda/\\hbar}\\left\\{i\\hbar\\frac{\\partial\\Psi}{\\partial t} - q\\frac{\\partial\\Lambda}{\\partial t}\\Psi\\right\\}.$$\nCancela el factor global y los $-q\\partial_t\\Lambda$ que aparecen en **ambos** lados: queda exactamente la ecuación de Schrödinger original para $\\Psi$. $\\;\\blacksquare$',
        },
        {
          title: 'La física: el mismo estado',
          text: '$|\\Psi\'|^2 = |\\Psi|^2$ (el módulo de una fase es 1): densidades idénticas. Los valores esperados de $\\vec r$ y de $d\\langle\\vec r\\rangle/dt = \\frac{1}{m}\\langle\\vec p - q\\vec A\\rangle$ tampoco cambian (la parte de $\\vec p$ que se mueve la compensa exactamente el cambio de $\\vec A$). $\\Psi\'$ y $\\Psi$ describen **el mismo estado físico**: la teoría cuántica respeta la redundancia de gauge.',
        },
        {
          title: 'La moraleja (y la nota fina de ⟨p⟩)',
          text: 'El único valor esperado que **sí** cambia es $\\langle\\vec p\\rangle$ (el momento canónico $\\frac{\\hbar}{i}\\nabla$): pero $\\vec p$ no es el momento mecánico — la velocidad es $\\frac{1}{m}(\\vec p - q\\vec A)$, y esa no cambia. La lección de fondo: la fase local $e^{iq\\Lambda/\\hbar}$ transforma la redundancia clásica en una **simetría cuántica** — la semilla $U(1)$ de la QED.',
        },
      ],
    },

    keyResults: [
      { label: 'Transformación de gauge', latex: '\\phi\' = \\phi - \\frac{\\partial\\Lambda}{\\partial t}, \\qquad \\vec A\' = \\vec A + \\nabla\\Lambda', note: 'Λ(r, t) arbitrario: los potenciales no son únicos.' },
      { label: 'Fase de la función de onda', latex: '\\Psi\' = e^{iq\\Lambda/\\hbar}\\,\\Psi', note: 'Fase LOCAL (depende del punto y del tiempo).' },
      { label: 'El lema operacional', latex: '\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\'\\right]e^{iq\\Lambda/\\hbar} = e^{iq\\Lambda/\\hbar}\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\\right]', note: 'El corazón de (b): la fase absorbe los ∇Λ.' },
      { label: 'Invariancia de los campos', latex: '\\nabla\\times\\nabla\\Lambda = 0 \\;\\Rightarrow\\; \\vec B\' = \\vec B,\\ \\vec E\' = \\vec E', note: 'Cálculo vectorial puro: derivadas cruzadas.' },
      { label: 'Mismo estado físico', latex: '|\\Psi\'|^{2} = |\\Psi|^{2}, \\qquad \\frac{\\langle\\vec p - q\\vec A\\rangle}{m} \\text{ invariante}', note: 'La densidad y la velocidad no notan el gauge; ⟨p⟩ canónico sí — y no importa.' },
    ],

    hints: [
      {
        id: 'p53-1',
        kind: 'reconocimiento',
        title: 'Las señales de un problema de gauge',
        text: 'Palabras clave: «potencial vector», «transformación de gauge», «los mismos campos». La estructura es siempre la misma: **(a)** demuestra que los campos no ven la transformación (puro cálculo vectorial) y **(b)** demuestra que la ecuación dinámica tampoco (el lema de la fase). Reconocer esta plantilla te da el plan de la tarea en 20 segundos.',
        application: {
          intro: 'La plantilla del problema:',
          steps: [
            { title: 'Parte (a): identidad vectorial', text: 'Todo se reduce a $\\nabla\\times\\nabla\\Lambda = 0$ y a conmutar $\\nabla$ con $\\partial_t$. No hay física cuántica en (a).' },
            { title: 'Parte (b): el lema de la fase', text: 'La ecuación con $(\\phi\', \\vec A\')$ sobre $\\Psi\' = e^{iq\\Lambda/\\hbar}\\Psi$ se reduce a la ecuación original sobre $\\Psi$. El álgebra se hace una vez y se recicla.' },
            { title: 'La conclusión esperada', text: '«$\\Psi\'$ difiere de $\\Psi$ solo en una fase → mismo estado físico → la QM es gauge invariante». Cierra siempre con esta frase.' },
          ],
        },
      },
      {
        id: 'p53-2',
        kind: 'planteamiento',
        title: 'La estrategia de (b): seguir a los ∇Λ',
        text: 'Al cambiar $\\vec A \\to \\vec A + \\nabla\\Lambda$, la ecuación gana términos con $\\nabla\\Lambda$ por todos lados. La fase $e^{iq\\Lambda/\\hbar}$ los **compensa**: cada derivada que la atraviesa suelta un $\\frac{iq}{\\hbar}\\nabla\\Lambda$ con el signo justo. La táctica: deriva el lema **una vez** (en una componente), y confía en que el resto del álgebra es bookkeeping.',
        application: {
          intro: 'El plan de ataque de (b):',
          steps: [
            { title: 'Paso 1 — el lema en una componente', text: 'Deriva $\\left(\\frac{\\hbar}{i}\\partial_x - qA_x\'\\right)e^{iq\\Lambda/\\hbar} = e^{iq\\Lambda/\\hbar}\\left(\\frac{\\hbar}{i}\\partial_x - qA_x\\right)$ con regla del producto. Es EL paso del problema.' },
            { title: 'Paso 2 — elévalo al cuadrado', text: 'Aplica el operador dos veces; el segundo paso actúa sobre $\\Psi$ ya sin fase. Resultado: el cuadrado se comporta igual que la primera potencia.' },
            { title: 'Paso 3 — reúne temporal y escalar', text: 'El lado temporal ($i\\hbar\\partial_t$ de la fase) produce $-q\\partial_t\\Lambda\\Psi$ — que casa exactamente con el $-\\partial_t\\Lambda$ que trae $\\phi\'$. Esa «coincidencia» es el teorema.' },
          ],
        },
      },
      {
        id: 'p53-3',
        kind: 'tecnica',
        title: 'El lema, derivado con todo el detalle',
        text: 'Hazlo una vez en tu tarea con este nivel de detalle:\n$$\\frac{\\hbar}{i}\\partial_x\\left(e^{iq\\Lambda/\\hbar}\\Psi\\right) = \\frac{\\hbar}{i}\\left[\\frac{iq}{\\hbar}(\\partial_x\\Lambda)e^{iq\\Lambda/\\hbar}\\Psi + e^{iq\\Lambda/\\hbar}\\partial_x\\Psi\\right] = e^{iq\\Lambda/\\hbar}\\left[q(\\partial_x\\Lambda)\\Psi + \\frac{\\hbar}{i}\\partial_x\\Psi\\right].$$Resta $qA_x\'\\left(e^{iq\\Lambda/\\hbar}\\Psi\\right) = e^{iq\\Lambda/\\hbar}q\\left[A_x + \\partial_x\\Lambda\\right]\\Psi$: el $q\\partial_x\\Lambda$ se resta a sí mismo → **solo sobrevive** $e^{iq\\Lambda/\\hbar}\\left(\\frac{\\hbar}{i}\\partial_x - qA_x\\right)\\Psi$.',
        application: {
          intro: 'Por qué la cancelación es exacta:',
          steps: [
            { title: 'La fase suelta +q∂Λ, el gauge aporta +q∂Λ', text: 'El $\\nabla\\Lambda$ que $\\vec A\'$ gana y el $\\nabla\\Lambda$ que la fase suelta al ser derivada son el **mismo objeto con signos enfrentados en la resta**. Por eso los coeficientes $q/\\hbar$ de la fase no son negociables: la fase debe ser exactamente $e^{iq\\Lambda/\\hbar}$.' },
            { title: '¿Y si la fase fuera otra?', text: 'Prueba $e^{i\\alpha\\Lambda}$ con $\\alpha \\neq q/\\hbar$: la cancelación falla y aparecen restos $\\propto (\\alpha - q/\\hbar)\\nabla\\Lambda$. El teorema **elige** la fase por ti.' },
            { title: 'Elevar al cuadrado', text: 'Segunda aplicación: el operador ya sin prima actúa sobre $\\Psi$ — si la fase ya no está, no suelta nada nuevo. Por eso el lema se propaga al cuadrado intacto.' },
          ],
        },
      },
      {
        id: 'p53-4',
        kind: 'tecnica',
        title: 'La regla del producto temporal',
        text: 'El paso donde más gente pierde signos:\n$$i\\hbar\\frac{\\partial}{\\partial t}\\left(e^{iq\\Lambda/\\hbar}\\Psi\\right) = i\\hbar\\left[\\frac{iq}{\\hbar}(\\partial_t\\Lambda)e^{iq\\Lambda/\\hbar}\\Psi + e^{iq\\Lambda/\\hbar}\\partial_t\\Psi\\right] = e^{iq\\Lambda/\\hbar}\\left[-\\,q(\\partial_t\\Lambda)\\Psi + i\\hbar\\,\\partial_t\\Psi\\right].$$El $i\\hbar\\cdot\\frac{iq}{\\hbar} = -q$: **signo menos**. Ese $-q\\partial_t\\Lambda\\Psi$ es exactamente lo que $\\phi\' = \\phi - \\partial_t\\Lambda$ aporta al otro lado — si tus signos no cierran, revisa este producto.',
        application: {
          intro: 'Auditoría de signos:',
          steps: [
            { title: 'Lado izquierdo', text: 'Con $\\phi\' = \\phi - \\partial_t\\Lambda$: el término extra es $-q\\partial_t\\Lambda\\,\\Psi\'$ → con la fase fuera, $-q\\partial_t\\Lambda\\Psi$.' },
            { title: 'Lado derecho', text: 'Del producto temporal: $-q\\partial_t\\Lambda\\Psi$ ✓ — **idéntico**. La ecuación transformada es la original más el mismo extra en ambos lados: se cancela.' },
            { title: 'Diagnóstico rápido de errores', text: 'Si te sobra un extra $+q\\partial_t\\Lambda$ en un solo lado: invertiste el signo de la transformación de $\\phi$ ($\\phi\' = \\phi - \\partial_t\\Lambda$, con menos) o del producto ($i\\hbar\\cdot iq/\\hbar = -q$).' },
          ],
        },
      },
      {
        id: 'p53-5',
        kind: 'verificacion',
        title: 'Sanity check: Λ constante (gauge global)',
        text: 'Prueba el caso $\\Lambda = \\text{const}$: $\\phi\' = \\phi$, $\\vec A\' = \\vec A$, y $\\Psi\' = e^{iq\\Lambda/\\hbar}\\Psi$ es una **fase global** — que ya sabes que no cambia nada (los estados se definen salvo fase). El teorema general es la versión «local» de ese hecho conocido: la fase puede variar punto a punto **porque** el potencial vector la acompaña.',
        application: {
          intro: 'El límite global como banco de pruebas:',
          steps: [
            { title: 'Λ constante', text: 'Todos los $\\nabla\\Lambda$ y $\\partial_t\\Lambda$ son cero: la ecuación no cambia y la fase es global. Coherente con lo que ya sabías.' },
            { title: 'Λ lineal en el espacio', text: 'Con $\\Lambda = \\lambda\\,x$: $\\vec A\' = \\vec A + \\lambda\\hat x$ — un «boost» de potencial uniforme; la fase $e^{iq\\lambda x/\\hbar}$ desplaza el momento canónico en $q\\lambda$: exactamente el corrimiento que compensa $\\vec A\'$. El teorema trabajando en vivo.' },
            { title: 'Mensaje', text: 'La fase local no es una sutileza matemática: es **lo que permite** que el potencial entre en la ecuación sin romper la equivalencia de descripciones.' },
          ],
        },
      },
      {
        id: 'p53-6',
        kind: 'interpretacion',
        title: 'Redundancia, no ambigüedad física',
        text: 'Muchos $(\\phi, \\vec A)$ describen el mismo $(\\vec E, \\vec B)$: el gauge es **redundancia del lenguaje**, no incertidumbre física. La mecánica cuántica podría haberse roto aquí (¡los potenciales entran directo en la ecuación!) — y no se rompe: la fase local absorbe la diferencia. En QED esta simetría local $U(1)$, hecha interacción, exige el fotón: el problema de tarea de hoy es la puerta de entrada de esa idea.',
        application: {
          intro: 'Tres niveles de lectura:',
          steps: [
            { title: 'Nivel tarea', text: 'Los campos no cambian y la ecuación se repara con una fase → la QM es consistente con el EM clásico.' },
            { title: 'Nivel conceptual', text: 'Los potenciales son «coordenadas» en el espacio de descripciones; $\\Psi$ transforma entre ellas. Los observables (densidad, velocidad) son los invariantes.' },
            { title: 'Nivel avanzado (para brillar)', text: 'La fase local $e^{iq\\Lambda(\\vec r,t)/\\hbar}$ es una transformación $U(1)$ dependiente del punto: exigir invariancia ante ella **con campo dinámico** es el principio gauge que construye la QED — la partícula portadora es el fotón.' },
          ],
        },
      },
      {
        id: 'p53-7',
        kind: 'interpretacion',
        title: 'La nota fina: ⟨p⟩ sí cambia (y no pasa nada)',
        text: 'El enunciado te avisa: $\\langle\\vec r\\rangle$ y $d\\langle\\vec r\\rangle/dt$ no cambian, pero $\\langle\\vec p\\rangle$ (canónico) **sí**. ¿Contradición con «mismo estado»? No: $\\vec p = \\frac{\\hbar}{i}\\nabla$ no es el momento mecánico; la velocidad física es $\\frac{1}{m}\\langle\\vec p - q\\vec A\\rangle$, y el cambio de $\\langle\\vec p\\rangle$ compensa exactamente el de $\\vec A$. El par $(\\vec p, \\vec A)$ transforma «en bloque».',
        application: {
          intro: 'La contabilidad de los momentos:',
          steps: [
            { title: 'Canónico vs mecánico', text: 'Canónico: $\\vec p = \\frac{\\hbar}{i}\\nabla$ (el que está en el conmutador $[r_i, p_j] = i\\hbar\\delta_{ij}$). Mecánico: $m\\vec v = \\vec p - q\\vec A$ (del 4.51(a): $\\frac{d\\langle\\vec r\\rangle}{dt} = \\frac{1}{m}\\langle\\vec p - q\\vec A\\rangle$).' },
            { title: 'Bajo gauge', text: 'El lema muestra que $\\langle\\vec p\\rangle$ se corrige $\\Delta\\langle\\vec p\\rangle = q\\langle\\nabla\\Lambda\\rangle$-like, mientras $\\vec A$ gana $\\nabla\\Lambda$: la combinación $\\vec p - q\\vec A$ es invariante ✓.' },
            { title: 'Frase de examen', text: '«Bajo gauge, el momento canónico cambia pero el mecánico no: la física viaja en $\\vec p - q\\vec A$, no en $\\vec p$.»' },
          ],
        },
      },
      {
        id: 'p53-8',
        kind: 'verificacion',
        title: 'Tu lista de verificación antes de entregar',
        text: 'Los tres puntos que el corrector buscará: (1) en (a), la mención explícita de $\\nabla\\times\\nabla\\Lambda = 0$ y de la conmutatividad $\\nabla\\partial_t = \\partial_t\\nabla$; (2) en (b), el lema del operador **derivado** (no citado) y el producto temporal con el signo $-q$ correcto; (3) la frase de cierre: «$\\Psi\'$ difiere de $\\Psi$ en una fase → mismo estado físico → gauge invariante».',
        application: {
          intro: 'Revisión final en 60 segundos:',
          steps: [
            { title: '(a) completa', text: '¿Dijiste por qué $\\nabla\\times\\nabla\\Lambda = 0$ (derivadas cruzadas) y cancelaste los términos $\\partial_t\\nabla\\Lambda$ explícitamente? ¿Concluiste $\\vec E\' = \\vec E$, $\\vec B\' = \\vec B$?' },
            { title: '(b) completa', text: '¿Derivaste el lema al menos en una componente? ¿El cuadrado está justificado (segunda aplicación sin fase)? ¿El lado temporal tiene el $-q\\partial_t\\Lambda$ en AMBOS lados?' },
            { title: 'Cierre', text: '¿Mencionaste que $|\\Psi\'| = |\\Psi|$ y que los observables físicos no cambian? Esa es la conclusión que vale el punto conceptual.' },
          ],
        },
      },
      {
        id: 'p53-9',
        kind: 'interpretacion',
        title: 'El puente hacia el resto del curso',
        text: 'El acoplamiento mínimo $\\vec p \\to \\vec p - q\\vec A$ que este problema protege es el que usarás para el efecto Aharonov-Bohm (el mismo capítulo de tu libro lo discute: los potenciales son «más reales» de lo clásico), los niveles de Landau y, en el capítulo 6, la estructura fina y el efecto Zeeman anómalo. La inversión de hoy rinde intereses todo el semestre.',
        application: {
          intro: 'Conexiones directas:',
          steps: [
            { title: 'Stern-Gerlach y Larmor (cap. 4)', text: 'Los temas de tu sección «Capítulo 4 · 3D y espín» usan el mismo $H = \\frac{1}{2m}(\\vec p - q\\vec A)^2 + q\\phi$ — hoy probaste que su forma es consistente.' },
            { title: 'Aharonov-Bohm', text: 'Con $\\vec B = 0$ pero $\\vec A \\neq 0$ alrededor de un solenoide, la fase $\\frac{q}{\\hbar}\\oint\\vec A\\cdot d\\vec l$ produce interferencia medible: los potenciales tienen efectos físicos globales aunque locales no — la otra cara de la moneda gauge.' },
            { title: 'QED', text: 'La simetría $U(1)$ local es el molde de todas las teorías de gauge del modelo estándar. Hoy diste el primer paso de esa escalera.' },
          ],
        },
      },
    ],

    finalAnswer: {
      answer: '**(a)** $\\vec B\' = \\nabla\\times\\vec A\' = \\vec B$ (pues $\\nabla\\times\\nabla\\Lambda = 0$) y $\\vec E\' = -\\nabla\\phi\' - \\partial_t\\vec A\' = \\vec E$ (los términos $\\nabla\\partial_t\\Lambda$ y $\\partial_t\\nabla\\Lambda$ se cancelan): mismos campos.\n\n**(b)** Con $\\Psi\' = e^{iq\\Lambda/\\hbar}\\Psi$, el lema $\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\'\\right]e^{iq\\Lambda/\\hbar} = e^{iq\\Lambda/\\hbar}\\left[\\frac{\\hbar}{i}\\nabla - q\\vec A\\right]$ (y su cuadrado) reduce la ecuación transformada a la original: los extras $-q\\partial_t\\Lambda\\Psi$ aparecen idénticos en ambos lados y se cancelan. $\\;\\blacksquare$',
      note: 'Solucionario (2.ª ed.): problema 4.61, p. ≈ 130. La fase debe ser exactamente e^{iqΛ/ħ}: cualquier otro coeficiente rompe la cancelación.',
    },

    examQuestions: [
      { id: 'eq53-1', q: 'Escribe la transformación de gauge completa (los tres objetos: $\\phi$, $\\vec A$ y $\\Psi$) y di qué es arbitrario en ella.', hintIndex: 0 },
      { id: 'eq53-2', q: '¿Por qué $\\vec E$ no cambia si $\\phi$ y $\\vec A$ sí? Menciona la identidad vectorial exacta que usas.', hintIndex: 0 },
      { id: 'eq53-3', q: 'Enuncia y deriva el lema operacional: ¿por qué la fase atraviesa $\\frac{\\hbar}{i}\\nabla - q\\vec A\'$ dejando exactamente los $\\nabla\\Lambda$ necesarios?', hintIndex: 2 },
      { id: 'eq53-4', q: '¿Qué valor esperado cambia bajo gauge y cuál es su contraparte invariante? ¿Por qué no es una contradicción con «mismo estado físico»?', hintIndex: 6 },
      { id: 'eq53-5', q: 'Con $\\Lambda$ constante la fase es global. ¿Qué te dice ese límite sobre la versión local del teorema?', hintIndex: 4 },
    ],

    commonMistakes: [
      'Signo de la transformación: es $\\phi\' = \\phi - \\partial\\Lambda/\\partial t$ y $\\vec A\' = \\vec A + \\nabla\\Lambda$. Si inviertes uno, la fase $e^{iq\\Lambda/\\hbar}$ ya no repara nada.',
      'Olvidar la regla del producto al derivar la fase: tanto en $\\nabla e^{iq\\Lambda/\\hbar}$ como en $\\partial_t e^{iq\\Lambda/\\hbar}$ hay DOS términos; quedarse con uno rompe la cancelación.',
      'Escribir la fase sin $q$ o sin $\\hbar$: la cancelación exacta exige $e^{iq\\Lambda/\\hbar}$ — el «coeficiente» de la fase no es libre.',
      'Pensar que $\\Psi\'$ es otro estado: difiere en una fase (local), y los observables físicos ($|\\Psi|^2$, $d\\langle r\\rangle/dt$) coinciden. El que cambia, $\\langle\\vec p\\rangle$, es canónico, no mecánico.',
      'En (a), afirmar que $\\vec E\' = \\vec E$ «porque sí»: hay que mostrar la cancelación $\\nabla(\\partial_t\\Lambda) - \\partial_t(\\nabla\\Lambda) = 0$ — igualdad de derivadas cruzadas, el mismo argumento del rotacional del gradiente.',
    ],

    ch4Prerequisites: ['ch4-46', 'ch4-45'],
    ch2Connections: [
      { sectionId: '2.4', note: 'La partícula libre y las ondas planas: la fase local de hoy generaliza la fase global que ya conocías de las soluciones libres.' },
    ],
  },
]
