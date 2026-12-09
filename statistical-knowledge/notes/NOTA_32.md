# NOTA 32 — The Density Matrix (La matriz densidad)

**Lote de recepción:** 3 · **Archivo origen:** `32 Density Matrix.pdf` (10 págs.) · **Fecha de clase:** **27-5-2025** (visible pág. 1 — la última nota fechada recibida del curso) · **Analizada:** 2026-12-09
**Estado:** completa (llega a los dos resultados-firma: $\hat\rho=\frac{e^{-\beta\hat H}}{\mathrm{Tr}(e^{-\beta\hat H})}$ y $\bar M=\mathrm{Tr}[\hat M\hat\rho]$) · **Transcripción VLM:** `transcripts/TRANS-L3-N32.md`

## A. Identificación

- Número original de Nota: **32**. Cabecera manuscrita: «(32) The Density Matrix» con la fecha «27-5-2025» (pág. 1).
- Título: **The Density Matrix**.
- Temas que contiene: (i) el estado puro en QM (autoestados de Ĥ, notación de Dirac, sistemas de N partículas con espín); (ii) el operador densidad de un estado puro: $\rho_i^N=|\Psi_i\rangle\langle\Psi_i|$ y la **condición de idempotencia** $(\rho_i^N)^2=\rho_i^N$; (iii) los estados mezcla: $\rho^N=\sum_i\omega_i\rho_i^N$; (iv) la representación matricial (cambio de base $\{\Phi_j\}$, $(\rho_i)_{jk}=a_j^ia_k^{i*}$, $\mathrm{Tr}\,\rho=1$); (v) el valor esperado $\langle A\rangle=\mathrm{Tr}[\rho A]$; (vi) la conexión con la Mecánica Estadística: $e^{-\beta\hat H}\Psi_j=e^{-\beta E_j}\Psi_j$ (la serie del operador exponencial); (vii) la función de partición como traza $Q=\mathrm{Tr}(e^{-\beta\hat H})$ con la **invarianza de la traza ante cambio de base** demostrada; (viii) los resultados-firma del ensemble canónico cuántico: $\hat\rho=\frac{e^{-\beta\hat H}}{\mathrm{Tr}(e^{-\beta\hat H})}$, $\bar M=\mathrm{Tr}[\hat M\hat\rho]$.
- Marcas internas de página (circuladas): ①,②,③,③,③″,④,⑤,⑥,⑦,⑥ — el profesor repite/elige números (las págs. 4–5 traen ③ y ③″, la pág. 10 de nuevo ⑥; mezcla de re-etiquetado propio y lecturas dudosas — ver erratas).
- Es la nota que RE-FUNDA el formalismo del curso: el ensemble canónico deja de ser «contar microestados» y pasa a ser «un operador cuántico» — y su motivación explícita es el paso hacia sistemas no ideales (las interacciones que la 31 dejó fuera).

## B. Objetivo pedagógico

- Punto de partida: «The density matrix formalism of quantum mechanics has important implications in Statistical Mechanics and allows a more general treatment of systems. In the context of the density matrix approach, it is possible to study in the same formulation both ideal and non-ideal systems.» — la promesa post-31: una herramienta que trata ideal y no-ideal con el mismo lenguaje.
- Conocimiento previo que utiliza: el QM de primer curso del usuario (Ĥ, Ψ, valores propios, notación de Dirac, $\hat p=-i\hbar\nabla$ — el mismo prerrequisito citado en la 18 pág. 1); **Nota 16** (el ensemble canónico y Q), **18a/18p** (la función de partición canónica $Q=\sum e^{-\beta E_j}$), la maquinaria de trazas y bases (nueva en el curso).
- Qué quiere construir: el puente completo QM→ME: estado puro → mezcla → matriz densidad → traza → $\mathrm{Tr}(e^{-\beta\hat H})$ → $\hat\rho$ canónica → $\bar M=\mathrm{Tr}[\hat M\hat\rho]$ — la re-fundación operatorial de TODO lo hecho desde la Nota 16.
- Resultados al que llega: $(\rho_i^N)^2=\rho_i^N$ «idempotency condition … satisfied for pure states» (pág. 3), $\boxed{\sum_k(\rho_i)_{kk}=\sum_ka_k^ia_k^{i*}=1}$ (pág. 5), $\langle A\rangle=\mathrm{Tr}[\rho A]$ (pág. 5), $e^{-\beta\hat H}\Psi_j=e^{-\beta E_j}\Psi_j$ (pág. 6), $Q=\sum_j(e^{-\beta\hat H})_{jj}=\mathrm{Tr}(e^{-\beta\hat H})$ (pág. 7), la invarianza $\sum_j\int\Psi_j^*e^{-\beta\hat H}\Psi_j=\sum_j\int\Phi_j^*e^{-\beta\hat H}\Phi_j$ (pág. 9), y el cierre: $\hat\rho=\frac{e^{-\beta\hat H}}{\mathrm{Tr}(e^{-\beta\hat H})}$, $\bar M=\mathrm{Tr}[\hat M\hat\rho]$ (pág. 10).
- Propósito: entregar al estudiante el formalismo con el que la materia estadística se escribe en física moderna (y con el que se tratarán las interacciones que el gas ideal no tocó).

## C. Reconstrucción del contenido académico

### C.1. El estado puro y la notación (págs. 1–2)
- La ecuación de Schrödinger como problema de autovalores: $\hat H\Psi=E\Psi$ con los conjuntos $\{\Psi_m\}$, $\{E_m\}$; «Each wavefunctron [sic] $\Psi_i$ characterizes a given state "i" with energy $E_i$».
- «The states $\Psi_i\in\{\Psi_n\}$ is a pure state.» En Dirac: $\Psi_i\equiv|\Psi_i\rangle$. Para N partículas: $\Psi_i\equiv\Psi(\vec r_1,\vec r_2,\dots,\vec r_N)$; con espín $\Psi_i(\vec r_1,s_1,\dots,\vec r_Ns_N)$ — coordenadas de partícula y de espín.
- El operador momento $\hat{\vec p}_i=-i\hbar\vec\nabla_{\vec r_i}$ y la estructura $\hat H=\hat T+\hat V$ (la transcripción omite el signo menos de $\hat T$ — ver erratas).

### C.2. El operador densidad de un estado puro (pág. 2)
- «The density operator (or density matrix) corresponding to this pure state is»
  $$\rho_i^N(\vec r_1\dots\vec r_N)=|\Psi_i(\vec r_1\dots\vec r_N)\rangle\langle\Psi_i(\vec r_1\dots\vec r_N)|$$
  (el original escribe las coordenadas con guiones cortos «$\vec r_1--\vec r_n$» — su forma manuscrita de los puntos suspensivos; verificado visualmente).

### C.3. Idempotencia y estados mezcla (pág. 3)
- Con normalización $\langle\Psi_i|\Psi_i\rangle=1$: $\rho_i^N|\Psi_i\rangle=|\Psi_i\rangle$ (proyector sobre el estado) y
  $$\rho_i^N\rho_i^N=|\Psi_i\rangle\underbrace{\langle\Psi_i|\Psi_i\rangle}_1\langle\Psi_i|=\rho_i^N\qquad\Rightarrow\qquad\boxed{(\rho_i^N)^2=\rho_i^N}$$
  «This is called the **idempotency condition**. It is satisfied for pure states.»
- «For a non-pure or mixed state»: $\rho^N=\sum_i\omega_i|\Psi_i\rangle\langle\Psi_i|=\sum_i\omega_i\rho_i^N$ con $\sum_i\omega_i=1$ — la mezcla clásica de estados cuánticos: la puerta conceptual al ensemble.

### C.4. La representación matricial y la traza (págs. 4–5)
- En el espacio de Hilbert, otra base $\{|\Phi_j\rangle\}_{j=1}^M$: $|\Psi_i\rangle=\sum_{j=1}^Ma_j^i|\Phi_j\rangle$; el proyector en esa base:
  $$\hat\rho_i=\sum_j\sum_k|\Phi_j\rangle\,(\rho_i)_{jk}\,\langle\Phi_k|,\qquad(\rho_i)_{jk}=a_j^ia_k^{i*}$$
  (la notación vectorial $\vec a^{\,iT}\vec a^{\,i}=\rho_i$ con los tachones de corrección en vivo del original).
- **La normalización como traza** [recuadrado]: $\sum_k(\rho_i)_{kk}=\sum_ka_k^ia_k^{i*}=1$ — «The Trace Tr is the summation over diagonal terms».
- **El valor esperado en forma de traza:** $\langle A\rangle=\langle\Psi_i|\hat A|\Psi_i\rangle=\sum_j\sum_ka_j^ia_k^{i*}\langle\Phi_j|\hat A|\Phi_k\rangle=\sum_j\sum_k(\rho_i)_{jk}A_{jk}$:
  $$\boxed{\langle A\rangle=\mathrm{Tr}[\rho A]}$$
  — la fórmula-eje de todo el formalismo.

### C.5. La conexión con la Mecánica Estadística: e^{−βĤ} (pág. 6)
- «In statistical mechanics we have partition functions and average values. For example, for a Canonical ensemble we have $Q=\sum_je^{-\beta E_j}$ … However, because the system is a quantum system, $E_j$ is the eigenvalue of the Schrödinger equation.»
- La escalera operatorial: de $\hat H\Psi_j=E_j\Psi_j$ sale $\hat H^2\Psi_j=E_j^2\Psi_j$ y en general $\hat H^n\Psi_j=E_j^n\Psi_j$. Entonces la serie:
  $$e^{-\beta\hat H}\Psi_j=\left(\sum_{n=0}^\infty\frac{(-\beta)^n}{n!}\hat H^n\right)\Psi_j=\sum_{n=0}^\infty\frac{(-\beta)^n}{n!}E_j^{\,n}\Psi_j=e^{-\beta E_j}\Psi_j$$
  — el autovalor de la EXPONENCIAL es la exponencial del autovalor: la clave que convierte la suma de Boltzmann en objeto operatorial.

### C.6. Q como traza (pág. 7)
- Multiplicando por $\Psi_j^*$ e integrando: $\int\Psi_j^*e^{-\beta\hat H}\Psi_j\,d\tau=e^{-\beta E_j}$ ⇒
  $$Q=\sum_je^{-\beta E_j}=\sum_j\int\Psi_j^*e^{-\beta\hat H}\Psi_j\,d\tau=\sum_j\left(e^{-\beta\hat H}\right)_{jj}=\mathrm{Tr}\left(e^{-\beta\hat H}\right)$$
  con los elementos de matriz $(e^{-\beta\hat H})_{ij}=\int\Psi_i^*e^{-\beta\hat H}\Psi_j\,d\tau$.

### C.7. La invarianza de la traza (pág. 8)
- La matriz $m\times m$ de $(e^{-\beta\hat H})_{ij}$ escrita completa; «Q is equal to the sum of the diagonal terms, namely, it is the "Trace" of the matrix».
- La demostración del cambio de base: expandiendo $\Phi_i^*=\sum_ka_k^*\Psi_k^*$, $\Phi_j=\sum_la_l^j\Psi_l$:
  $$\int\Phi_i^*e^{-\beta\hat H}\Phi_j\,d\tau=\sum_k\sum_la_{ik}^*a_{jl}\,e^{-\beta E_l}\underbrace{\int\Psi_k^*\Psi_l\,d\tau}_{\delta_{kl}}=\sum_ka_{ik}^*a_{jk}e^{-\beta E_k}$$
- Con $i=j$ y sumando sobre j: $\sum_j\int\Phi_j^*e^{-\beta\hat H}\Phi_j=\sum_k\left(\underbrace{\sum_ja_{jk}^*a_{jk}}_{=1}\right)e^{-\beta E_k}=\sum_ke^{-\beta E_k}=Q$ — la traza no depende de la base.

### C.8. El promedio de un observable y ρ̂ canónica (págs. 9–10)
- La invarianza resumida: $Q=\sum_j\int\Psi_j^*e^{-\beta\hat H}\Psi_j=\sum_j\int\Phi_j^*e^{-\beta\hat H}\Phi_j$.
- El promedio clásico del ensemble $\bar M=\frac{\sum_jM_je^{-\beta E_j}}{\sum_je^{-\beta E_j}}$ con el $M_j=\int\Psi_j\hat M\Psi_jd\tau$ cuántico; moviendo el escalar $e^{-\beta E_j}$ DENTRO de la integral (y usándolo como $e^{-\beta\hat H}$ por §C.5):
  $$\sum_jM_je^{-\beta E_j}=\sum_j\int\Psi_j\hat Me^{-\beta\hat H}\Psi_j\,d\tau=\sum_j\left(\hat Me^{-\beta\hat H}\right)_{jj}=\mathrm{Tr}\left(\hat Me^{-\beta\hat H}\right)$$
- El cierre (pág. 10): «Identifying»
  $$\boxed{\hat\rho=\frac{e^{-\beta\hat H}}{\mathrm{Tr}\left(e^{-\beta\hat H}\right)}}\qquad\qquad\boxed{\bar M=\mathrm{Tr}\,[\hat M\hat\rho]}$$
  — la matriz densidad del ensemble canónico: la misma $\langle A\rangle=\mathrm{Tr}[\rho A]$ de la pág. 5, ahora con la ρ térmica.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** **Nota 16** (el ensemble canónico y su Q — aquí re-fundados), **18a/18p** (la $Q=\sum e^{-\beta E_j}$ de McQuarrie, ahora $\mathrm{Tr}(e^{-\beta\hat H})$), **Nota 31** (el cierre de la 31 «requires techniques … which include interactions» ↔ la motivación de la 32 «study in the same formulation both ideal and non-ideal systems» — el empalme conceptual está EXPLÍCITO en los textos de ambas), el QM del usuario (la notación de Dirac y los autoestados — el mismo prerrequisito de la 18).
- **Es la ÚLTIMA nota recibida del curso** (27-5-2025): el estado actual del material es 13–18a, 18p, 19–27, 28–32 — con las notas 1–12 nunca entregadas y el final del curso no confirmado (la 32 podría ser la última de TODO el curso o solo la última entregada — sin verificar con el usuario, NO preguntar todavía).
- **Re-fundación, no apéndice:** el formalismo de la 32 convierte en operatoriales TODAS las Q del curso: la Q de la 16, las q de la 18/18a, la Ξ de la 17/23 — la Fase 2 puede mostrar la doble lectura (contar estados ↔ traza de operador) de cada resultado ya analizado.
- **El puente hacia la Fase 2 futura:** la ρ̂ canónica es la base de: sistemas no ideales (la motivación explícita), la matriz densidad reducida (nuevo), la mecánica estadística de campo (potencial). El curso NO desarrolla estos pasos — quedan como horizonte marcado por el propio profesor.
- **Duplicaciones/inconsistencias:** ninguna interna; los números de página circulados traen repeticiones (③,③,③″…⑥) — re-etiquetado propio del profesor o lecturas dudosas, sin afectar el contenido.
- **Cronología:** 27-5-2025 (martes) — 12 días después de la 29 (15-5-2025); cierra el material recibido.

## E. Metodología del profesor (aportes de ESTA nota)

- **La re-fundación como cierre:** en lugar de añadir un tema más, el profesor VUELVE A LAS BASES (¿qué ES la Q que venimos usando?) justo cuando el curso aplicado terminó (Bose, Fermi, metales, magnetismo) y quedó la promesa de las interacciones — el orden es «aplicar primero, fundamentar después».
- **La escalera operatorial mostrada peldaño a peldaño:** $\hat H^2\Psi=E^2\Psi$ → $\hat H^n\Psi=E^n\Psi$ → la serie de la exponencial — el paso abstracto ($e^{-\beta\hat H}$) se gana con dos pasos previos concretos.
- **La traza introducida DOS veces:** primero como «suma de términos diagonales» (pág. 5, en la ρ) y luego como objeto invariante (pág. 8, demostración completa del cambio de base) — la definición antes del teorema.
- **El «Identifying» final:** los dos resultados-firma de la pág. 10 se presentan como identificación de piezas ya construidas (la ρ pura de la pág. 3 ↔ la mezcla canónica) — la síntesis como reconocimiento, no como novedad.
- **Los tachones de corrección en vivo:** la notación vectorial de las págs. 4–5 se corrige sobre la marcha (las líneas tachadas del original) — la construcción visible.
- **Grafías del original conservadas:** «Schrodiger», «wavefunctron», los guiones-puntos suspensivos «$\vec r_1--\vec r_n$», la mezcla Φ/Ψ en la expansión de la pág. 8 (el original alterna los símbolos de base — ver erratas).
- **El marco de coordenadas completo:** $\Psi(\vec r_1,s_1,\dots,\vec r_Ns_N)$ con espín desde el inicio — el formalismo se construye YA listo para fermiones/interacciones.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la matriz densidad: del estado puro al ensemble canónico cuántico ($\hat\rho=e^{-\beta\hat H}/Z$, $\bar M=\mathrm{Tr}[\hat M\hat\rho]$) — la re-fundación operatorial del formalismo canónico del curso.

**Lagunas didácticas detectadas:**
1. **El conjugado implícito:** $(\rho_i)_{jk}=a_j^ia_k^i$ (pág. 5) sin el asterisco del conjugado en el segundo factor — el original lo omite (la transcripción también); la forma completa $(\rho_i)_{jk}=a_j^i(a_k^i)^*$ con la Hermiticidad $\rho_{jk}=\rho_{kj}^*$ como bonus verificable.
2. **El signo de $\hat T$:** la pág. 2 escribe $\hat H=\hat T+\hat V=\sum\frac{\hbar^2}{2m}\nabla^2+V$ — falta el MENOS de la segunda derivada ($\hat T=-\sum\frac{\hbar^2}{2m}\nabla^2$); desliz del original o de la lectura (verificar en Fase 2 contra el PDF si se necesita la forma exacta).
3. **La mezcla canónica no se conecta explícitamente con $\omega_i$:** la pág. 3 define la mezcla general ($\sum\omega_i=1$) y la pág. 10 entrega la ρ̂ canónica — el paso intermedio ($\omega_i=e^{-\beta E_i}/Q$) es la identificación que el lector debe hacer; explicitarlo como revelable.
4. **La ρ del ensemble vs la ρ pura:** el mismo símbolo ρ para el proyector (pág. 3) y para el operador térmico (pág. 10) — tabla de «dos ρ»: pura (idempotente, rango 1) vs canónica (mezcla, NO idempotente): verificar $(\hat\rho_{can})^2\neq\hat\rho_{can}$ con un ejemplo de 2 niveles.
5. **El paso «Moving the scalar» de la pág. 9:** $e^{-\beta E_j}$ entra como $e^{-\beta\hat H}$ DENTRO de la integral — el paso más fino de la derivación (usa §C.5 al revés); marcarlo como el momento clave.
6. **La dimensión infinita:** la base $\{|\Phi_j\rangle\}$ se asume «a finite set $j=1,\cdots M$» (pág. 4) por comodidad — el salto M→∞ (el espacio de Hilbert real de la caja de la 26) no se discute; nota de rigor para Fase 2.
7. **Dónde encaja Ξ:** el curso ya tiene la función de partición GRAN-canónica (17, 23, 25) — la ρ̂ gran-canónica ($\hat\rho=e^{-\beta(\hat H-\mu\hat N)}/\Xi$) NO aparece en la nota; como complemento natural de Fase 2 (conecta con TODO el bloque de gases cuánticos 29–31).
8. **El puente interacciones:** la motivación (ideal y no-ideal «in the same formulation») queda como PROMESA — ningún ejemplo no-ideal se desarrolla; en Fase 2, marcar el horizonte (perturbación, ρ reducida) sin inventar contenido del profesor.

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. El proyector de 2 niveles: para $|\Psi\rangle=\frac1{\sqrt2}(|\Phi_1\rangle+|\Phi_2\rangle)$, construir ρ en la base $\{\Phi_1,\Phi_2\}$, verificar $\rho^2=\rho$ y $\mathrm{Tr}\rho=1$, y calcular $\langle A\rangle=\mathrm{Tr}[\rho A]$ para un A dado.
2. La mezcla vs la coherencia: ρ de la mezcla 50/50 vs ρ del estado superpuesto $\frac1{\sqrt2}(|1\rangle+|2\rangle)$ — mismas diagonales, FUERA de diagonal distinta (cero vs ½): la diferencia física entre mezcla y superposición, detectable en $\mathrm{Tr}[\rho^2]$ (=1 pura, <1 mezcla).
3. La escalera operatorial completa: verificar $e^{-\beta\hat H}\Psi_j=e^{-\beta E_j}\Psi_j$ paso a paso (pág. 6) y con ella $Q=\mathrm{Tr}(e^{-\beta\hat H})$ para el pozo de 2 niveles del espín ½ en campo B (¡el sistema de la Nota 28!): $Q=2\cosh(\beta\mu_BB)$ — el cierre circular 28↔32.
4. La invarianza de la traza: reproducir la demostración de la pág. 8 en el ejemplo del ejercicio 1 con una base rotada 45° — verificar que Q no cambia.
5. La ρ̂ canónica del espín ½: $\hat\rho=\frac{e^{-\beta\hat H}}{Z}$ con $\hat H=-\mu_B B\hat\sigma_z$ → $\rho=\frac12(I-\tanh(\beta\mu_BB)\hat\sigma_z)$; calcular ⟨σ_z⟩ y RECUPERAR la magnetización $M=\mu_BN\tanh(\beta\mu_BB)$ de la Nota 28 — el ejercicio integrador 28↔32.
6. $\mathrm{Tr}[\rho^2]$ como detector: calcularlo para la pura, la mezcla y la canónica del espín — la «pureza» como observable.

**Conceptos que requerirán desarrollo progresivo:** la dualidad ρ pura/canónica; la traza como resumen invariante; el operador exponencial y su espectro; el lenguaje operatorial de TODAS las Q del curso (re-lectura de 16–27); el horizonte no-ideal que la nota promete.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«$(\vec r_1-\vec r_N)$» (pág. 2):** los guiones cortos del original son la forma manuscrita del profesor de los puntos suspensivos ($\vec r_1,\dots,\vec r_N$) — verificado visualmente; no es resta.
2. **«$\hat H=\hat T+\hat V=\sum_{i=1}\frac{\hbar^2}{2m}\nabla_{\vec r_i}^2+V$» (pág. 2):** falta el signo menos de $\hat T$ ($-\sum\frac{\hbar^2}{2m}\nabla^2$) y el límite superior de la suma — desliz del original o de la lectura.
3. **«$(\rho_i)_{jk}=a_j^ia_k^i$» (pág. 5):** la forma completa requiere el conjugado: $(\rho_i)_{jk}=a_j^i(a_k^i)^*$ — el original omite el asterisco (la pág. 4 sí escribe «$a_k^{i'}$» con prima dudosa por $a_k^{i*}$).
4. **«$a_k^{i'}$» (pág. 4):** la prima es el asterisco de conjugado — $(a_k^i)^*$.
5. **«$\Phi_i^*=\sum_ka_k^*\Psi_k^*$» (pág. 8):** el original mezcla los símbolos de las dos bases (Φ por Ψ en los subíndices de los coeficientes: $a_{ik}^*$, $a_{jl}$); la estructura de la demostración no depende de la grafía.
6. **«$|\Psi_i\rangle=\left(|\Phi_i\rangle-|\Phi_M\rangle\right)^T\binom{a_1^i}{\vdots}^T$» (pág. 5):** el guion es otro punto suspensivo de bases (|Φ₁⟩…|Φ_M⟩) y la transposición se aplica al vector columna; el original tacha y re-escribe estas líneas.
7. **«Números circulados» ③,③,③″ (págs. 3–5) y ⑥ (pág. 10):** el propio profesor re-etiqueta (o el VLM mal lee): la secuencia transcrito es 1,2,3,3,3″,4,5,6,7,6 — probablemente 1–8 con repeticiones de renumeración; la pág. 10 se lee «6» pero podría ser ⑧ (verificado: la lectura más probable es 6).
8. **«wavefunctron» (pág. 1), «Schrodiger» (pág. 1):** grafías del original, conservadas.
9. **«$\{\Psi_m\}_{n=1}$» (pág. 1):** el original indexa el conjunto con m y el subíndice con n — inconsistencia de índices propia del manuscrito, sin consecuencia.
10. **«$\langle\Psi_M\rangle$» (pág. 4, última línea):** leer $\langle\Phi_M|$ — cierre del bra en la base Φ.
