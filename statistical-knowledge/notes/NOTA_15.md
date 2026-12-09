# NOTA 15 — Statistical Calculation of the Entropy of an Ideal Gas (Cálculo estadístico de la entropía de un gas ideal)

**Lote de recepción:** 1 · **Archivo origen:** `15 Statistical Calculation of the  Entropy of an Ideal Gas.pdf` (7 págs., la 7 en blanco) · **Fecha de clase:** 26-3-2025 · **Analizada:** 2026-12-09
**Estado:** completa (pág. 7 en blanco; erratas menores marcadas) · **Transcripción VLM:** `transcripts/TRANS-L1-N15.md`

## A. Identificación

- Número original de Nota: **15**.
- Título: **Statistical Calculation of the Entropy of an Ideal Gas** (subrayado). Referencia escrita por el profesor: «Groiner ch. 5» (⚠ transcripción probable de **Greiner**, *Thermodynamics and Statistical Mechanics*, cap. 5 — ver erratas).
- Tema único: el cálculo EXPLÍCITO de S = k ln Ω para el gas ideal — desde Ω(E,V,N) hasta la fórmula de Sackur–Tetrode (en su forma sin el término químico de indistinguibilidad, ver §C.6).
- Es la culminación del bloque 13/13p/13pp/15: todo lo anterior (espacio de fases, N-esfera, Γ) se usa AQUÍ para producir la primera entropía calculada del curso.

## B. Objetivo pedagógico

- Punto de partida: para un macroestado dado hay un gran número Ω(E,V,N) de microstates compatibles (repaso de la Nota 13).
- Conocimiento previo que utiliza: Nota 13 (σ(E), ω(E), Cavalieri, S=k ln Ω), Nota 13p (volumen de la N-esfera con el truco gaussiano), Nota 13pp (función Γ) — y AQUÍ el profesor los re-deriva comprimidos (págs. 1–4) antes de aplicar.
- Qué quiere demostrar: (i) que el cálculo de Ω para el gas ideal se reduce al volumen de una esfera 3N-dimensional de radio √(2mE); (ii) que al tomar σ₀ (la celda de fase) como unidad se obtiene Ω; (iii) que al aplicar S = k ln Ω + Stirling (aparece aquí, sin desarrollarlo) sale la fórmula de la entropía del gas ideal — que reproduce la Termodinámica.
- Resultado al que llega:
  $$S(E,V,N)=Nk\left[\frac32+\ln\left\{\frac VS\left(\frac{4\pi mE}{3N}\right)^{3/2}\right\}\right]$$
  (con la σ de σ₀ escrita como S — ver erratas; forma proto-Sackur–Tetrode SIN el factor 1/N! de indistinguibilidad).
- Propósito: cerrar el ciclo «microestados → entropía calculada → Termodinámica recuperada».

## C. Reconstrucción del contenido académico

### C.1. Repaso comprimido de la maquinaria (págs. 1–2)
- Ω(E,V,N) como medida del número de microestados: área de la **superficie de energía** $\Sigma(E,V,N)=\int_{H=E}d\Sigma$; $\Omega=\Sigma/\Sigma_0$.
- «However by Cavalieri's theorem, it is sufficient to calculate the volume»: $\omega(E,V,N)=\int_{H\le E}d^{3N}q\,d^{3N}p$ (misma estrategia de la Nota 13 pág. 6, aquí re-explicada).
- Capa delgada: $\Delta W=W(E+\Delta E)-W(E)=\frac{\partial W}{\partial E}\Delta E$; $\Delta W=\sigma(E)\Delta E$ ⇒ $\sigma(E)=\frac{\partial W}{\partial E}$.
- **El ejemplo de la esfera reaparece íntegro** (pág. 2): $W(R)=\frac43\pi R^3$, $\sigma(R)=4\pi R^2$, con anotación «and depends on R» — el profesor conserva su analogía didáctica.
- Resultado: $\Omega(E,V,N)=\frac{\sigma(E,V,N)}{\sigma_0}=\frac{1}{\sigma_0}\frac{\partial W}{\partial E}$.

### C.2. El gas ideal: integrar posiciones (págs. 2–3)
- Hamiltoniano: $H(q,p)=\sum_{i=1}^N\frac{p_i^2}{2m}=\sum_{\nu=1}^{3N}\frac{p_\nu^2}{2m}$.
- Como H solo contiene $\vec p_i^2$, «the energy surface/volume can be defined by H(p_ν) ≤ E and the position coordinates can be integrated out» (tachón de "surface" → "volume" — autocorrección visible):
  $$\omega(E,V,N)=\int d^{3N}q\int_{H(p_\nu)\le E}d^{3N}p\qquad\Rightarrow\qquad W(E,V,N)=V^N\int_{H(p_\nu)\le E}d^{3N}p$$
  (la integral espacial da $V^N$: $\int dV_1\cdots dV_N=V^N$).
- Condición: $\sum_\nu p_\nu^2\le 2mE=(\sqrt{2mE})^2$ — esfera de radio $R=\sqrt{2mE}$ en el espacio de 3N momentos.

### C.3. Volumen de la N-esfera con reescalado (págs. 3–4)
- $V_N(R)=\int_{\sum p_\nu^2/2mE\le1}dp_1\cdots dp_{3N}$; con el reescalado $\frac{dP_i}{R}=d\gamma_i$ (grafías de la transcripción: $\gamma$):
  $$V_N(R)=R^NC_N,\qquad C_N=\int_{\sum\gamma_i^2\le1}d\gamma_1\cdots d\gamma_N$$
- **El truco gaussiano, versión comprimida (pág. 4):**
  $$\int d^3\gamma_1\cdots\int d^3\gamma_N\,e^{-(\gamma_1^2+\cdots+\gamma_N^2)}=\pi^{N/2}$$
  y la cáscara: $d^3\gamma_1\cdots\big|_{\text{shell}}=d(R^NC_N)=NR^{N-1}C_N\,dR$; con $R^2=\gamma_1^2+\cdots+\gamma_N^2$:
  $$\int\cdots\int e^{-(\cdots)}=NC_N\int dR\,R^{N-1}e^{-R^2}=\pi^{N/2}$$

### C.4. La Γ y el volumen (pág. 5)
- $\int dR\,R^{N-1}e^{-R^2}$ en términos de $\Gamma(z)=\int_0^\infty x^{z-1}e^{-x}dx$; sustitución $R^2=x$, $dR=\frac12x^{-1/2}dx$ (álgebra con tachón visible):
  $$\int_0^\infty R^{N-1}e^{-R^2}dR=\frac12\int x^{N/2-1}e^{-x}dx=\frac12\Gamma\!\left(\frac N2\right)$$
- Igualando: $N\,C_N\,\frac12\Gamma(\frac N2)=\pi^{N/2}$ ⇒
  $$C_N=\frac{\pi^{N/2}}{\frac N2\Gamma(\frac N2)},\qquad V_N(R)=\frac{R^N\pi^{N/2}}{\frac N2\Gamma(\frac N2)}$$
  — la MISMA fórmula que la Nota 13p pág. 8 (aquí derivada otra vez, comprimida).

### C.5. Ω del gas ideal (págs. 5–6)
- Para 3N dimensiones:
  $$\omega(E,V,N)=\frac{\pi^{3N/2}}{\frac{3N}{2}\Gamma(\frac{3N}{2})}\,R^{3N}\,V^N,\qquad R=\sqrt{2mE}$$
- Derivando (pág. 6):
  $$\frac{1}{\sigma_0}\frac{\partial\omega}{\partial E}=\frac{1}{\sigma_0}V^N\frac{\pi^{3N/2}}{\Gamma(\frac{3N}{2})}(2m)^{3N/2}E^{\frac{3N}{2}-1}$$
  (el factor 3N/2 de la derivación se come el 1/(3N/2) del C_N: $\frac{3N}{2}E^{\frac{3N}{2}-1}$).
- Resultado recuadrado:
  $$\Omega(E,V,N)=\frac{1}{\sigma_0}E^{\frac{3N}{2}-1}V^N\frac{\pi^{3N/2}}{\Gamma(\frac{3N}{2})}(2m)^{3N/2}$$

### C.6. S = k ln Ω y la fórmula final (pág. 6)
- $S(E,V,N)=k\ln[\cdots]$ (el corchete es el Ω anterior).
- Aparece aquí, usada y NO demostrada: **la aproximación de Stirling** (transcripción):
  $$\ln P(n)\approx(n-1)\ln(n-1)-(n-1)\approx n\ln n-n$$
  (grafía «ln P(n)» dudosa — probablemente ln n! ≈ n ln n − n; ver erratas).
- $E^{\frac{3N}{2}-1}\approx E^{\frac{3N}{2}}$ (el −1 se desprecia frente a 3N/2).
- **Resultado final (recuadrado en el original):**
  $$S(E,V,N)=Nk\left[\frac32+\ln\left\{\frac{V}{\sigma}\left(\frac{4\pi mE}{3N}\right)^{3/2}\right\}\right]$$
  — con $\sigma$ en el denominador (la celda de fase $\sigma_0$; ver erratas por la colisión de símbolos). Es la estructura de Sackur–Tetrode sin el factor de indistinguibilidad $N!$ (que NO aparece en esta nota — no inventarlo; probablemente llega en una nota posterior del profesor).
- Pág. 7: en blanco (fin de la nota).

## D. Relaciones con el resto del curso

- **Prerrequisitos directos:** Nota 13 (Ω=σ/σ₀, Cavalieri, S=k ln Ω), 13p (N-esfera), 13pp (Γ) — el profesor las re-deriva en versión corta (págs. 1–5), CONFIRMANDO que son una cadena.
- **Habilita:** → la verificación termodinámica (∂S/∂E=1/T ⇒ sacar la ecuación de estado del gas ideal — el profesor la insinúa con «Connection with Thermodynamic variables» en la Nota 16); → Nota 16 (ensemble canónico — el paso de Ω(E) a distribuciones); → el hueco del N! de indistinguibilidad que el curso deberá cerrar (Gibbs).
- **Referencia bibliográfica:** «Groiner ch. 5» — Greiner, *Thermodynamics and Statistical Mechanics* (Springer), cap. 5 (probable; el original dice «Groiner» — la segunda referencia de libro detectada tras McQuarrie en 13p).
- Duplicaciones: las págs. 1–4 REPITEN el contenido de 13/13p en comprimido — el patrón «re-derivar antes de aplicar» del profesor (didáctico, intencional).
- Continuidad literal: la última línea de la Nota 13 («Statistical calculation of the entropy of an ideal gas») es el TÍTULO de esta nota.

## E. Metodología del profesor (aportes de ESTA nota)

- **Re-derivación comprimida antes de aplicar:** las págs. 1–5 REPITEN 13/13p/13pp en versión corta antes del cálculo nuevo — el patrón «recap antes del clímax».
- **Conservación de la analogía-esfera:** el ejemplo $W(R)=\frac43\pi R^3\to\sigma(R)=4\pi R^2$ reaparece íntegro (pág. 2) con la anotación «and depends on R» — su ancla didáctica estable.
- **Cita bibliográfica:** «Groiner ch. 5» (Greiner, *Thermodynamics and Statistical Mechanics*) — segunda referencia de libro del curso (tras McQuarrie en 13p).
- **Uso de Stirling sin demostrarla** (pág. 6): la introduce como herramienta dada — señal de que la asume de un curso previo o la desarrollará aparte.
- **Autocorrecciones visibles:** tachón de «surface»→«volume» (pág. 2), tachones algebraicos en pág. 5.
- **Página final en blanco** (pág. 7): la nota se cierra con el resultado recuadrado — estilo «terminar en el clímax».

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el primer cálculo COMPLETO de una entropía desde los microestados: gas ideal → esfera 3N → Ω → S. Es la «prueba de fuego» de todo el bloque 13–15.

**Lagunas didácticas detectadas:**
1. **El reescalado γᵢ = Pᵢ/R:** el paso algebraico más oscuro del apunte (pág. 3-4 con grafías ilegibles) — la web debe hacerlo limpio y lento: dimensiones de R, por qué el reescalado aisla R^N, qué es C_N (volumen de la esfera unidad).
2. **La derivada ∂ω/∂E:** mostrar el paso $\frac{d}{dE}E^{3N/2}=\frac{3N}{2}E^{3N/2-1}$ y la cancelación con el $\frac1{3N/2}$ del C_N — el apunte lo deja implícito.
3. **Stirling usada sin prueba:** el apunte la introduce de facto (pág. 6); la web necesita la demostración (o al menos la gráfica de ln n! vs n ln n − n) ANTES del resultado final — y enlazarla con 13pp (Γ) si el profesor no la desarrolla en otra nota.
4. **El hueco de la indistinguibilidad:** la fórmula final NO es extensa en N con exactitud (falta el N! de Gibbs) — didácticamente CRÍTICO anticiparlo como «paradoja pendiente» sin resolverla en falso; cuando el curso la introduzca (esperable), la web debe poder mostrar la comparación. Mientras tanto: marca «verificar con el profesor».
5. **La celda σ₀:** reaparece al final como «σ» — unificar la notación σ₀ = h^{3N} (la conexión está en la Nota 13 pág. 9 y aquí se usa sin cerrar).
6. **Verificación termodinámica ausente:** el apunte no comprueba ∂S/∂E = 1/T ⇒ E = 3NkT/2 (PV = NkT) — en la web, cerrar el ciclo con esa verificación (es EL argumento de que «la estadística funciona») — marcar como complemento didáctico.

**Ejercicios representativos a preparar:**
1. Completar todos los pasos algebraicos de Ω (con controles interactivos: cada cancelación como paso revelable).
2. Verificar la fórmula final contra la Termodinámica: sacar T, P y μ del S calculado (partial revealing + comparación con la ec. de estado del gas ideal).
3. Orden de magnitud: evaluar S para 1 mol de gas en condiciones estándar y comparar con tablas termodinámicas (números ancla al estilo del profesor).
4. Mini-derivación de la N-esfera (ya en 13p) como ejercicio requisito previo navegable.

**Conceptos que requerarán desarrollo progresivo:** Stirling (demostración), la paradoja de Gibbs/indistinguibilidad (pendiente de nota del profesor), qué mide físicamente σ₀/h^{3N}, la ecuación de Sackur–Tetrode completa (NO anticiparla como contenido dado).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)


1. **«Groiner ch. 5»:** casi con certeza **Greiner** — el profesor (o la transcripción) garblea el nombre; pendiente de confirmar contra el original cuando se implemente (no citar como «Groiner» en la web).
2. **σ vs S:** en el resultado final, $\frac VS$ de la transcripción: en el original es $\frac{V}{\sigma_0}$ (la celda); la grafía manuscrita σ/S es ambigua — marcar en la implementación.
3. **ln P(n) ≈ …:** la línea de Stirling transcribe $\ln P(n)$; el estándar es $\ln n!\approx n\ln n-n$; el original probablemente escribe ln n! — el paso $(n-1)\ln(n-1)-(n-1)$ sugiere que estaba manipulando $\Gamma(n)= (n-1)!$ → consistente con ln (n−1)!.
4. **Pág. 3:** las integrales $V_N(R)$ con $dP_{r_1}$, «Leb» (¿Lebesgue?) y grafías $dp_1dp_1dp_{p_1}$ — transcripción parcialmente ilegible de la notación de reescalado; el resultado $V_N(R)=R^NC_N$ (pág. 4) es el que importa.
5. **n vs N:** en pág. 4 el exponente de las γ mezcla n/N (transcripción); el contexto físico es N-dimensional (3N para el gas).
6. La pág. 7 está en blanco — constatado por el VLM.
