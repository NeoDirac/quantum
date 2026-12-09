// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 15 «Statistical Calculation of the Entropy of an
// Ideal Gas»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-b.ts, sm-15) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 15 del
// profesor (clase del 26-3-2025, 7 págs., la última en blanco; referencia
// escrita «Groiner ch. 5» — casi con certeza Greiner, errata registrada),
// analizada en notes/NOTA_15.md y transcrita en transcripts/TRANS-L1-N15.md.
// Los ejemplos 1 y 2 desarrollan los pasos concretos del cálculo que el
// propio profesor montó en clase (la reducción a la esfera con el reescalado
// γᵢ=Pᵢ/R y el truco gaussiano comprimido, págs. 2–5; el Ω recuadrado por
// ∂ω/∂E y el ensamblaje S=k ln Ω con Stirling hasta la fórmula recuadrada de
// la pág. 6); el ejemplo 3 y los ejercicios son complementos conforme a las
// lagunas 2, 3 y 6 de DIDACTIC_ORIENTATION.md (la verificación termodinámica
// ∂S/∂E=1/T ⇒ E=3NkT/2 es complemento marcado, no contenido del profesor).
// Regla de huecos conscientes: el factor N! de Gibbs NO está en esta nota —
// se marca como paradoja pendiente (Notas 18/19), sin rellenarlo en falso;
// Stirling se usa como en el apunte (sin demostrarla); la grafía σ/S de la
// celda se cita como ambigua.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_15: SmLessonEnrichment = {
  objectives: [
    'Operar la estrategia Cavalieri en su forma de receta: $\\Omega(E,V,N)=\\frac{\\sigma(E,V,N)}{\\sigma_0}=\\frac1{\\sigma_0}\\frac{\\partial W}{\\partial E}$ — superficie difícil, volumen fácil, derivada que conecta (con la analogía del profesor $W(R)=\\frac43\\pi R^3\\to\\sigma(R)=4\\pi R^2$, «and depends on R»).',
    'Reducir el gas ideal a geometría pura: las posiciones se integran a $V^N$ (N partículas, no $3N$) y los momentos llenan la esfera de $3N$ dimensiones y radio $\\sqrt{2mE}$.',
    'Ejecutar el reescalado $\\gamma_i=P_i/R$ que aísla TODA la dependencia energética en $R^{3N}=(2mE)^{3N/2}$ — con $C_{3N}$ un número puro que el truco gaussiano fija: $C_N=\\frac{\\pi^{N/2}}{\\frac N2\\Gamma\\left(\\frac N2\\right)}$.',
    'Derivar el $\\Omega$ RECUADRADO por $\\frac{\\partial\\omega}{\\partial E}$, mostrando cómo el $\\frac{3N}2$ de la derivada cancela exactamente el $\\frac1{3N/2}$ del $C_{3N}$.',
    'Ensamblar $S=k\\ln\\Omega$ con Stirling ($\\ln n!\\approx n\\ln n-n$, usada aquí sin prueba) hasta la fórmula final recuadrada $S=Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]$ — y leer su estructura: el $\\frac32$ de la dimensionalidad, $V$ y $E$ por partícula.',
    'Reconocer el hueco consciente de la nota: SIN el factor $N!$ de Gibbs la fórmula no es exactamente extensiva (paradoja pendiente) — y cerrar el ciclo con la verificación termodinámica ($E=\\frac32NkT$, $PV=NkT$) como complemento.',
  ],

  examples: [
    {
      id: 'ex15-1',
      title: 'Del Hamiltoniano a la esfera: V^N, el reescalado γᵢ = Pᵢ/R y la ω(E,V,N)',
      source: 'professor',
      statement:
        'Los pasos concretos de las págs. 2–5: para el gas ideal $H(q,p)=\\sum_{\\nu=1}^{3N}\\frac{p_\\nu^2}{2m}$, reduzca el cálculo de $\\omega(E,V,N)=\\int_{H\\le E}d^{3N}q\\,d^{3N}p$ a un problema de geometría. (a) Integre las posiciones. (b) Escriba la condición sobre los momentos como una esfera y su radio. (c) Aísle toda la dependencia en $R$ con el reescalado $\\gamma_i=\\frac{P_i}{R}$ — el paso más oscuro del manuscrito, aquí limpio y lento. (d) Calcule $C_N$ con el truco gaussiano comprimido y escriba la $\\omega(E,V,N)$ completa.',
      solution: [
        '**(a) Las posiciones se integran.** $H$ solo contiene momentos: la condición $H\\le E$ no toca las posiciones, y la integral espacial se factoriza partícula a partícula: $\\int dV_1\\cdots dV_N=V^N$ — son $N$ partículas, no $3N$ (el $3N$ es la dimensión del espacio de MOMENTOS; escribir $V^{3N}$ es el resbalón clásico). El apunte deja el tachón visible: «surface» corregido a «volume» (pág. 2).',
        '**(b) La esfera de momentos.** Queda $\\sum_{\\nu=1}^{3N}p_\\nu^2\\le2mE=\\left(\\sqrt{2mE}\\right)^2$ — una esfera de $3N$ dimensiones y radio $R=\\sqrt{2mE}$: todo el cálculo de $\\Omega$ se redujo a medir el volumen de esa esfera (multiplicado por $V^N$).',
        '**(c) El reescalado que aísla la energía.** Mida cada momento en unidades del radio: $\\gamma_i=\\frac{P_i}{R}$, sin dimensiones, de modo que $dP_i=R\\,d\\gamma_i$ y los $3N$ diferenciales juntos aportan $R^{3N}$. La condición pasa a ser $\\sum_i\\gamma_i^2\\le1$ — la esfera UNITARIA, la misma para cualquier $E$. Resultado: $V_N(R)=R^NC_N$ con \n$$C_N=\\int_{\\sum\\gamma_i^2\\le1}d\\gamma_1\\cdots d\\gamma_N$$\n un número PURO — TODA la dependencia energética quedó atrapada en el único factor $R^{3N}=(2mE)^{3N/2}$. (El apunte deriva en $N$ y aplica en $3N$: las dos lecturas son la misma fórmula.)',
        '**(d) El truco gaussiano, versión comprimida.** Se evalúa $\\int\\cdots\\int e^{-(\\gamma_1^2+\\cdots+\\gamma_N^2)}d\\gamma_1\\cdots d\\gamma_N=\\pi^{N/2}$ por factorización, y la MISMA integral leída en cascarones: la cáscara de radio $R$ trae el diferencial del volumen, $d(R^NC_N)=NR^{N-1}C_N\\,dR$, así que $N\\,C_N\\int_0^\\infty R^{N-1}e^{-R^2}dR=\\pi^{N/2}$. Con la sustitución $R^2=x$ ($dR=\\frac12x^{-1/2}dx$): $\\int_0^\\infty R^{N-1}e^{-R^2}dR=\\frac12\\Gamma\\!\\left(\\frac N2\\right)$ — la $\\Gamma$ de la Nota 13pp entra por aquí. Despejando: $C_N=\\frac{\\pi^{N/2}}{\\frac N2\\Gamma\\left(\\frac N2\\right)}$ — la MISMA fórmula de la Nota 13p (pág. 8), aquí re-derivada comprimida: el patrón «recap antes del clímax». Para el gas, en $3N$ dimensiones: \n$$\\omega(E,V,N)=V^N\\,\\frac{\\pi^{3N/2}}{\\frac{3N}2\\,\\Gamma\\!\\left(\\frac{3N}2\\right)}\\,\\left(2mE\\right)^{\\frac{3N}2}$$',
      ],
      result: 'V_N(R)=R^N\\,C_N,\\qquad C_N=\\frac{\\pi^{N/2}}{\\tfrac N2\\,\\Gamma\\!\\left(\\tfrac N2\\right)};\\qquad \\omega(E,V,N)=V^N\\,\\frac{\\pi^{3N/2}}{\\tfrac{3N}{2}\\,\\Gamma\\!\\left(\\tfrac{3N}{2}\\right)}\\,\\left(2mE\\right)^{\\frac{3N}{2}}',
    },
    {
      id: 'ex15-2',
      title: 'Ω (recuadrado) y el ensamblaje final: la S del gas ideal con Stirling',
      source: 'professor',
      statement:
        'Las págs. 5–6 del apunte. (a) Derive $\\Omega(E,V,N)=\\frac1{\\sigma_0}\\frac{\\partial\\omega}{\\partial E}$ desde la $\\omega$ del ejemplo anterior, mostrando la cancelación del $\\frac{3N}2$ — el paso que el apunte deja implícito. (b) Tome $S=k\\ln\\Omega$ y aplique Stirling ($\\ln n!\\approx n\\ln n-n$, usada sin demostrarla) hasta la fórmula final RECUADRADA de la pág. 6. (c) Lea la estructura del resultado: qué miden el $\\frac32$ y los argumentos por partícula — y qué pieza NO trae (el hueco consciente de la nota).',
      solution: [
        '**(a) La derivada y su cancelación exacta.** $\\frac{\\partial}{\\partial E}\\left[E^{\\frac{3N}2}\\right]=\\frac{3N}2\\,E^{\\frac{3N}2-1}$, y ese $\\frac{3N}2$ se come EXACTAMENTE el $\\frac1{3N/2}$ del factor $C_{3N}$: \n$$\\Omega(E,V,N)=\\frac1{\\sigma_0}\\,V^N\\frac{\\pi^{3N/2}}{\\Gamma\\!\\left(\\frac{3N}2\\right)}(2m)^{\\frac{3N}2}E^{\\frac{3N}2-1}$$\n — el resultado RECUADRADO de las págs. 5–6, con $\\Gamma\\!\\left(\\frac{3N}2\\right)$ limpio de prefactor. Ésa es la razón de que el exponente baje de $\\frac{3N}2$ a $\\frac{3N}2-1$: la derivada de la cáscara muerde un exponente, y la cancelación deja la $\\Gamma$ sin el $\\frac{3N}2$ molestándola.',
        '**(b) El logaritmo y Stirling.** $\\frac Sk=-\\ln\\sigma_0+\\left(\\frac{3N}2-1\\right)\\ln E+N\\ln V+\\frac{3N}2\\ln\\pi+\\frac{3N}2\\ln(2m)-\\ln\\Gamma\\!\\left(\\frac{3N}2\\right)$. El apunte desprecia el $-1$ frente a $\\frac{3N}2$: $E^{\\frac{3N}2-1}\\approx E^{\\frac{3N}2}$. Para la $\\Gamma$ se usa $\\Gamma\\!\\left(\\frac{3N}2+1\\right)=\\frac{3N}2\\,\\Gamma\\!\\left(\\frac{3N}2\\right)$ con Stirling $\\ln\\Gamma\\!\\left(\\frac{3N}2+1\\right)\\approx\\frac{3N}2\\ln\\frac{3N}2-\\frac{3N}2$ (el manuscrito la escribe manipulando $(n-1)\\ln(n-1)-(n-1)$, consistente con $\\Gamma(n)=(n-1)!$ — grafía dudosa registrada). Los términos de energía se recombinan: $\\frac{3N}2\\ln\\frac{2mE\\pi}{3N/2}=\\frac{3N}2\\ln\\frac{4\\pi mE}{3N}$ (multiplicar numerador y denominador por 2), y recolectando los de orden $N$ — los de orden $\\ln N$ se desprecian — se llega a \n$$S(E,V,N)=Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]$$\n — la fórmula final, RECUADRADA en la pág. 6: la nota se cierra en el clímax (la pág. 7 está en blanco).',
        '**(c) La lectura del resultado.** El $\\frac32$ es la dimensionalidad: $\\frac d2$ con $d=3$, medio $kT$ por grado de libertad translacional; el logaritmo lleva el volumen y la energía POR PARTÍCULA ($\\frac EN$ dentro del paréntesis): la entropía sale intensiva por partícula — el esqueleto de Sackur–Tetrode. La pieza que NO trae: el factor $N!$ de indistinguibilidad — la fórmula NO es exactamente extensiva, y ese hueco queda como paradoja pendiente (no se rellena en falso). Y la $\\sigma_0$ del denominador es la celda de fase — la grafía $\\sigma/S$ del manuscrito es ambigua (errata registrada); su conexión exacta con la celda $h^{3N}$ de la Nota 13 (pág. 9) quedó usada sin cerrar.',
      ],
      result: 'S(E,V,N)=Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]\\quad\\text{(recuadrada, pág. 6 — sin el factor }N!\\text{)}',
    },
    {
      id: 'ex15-3',
      title: 'Cerrar el ciclo: la Termodinámica recuperada del conteo',
      source: 'complement',
      statement:
        'La comprobación que el apunte no hace y la orientación encarga como complemento: desde la $S(E,V,N)$ calculada, recupere la ecuación de estado del gas ideal. (a) Aplique $\\left(\\frac{\\partial S}{\\partial E}\\right)_{V,N}=\\frac1T$ y despeje $E(T)$. (b) Aplique $\\left(\\frac{\\partial S}{\\partial V}\\right)_{E,N}=\\frac PT$ y despeje la ecuación de estado. (c) Evalúe la energía de un mol a 300 K. (d) ¿Qué demuestra este cierre sobre el programa que la Nota 13 abrió?',
      solution: [
        '**(a) La temperatura.** $\\frac{\\partial S}{\\partial E}=Nk\\cdot\\frac32\\cdot\\frac1E=\\frac{3Nk}{2E}=\\frac1T$, así que $E=\\frac32NkT$ — la equipartición ($\\frac12kT$ por grado de libertad, 3 por partícula): la dimensionalidad $\\frac32$ de la esfera de momentos se convirtió en la energía térmica del gas.',
        '**(b) La presión.** $\\frac{\\partial S}{\\partial V}=\\frac{Nk}{V}=\\frac PT$, así que $PV=NkT$ — la ecuación de estado del gas ideal, recuperada de PURO CONTEO: no se supo nada de fuerzas ni de colisiones; solo cuántos microestados hay y cómo se redistribuyen.',
        '**(c) El número ancla.** Un mol a 300 K: $E=\\frac32RT=\\frac32\\left(8.314\\right)\\left(300\\right)\\approx3.7$ kJ — la escala de energía traslacional de un mol de gas monoatómico, del tamaño que la Termodinámica conocía de antes.',
        '**(d) El cierre del programa.** La Nota 13 prometía deducir los promedios macroscópicos desde los microscópicos; aquí la promesa se cobra entera: contar ($\\Omega$) → entropizar ($S=k\\ln\\Omega$) → derivar ($\\frac1T$, $\\frac PT$) → ecuación de estado. La estadística FUNCIONA — y la validación completa (el valor absoluto de $S$ contra las tablas termodinámicas) solo esperará el factor $N!$ que esta nota no trae.',
      ],
      result: '\\frac{\\partial S}{\\partial E}=\\frac1T\\;\\Rightarrow\\;E=\\tfrac32NkT,\\qquad \\frac{\\partial S}{\\partial V}=\\frac PT\\;\\Rightarrow\\;PV=NkT',
    },
  ],

  exercises: [
    {
      id: 'ej15-1',
      title: 'La celda σ₀: por qué Ω es un número y no un infinito',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'El resultado $\\Omega=\\frac1{\\sigma_0}\\frac{\\partial\\omega}{\\partial E}$ divide por una celda $\\sigma_0$ que el apunte nunca cierra numéricamente. (a) ¿Por qué SIN la celda el «número de microestados» de una región continua sería infinito? (b) ¿Qué fija el tamaño de la celda, y qué conexión dejó abierta la Nota 13 (pág. 9)? (c) ¿Por qué $\\ln\\Omega$ exige que $\\Omega$ sea adimensional? (d) ¿Qué papel juega la misma celda en la tercera ley ($\\Omega\\to1$ cuando $T\\to0$)?',
      hint: 'El espacio de fases es continuo: sin un tamaño mínimo de celda, una región finita contiene infinitos puntos.',
      solution: [
        '(a) El espacio de fases de $6N$ dimensiones es CONTINUO: una región finita de él contiene infinitos puntos. Contar microestados sin una celda daría infinito, y $S=k\\ln\\Omega$ no tendría sentido alguno — la celda es lo que convierte la medida geométrica (un hipervolumen) en un conteo (un número de celdas).',
        '(b) El tamaño mínimo lo fija la cuántica: el principio de incertidumbre ($\\Delta q\\,\\Delta p\\ge h$) descompone el espacio de fases en celdas de $h^{3N}$ — la Nota 13 lo recuadra en su pág. 9. La Nota 15 usa la celda $\\sigma_0$ SIN cerrar esa conexión (y la grafía $\\sigma/S$ del manuscrito es ambigua — errata registrada): queda como pieza abierta del encadenamiento.',
        '(c) El logaritmo solo actúa sobre números PUROS: $\\ln$ de una cantidad con unidades no está definido. $\\Omega$ adimensional = hipervolumen dividido por celda de las mismas dimensiones — el puente continuo→discreto que todo el conteo del curso atraviesa.',
        '(d) Con la celda fija, $\\Omega$ cuenta celdas ocupadas: en el límite $T\\to0$ el sistema cae a su estado fundamental y queda $\\Omega\\to1$ — la tercera ley como «una sola celda ocupada» (con el matiz de la entropía residual si el fundamental es $g$-veces degenerado: $\\Omega\\to g$, $S\\to k\\ln g$).',
      ],
    },
    {
      id: 'ej15-2',
      title: 'El test de extensividad y la pieza que falta',
      source: 'complement',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'Duplique el sistema: $(E,V,N)\\to(2E,2V,2N)$. (a) Aplique la fórmula final del profesor y muestre que la entropía NO se duplica: calcule el exceso exacto. (b) Interprete: ¿qué tipo de conteo produce ese exceso? (c) ¿Qué pieza lo corrige (el factor $N!$ de Gibbs), por qué esta nota NO la introduce, y cuándo llegará en el curso? (d) Conecte con el matiz de la Nota 14: «partículas idénticas físicamente, etiquetadas para el conteo».',
      hint: 'Al duplicar E y N a la vez, (4πmE/3N)^{3/2} no cambia; solo el V del logaritmo se duplica.',
      solution: [
        '**(a) El cálculo.** $S(2E,2V,2N)=2Nk\\left[\\frac32+\\ln\\left\\{\\frac{2V}{\\sigma_0}\\left(\\frac{4\\pi m\\cdot2E}{3\\cdot2N}\\right)^{3/2}\\right\\}\\right]=2Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}+\\ln2\\right]=2S+2Nk\\ln2$ — el exceso es $2Nk\\ln2$: duplicar el sistema «genera» entropía extra, violando la extensividad que la Termodinámica exige.',
        '**(b) La lectura.** El exceso $\\ln2$ por partícula es la firma del conteo ETIQUETADO: al juntar dos mitades idénticas, el conteo con etiquetas sigue distinguiendo «la partícula de la mitad izquierda que pasa a la derecha» — cuenta como configuraciones nuevas lo que macroscópicamente no cambia nada. Es la paradoja de Gibbs: la «mezcla» de dos gases IDÉNTICOS parecería generar entropía, y no debería.',
        '**(c) La pieza y su calendario.** Dividir $\\Omega$ por $N!$ elimina las permutaciones de etiquetas que no son estados distintos — pero ESTA nota no lo hace: el hueco es consciente del profesor y queda registrado como paradoja pendiente, sin rellenarse en falso. El curso lo traerá con las Notas 18/19 (la $Q=q^N/N!$ del límite clásico) — anticiparlo sí, inventarlo no.',
        '**(d) La conexión con la Nota 14.** Es EL MISMO matiz de la tabla 4×2: «physically identical» pero etiquetadas $a,b,c,d$ — el espíritu Maxwell–Boltzmann. Allá, con 4 partículas, la etiqueta era una convención inocente; acá, a escala $10^{23}$, cuesta exactamente el exceso de extensividad que el test acaba de exponer: $2Nk\\ln2$.',
      ],
    },
    {
      id: 'ej15-3',
      title: 'Lo que S sí dice bien: crecer con V y con E',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'La pieza que falta (el $N!$) estropea la extensividad de $S$, pero NO su dependencia con $V$ y $E$. (a) Para un mol de gas monoatómico a 300 K, calcule la energía $E=\\frac32NkT$. (b) Si el gas se expande libremente (energía constante) al doble de volumen, calcule $\\Delta S$ con la fórmula del profesor y verifique que es la respuesta termodinámica correcta. (c) Compare con el exceso $2Nk\\ln2$ del test de extensividad: ¿por qué el mismo $\\ln2$ allí es un defecto y aquí es física exacta?',
      hint: 'A E fija, el único término que cambia es Nk ln V; y por mol Nk = R.',
      solution: [
        '**(a) La energía.** Para un mol, $Nk=R$: $E=\\frac32RT=\\frac32\\left(8.314\\right)\\left(300\\right)\\approx3.7$ kJ — la energía traslacional de un mol de gas monoatómico a temperatura ambiente.',
        '**(b) La expansión.** A $E$ constante, el único término de $S$ que cambia es $Nk\\ln V$: $\\Delta S=Nk\\ln\\frac{V_2}{V_1}=Nk\\ln2$; por mol, $\\Delta S=R\\ln2=\\left(8.314\\right)\\left(0.693\\right)\\approx5.8$ J·K⁻¹ — exactamente el resultado termodinámico de la expansión libre de un gas ideal. La fórmula del profesor acierta de pleno en las derivadas respecto a $V$ y $E$: el defecto del $N!$ es un corrimiento que depende solo de $N$, y por eso no toca $\\frac{\\partial S}{\\partial V}$ ni $\\frac{\\partial S}{\\partial E}$.',
        '**(c) El mismo ln 2, dos papeles.** En el test de extensividad, el $2Nk\\ln2$ aparece al UNIR dos gases idénticos — donde la Termodinámica exige $\\Delta S=0$ porque no pasa nada: allí es el defecto. En la expansión, el $Nk\\ln2$ aparece porque el gas REALMENTE pasa a tener el doble de volumen accesible: aquí es física exacta. Mismo número, criterio físico distinto — la paradoja de Gibbs condensada en una línea: el conteo etiquetado no distingue «más volumen» de «otras etiquetas».',
      ],
    },
    {
      id: 'ej15-4',
      title: 'El gas ideal en dos dimensiones: toda la maquinaria en miniatura',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La maquinaria de la nota es general — pásela al gas ideal bidimensional: $N$ partículas en una caja plana de área $A$, con $2N$ componentes de momento. (a) Escriba $\\omega(E,A,N)$: la esfera de momentos es ahora de dimensión $2N$ y radio $\\sqrt{2mE}$. (b) Derive $\\Omega=\\frac1{\\sigma_0}\\frac{\\partial\\omega}{\\partial E}$ mostrando la cancelación análoga. (c) Con Stirling, ensamble $S$ y compare su estructura con la fórmula 3D del profesor. (d) Recupere $E(T)$ y la ecuación de estado — y explique la equipartición por dimensión. (Complemento didáctico: la generalización dimensional no está en el apunte; el caso 3D del profesor es el patrón.)',
      hint: 'V_{2N}(R) = π^N R^{2N}/Γ(N+1) con Γ(N+1) = N·Γ(N); y en 2D cada partícula tiene 2 grados de libertad.',
      solution: [
        '**(a) La esfera 2N.** Las posiciones dan $A^N$ ($N$ partículas en el plano); los $2N$ momentos llenan la esfera de radio $\\sqrt{2mE}$: \n$$\\omega(E,A,N)=A^N\\,\\frac{\\pi^{N}\\left(2mE\\right)^{N}}{\\Gamma(N+1)}$$\n — se usó $V_{2N}=\\frac{\\pi^NR^{2N}}{\\Gamma\\left(N+1\\right)}$ (la fórmula general de la Nota 13p con dimensión $2N$).',
        '**(b) La derivada y su cancelación.** $\\frac\\partial{\\partial E}\\left(2mE\\right)^N=N(2m)^NE^{N-1}$, y ese $N$ cancela exactamente el $\\frac1{\\Gamma(N+1)}$ vía $\\Gamma(N+1)=N\\,\\Gamma(N)$: \n$$\\Omega=\\frac1{\\sigma_0}\\,A^N\\frac{\\pi^N(2m)^N}{\\Gamma(N)}E^{N-1}$$\n — el exponente baja de $N$ a $N-1$: la misma mordida de la derivada que en 3D, ahora visible con menos ruido notacional.',
        '**(c) El ensamblaje.** $\\frac Sk=N\\ln A+N\\ln\\pi+N\\ln(2m)+\\left(N-1\\right)\\ln E-\\ln\\Gamma(N)-\\ln\\sigma_0+\\ldots$; con Stirling $\\ln\\Gamma(N)\\approx N\\ln N-N$, el $-1$ despreciado frente a $N$ y los términos de orden $\\ln N$ fuera: \n$$S(E,A,N)=Nk\\left[1+\\ln\\left\\{\\frac{A}{\\sigma_0}\\left(\\frac{2\\pi mE}{N}\\right)\\right\\}\\right]$$\n — la estructura del profesor con $\\frac d2=1$ en lugar de $\\frac32$ y $\\frac{4\\pi}d=2\\pi$ en lugar de $\\frac{4\\pi}3$: un medio $kT$ por grado de libertad, y el $\\frac d2$ por partícula es la mitad de la dimensionalidad. (Mismo hueco del $N!$, heredado del patrón.)',
        '**(d) La Termodinámica.** $\\frac{\\partial S}{\\partial E}=\\frac{Nk}{E}=\\frac1T$ da $E=NkT$ — dos grados de libertad por partícula, $\\frac12kT$ cada uno: equipartición por dimensión ✓. Y $\\frac{\\partial S}{\\partial A}=\\frac{Nk}{A}=\\frac PT$ da $PA=NkT$ — la ecuación de estado 2D. La maquinaria contar→geometrizar→derivar→logaritmo no sabe cuántas dimensiones tiene el mundo: se le cambia el parámetro $d$ y sigue funcionando — el mismo esqueleto que reciclarán el fotón (Nota 22), el fonón (Nota 24) y el electrón (Nota 26).',
      ],
    },
  ],

  applications: [
    'La **proto-Sackur–Tetrode**: la fórmula del profesor trae la estructura completa de la ecuación de Sackur–Tetrode (el $\\frac32$, el $V$ y el $E$ por partícula) — solo le falta el $N!$; con él, el valor absoluto de $S$ de los gases nobles monoatómicos se reproduce contra las tablas termodinámicas con desvíos del orden del 1%: la validación experimental que el curso tiene pendiente.',
    'La **ecuación de estado recuperada del conteo**: $E=\\frac32NkT$ y $PV=NkT$ salen de dos derivadas de $S$ — la prueba de que «contar microestados» ES Termodinámica: el programa que la Nota 13 abrió con el contraste promedios/empirismo queda pagado.',
    'El **orden de magnitud de $S$** es el número-ancla pendiente de la orientación: evaluar $S$ para 1 mol en condiciones estándar y comparar con tablas — con la advertencia registrada de que el valor absoluto exige el $N!$ que esta nota no trae (paradoja pendiente, no se rellena en falso).',
    'El **patrón de conteo** que la segunda mitad del curso recicla íntegro: contar → geometrizar (esfera de $dN$ dimensiones) → derivar ($\\partial\\omega/\\partial E$) → logaritmo con Stirling — exactamente el mismo esqueleto del fotón (22), el fonón (24) y el electrón (26), cada uno con su $\\Gamma$ y su densidad de estados.',
  ],

  synthesis: [
    'La estrategia Cavalieri en forma operativa: $\\Omega=\\frac{\\sigma(E,V,N)}{\\sigma_0}=\\frac1{\\sigma_0}\\frac{\\partial W}{\\partial E}$ — la superficie difícil se sustituye por el volumen fácil y una derivada (la analogía $\\frac43\\pi R^3\\to4\\pi R^2$ llega intacta desde la Nota 13).',
    'El gas ideal es geometría pura: las posiciones se integran a $V^N$ ($N$ partículas, no $3N$) y los momentos llenan la esfera de $3N$ dimensiones y radio $\\sqrt{2mE}$.',
    'El reescalado $\\gamma_i=P_i/R$ aísla TODA la energía en el factor $R^{3N}=(2mE)^{3N/2}$; $C_{3N}$ es un número puro (el volumen de la esfera unidad) que el truco gaussiano fija con la $\\Gamma$: $C_N=\\frac{\\pi^{N/2}}{\\frac N2\\Gamma\\left(\\frac N2\\right)}$.',
    'La derivada $\\partial\\omega/\\partial E$ muerde un exponente ($\\frac{3N}2\\to\\frac{3N}2-1$) y cancela el $\\frac1{3N/2}$ del $C_{3N}$: el $\\Omega$ RECUADRADO queda con $\\Gamma\\!\\left(\\frac{3N}2\\right)$ limpio.',
    'Stirling (usada sin prueba — pendiente registrada) convierte el logaritmo gigante en aritmética de orden $N$: \n$$S(E,V,N)=Nk\\left[\\frac32+\\ln\\left\\{\\frac{V}{\\sigma_0}\\left(\\frac{4\\pi mE}{3N}\\right)^{3/2}\\right\\}\\right]$$\n — la primera entropía CALCULADA del curso, estructura de Sackur–Tetrode SIN el $N!$ (paradoja pendiente).',
    'El ciclo se cierra fuera del apunte (complemento): $\\frac{\\partial S}{\\partial E}=\\frac1T\\Rightarrow E=\\frac32NkT$ y $\\frac{\\partial S}{\\partial V}=\\frac PT\\Rightarrow PV=NkT$ — la ecuación de estado nacida del conteo: la estadística funciona.',
  ],

  date: '26-3-2025',
  syllabus: 'U2 · Tema 17',
  provenance:
    'Base: Nota 15 del profesor (clase del 26-3-2025, 7 págs., la última en blanco; referencia «Groiner ch. 5» = Greiner, Thermodynamics and Statistical Mechanics, errata registrada) — análisis statistical-knowledge/notes/NOTA_15.md y transcripción TRANS-L1-N15.md. Los ejemplos 1–2 desarrollan los pasos concretos del cálculo de S que el propio profesor montó en clase (la reducción a la esfera con el reescalado γᵢ=Pᵢ/R y el truco gaussiano comprimido, págs. 2–5; el Ω recuadrado por ∂ω/∂E con la cancelación del 3N/2 y el ensamblaje con Stirling hasta la fórmula recuadrada, págs. 5–6); el ejemplo 3 (recuperar T y P de S) y los cuatro ejercicios son complementos conforme a las lagunas 2, 3 y 6 de DIDACTIC_ORIENTATION.md — la verificación termodinámica y la generalización 2D van marcadas como complemento, no como contenido del profesor; el factor N! queda como paradoja pendiente (llegará con las Notas 18/19), sin rellenarse en falso.',
}
