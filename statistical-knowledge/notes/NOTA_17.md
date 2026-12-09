# NOTA 17 — The Grand Canonical Ensemble (El ensemble gran canónico)

**Lote de recepción:** 1 · **Archivo origen:** `17 The Grand Canonical Ensemble.pdf` (9 págs.) · **Fecha de clase:** 8-4-2025 · **Analizada:** 2026-12-09
**Estado:** completa (con erratas de transcripción marcadas) · **Transcripción VLM:** `transcripts/TRANS-L1-N17.md`

## A. Identificación

- Número original de Nota: **17**. Cabecera: «Statistical Physics — 8-4-2025».
- Título: **The Grand Canonical Ensemble**.
- Temas que contiene: la extensión del ensemble canónico a sistemas que intercambian partículas (N variable) — doble restricción (Σa=A, ΣaU=U, ΣaN=𝒩), maximización de W({a_Nj}) con TRES multiplicadores, la función de partición gran canónica **Ξ**, los promedios (Ū, P̄, N̄) como derivadas de ln Ξ, y la conexión termodinámica completa que cierra con la TABLA COMPARATIVA de los tres ensembles (microcanónico/canónico/gran canónico) en la pág. 9 — la página-síntesis del bloque.
- Cierre del arco de ensembles: Nota 16 (micro/canónico) → 17 (gran canónico) → 18 (las estadísticas cuánticas construidas sobre Ξ).

## B. Objetivo pedagógico

- Punto de partida: el repaso del canónico (pág. 1: la tabla estado/energía/ocupación, Q(N,V,T)=Σe^{-U_j/kT}) — «Let us remember that…».
- Conocimiento previo: Nota 16 completa (la maquinaria de maximización con α, β); Termodinámica (dU, μ).
- Qué quiere construir: (i) el paso físico: «if we allow the walls to be permeable to particle transfer, then N is not fixed» (pág. 2); (ii) la doble generalización de índices: a_{Nj} = sistemas con N partículas en el estado j; (iii) la maximización «siguiendo los mismos pasos» (frase del profesor) ahora con α, β, δ/γ; (iv) el desarrollo termodinámico completo de ln Ξ (d ln Ξ → identificación de β=1/kT, γ=−μ/kT → S = k ln Ξ + U/T − μN/T → pV = kT ln Ξ).
- Resultado al que llega: la tabla final comparativa (pág. 9) con las fórmulas de los tres ensembles:
  - Microcanónico: Ω(N,V,U), S=k ln Ω, dS=(1/T)dU+(P/T)dV−(μ/T)dN.
  - Canónico: Q(N,V,T), F=−kT ln Q, S=k ln Q+kT(∂lnQ/∂T), U=kT²(∂lnQ/∂T), p=kT(∂lnQ/∂V), μ=−kT(∂lnQ/∂N).
  - Gran canónico: Ξ(V,T,μ), pV=kT ln Ξ, S=k ln Ξ+kT(∂lnΞ/∂T)_{V,μ}, N=kT(∂lnΞ/∂μ), P=kT(∂lnΞ/∂V)=kT ln Ξ/V.

## C. Reconstrucción del contenido académico

### C.1. Del canónico al gran canónico (págs. 1–2)
- Repaso del canónico (pág. 1): tabla Estado/Energía/Ocupación; Σaᵢ=A, ΣaᵢUᵢ=U; Q(N,V,T)=Σⱼe^{−U_j(N,V)/kT} — «In the Canonical Ensemble N, V, T are fixed».
- **El paso físico (pág. 2):** «If we allow the walls of the containers to be permeable to particle transfer, then N is not fixed for each system». Sea 𝒩 el número TOTAL de partículas del ensemble.
- Definición del doble índice: $a_{Nj}\equiv$ número de sistemas del ensemble que contienen N partículas y están en el estado j ⇒ las TRES restricciones:
  $$\sum_N\sum_j a_{Nj}=A\qquad\sum_N\sum_j a_{Nj}\,U_{Nj}=U\qquad\sum_N\sum_j a_{Nj}\,N=\mathcal N$$
  ($U_{Nj}$ = energía del sistema con N partículas en el estado j — con tachón visible del profesor corrigiéndose).

### C.2. El número de configuraciones (pág. 3)
- Todos los sistemas están a V, T, μ iguales (misma T y mismo potencial químico — la tabla de doble borde del original lleva v, T, μ).
- $$W(\{a_{Nj}\})=\frac{A!}{\prod_N\prod_j(a_{Nj})!}$$
  — la misma multinomial de 14/16, ahora con doble índice.

### C.3. Maximización con tres multiplicadores (pág. 4)
- «There are three constraints» (las tres sumas de C.1).
- «Following the same steps as in the maximization of the microcanonical and canonical ensembles» (con tachón de «microcanonical» — el profesor se autocorrige) ⇒
  $$a_{Nj}^*=e^{-\alpha}e^{-\beta U_{Nj}(V)}e^{-\gamma N}$$
  (la transcripción escribe δ/γ y H por U en lugares distintos — ver erratas).
- Sumando sobre N y j: $\frac{A}{\sum_N\sum_j e^{-\beta U_{Nj}(V)}e^{-\gamma N}}=e^{-\alpha}$.

### C.4. La Ξ y los promedios (pág. 5)
- La distribución de equilibrio:
  $$P_{Nj}(V,\beta,\gamma)=\frac{a_{Nj}^*}{A}=\frac{e^{-\beta U_{Nj}(V)}e^{-\gamma N}}{\sum_N\sum_j e^{-\beta U_{Nj}(V)}e^{-\gamma N}}$$
- **(definición con subrayado de la letra griega):** la función de partición del gran canónico:
  $$\Xi(V,\beta,\gamma)=\sum_N\sum_j e^{-\beta U_{Nj}(V)}e^{-\gamma N}$$
- Promedios:
  $$\bar U(V,\beta,\gamma)=\frac1\Xi\sum_N\sum_jU_{Nj}e^{-\beta U_{Nj}}e^{-\gamma N}=-\left(\frac{\partial\ln\Xi}{\partial\beta}\right)_{V,\gamma}$$
  $$\bar P(V,\beta,\gamma)=\frac1\Xi\sum_N\sum_j\left(-\frac{\partial U_{Nj}}{\partial V}\right)e^{-\beta U_{Nj}}e^{-\gamma N}=\frac1\beta\left(\frac{\partial\ln\Xi}{\partial V}\right)_{\beta,\gamma}$$

### C.5. El promedio de N (pág. 6)
- $$\bar N(V,\beta,\gamma)=\frac1\Xi\sum_N\sum_jN\,e^{-\beta U_{Nj}}e^{-\gamma N}=-\left(\frac{\partial\ln\Xi}{\partial\gamma}\right)$$

### C.6. La conexión termodinámica — el desarrollo maestro (págs. 6–8)
- «Thermodynamic connections for the Grand Canonical Ensemble» (subrayado). Considerar $f(\beta,\gamma,V)=\ln\Xi$ — pero «V is represented in this function by {U_{Nj}(V)}» — las variables reales son β, γ y TODAS las U_{Nj}(V).
- Diferencial completo (pág. 6):
  $$d\ln\Xi=\left(\frac{\partial\ln\Xi}{\partial\beta}\right)d\beta+\left(\frac{\partial\ln\Xi}{\partial\gamma}\right)d\gamma+\sum_N\sum_j\left(\frac{\partial\ln\Xi}{\partial U_{Nj}}\right)dU_{Nj}(V)$$
- Comparando (pág. 7):
  $$d\ln\Xi=-\bar U\,d\beta-\bar N\,d\gamma-\beta\sum\sum P_{Nj}\,dU_{Nj}$$
  «since this term is the Grand Ensemble average of all the reversible work done by the system we replace it just by pressure-volume work $W=-p\,dV$»:
  $$d\ln\Xi=-\bar U\,d\beta-\bar N\,d\gamma+\beta\,\bar P\,dV$$
- **El movimiento de Legendre del profesor (pág. 7):** «To complete the thermodynamic analogy we ADD $d(\beta\bar U)+d(\gamma\bar N)$ to both sides»:
  $$d(\ln\Xi+\beta\bar U+\gamma\bar N)=\beta\,d\bar U+\beta\bar P\,dV+\gamma\,d\bar N$$
- Con las identificaciones (pág. 8):
  $$\beta=\frac1{kT}\qquad\gamma=-\frac\mu{kT}$$
  ⇒ $d(\ )=\frac{dU}{kT}+\frac{P}{kT}dV-\frac\mu{kT}dN$ ⇒ $T\,d[k(\ )]=dU+P\,dV-\mu\,dN$ ⇒ «By the Thermodynamic analogy»:
  $$k\left(\ln\Xi+\beta\bar U+\gamma\bar N\right)\equiv S=k\ln\Xi+\frac{\bar U}T-\frac\mu T N$$
  ⇒ **(recuadrado, pág. 8):** $TS=kT\ln\Xi+U-\mu N$ — es decir, **pV = kT ln Ξ**.

### C.7. La tabla comparativa de los tres ensembles (págs. 8–9)
- (pág. 8) Microcanónico: $\Omega(N,V,U)$ (subrayado); $S=k\ln\Omega$; $dS=\frac1T dU+\frac PT dV-\frac\mu T dN$; y las tres derivadas:
  $$\frac1{kT}=\left(\frac{\partial\ln\Omega}{\partial U}\right)_{N,V}\qquad\frac P{kT}=\left(\frac{\partial\ln\Omega}{\partial V}\right)_{N,U}\qquad\frac\mu{kT}=-\left(\frac{\partial\ln\Omega}{\partial N}\right)_{V,U}$$
- (pág. 9, con grafía «Ensenblo» del original — ver erratas) **Canónico Q(N,V,T):**
  $$F=-kT\ln Q,\quad dF=-S\,dT-p\,dV+\mu\,dN$$
  $$S=k\ln Q+kT\left(\frac{\partial\ln Q}{\partial T}\right)_{N,V}\qquad p=kT\left(\frac{\partial\ln Q}{\partial V}\right)_{N,T}\qquad\mu=-kT\left(\frac{\partial\ln Q}{\partial N}\right)_{V,T}\qquad U=kT^2\left(\frac{\partial\ln Q}{\partial T}\right)_{N,V}$$
  (aquí S SÍ está en la forma estándar $k\ln Q+kT\partial_T\ln Q$ — confirma la corrección de la grafía de la Nota 16 pág. 7).
- **Gran canónico Ξ(V,T,μ):**
  $$pV=kT\ln\Xi,\quad d(pV)=S\,dT+N\,d\mu+p\,dV$$
  $$S=k\ln\Xi+kT\left(\frac{\partial\ln\Xi}{\partial T}\right)_{V,\mu}\qquad N=kT\left(\frac{\partial\ln\Xi}{\partial\mu}\right)_{V,T}\qquad P=kT\left(\frac{\partial\ln\Xi}{\partial V}\right)_{\mu,T}=kT\frac{\ln\Xi}V$$
  — la página 9 es una tabla-resumen de TODO el bloque de ensembles.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 16 (canónico completo, técnica de maximización) — la nota 17 abre repasándola; Termodinámica (F, μ, Legendre).
- **Habilita:**
  - → **Nota 18 (págs. 7–9):** la Ξ gran canónica con los pesos g{n_k} es EXACTAMENTE la maquinaria de la que salen las distribuciones BE/FD/MB — la ecuación $\Xi=\sum_{\{n_k\}}g\{n_k\}e^{-\beta\sum n_k(\varepsilon_k-\mu)}$ de la Nota 18 pág. 7 es esta Ξ con la suma reordenada por ocupaciones.
  - → **Nota 18a (McQuarrie ch. 17):** el formalismo canónico/Q que la 17 tabla en paralelo.
- Duplicaciones: el desarrollo ln Ξ (págs. 6–8) es el análogo del que McQuarrie hace para Q — sin solaparse (18a es texto de libro; 17 es apunte del profesor con SU ruta de Legendre).
- El «es, decir» de cierre: la tabla final integra las notas 13 (Ω, S=k ln Ω), 16 (Q) y 17 (Ξ) — página de estudio integrador por excelencia.

## E. Metodología del profesor (aportes de ESTA nota)

- **El desarrollo termodinámico se hace COMPLETO y visible:** el paso de d ln Ξ a TS=kT ln Ξ+U−μN ocupa 3 páginas con TODO el álgebra (incluido el «agregar a ambos lados» explicado como «To complete the thermodynamic analogy») — el profesor quiere que la ruta de Legendre sea reproducible, no mágica.
- **«Following the same steps as in…»:** la maximización NO se re-deriva — se invoca el patrón y solo se escribe el resultado con 3 multiplicadores. La economía didáctica del profesor: lo ya demostrado se cita, lo nuevo se desarrolla.
- **Tachones autocorrectivos visibles:** «microcanonical»→canónico (pág. 4), E/U (pág. 2) — piensa en vivo.
- **La letra Xi Ξ se introduce con su nombre** («Greek letter Xi (Ξ, ξ)» — subrayado): el profesor nombre las letras griegas nuevas.
- **Tabla-síntesis final:** la pág. 9 reúne los TRES ensembles en paralelo — el cierre integrador es un patrón del curso (como la review del examen en MQ L47).
- **Notación de su Puño:** «Ensenblo» por Ensemble (grafía consistente del original); N (número en un sistema) vs 𝒩 (total del ensemble) cuidadosamente distinguidos.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el tercer ensemble (T, V, μ fijos — sistema abierto) y el formalismo completo de la función de partición gran canónica Ξ, con la tabla que unifica los tres ensembles.

**Lagunas didácticas detectadas:**
1. **La motivación física de la permeabilidad:** «walls permeable to particle transfer» llega sin ejemplo físico — la web debe poner uno (sistema en contacto con un reservorio de partículas: adsorción, solución diluida).
2. **La triple suma ∑N∑j:** la estructura de índices (N,y j) merece visualización (una rejilla N×j de casillas).
3. **El paso de Legendre:** «agregar d(βŪ)+d(γN̄) a ambos lados» es EL truco del profesor — la web debe explicarlo como «construir la función cuyo diferencial sea el de la termodinámica» (motivar por qué se agrega justo eso).
4. **El reemplazo del trabajo:** «this term is the average of all the reversible work… we replace it just by pressure-volume work W=−pdV» — paso físico no trivial (asume que el único trabajo es pdV) — explicitarlo como hipótesis.
5. **La tabla final:** presentada en 2 páginas densas — la web debería convertirla en un comparador interactivo de tres columnas (micro/canónico/gran) con «qué está fijo», «función de partición», «potencial termodinámico», «recetas» (S, U, P, μ, N).
6. **Unidad de convención:** γ=−μ/kT con su signo; δ/γ mezclados en el original (ver erratas) — unificar.
7. **La S del canónico de la pág. 9** resuelve la duda de la grafía de la Nota 16 — la web usa la forma estándar $S=k\ln Q+kT(\partial\ln Q/\partial T)$.

**Ejercicios representativos a preparar:**
1. Reproducir la maximización con 3 restricciones paso a paso (ayudado) — el «mismo método» invocado.
2. Deducir las tres derivadas de la tabla (S, N, P) desde d ln Ξ — con verificación de dimensiones.
3. Para un sistema sencillo con 2 niveles y N∈{0,1}: escribir Ξ explícito y verificar que N̄ = kT(∂lnΞ/∂μ) reproduce el conteo.
4. Derivar pV=kT ln Ξ desde TS=kT ln Ξ+U−μN con U=TS−pV+μN (identidad de Euler — mostrando el paso que el apunte da por sabido).

**Conceptos que requerán desarrollo progresivo:** transformada de Legendre (formalización), la ecuación de Gibbs-Duhem implícita en d(pV)=SdT+Ndμ+pdV, la elección de ensemble según el problema, la conexión con las estadísticas cuánticas (llega en Nota 18).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **δ vs γ (pág. 4):** la primera aparición escribe $e^{-\delta N}$; todo el resto usa γ — unificar a γ (=−μ/kT).
2. **H vs U (pág. 4):** $e^{-\beta H_{Nj}(v)}$ en un lugar — leer $U_{Nj}(V)$.
3. **El cancel de $e^{-\alpha}$ (pág. 4):** la transcripción muestra una cancelación garbled ($e^{-\alpha}$ cancelado junto a la suma) — el paso correcto es solo normalizar; la pág. 5 lo muestra limpio.
4. **«Ensenblo» (pág. 9):** grafía del original por «Ensemble» — conservar como grafía del profesor (no corregir citas literales, sí normalizar en el material didáctico).
5. **Pág. 7:** «If we let $\ln\Xi+\beta\bar U+\gamma\bar N=\beta\,d\beta$» — tachón/tropiezo transcrito; la pág. 8 lo escribe bien: $k(\ \ )\equiv S$.
6. **Pág. 6:** el tercer término del diferencial con «$\notin U_{Nj}'s\pm$» — notación garbled del original para «las demás U fijas»; se interpreta como derivada parcial con el resto constante.
7. **Pág. 5 transcribe circled ⑦ como número de página** — es la marca 5 del original; los números de página circulares son consistentes.
8. **v vs V:** el original mezcla v minúscula y V — unificar en el análisis como V.
