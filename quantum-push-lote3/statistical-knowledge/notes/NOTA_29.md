# NOTA 29 — The Idel Bose Gas Revisited (El gas ideal de Bose, revisitado)

**Lote de recepción:** 3 · **Archivo origen:** `29 The Idel Bose Gas Revisited.pdf` (5 págs.) · **Fecha de clase:** 15-5-2025 (visible pág. 1, con un «11» circulado junto a la fecha — contador propio del profesor, sin resolver) · **Analizada:** 2026-12-09
**Estado:** completa en su tramo, pero la última derivación queda CORTADA a mitad (pág. 5 termina con un «=» suelto y un tercio de página en blanco — corte de clase; la derivación que quedó a medias la completa la Nota 30 pág. 2) · **Transcripción VLM:** `transcripts/TRANS-L3-N29.md`

## A. Identificación

- Número original de Nota: **29**. Cabecera manuscrita: «(29) The Ideal Bose Gas Revisited» (título subrayado; el nombre del ARCHIVO conserva la errata del profesor «Idel»).
- Título: **The Ideal Bose Gas Revisited** — «revisitado»: el gas ya fue estudiado a lo McQuarrie (19, 25); ahora se reconstruye desde cero como sistema cuántico.
- Temas que contiene: (i) la cuantización de $\vec k$ en la caja y el paso suma→integral ($\sum_{\vec n}\to\frac V{(2\pi)^3}\int d^3k$); (ii) el DOS del gas de Bose $g(\varepsilon)=\frac V{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\varepsilon^{1/2}$ (con $g_s=1$); (iii) las fórmulas maestras $\bar N$, $U$, $pV$ con la distribución BE; (iv) la ecuación de estado $pV=\frac23E$ por integración por partes; (v) el comportamiento de alta T: la expansión en $z$ y el papel de $z\to$ constante (arranque de la serie del virial); (vi) el comportamiento $z\propto T^{-3/2}$.
- Marcas internas de página (circuladas, arriba a la derecha): «11» en pág. 1 (junto a la fecha), ②–⑤ en págs. 2–5.
- Es la nota que ABRE el bloque Bose (29→30→30p→31): reconstruye el gas ideal de Bose con la caja cuántica de la Nota 26 (simetría especular: la 26 hizo esto para Fermi).

## B. Objetivo pedagógico

- Punto de partida: «A non-relativistic gas of non-interacting Bosons (which can be particles or energy modes, like photons or phonons)» — el objeto BE que el curso ya maneja (23, 25), ahora como GAS DE PARTÍCULAS masivas en una caja.
- Conocimiento previo que utiliza: **Nota 26** (la caja $k=2\pi n/L$, el conteo suma→integral, el $g(\varepsilon)$ — aquí sin el $g_s=2$ fermiónico), **Nota 25** ($z=e^{\beta\mu}$, las ⟨n_k⟩ BE), **Nota 23** (Ξ^BE y sus signos), **13p** (octante/esfera en el espacio de números cuánticos), **13pp** (Γ(n)).
- Qué quiere construir: la plataforma cuántica completa del gas de Bose (DOS + N + U + PV) y su primer régimen (alta T, $z\ll1$) — dejando preparado el límite de baja T que la Nota 30 explotará (la condensación).
- Resultados al que llega: $g(\varepsilon)=\frac V{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\varepsilon^{1/2}$ (pág. 2), $pV=\frac23E$ «Equation of state for a Boson ideal gas» (pág. 3, con underbrace señalando $E$), $\frac NV=\frac1{\lambda^3}(1+\frac z{2\sqrt2}+\cdots)$ (pág. 4 — con el desliz del $z$ líder; ver erratas), $\frac{3z}{2\lambda^3\beta}(1+\frac z{4\sqrt2}+\cdots)$ para la densidad de energía (pág. 5), y el comportamiento asintótico $z\Rightarrow(T)^{-3/2}$ (pág. 4).
- Propósito: que el estudiante vea que TODO el aparato del gas de Fermi se recicla cambiando $+1\to-1$ en el denominador — y que las diferencias estructurales (μ ≤ 0, la acumulación en el estado fundamental) aparecerán en el límite $z\to1$.

## C. Reconstrucción del contenido académico

### C.1. La caja y el conteo de estados (pág. 1)
- La energía no relativista $\varepsilon=\frac{\hbar^2k^2}{2m}$ (la transcripción resbala un exponente — ver erratas); «In a quantum mechanical discription [sic], the momentum $\vec k$ is quantized (and also the energy is quantized). For example for a particle in a box»: $k_x=\frac{2\pi}{L}n_x$ etc. — la convención $2\pi n/L$ (la de la 26, no la $\pi n/L$ de 13p).
- El paso al continuo: $\sum_{n_xn_yn_z}\equiv\sum_{\vec n}\approx\int d^3\vec n=\frac V{(2\pi)^3}\int d^3\vec k=\frac{4\pi V}{(2\pi)^3}\int dk\,k^2$ — la esfera completa en el espacio de $\vec k$.

### C.2. El DOS del gas de Bose (pág. 2)
- «When we rupresent [sic] the summation over mergy [energy] stater [states]»: con $\varepsilon=\frac{\hbar^2k^2}{2m}$, $d\varepsilon=\frac{2\hbar^2}{2m}\bar k\,d\bar k$ y $k\,dk=\frac m{\hbar^2}d\varepsilon$ (la transcripción arrastra un $\hbar$ sin cuadrado — ver erratas), $k=\sqrt{\frac{2m\varepsilon}{\hbar^2}}$:
  $$\frac{4\pi V}{(2\pi)^3}\int dk\,k^2=\frac V{2\pi^2}\int d\varepsilon\;\frac m{\hbar^2}\sqrt{\frac{2m\varepsilon}{\hbar^2}}=\int d\varepsilon\;g(\varepsilon)$$
- **La densidad de estados del gas de Bose** ($g_s=1$: sin degeneración de espín — el bosón del curso es de espín 0, p. ej. el átodo de ⁸⁷Rb de la 30):
  $$g(\varepsilon)=\frac V{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\varepsilon^{1/2}$$
- La distribución: $n_{BE}(\varepsilon)=\frac1{e^{\beta(\varepsilon-\mu)}-1}$; con $z=e^{\beta\mu}$: $n_{BE}=\frac1{z^{-1}e^{\beta\varepsilon}-1}$; la media total $\bar N_{BE}=\int d\varepsilon\,g(\varepsilon)n_{BE}(\varepsilon)$.

### C.3. U, pV y la ecuación de estado (pág. 3)
- La energía media: $U=\int d\varepsilon\;\varepsilon\,g(\varepsilon)\frac1{z^{-1}e^{\beta\varepsilon}-1}$.
- La presión: $pV=-\frac1\beta\int d\varepsilon\;g(\varepsilon)\ln\left(1-ze^{-\beta\varepsilon}\right)$ (la forma de la Nota 23).
- «Since $g(\varepsilon)\cong\varepsilon^{1/2}$, integrating by parts we obtain» — la integración por partes baja el $\ln$ sobre el $\varepsilon^{1/2}$ y regenera el integrando de $E$:
  $$pV=\frac23\left[\int d\varepsilon\;\varepsilon\,g(\varepsilon)\,\frac1{z^{-1}e^{\beta\varepsilon}-1}\right]\qquad\underbrace{\qquad}_{E}\qquad\boxed{pV=\frac23E\quad\text{«Equation of state for a Boson ideal gas»}}$$
  — el mismo $\frac23$ del gas clásico y del gas de Fermi: la relación $pV=\frac23E$ es universal para partículas no relativistas sin interacción (los fotones de la 22 con $\frac13$: la excepción relativista).

### C.4. Alta temperatura: la expansión en z (pág. 4)
- «High Temperature Behavior of an Ideal Bosu [sic] Gas»: con $z\ll1$, $\frac1{z^{-1}e^{\beta\varepsilon}-1}=\frac{ze^{-\beta\varepsilon}}{1-ze^{-\beta\varepsilon}}=ze^{-\beta\varepsilon}(1+ze^{-\beta\varepsilon}+\cdots)$ (la serie geométrica con $X=\beta\varepsilon$).
- Con $x=\beta\varepsilon$ y el cambio $u^2=x$ («we transform $e^{-x}$ into $e^{-u^2}$ and we can handle the integration» — la Gaussiana de Γ(1/2)): la tabla de Γ da la serie
  $$\frac NV=\frac1{\lambda^3}\left(1+\frac z{2\sqrt2}+\cdots\right)\qquad\text{(escrita así en el original — FALTA el }z\text{ líder; ver erratas)}$$
  con la longitud de onda térmica $\lambda=\sqrt{\frac{2\pi\hbar^2}{mk_BT}}$ (aquí «thermal wave length»).
- **El comportamiento de $z(T)$:** «$z=e^{\beta\mu}=e^{u/k_BT}$ [la grafía $u$ por $\mu$] … when $T\to\infty$, $u\to-\infty$ faster than $\beta\to0$. So $\frac z{\lambda^3}$ tends to a constant»: $z\left(\frac{mk_BT}{2\pi\hbar^2}\right)^{3/2}\Rightarrow$ constante ⇒
  $$z\Rightarrow(T)^{-3/2}$$
  — a alta T la fugacidad se apaga: el gas se vuelve clásico ($z\to0$ = límite MB).

### C.5. La densidad de energía y el corte de clase (pág. 5)
- «The equation of state for a high T Bose gas is» — el mismo pipeline de §C.4 con $\varepsilon^{3/2}$ (el integrando de ENERGÍA; la nota la llama «N/V» — desliz de etiqueta; ver erratas):
  $$\frac EV=\frac1{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\frac z{\beta^{3/2}}\int_0^\infty dx\;x^{3/2}e^{-x}(1+ze^{-x}+\cdots)=\frac{3z}{2\lambda^3\beta}\left(1+\frac z{4\sqrt2}+\cdots\right)$$
- «Now, we want to eliminate $z$ … and express $z$ in terms of $N/V$»: $(N/V)\lambda^3=1+\frac z{2\sqrt2}$ ⇒ $\frac z{2\sqrt2}=(N/V)\lambda^3-1$ ⇒ $z=2\sqrt2(\frac NV\lambda^3-1)=2\sqrt2(\frac NV)\lambda^3(1-\frac1{(N/V)\lambda^3})$ = …
- La página TERMINA con un «$=$» suelto y un tercio de hoja en blanco — la clase se cortó a mitad de la manipulación. **La derivación que quedó a medias la retoma y completa la Nota 30 pág. 2**: eliminando $z$ entre las dos series aparece la corrección al gas ideal clásico (el coeficiente del virial): $PV=Nk_BT\left(1-\frac{\lambda^3}{4\sqrt2}\frac NV+\cdots\right)$.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** **Nota 26** (la caja, el conteo, el $g(\varepsilon)$ — espejo fermiónico: aquí $g_s=1$ en lugar de $2$); **Nota 25** (las ⟨n_k⟩ BE y $z$); **Nota 23** ($pV$ desde $\ln(1-ze^{-\beta\varepsilon})$); **Nota 22** (la estructura de las series con Γ y los cambios de variable); **13p/13pp** (esfera de estados y Γ(n)).
- **Habilita:** **Nota 30** (la continuación DIRECTA: la 30 re-deriva la serie de $N/V$ CON el $z$ líder correcto, invierte, y completa la eliminación de $z$ que aquí quedó cortada — además abre el régimen $z\to1$); **Nota 31** (las $g_n(z)$ de la 30 son la continuación de esta maquinaria); **Nota 30p** (el complemento de Schwartz).
- **Duplicaciones (productivas):** la pág. 1–2 de la 29 duplica el papel de las págs. 1–3 de la 26 (caja + DOS) con $-1$ en el denominador — el contraste Fermi/Bose estructural que el curso busca; la serie de la pág. 4 se reescribe CORRECTA en la 30 pág. 1.
- **Cronología:** fechada 15-5-2025 (jueves) — ocho días después de la 26 (7-5-2025) y tras la 28 (sin fecha); las fechas del curso se han dispersado (mar/mié/jue).
- **Fuentes externas:** ninguna explícita en esta nota.

## E. Metodología del profesor (aportes de ESTA nota)

- **El «revisitado» como método:** en lugar de citar resultados previos, RECONSTRUYE todo el gas de Bose con las herramientas de la 26 — el repaso no es repaso: es la re-derivación con la caja cuántica (el mismo patrón de la 27: «consolidar antes de extender»).
- **La simetría ±1 como hilo:** la nota se construye cambiando sistemáticamente $+1\to-1$ respecto de la 26 — el estudiante VE que el formalismo es uno y la estadística es el interruptor.
- **Los cambios de variable documentados uno a uno:** $x=\beta\varepsilon$, luego $u^2=x$ — «we transform $e^{-x}$ into $e^{-u^2}$ and we can handle the integration»: la Gaussiana como herramienta explícita.
- **El underbrace como etiqueta de resultado:** $pV=\frac23[\cdots]$ con la llave «E» — el objeto identificado bajo la integral.
- **El corte honesto:** la clase termina a mitad de un «=» — sin cierre artificial; la continuación queda para la clase siguiente (y así queda documentado el empalme 29→30).
- **Grafías del original conservadas:** «Idel» (en el nombre de archivo), «rupresent», «mergy stater», «discription», «Bosu gas», «atodo»-nivel de grafía — el registro sistemático continúa.
- **La $u$ por $\mu$:** el profesor escribe la fugacidad como $z=e^{u/k_BT}$ con $u$ como grafía de $\mu$ — colisión notacional interna a documentar (la $u$ de la 28 pág. 4 es la misma).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la reconstrucción cuántica completa del gas ideal de Bose (caja → DOS → N, U, pV) y su régimen clásico-alta temperatura con la fugacidad como parámetro de control.

**Lagunas didácticas detectadas:**
1. **El $z$ líder ausente (pág. 4):** el original escribe $\frac NV=\frac1{\lambda^3}(1+\frac z{2\sqrt2}+\cdots)$ SIN el $z$ líder; el razonamiento posterior («$z/\lambda^3\to$ constante») y la Nota 30 pág. 1 usan la forma correcta $\frac NV=\frac z{\lambda^3}(1+\frac z{2^{3/2}}+\cdots)$. La web debe mostrar la forma correcta con la nota de desliz del original (verificado visualmente contra el PDF).
2. **La etiqueta «N/V» en la integral de energía (pág. 5):** el integrando $\varepsilon\cdot\varepsilon^{1/2}=\varepsilon^{3/2}$ y el resultado $\frac{3z}{2\lambda^3\beta}$ son los de $E/V$, no los de $N/V$ — reconstruir como $\frac EV$.
3. **El desliz $\hbar$ vs $\hbar^2$ en $k\,dk$ (pág. 2):** $k\,dk=\frac m{\hbar^2}d\varepsilon$ (el original arrastra un $\hbar$; el DOS final está bien — el desliz no se propaga).
4. **El empalme 29→30 como material didáctico:** la eliminación de $z$ cortada en la pág. 5 ES el ejercicio central: completarla hasta $PV=Nk_BT(1-\frac{\lambda^3}{4\sqrt2}\frac NV+\cdots)$ — la primera corrección cuántica al gas ideal (el «b» del virial, negativa: los bosones se atraen estadísticamente).
5. **El papel de λ como regla de cuantización:** la condición física del régimen clásico es $n\lambda^3\ll1$ (las longitudes de onda no se tocan) — hacer explícita la lectura de $\lambda^3N/V$ como «número de partículas por volumen térmico».
6. **$g_s=1$ sin comentario:** la 26 usó $g_s=2$ (espín ½) y aquí 1 (espín 0) sin decirlo — una tabla comparativa Fermi/Bose de los factores degenerados cierra la ambigüedad.
7. **$pV=\frac23E$ (universidad no relativista) vs $\frac13$ (fotones, 22):** mostrar ambas con la misma integración por partes para que el 2/3 vs 1/3 quede como firma de la relación de dispersión ($\varepsilon\propto k^2$ vs $k$).

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Derivar $g(\varepsilon)=\frac V{4\pi^2}(\frac{2m}{\hbar^2})^{3/2}\varepsilon^{1/2}$ desde $\sum_{\vec n}\to\int d^3n$ (págs. 1–2) y contrastar con el $g_s\frac{m^{3/2}\sqrt2}{\pi^2\hbar^3}$ de la 26 (¿por qué el factor de degeneración y no otro?).
2. La integración por partes de $pV$ (pág. 3) completa: obtener $pV=\frac23E$ desde $-\frac1\beta\int g\ln(1-ze^{-\beta\varepsilon})$ — todos los pasos como revelables.
3. Completar la eliminación de $z$ cortada en la pág. 5 hasta $PV=Nk_BT(1-\frac{\lambda^3}{4\sqrt2}\frac NV)$ — el ejercicio de empalme 29→30 (verificación numérica: para Ar a 300 K, ¿cuánto vale la corrección?).
4. Verificar $z\propto T^{-3/2}$ desde $\frac z{\lambda^3}=$ constante y discutir por qué $\mu(T)$ debe caer más rápido que $T$ crece.
5. Evaluar $\int_0^\infty x^{1/2}e^{-x}dx=\Gamma(3/2)=\frac{\sqrt\pi}2$ y $\int_0^\infty x^{3/2}e^{-x}dx=\Gamma(5/2)=\frac{3\sqrt\pi}4$ — la pareja que genera los coeficientes 1 y $\frac1{2^{3/2}},\frac1{2^{5/2}}$ de la serie.

**Conceptos que requerirán desarrollo progresivo:** la fugacidad $z$ como parámetro de orden del régimen (z≪1 clásico, z→1 degenerado); la expansión del virial cuántica y su signo (Bose negativa, Fermi positiva — completar con la 27); el papel de $g_s$; el corte 29→30 como documento del ritmo real de clase.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«$\varepsilon=\frac{\hbar^2k}{2m}$» (pág. 1):** el original escribe $\varepsilon=\frac{\hbar^2k^2}{2m}$ (el ² sobre la k) — desliz de LECTURA del VLM; el exponente correcto aparece en la pág. 2 (verificado visualmente).
2. **«$k\,dk=d\varepsilon\,\frac m\hbar$» (pág. 2):** leer $\frac m{\hbar^2}$ — el DOS de la línea siguiente está correcto, así que es desliz del original o de la lectura.
3. **«$\frac NV=\frac1{\lambda^3}(1+\frac z{2\sqrt2}+\cdots)$» (pág. 4):** el ORIGINAL omite el $z$ líder (desliz del profesor, verificado visualmente contra el PDF); la forma física es $\frac NV=\frac z{\lambda^3}(1+\frac z{2^{3/2}}+\cdots)$ — así la escribe la Nota 30 pág. 1.
4. **«The equation of state … is $\frac NV=\cdots\int d\varepsilon\;\varepsilon\,\varepsilon^{1/2}\cdots$» (pág. 5):** la integral es la de $E/V$ (integrando $\varepsilon^{3/2}$); la etiqueta «N/V» y el tachón «ε ε»→«ε ε^{1/2}» muestran al profesor re-etiquetando en vivo — leer $\frac EV$.
5. **«andwritten '15-5-2025'» (pág. 1):** leer «handwritten» — la fecha es 15-5-2025 con un «11» circulado junto a ella (¿contador de clase? sin resolver; las págs. 2–5 traen los círculos 2–5 normales).
6. **«$d\varepsilon=\frac{2\hbar^2}{2m}\bar k\,d\bar k$» (pág. 2):** las barras sobre las $k$ son la grafía del original; el factor queda $\frac{\hbar^2}m k\,dk$.
7. **Grafías del original conservadas:** «Idel» (archivo), «rupresent», «mergy stater», «discription», «Bosu gas», «tempe rature» no (esa es de la 30) — la lista de la pág. 2–5 según el transcript.
8. **«$u$» por $\mu$ (pág. 4):** grafía del profesor para μ («$z=e^{u/k_BT}$», «$u\to-\infty$») — documentada en §E; convive con la μ de la misma página («$e^{\beta(\varepsilon-\mu)}$»).
