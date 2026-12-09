// ════════════════════════════════════════════════════════════════════════════
// ENRIQUECIMIENTO — Nota 14 «Some Statistical Concepts»
// ════════════════════════════════════════════════════════════════════════════
// Se fusiona SOBRE la ficha base (lote1-b.ts, sm-14) en index.ts: añade los
// objetivos, los ejemplos resueltos de primera clase, los ejercicios con
// solución diferida, las aplicaciones, la síntesis y los metadatos (fecha,
// sílabo, procedencia). La ficha base ya trae viñeta, montaje, derivación
// guiada, resultados clave, escalera de pistas y preguntas de examen — este
// archivo NO repite nada de eso: sus ejemplos y ejercicios EXTENDEN la ficha.
//
// REGLA de fidelidad (statistical-knowledge/): la base es la Nota 14 del
// profesor (clase del 25-3-2025, 11 págs.), analizada en notes/NOTA_14.md y
// transcrita en transcripts/TRANS-L1-N14.md. Los tres ejemplos desarrollan
// los repartos combinatorios y la cadena maximizadora que el propio profesor
// construyó en clase (la tabla 4×2 y su verificación fila a fila con las
// factoriales expandidas, págs. 1–4; la cadena S=k ln Ω → Stirling → entropía
// de Gibbs con el control numérico del profesor, págs. 5–7; la maximización
// con dos restricciones hasta el recuadro ROJO de la pág. 11); los ejercicios
// siguen los «ejercicios representativos a preparar» de DIDACTIC_ORIENTATION.md
// (la variante de 3 niveles, la verificación del sistema 4×2 con el recuadro
// rojo). El matiz «idénticas físicamente / etiquetadas para el conteo» y el
// hueco del N! se marcan como paradoja pendiente — no se rellena en falso.

import type { SmLessonEnrichment } from '../types'

export const ENRICH_14: SmLessonEnrichment = {
  objectives: [
    'Distinguir microestado y macroestado con la tabla ancla del profesor (4 partículas $a,b,c,d$ en 2 niveles: los 16 microestados A–P y los 5 macroestados I–V), y definir la distribución $\\{n_1,\\ldots,n_r\\}$ como la especificación completa de un macroestado.',
    'Contar los microestados de un macroestado con $\\Omega=\\frac{N!}{n_1!\\cdots n_r!}$ (ec. (1), recuadrada) — verificándola fila a fila como el profesor — y asignar probabilidades $P_J=\\frac{\\Omega_J}{r^N}$ bajo la hipótesis de equiprobabilidad heredada de la Nota 13.',
    'Pasar de la hipótesis de Boltzmann $S=k\\ln\\Omega$ a la entropía de Gibbs $S=-k\\sum_i n_i\\ln\\frac{n_i}{N}$ (recuadrada) mediante Stirling $\\ln x!\\approx x\\ln x-x$ — con el control numérico del profesor ($\\ln100!\\approx364$ frente a $361$).',
    'Derivar la forma diferencial $dS=-k\\sum_i\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i$ (ec. (3), recuadrada) y entender su validez para cualquier redistribución.',
    'Maximizar $S$ bajo las DOS restricciones del sistema aislado ($dN=0$, $dU=0$) con multiplicadores («each term must be zero»): de ahí salen la condición de equilibrio $\\frac{n_i}{N}=e^{\\alpha/k}e^{\\beta\\varepsilon_i/k}$ y, al normalizar, la función de partición $\\mathcal Z$.',
    'Identificar los multiplicadores comparando $dS$ con la primera ley ($\\beta=-\\frac1T$, $\\mu=kT\\ln\\mathcal Z$) y leer el resultado final (recuadro en ROJO, pág. 11): $P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}$, la distribución de Maxwell–Boltzmann.',
  ],

  examples: [
    {
      id: 'ex14-1',
      title: 'La tabla 4×2 y la verificación fila a fila del conteo Ω = N!/∏nᵢ!',
      source: 'professor',
      statement:
        'El ancla completa de las págs. 1–4: cuatro partículas $a,b,c,d$ en dos niveles $\\varepsilon_1,\\varepsilon_2$ («the particles are assumed to be physically identical»). (a) Cuente los microestados sin listarlos y agrúpelos en macroestados. (b) Verifique fila a fila el conteo $\\Omega=\\frac{N!}{n_1!\\cdots n_r!}$ (ec. (1), recuadrada) con las factoriales expandidas numéricamente, como las escribe el profesor en la pág. 4. (c) Calcule las probabilidades $P_J=\\frac{\\Omega_J}{r^N}$ (ec. (2)) y su control. (d) Léalo en la escala real: el ejemplo del propio apunte de 10 partículas en 3 niveles, y «Real Thermodynamics deals with $10^{23}$ particles and $10^{15}$ energy levels».',
      solution: [
        '**(a) El conteo de control.** Cada partícula tiene 2 opciones, y las opciones son independientes: $2^4=16$ microestados (las columnas A–P del apunte, de $\\{abcd\\,|\\,-\\}$ a $\\{-\\,|\\,abcd\\}$). Agrupados por ocupaciones quedan 5 macroestados: I(4,0), II(3,1), III(2,2), IV(1,3), V(0,4) — para especificar el macroestado basta indicar CUÁNTOS hay en cada nivel: la distribución $\\{n_i\\}$.',
        '**(b) La verificación del profesor, con factoriales expandidas.** \n$$\\Omega_{II}=\\frac{4!}{3!\\,1!}=\\frac{4\\cdot3\\cdot2\\cdot1}{3\\cdot2\\cdot1\\times1}=4,\\qquad \\Omega_{III}=\\frac{4!}{2!\\,2!}=\\frac{4\\cdot3\\cdot2\\cdot1}{2\\cdot1\\times2\\cdot1}=6$$\n e igual $\\Omega_I=\\Omega_V=1$, $\\Omega_{IV}=4$. Por qué funciona: $\\frac{N!}{\\prod n_i!}$ cuenta todas las ordenaciones de las 4 etiquetas y descuenta las permutaciones internas de cada nivel — las que, mirando solo las ocupaciones, no se notan.',
        '**(c) Las probabilidades y su control.** Con cada microestado equiprobable (la hipótesis de la Nota 13, aquí usada como tal): $P_J=\\frac{\\Omega_J}{16}$, es decir $\\frac1{16},\\frac4{16},\\frac6{16},\\frac4{16},\\frac1{16}$. El control cierra la tabla: $\\sum_J\\Omega_J=1+4+6+4+1=16=2^4$ ✓ — todos los microestados quedaron contados exactamente una vez.',
        '**(d) La escala real.** El apunte salta a 10 partículas en 3 niveles: $3^{10}=59.049$ microestados frente a solo $\\approx60$ macroestados distinguibles — los microestados se multiplican, los macroestados apenas crecen. Y la Termodinámica real ($10^{23}$ partículas, $10^{15}$ niveles) hace esa razón astronómica: por eso el pico de $P_J$ será una aguja y vale el recuadro de la pág. 5: «The maximum macrostate corresponds to the equilibrium state».',
      ],
      result: '\\Omega=\\frac{N!}{\\prod_i n_i!}:\\qquad \\Omega_{I,II,III,IV,V}=1,\\ 4,\\ 6,\\ 4,\\ 1\\quad\\text{con}\\quad P_J=\\frac{\\Omega_J}{2^4}',
    },
    {
      id: 'ex14-2',
      title: 'De S = k ln Ω a la entropía de Gibbs, con el control numérico de Stirling',
      source: 'professor',
      statement:
        'La cadena de las págs. 5–7: partiendo de la hipótesis de Boltzmann $S=k\\ln\\Omega$ (recuadrada, pág. 5) con $\\Omega=\\frac{N!}{\\prod_i n_i!}$, aplique la aproximación de Stirling $\\ln x!\\approx x\\ln x-x$ (con el control numérico del profesor) y llegue a la entropía de Gibbs $S=-k\\sum_i n_i\\ln\\frac{n_i}{N}$ (recuadrada en la pág. 7) mostrando la cancelación de los términos lineales y el reordenamiento final.',
      solution: [
        '**El control de Stirling, primero.** Para $x=100$: $\\ln100!\\approx364$ frente a $100\\ln100-100\\approx361$ — error de ~1%, y cada vez mejor («for very large x, the approximation is very accurate»). Es la disciplina del profesor: la herramienta se controla numéricamente ANTES de usarse. (Y el aviso de límites: con $x=4$, el de la tabla, sería pésima — $\\ln4!\\approx3.2$ frente a $4\\ln4-4\\approx1.5$: Stirling es herramienta del límite termodinámico, no de las tablas de juguete.)',
        '**Aplicarla a todos los factoriales.** \n$$S=k\\left[\\ln N!-\\sum_i\\ln n_i!\\right]=k\\left[(N\\ln N-N)-\\sum_i(n_i\\ln n_i-n_i)\\right]$$\n — Stirling entra en el $N!$ y en cada $n_i!$ por igual.',
        '**La cancelación clave.** Como la distribución conserva las partículas, $\\sum_i n_i=N$: los términos lineales se comen entre sí ($-N+\\sum_i n_i=0$) y queda \n$$S=k\\left[N\\ln N-\\sum_i n_i\\ln n_i\\right]$$\n — sin ninguna aproximación extra: la estructura de la distribución hizo la limpieza.',
        '**El reordenamiento final.** $N\\ln N=\\left(\\sum_i n_i\\right)\\ln N=\\sum_i n_i\\ln N$, así que $S=k\\sum_i n_i\\left(\\ln N-\\ln n_i\\right)=k\\sum_i n_i\\ln\\frac N{n_i}$, es decir (recuadrada, pág. 7): \n$$S=-k\\sum_{i=1}^r n_i\\ln\\frac{n_i}{N}=-Nk\\sum_i\\frac{n_i}{N}\\ln\\frac{n_i}{N}$$\n — la entropía de Gibbs: una función SOLO de las fracciones de ocupación $\\frac{n_i}{N}$, con $N$ de prefactor en la segunda forma. El macroestado tiene entropía propia, calculable sin contar nada a mano.',
      ],
      result: 'S=-k\\sum_{i=1}^r n_i\\ln\\frac{n_i}{N}=-Nk\\sum_i\\frac{n_i}{N}\\ln\\frac{n_i}{N}',
    },
    {
      id: 'ex14-3',
      title: 'La maximización con dos restricciones: hasta el recuadro rojo',
      source: 'professor',
      statement:
        'El corazón de la nota (págs. 8–11): para un sistema aislado ($N=\\text{ct}$, $U=\\sum_i n_i\\varepsilon_i=\\text{ct}$), maximice $S$ con las DOS restricciones $dN=\\sum_i dn_i=0$ y $dU=\\sum_i\\varepsilon_i\\,dn_i=0$ — sumando $\\alpha\\,dN+\\beta\\,dU$ como hace el apunte — hasta el resultado final, recuadrado EN ROJO en la pág. 11: $P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}$. Identifique $\\beta$ y $\\mu$ comparando $dS$ con la primera ley.',
      solution: [
        '**Montar la ecuación con las restricciones.** En el equilibrio $S$ es máxima ($dS=0$), pero los $dn_i$ NO son independientes: arrastran $dN=0$ y $dU=0$. El apunte suma las restricciones multiplicadas: $\\alpha\\,dN+\\beta\\,dU=0$, y sustituyendo el $dS$ de la ec. (3): \n$$\\sum_i\\left[-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i\\right]dn_i=0$$\n — «collecting terms»: con las restricciones absorbidas por $\\alpha$ y $\\beta$, los $dn_i$ restantes SÍ son independientes y «each term of this equation must be zero» (la técnica de los multiplicadores de Lagrange, que el apunte maneja sin nombrarla).',
        '**La condición de equilibrio.** $-k\\ln\\frac{n_i}{N}+\\alpha+\\beta\\varepsilon_i=0$ despeja \n$$\\frac{n_i}{N}=e^{\\alpha/k}\\,e^{\\beta\\varepsilon_i/k}$$\n — «these are the conditions for equilibrium» (pág. 9): la distribución de equilibrio es exponencial en la energía. Todo lo que sigue es fijar las dos constantes.',
        '**La normalización trae la función de partición.** $1=\\sum_i\\frac{n_i}{N}=e^{\\alpha/k}\\sum_i e^{\\beta\\varepsilon_i/k}$ define $e^{\\alpha/k}=\\frac1{\\mathcal Z}$ con \n$$\\mathcal Z=\\sum_{i=1}^r e^{\\beta\\varepsilon_i/k}$$\n — «this quantity plays a very important role in statistical mechanics; it is called the partition function» (pág. 9): la normalización de la exponencial ya tenía nombre propio.',
        '**Identificar β y μ, y el recuadro rojo.** Con la distribución de equilibrio, $\\ln\\frac{n_i}{N}=\\frac{\\beta\\varepsilon_i}k-\\ln\\mathcal Z$, así que $dS=-\\beta\\sum\\varepsilon_i\\,dn_i+k\\ln\\mathcal Z\\sum dn_i=-\\beta\\,dU+k\\ln\\mathcal Z\\,dN$. Comparando con la primera ley $dU=TdS-pdV+\\mu\\,dN$ (es decir $dS=\\frac{dU}T+\\frac pT dV-\\frac\\mu T dN$): \n$$\\beta=-\\frac1T,\\qquad\\mu=kT\\ln\\mathcal Z$$\n y el cierre, recuadrado EN ROJO (pág. 11): $P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}$ — la distribución de Maxwell–Boltzmann. (Convención: el exponente del profesor lleva $\\beta<0$; McQuarrie escribe $e^{-\\beta E}$ con $\\beta>0$ — misma física, la forma unificada del curso es $e^{-\\varepsilon/kT}$.)',
      ],
      result: '\\frac{n_i}{N}=\\frac{e^{\\beta\\varepsilon_i/k}}{\\mathcal Z}\\;\\xrightarrow[\\ \\beta=-1/T\\ ]{}\\;P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}\\quad(\\mu=kT\\ln\\mathcal Z)',
    },
  ],

  exercises: [
    {
      id: 'ej14-1',
      title: 'Idénticas físicamente, etiquetadas para el conteo',
      source: 'complement',
      difficulty: 1,
      type: 'conceptual',
      statement:
        'El apunte subraya «The particles are assumed to be physically identical» — y sin embargo la tabla las etiqueta $a,b,c,d$ y el conteo $\\Omega=\\frac{N!}{\\prod n_i!}$ cuenta ordenaciones de etiquetas. (a) ¿Qué contaría el conteo si las partículas fueran indistinguibles TAMBIÉN para el conteo? (b) ¿Por qué la etiqueta es exactamente el espíritu de Maxwell–Boltzmann? (c) ¿Qué defecto anticipa esa convención cuando $N\\sim10^{23}$, y cómo lo heredará la Nota 15? (El hueco queda marcado como paradoja pendiente — no se resuelve en falso.)',
      hint: 'Si no hay etiquetas, ¿de cuántas maneras se escribe el macroestado (2,2)?',
      solution: [
        '(a) Sin etiquetas, un microestado ES la lista de ocupaciones: el macroestado (2,2) tendría UNA sola configuración, y los 16 microestados de la tabla colapsarían a 5. El conteo con etiquetas multiplica por las permutaciones que una foto macroscópica no distingue.',
        '(b) Ésa es exactamente la estadística de Maxwell–Boltzmann: partículas idénticas en su física (misma masa, mismo espectro) pero DISTINGUIBLES en el conteo. La tabla 4×2 lo enseña en pequeño: $\\Omega_{III}=\\frac{4!}{2!2!}=6$ cuenta los seis pares $\\{ab|cd\\}$, $\\{ac|bd\\}$, … — el mismo macroestado (2,2) seis veces, porque las etiquetas se reparten de seis maneras.',
        '(c) Con $N\\sim10^{23}$ el conteo etiquetado infla $\\Omega$ por un factor del orden de $N!$, y la entropía que de él sale NO es exactamente extensiva: la Nota 15 heredará ese defecto (su fórmula final trae el hueco del factor $N!$ de Gibbs — paradoja de Gibbs: la «mezcla» de dos gases idénticos no debería generar entropía, y el conteo etiquetado sí la genera). El curso lo traerá con las Notas 18/19 (vía $Q=q^N/N!$); mientras tanto se marca como pendiente, sin rellenarlo en falso.',
      ],
    },
    {
      id: 'ej14-2',
      title: 'La forma diferencial dS y la cancelación de los términos extra',
      source: 'professor',
      difficulty: 2,
      type: 'derivacion',
      statement:
        'La derivación de las págs. 7–8 del apunte: desde la entropía de Gibbs $S=-k\\sum_i n_i\\ln\\frac{n_i}{N}$, calcule el diferencial $dS$ expandiendo $d\\left\\{n_i\\ln\\frac{n_i}{N}\\right\\}$, y muestre que los términos que no son logarítmicos se cancelan usando $dN=\\sum_i dn_i$ y $\\sum_i\\frac{n_i}{N}=1$ — hasta la ec. (3) recuadrada: $dS=-k\\sum_i\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i$.',
      hint: 'Al derivar n ln(n/N) salen cuatro términos; clasifícalos por los que traen dnᵢ y los que traen dN.',
      solution: [
        '**Expandir el producto.** $d\\left\\{n_i\\ln\\frac{n_i}{N}\\right\\}=\\ln\\frac{n_i}{N}\\,dn_i+n_i\\,d\\left(\\ln n_i-\\ln N\\right)=\\ln\\frac{n_i}{N}\\,dn_i+dn_i-\\frac{n_i}{N}dN$ — la regla del producto más el diferencial del logaritmo: $d\\ln n_i=\\frac{dn_i}{n_i}$, que multiplicado por el $n_i$ de adelante da exactamente $dn_i$ (y análogamente el término en $N$).',
        '**Sumar sobre i y clasificar.** \n$$dS=-k\\sum_i\\left[\\ln\\frac{n_i}{N}\\,dn_i+dn_i-\\frac{n_i}{N}dN\\right]=-k\\left[\\sum_i\\ln\\frac{n_i}{N}\\,dn_i+\\underbrace{\\sum_i dn_i}_{=\\,dN}-\\underbrace{\\sum_i\\frac{n_i}{N}}_{=\\,1}dN\\right]$$\n — los dos términos extra son $dN-dN=0$: las identidades de la distribución los anulan por construcción.',
        '**El resultado y su lectura.** Queda la ec. (3), RECUADRADA en la pág. 8: \n$$dS=-k\\sum_{i=1}^r\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i$$\n — válida «for any process through which the system may be taken when no restriction is imposed on the nature of the redistribution»: el cambio de entropía depende solo de los CAMBIOS de ocupación, con los $\\ln\\frac{n_i}{N}$ de coeficientes. Esos coeficientes son exactamente lo que la maximización de la pág. 9 pondrá a cero en el equilibrio — el diferencial ya trae la condición escondida.',
      ],
    },
    {
      id: 'ej14-3',
      title: 'La variante de 4 partículas en 3 niveles',
      source: 'complement',
      difficulty: 2,
      type: 'calculo',
      statement:
        'La variante que el propio apunte insinúa al saltar de la tabla 4×2 al ejemplo de 10 partículas y 3 niveles: ahora 4 partículas y TRES niveles. (a) Cuente los microestados. (b) Cuente los macroestados distinguibles (las soluciones de $n_1+n_2+n_3=4$) y clasifíquelos por tipo. (c) Calcule el $\\Omega$ de cada tipo y verifique el control $\\sum\\Omega=3^4$. (d) ¿Cuál es el macroestado más probable y cuánto vale su probabilidad?',
      hint: 'Los tipos de (n₁,n₂,n₃) con suma 4 son (4,0,0), (3,1,0), (2,2,0), (2,1,1) — cuenta las permutaciones de cada tipo.',
      solution: [
        '**(a) Microestados.** Tres opciones por partícula y 4 partículas independientes: $3^4=81$ microestados — el conteo de control.',
        '**(b) Macroestados.** Las soluciones no negativas de $n_1+n_2+n_3=4$ son 15: el tipo (4,0,0) con 3 posiciones de nivel, el (3,1,0) con 6, el (2,2,0) con 3 y el (2,1,1) con 3 — $3+6+3+3=15$ ✓. Comparado con los 81 microestados: los macroestados distinguibles son apenas el 19%.',
        '**(c) Los Ω y el control.** $\\Omega_{(4,0,0)}=\\frac{4!}{4!\\,0!\\,0!}=1$; $\\Omega_{(3,1,0)}=\\frac{4!}{3!\\,1!\\,0!}=4$; $\\Omega_{(2,2,0)}=\\frac{4!}{2!\\,2!\\,0!}=6$; $\\Omega_{(2,1,1)}=\\frac{4!}{2!\\,1!\\,1!}=12$. El control: $3(1)+6(4)+3(6)+3(12)=3+24+18+36=81=3^4$ ✓ — todos los microestados contados una sola vez, como el $16$ de la tabla del profesor.',
        '**(d) El más probable.** Los macroestados del tipo (2,1,1) ganan: cada uno concreto (p. ej. $n_1=2,n_2=1,n_3=1$) tiene $P=\\frac{12}{81}=\\frac4{27}\\approx15\\%$, el máximo de la distribución; el tipo completo reúne $\\frac{36}{81}=\\frac49$ de toda la probabilidad. La lección que escala: los macroestados «equilibrados» dominan el conteo, y con $N\\sim10^{23}$ esa dominación será absoluta — el pico de la pág. 5 del apunte.',
      ],
    },
    {
      id: 'ej14-4',
      title: 'El recuadro rojo contra la tabla: el equilibrio del 4×2 a kT = 1/ln 3',
      source: 'complement',
      difficulty: 3,
      type: 'integrador',
      statement:
        'La comprobación que cierra el círculo: con las energías que el profesor asigna al sistema 4×2 en la Nota 14p ($\\varepsilon_1=1$, $\\varepsilon_2=2$) y una temperatura tal que $kT=\\frac1{\\ln3}$: (a) calcule los factores de Boltzmann y la función de partición $Z$. (b) Calcule $P_1$ y $P_2$ y las ocupaciones medias de $N=4$ partículas. (c) ¿A qué macroestado de la tabla corresponde el equilibrio, y a qué $E_T$? (d) ¿Qué temperatura implícita tiene la TABLA (con sus 16 microestados equiprobables)? Recorra el mando térmico: ¿dónde cae el equilibrio cuando $T\\to\\infty$ y cuando $T\\to0$?',
      hint: 'e^{−ε₁/kT} con kT = 1/ln 3 es e^{−ln 3} = 1/3; y con los 16 microestados equiprobables, cada partícula está en cada nivel con probabilidad 1/2.',
      solution: [
        '**(a) Los factores de Boltzmann.** Con $kT=\\frac1{\\ln3}$: $e^{-\\varepsilon_1/kT}=e^{-\\ln3}=\\frac13$ y $e^{-\\varepsilon_2/kT}=e^{-2\\ln3}=\\frac19$. La función de partición: $Z=\\frac13+\\frac19=\\frac49$ — dos términos, uno por nivel.',
        '**(b) Las poblaciones.** $P_1=\\frac{1/3}{4/9}=\\frac34$ y $P_2=\\frac{1/9}{4/9}=\\frac14$ — el nivel bajo cuadruplica al alto, exactamente la razón de Boltzmann $\\frac{P_2}{P_1}=e^{-\\varepsilon_2/kT}/e^{-\\varepsilon_1/kT}=e^{-(\\varepsilon_2-\\varepsilon_1)/kT}=\\frac13$. Para $N=4$: $\\bar n_1=4\\cdot\\frac34=3$ y $\\bar n_2=4\\cdot\\frac14=1$ — ocupaciones ENTERAS.',
        '**(c) La lectura en la tabla.** Las ocupaciones medias son exactamente el macroestado II (3,1), con $E_T=3\\cdot1+1\\cdot2=5$. El recuadro rojo de la pág. 11 cae sobre una fila concreta de la tabla del profesor: la fórmula y el conteo se dan la mano — y la media de energía coincide: $\\langle E_T\\rangle=4\\left(\\frac34\\cdot1+\\frac14\\cdot2\\right)=5$ ✓.',
        '**(d) La temperatura implícita de la tabla.** Con los 16 microestados equiprobables, cada partícula está en cada nivel con probabilidad $\\frac12$ — que es el límite $T\\to\\infty$ de la distribución de Boltzmann ($e^{-\\varepsilon_i/kT}\\to1$, $P_i\\to\\frac1r$): la tabla de la pág. 1 es el sistema CALIENTE, y su macroestado más probable es el III (2,2) con $\\overline{\\mathcal E}_T=6.0$ (el cálculo de la Nota 14p). El mando térmico completo: $T\\to\\infty$ → III (2,2); $kT=\\frac1{\\ln3}$ → II (3,1); $T\\to0$ → I (4,0), todo en el fundamental. La temperatura no cambia la tabla: cambia qué fila de ella manda.',
      ],
    },
  ],

  applications: [
    'Las **poblaciones de Boltzmann** son el pan de cada día de la espectroscopia: la razón $\\frac{n_2}{n_1}=e^{-\\Delta\\varepsilon/kT}$ fija la intensidad de las transiciones atómicas y moleculares — del NMR (desequilibrios de una parte en $10^5$, el cálculo del material 18a) a la temperatura de las estrellas leída en sus líneas espectrales.',
    'La **función de partición** $\\mathcal Z$ es el generador termodinámico de la asignatura: de ella salen $U$, $P$, $S$ y $\\mu$ en las Notas 16–18 y en el McQuarrie ch. 17 (material 18a) — «plays a very important role» es la promesa literal del apunte, cumplida por todo el resto del curso.',
    'El **patrón de maximización con restricciones** es el algoritmo central: la Nota 16 lo repite a nivel de ensembles ($W(a)$ con Lagrange formal), la 17 añade la tercera restricción (gran canónico), la 18 lo estructura con los pesos $g$ — quien domina las págs. 8–10 de esta nota domina el esqueleto del curso entero.',
    'El **pico agudo** que permite identificar equilibrio con macroestado máximo («The maximum macrostate corresponds to the equilibrium state», recuadro pág. 5) tiene su demostración cuantitativa en la Nota 14p: anchura relativa $1/\\sqrt N$ — con $10^{23}$ partículas, una aguja de $10^{-11}$.',
  ],

  synthesis: [
    'Un **microestado** dice quién está dónde; un **macroestado** solo cuántos hay en cada nivel — la distribución $\\{n_i\\}$. En el sistema 4×2: 16 microestados (A–P) y 5 macroestados (I–V).',
    'El conteo $\\Omega=\\frac{N!}{\\prod n_i!}$ (ec. (1), recuadrada) cuenta las ordenaciones de etiquetas compatibles con cada distribución; $P_J=\\frac{\\Omega_J}{r^N}$ (ec. (2)) le pone probabilidad — BAJO la hipótesis de equiprobabilidad de microestados heredada de la Nota 13.',
    '$S=k\\ln\\Omega$ (hipótesis de Boltzmann) + Stirling (controlada: $\\ln100!\\approx364$ frente a $361$) + $\\sum_i n_i=N$ ⇒ la **entropía de Gibbs** $S=-k\\sum_i n_i\\ln\\frac{n_i}{N}$: la entropía es una función de la distribución, de sus fracciones $\\frac{n_i}{N}$.',
    'Su diferencial $dS=-k\\sum_i\\ln\\!\\left(\\frac{n_i}{N}\\right)dn_i$ (ec. (3), recuadrada) vale para cualquier redistribución — los coeficientes $\\ln\\frac{n_i}{N}$ son los que la maximización anulará.',
    'Maximizar con DOS restricciones exige multiplicadores: «each term must be zero» ⇒ $\\frac{n_i}{N}=e^{\\alpha/k}e^{\\beta\\varepsilon_i/k}$, y la normalización trae la **función de partición** $\\mathcal Z=\\sum_i e^{\\beta\\varepsilon_i/k}$ — «plays a very important role».',
    'Comparar con la primera ley fija $\\beta=-\\frac1T$ y $\\mu=kT\\ln\\mathcal Z$, y el cierre llega en ROJO (pág. 11): $P_i=\\frac{e^{-\\varepsilon_i/kT}}{Z}$ — Maxwell–Boltzmann. Toda la estadística de equilibrio del curso nace de maximizar $S$ con restricciones.',
  ],

  date: '25-3-2025',
  syllabus: 'U2 · Tema 16',
  provenance:
    'Base: Nota 14 del profesor (clase del 25-3-2025, 11 págs.) — análisis statistical-knowledge/notes/NOTA_14.md y transcripción TRANS-L1-N14.md. Los tres ejemplos desarrollan los repartos combinatorios y la cadena maximizadora que el propio profesor construyó en clase (tabla 4×2 y verificación fila a fila con factoriales expandidas, págs. 1–4; la cadena S=k ln Ω → Stirling con su control numérico → entropía de Gibbs, págs. 5–7; la maximización con dos restricciones hasta el recuadro rojo con la identificación β=−1/T, μ=kT ln Z, págs. 8–11); los ejercicios son complementos propios conforme a la sección F de DIDACTIC_ORIENTATION.md (la variante de 3 niveles y la verificación del 4×2 con kT=1/ln3, usando las energías ε₁=1, ε₂=2 que el profesor asigna en la Nota 14p). La convención de signos del β se cita con la equivalencia McQuarrie, y el hueco del N! queda marcado como paradoja pendiente.',
}
