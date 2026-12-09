# NOTA 16 — The Concept of an Ensemble (El concepto de ensemble)

**Lote de recepción:** 1 · **Archivo origen:** `16 The Concept of an Ensemble.pdf` (7 págs.) · **Fecha de clase:** 2-4-2025 · **Analizada:** 2026-12-09
**Estado:** completa (con erratas de transcripción marcadas) · **Transcripción VLM:** `transcripts/TRANS-L1-N16.md`

## A. Identificación

- Número original de Nota: **16**. Cabecera: «Statistical Physics — 2-4-2025».
- Título: **The Concept of an Ensemble** (subrayado).
- Temas que contiene: la definición de ensemble; el ensemble microcanónico (sistema aislado N, V, E fijos); el arranque del ensemble canónico (sistemas a T fija) — construcción de la distribución de Boltzmann $P_j=e^{-\beta U_j}/Q$ vía maximización de W(a) con multiplicadores de Lagrange y Stirling, y las conexiones de Q con U, P, S.
- **Advertencia de contenido:** esta nota MEZCLA el nivel de curso con referencias adelantadas (la entropía de Shannon-Gibbs $S=-k\sum p_i\log p_i$ aparece citada en pág. 2 sin derivación; «When N→∞ all properties of these two distributions coincide» — el teorema de equivalencia de ensembles, enunciado sin prueba). Se registran como tales; no se desarrollan más de lo que el apunte dice.

## B. Objetivo pedagógico

- Punto de partida: el concepto prometido en la Nota 13 (pág. 2, «Important concepts: Ensemble») — ahora definido formalmente.
- Conocimiento previo: Nota 14 (macrostates/microstates, distribución {n_i}, conteo Ω = N!/∏n_i!, maximización con restricciones que YA se hizo en 14); Termodinámica (dU = TdS − pdV + μdN).
- Qué quiere construir: (i) el ensemble como colección mental de A réplicas; (ii) el microcanónico (V,N,E fijos, equiprobable); (iii) el canónico: energía de cada réplica variable, restricciones Σa_j = A y Σa_jU_j = U; número de configuraciones W(a) = A!/∏a_j!; (iv) la maximización con α, β → $a_j^* = e^{-\alpha'}e^{-\beta U_j}$ → **P_j = e^{-\beta U_j}/Σe^{-\beta U_j}**; (v) Q (canonical partition function) y las conexiones U(S,V,N)↔estadística.
- Resultado al que llega (recuadrado): $Q(N,V,T)=\sum_j e^{-U_j/kT}$, con $U=kT^2(\partial\ln Q/\partial T)$, $P=kT(\partial\ln Q/\partial V)$, $S=kT(\partial\ln Q/\partial T)+k\ln Q$, U=TS+PV.
- Propósito: pasar del «sistema aislado» (microcanónico) al «sistema a temperatura fija» (canónico) — el objeto central de la Nota 18a (McQuarrie ch. 17) es precisamente la función de partición que aquí se define.

## C. Reconstrucción del contenido académico

### C.1. Definición de ensemble (pág. 1)
- **Un ensemble es una colección (mental o virtual) de un número MUY grande de sistemas.** «A is the number of systems» (A = tamaño del ensemble).
- Cada sistema es una réplica (a nivel macroscópico-termodinámico) del sistema particular de interés.
- Ejemplo (en tinta roja): sistema con volumen V, N moléculas de un componente, energía E → sistema aislado con V, N, E fijos. El ensemble tiene volumen AV, contiene AN moléculas y energía total AE.
- Estructura espectral: N y V junto con el potencial entre moléculas determinan $\{E_j\}$ y sus degeneraciones $\{\Omega(E_j)\}$; para E fija debe ser una de esas energías, con degeneración Ω(E).
- Hay Ω(E) estados cuánticos consistentes con (V,N,E) — «which are the variabl[e]s we know about the macroscopic system».
- **Postulado de equiprobabilidad del ensemble:** cada uno de los Ω(E) estados cuánticos se representa un número IGUAL de veces en el ensemble (misma física que el «Postulate» de la Nota 13 pág. 7, ahora en versión ensemble).

### C.2. Ensemble microcanónico (pág. 2)
- Enunciado: un sistema aislado (N, V, E fijos) es igualmente probable en cualquiera de los Ω(E) estados cuánticos.
- «We calculate the ensemble average of any mechanical property and set it equal to the Thermodynamic property» — **el puente ergódico del curso** (media de ensemble ↔ propiedad termodinámica).
- **Microcanonical Ensemble:** V=ct, N=ct, E=ct con E=ΣᵢEᵢ (energía fija); Ω(E) = número de estados con energía E.
- Aparece CITADA (sin derivación en esta nota): $S=-k_B\sum_i p_i\log p_i$ (entropía de Gibbs-Shannon) — con la observación comparativa: «The microcanonical and canonical ensemble are different probability distributions — **They have different entropies** — When N→∞ all properties of these two distributions coincide» (equivalencia de ensembles en el límite termodinámico, enunciado sin prueba).
- Arranque del canónico: «In a canonical ensemble, the systems are not isolated but are at a **fixed temperature**».

### C.3. Preparación termodinámica (pág. 3)
- $U=U(S,V,N)$; diferencial completo; $dU=T\,dS-p\,dV+\mu\,dN$ (1.ª ley — la escribe con nombre); despeje $dS=\frac{dU}T-\frac pT dV+\frac\mu T dN$; identificación $\left(\frac{\partial S}{\partial U}\right)_{V,N}=\frac1T$ — «The temperature is the derivative of S with respect to U. How the probability distribution changes when the energy changes» (comentario del profesor conectando S y la distribución).
- Para el canónico: cada sistema tiene niveles disponibles $U_1(N,V),U_2(N,V),\ldots$ con $U_{j+1}\ge U_j$, cada U con su degeneración Ω(Uᵢ).

### C.4. El ensemble canónico como tabla de ocupaciones (pág. 4)
- Tabla: estado j = 1..l, energía U_j, número de ocupación a_j (cuántas réplicas del ensemble están en el estado j).
- Diagrama: caja grande con cuadritos 1,2,3,4,…,l («There are A copies of the system», «in equilibrium with each other», «Same T for all»).
- **Restricciones:** $\sum_{i=1}^l a_i=A$ y $\sum_i a_iU_i=U$ («The entire canonical ensemble is an isolated system with fixed energy U» — el ensemble TOTAL es microcanónico).
- Cada distribución (a₁,…,a_l) tiene un número de configuraciones:
  $$W(\vec a)=\frac{A!}{a_1!\,a_2!\cdots a_l!}=\frac{A!}{\prod_i a_i!}$$
  (misma combinatoria de la Nota 14, ahora a nivel de réplicas del ensemble).
- En cualquier distribución, aᵢ/A es la fracción de sistemas con energía Uᵢ.

### C.5. La probabilidad P_i y el promedio (pág. 5)
- $$P_i=\frac1A\frac{\sum_{\tilde a}W(\tilde a)\,a_i(\tilde a)}{\sum_{\tilde a}W(\tilde a)}=\frac{\bar a_i}{A}$$
  — la suma sobre distribuciones $\tilde a$ que satisfacen las dos restricciones (Σa=A, ΣaU=U). La probabilidad como promedio sobre el ensemble de la fracción de ocupación.
- Para cualquier propiedad mecánica: $\bar M=\sum_i M_iP_i$ (Mᵢ = valor de M en el i-ésimo estado cuántico); «We can let A→∞».
- Contraste de máximos (pág. 5): en el **microcanónico** el máximo ocurre cuando $a_1=a_2=\cdots$ (todas las ocupaciones iguales — con el ejemplo de la Nota 14: ε₁ε₂/22 con P=6); en el **canónico** hay DOS restricciones (Σa=A y ΣaU=U) «and hence the aᵢ's need not be all equal in the most probable distribution».

### C.6. Maximización de W(a) → distribución de Boltzmann (pág. 6)
- $W(\vec a)$ tiene un pico en $a^*$: $W(a^*)=$ máximo ⇒ $P_j=\frac1A\frac{W(a^*)a_j^*}{W(a^*)}=\frac{a_j^*}{A}$.
- **Maximización con multiplicadores de Lagrange** (misma maquinaria que la Nota 14 págs. 9-10):
  $$\frac{\partial}{\partial a_j}\left\{\ln W(\vec a)-\alpha\sum_ja_j-\beta\sum_ka_kU_k\right\}=0$$
- «This yields (using Stirling's approximation)»: $-\ln a_j^*-\alpha-1-\beta U_j=0$ ⇒
  $$\boxed{a_j^*=e^{-\alpha'}e^{-\beta U_j}}\qquad(\alpha'=\alpha+1)$$
- Normalización: $\sum_ja_j^*=e^{-\alpha'}\sum_je^{-\beta U_j}$; $e^{+\alpha'}=\frac1A\sum_je^{-\beta U_j}$; con $P_j=a_j^*/A$:
  $$P_j=\frac{e^{-\beta U_j}}{\sum_j e^{-\beta U_j}}$$
  — **la distribución canónica de Boltzmann**.

### C.7. Q y las conexiones termodinámicas (pág. 7)
- Recordando $U_j=U_j(N,V)$: $\bar U=U(N,V,\beta)=\frac{\sum_jU_j e^{-\beta U_j}}{\sum_je^{-\beta U_j}}$ — «This average energy is obtained statistically, corresponds to the energy U of a thermodynamic system»: $U(N,V,T)=\bar U(N,V,\beta)$.
- Definición (subrayado «Canonical Partition Function»):
  $$Q(N,V,\beta)=\sum_je^{-\beta U_j(N,V)}$$
- **β = 1/kT** (identificación) ⇒ (recuadrado): $Q(N,V,T)=\sum_je^{-U_j(N,V)/kT}$.
- «Connection with Thermodynamic variables»:
  $$U=kT^2\left(\frac{\partial\ln Q}{\partial T}\right)_{N,V}\qquad P=kT\left(\frac{\partial\ln Q}{\partial V}\right)_{N,T}$$
  $$S=kT\left(\frac{\partial\ln Q}{\partial T}\right)_{N,V}+k\ln Q\qquad U=TS+PV$$
  (⚠ la fórmula de S en la transcripción escribe $kT(\partial\ln Q/\partial T)$; la estándar es $S=k[\ln Q+T(\partial\ln Q/\partial T)]$ — equivalente tras desarrollar U=TS+PV ⇒ S=(U−PV)/T... la grafía exacta queda marcada en erratas; la estructura es la de las identidades canónicas de McQuarrie).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 14 (macro/microstates, distribución {nᵢ}, Ω=N!/∏nᵢ!, técnica de maximización con α,β — aquí APLICADA de nuevo a nivel de réplicas), Termodinámica (dU, dS, ∂S/∂U=1/T), Nota 13 (equiprobabilidad, S=k ln Ω — la nota la da por sabida).
- **Habilita:** → **Nota 17** (The Grand Canonical Ensemble): mismo esquema con UNA restricción más (Σa=N además de ΣaU=U) → distribución con dos λ; → **Nota 18a** (McQuarrie ch. 17 — Boltzmann Factor and Partition Functions): Q en toda su gloria; → Nota 18 (las tres estadísticas).
- **Referencia implícita:** la estructura (W(a)=A!/∏aᵢ!, maximización, $e^{-\beta U_j}$, Q) es la de McQuarrie cap. 3 (canonical ensemble) — el profesor no lo cita aquí, pero 18a confirma que McQuarrie es el libro de la asignatura.
- Duplicaciones: la maximización de la pág. 6 repite la de la Nota 14 pág. 9 (misma técnica, distinto objeto — nᵢ sobre niveles vs aⱼ sobre réplicas). El ejemplo «ε₁ε₂/22, P=6» recupera literalmente la tabla de la Nota 14.

## E. Metodología del profesor (aportes de ESTA nota)

- **Concepto antes que fórmula:** define ensemble con naturalidad («mental or virtual collection») y con ejemplo en tinta roja (el V,N,E aislado → AV, AN, AE del ensemble).
- **Recuperación de ejemplos anteriores:** reutiliza el ejemplo 4 partículas/2 niveles de la Nota 14 («ε₁ε₂/22, P=6») como puente.
- **Diagrama-tabla:** la pág. 4 organiza el ensemble canónico como tabla (estado/energía/ocupación) + caja con cuadritos — lo visual vuelve a ser el andamio.
- **El patrón maximizar-con-Lagrange se repite** (2.ª aparición: Nota 14 → Nota 16) — es LA técnica del curso para obtener distribuciones ( reaparecerá en 17 y 18).
- **«We can let A→∞»** — el límite termodinámico invocado con naturalidad.
- **Enunciados honestos:** marca las afirmaciones grandes como tales (equivalencia N→∞ «all properties coincide» — sin demostrarlas en clase).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** qué es un ensemble (la herramienta que convierte promedios en predicciones), la diferencia microcanónico/canónico, y cómo la maximización de W(a) produce la distribución de Boltzmann y la función de partición Q.

**Lagunas didácticas detectadas:**
1. **La definición de ensemble es abstracta** («mental or virtual collection») — la web necesita una visualización interactiva: A réplicas del mismo sistema, cada una en un estado cuántico; histograma de energías → la distribución.
2. **Micro vs canónico:** el contraste (E fija vs T fija; todas aᵢ iguales vs aᵢ = e^{-\beta U}) merece comparación lado a lado con el mismo ejemplo numérico (reutilizar 4 partículas/2 niveles).
3. **W(a) = A!/∏aᵢ!:** por qué el número de configuraciones es multinomial — derivación breve (la Nota 14 la tuvo como Ω=N!/∏nᵢ!; aquí a nivel réplicas).
4. **La equivalencia de ensembles:** enunciada sin prueba (pág. 2) — la web debe al menos explicar INTUITIVAMENTE por qué a N grande las dos distribuciones dan lo mismo (fluctuaciones relativas ~1/√N — con puente a 14p random walk/1√N).
5. **β = 1/kT:** la identificación se da sin conexión con ∂S/∂U=1/T (que el propio apunte escribió en pág. 3!) — el círculo S=-k∑p ln p ↔ T = ∂U/∂S ↔ β merece cierre didáctico.
6. **Q y sus derivadas:** las cuatro fórmulas finales llegan sin derivación en el apunte (la conexión U = kT²∂lnQ/∂T no se desarrolla) — desarrollar el puente formal en la web (es contenido central de 18a/McQuarrie 17).
7. **Notación de S de Gibbs:** $-k\sum p\log p$ aparece sin desarrollo — en la web, presentarla como «la entropía general de cualquier distribución» con su relación con S=k ln Ω (cuando todas las pᵢ=1/Ω: $S=k\ln\Omega$ — verificación 2 líneas, no invención).

**Ejercicios representativos a preparar:**
1. Construir un ensemble canónico numérico pequeño (A=100 réplicas, 3 niveles) y verificar P_j = e^{-\beta U_j}/Q empíricamente (conteo de configuraciones máximas).
2. Maximización guiada de ln W con Lagrange (reproduciendo la pág. 6 paso a paso, con Stirling como paso requisito).
3. Verificar que en el microcanónico la distribución uniforme maximiza W (caso sin restricción de energía).
4. Dada Q(N,V,T) de un sistema sencillo (dos niveles), calcular U, S, P con las fórmulas de la pág. 7 y comprobar consistencia U=TS+PV.

**Conceptos que requerarán desarrollo progresivo:** la equivalencia de ensembles (teorema), la entropía de Gibbs general, el puente Q↔Termodinámica (llega en 18a), qué pasa con A finito (correcciones 1/A), las condiciones de validez de Stirling.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)


1. **Pág. 6, la llave de la derivada parcial:** transcribe $\frac{\partial}{\partial a_j}(\ln W-\alpha\sum a_j-\beta\sum a_kU_k)=0$ con llaves mezcladas — el original es estándar de Lagrange.
2. **Pág. 6:** $\sum_j a_j^* = e^{-\alpha'}\sum e^{-\beta U_j}$ seguido de $e^{+\alpha'}=\frac1A\sum e^{-\beta U_j}$ — la segunda igualdad requiere dividir por A (paso comprimido del apunte; verificado consistente: $P_j = a_j^*/A$).
3. **Pág. 7, S:** la fórmula $S=kT(\partial\ln Q/\partial T)_{N,V}+k\ln Q$ — la forma estándar (McQuarrie) es $S=k\ln Q+kT(\partial\ln Q/\partial T)_{N,V}$ (mismo contenido; el transcriptor puso kT multiplicando también el primer término — la grafía exacta del original queda por re-verificar a la hora de implementar).
4. **Pág. 7, v/V minúscula:** el original usa v (minúscula) en Q(N,v,β) — mezcla con V mayúscula en otras notas; unificar al implementar.
5. **Pág. 2:** la línea «$S=-k_B\sum_i p_i\log p_i$» aparece suelta entre «probability that a system with fixed energy E is in a given…» — frase truncada en el original o transcripción; marcar el contexto pendiente (probablemente «…in a given quantum state is 1/Ω(E)»).
6. **«A is the number of systems»** (pág. 1): A también se usa como total de réplicas — consistente en toda la nota.
