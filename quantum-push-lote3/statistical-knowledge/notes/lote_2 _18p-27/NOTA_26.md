# NOTA 26 — The Ideal Fermi Gas (El gas ideal de Fermi: la esfera de Fermi, ε_F, T_F y el C_V lineal)

**Lote de recepción:** 2 · **Archivo origen:** `26 The Ideal Fermi Gas.pdf` (11 págs.) · **Fecha de clase:** 7-5-2025 · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L2-N26.md`

## A. Identificación

- Número original de Nota: **26** («(26)» con el título subrayado, pág. 1). Cabecera: «7-5-2025».
- Título: **The Ideal Fermi Gas**.
- Temas que contiene: (i) el gas de fermiones en la caja (Schr. separable, k=2πn/L, ε(k)=ℏ²k²/2m); (ii) la densidad de estados del gas de Fermi por la vía delta (g=2∫δ(ε−ε′)d³k/(2π)³ → g(ε)∝ε^{1/2}) — el aparato de la Nota 25 aplicado; (iii) la fórmula d-dimensional de la DOS (con Θ(ε)); (iv) el N̄ por la integral con n_FD; (v) el gas de Fermi DEGENERADO: el escalón T→0, μ(T=0)=ε_F, la explicación del llenado Pauli, la esfera/mar de Fermi, ε_F=ℏ²/2m(6π²N/g₃V)^{2/3} (encajado); (vi) T_F=ε_F/k_B y Ē=3/5Nε_F; (vii) la física de baja T: dN/dT=0 (el integrando impar), y **C_V∝T** (el resultado lineal de Sommerfeld).
- **Rol en la serie:** LA aplicación culminante del bloque gran canónico (25) — el gas de Fermi con DOS continuo; prepara directamente la 27 (C_V de metales: por qué el C_V de los electrones NO es 3/2R sino ∝T).

## B. Objetivo pedagógico

- Punto de partida: fermiones no interactuantes no relativistas en una caja V=L³ — el MISMO sistema de 13p/19 pero con estadística FD.
- Conocimiento previo: Nota 25 (las distribuciones ⟨n_k⟩ y el DOS con la delta — usados aquí de inmediato), 13pp (Γ, para la fórmula d-dimensional), 23 (Ξ_FD).
- Qué quiere construir: (i) el DOS del gas de Fermi explícito (g(ε)∝√ε); (ii) la imagen T=0: el escalón de la distribución, el llenado Pauli estado por estado, la esfera de Fermi en el espacio k; (iii) el régimen de baja T: solo la vecindad de ε_F cambia — y por eso C_V es lineal en T.
- Resultado al que llega: ε_F=ℏ²/2m(6π²N/g₃V)^{2/3}, Ē=3/5Nε_F, T_F=ε_F/k_B y C_V≈T·g(E_F) (∝T) — el pilar para el C_V de metales de la Nota 27.
- Propósito: mostrar que la estadística FD + el DOS producen física CUANTITATIVA de metales reales (ε_F≈5–10 eV).

## C. Reconstrucción del contenido académico

### C.1. El espectro del fermión en la caja (pág. 1)
- V=0 dentro (0<x,y,z<L), ∞ fuera ⇒ separable: Ψ=φ(x)φ(y)φ(z); con k_x=2πn_x/L (ver erratas sobre la convención):
  $$\vec k=(k_x,k_y,k_z),\qquad\mathcal E_n=\frac{4\pi^2\hbar^2}{2m}(n_x^2+n_y^2+n_z^2)\ [/\!L^2],\qquad\mathcal E(k)=\frac{\hbar^2k^2}{2m}$$
- (La cadena transcrita incluye ε_x=(ℏk_x)²/2m — la forma continua.)

### C.2. El DOS del gas de Fermi (págs. 2–4) — el aparato de la 25 aplicado
- Definición (la MISMA de la Nota 25): g(ε)=(1/V₃)∑δ(ε−ε_k); **la degeneración de espín**: «The Fermions of a FD gas have a spin degeneracy q_s=2s+1; for s=1/2, g_s=2» ⇒ ∑_i→g_s∑_{k_i}=2∑_{k_i}.
- La suma sobre k → integral: ∑_{k_i}→V₃∫d³k/(2π)³=V∫d³k/(2π)³ ⇒
  $$g(\epsilon)=2\int\delta(\epsilon-\epsilon_i)\frac{d^3k}{(2\pi)^3}=\frac{2(4\pi)}{(2\pi)^3}\int\delta(\epsilon-\epsilon')\,k^2dk$$
  (la parte angular hecha: 4π — encajado.)
- El cambio de variable ε=ℏ²k²/2m (dε=ℏ²k dk/m; k=√(2mε)/ℏ):
  $$\boxed{g(\varepsilon')=\frac{m^{3/2}\,2^{1/2}}{\pi^2\hbar^3}(\varepsilon')^{1/2}}$$
- **La fórmula d-dimensional** (pág. 3): «In the article (class notes) "Density of states" prepared by F. Otermohle (Feb 13, 2018) a general formula is given»:
  $$g(\varepsilon)=\frac{m^{d/2}}{2^{d/2-1}\pi^{d/2}\hbar^d\Gamma(d/2)}\varepsilon^{(d-2)/2}\Theta(\varepsilon)$$
  verificada para d=3 (con Γ(3/2)=√π/2) ⇒ el MISMO resultado encajado. **Θ(ε)=función escalón** «to denote that the energy values start from ε=0».
- **N̄ por la integral (pág. 4):** N̄/V=∫n_FD(ε)g(ε)dε con la conversión ℏ→h (8π³/h³=(2π)³/h³):
  $$\boxed{\bar N=4\pi\left(\frac{2m}{h^2}\right)^{3/2}V\int_0^\infty\varepsilon^{1/2}\frac{1}{e^{\beta(\varepsilon-\mu)}+1}d\varepsilon}$$

### C.3. Otras formas del DOS y las citas (pág. 5)
- «Another way to write the DOS function for a Fermi gas»: $g(\varepsilon)=4\pi(2m/h^2)^{3/2}\varepsilon^{1/2}$ — **«McQuarrie 1976»** (el libro de Statistical Mechanics del propio McQuarrie — NUEVA referencia del curso).
- $g(\varepsilon)=\frac1{2\pi^2}(2m/\hbar^2)^{3/2}\varepsilon^{1/2}$ o bien $g(\varepsilon)=\frac{g_s}{4\pi^2}(2m/\hbar^2)^{3/2}\varepsilon^{1/2}$ — **«David Tong 2012»** (las lecturas de Tong — NUEVA referencia).
- (Las equivalencias numéricas: 4π(2m/h²)^{3/2} = 4π·(2m)^{3/2}/(2πℏ)³ = (2m)^{3/2}/(2π²ℏ³) — la misma g con g_s=2 ✓.)

### C.4. El gas degenerado: el escalón T→0 (págs. 5–7)
- Para ε<μ: e^{(ε−μ)/kT}→0 cuando T→0 ⇒ **n_FD→1**; para ε>μ → **n_FD→0**:
  $$n_{FD}(\varepsilon)=\begin{cases}1&\varepsilon<\mu\\0&\varepsilon>\mu\end{cases}\ (\text{el escalón, con el gráfico})$$
- **μ(T=0)=ε_F** (la energía de Fermi).
- La explicación física (el texto central transcrito): «In a system made up of Fermions, when T=0, each Fermion occupies the lowest available energy state. By "available" it is meant that no two Fermions can occupy the same state. Thus Fermions fill the states with successively higher energies until we run out of Fermions. The energy of the last filled state is called the Fermi energy and is denoted by ε_F. It is the value of the chemical potential at T=0».
- (Las págs. 6–7 del original REPITEN este desarrollo — ver Observaciones.)

### C.5. La esfera de Fermi y ε_F (pág. 8)
- «The Fermions which occupy the levels are not localized in physical space. But because they occupy a state with a given momentum, they are localized in momentum space» — k_F=√(2mE_F)/ℏ; «All states with |k|≤k_F form the "Fermi sea" or the "Fermi sphere"; |k|=k_F lie on the Fermi surface».
- Anclas numéricas: **ε_F de 5 a 10 eV para metales; Cu 7 eV; Ag, Au ≈5 eV**.
- El conteo T=0: N=∫₀^{ε_F}g(ε)dε=g₃V/4π²(2m/ℏ²)^{3/2}·(2/3)ε_F^{3/2} ⇒
  $$\boxed{\varepsilon_F=\frac{\hbar^2}{2m}\left(\frac{6\pi^2}{g_3}\frac NV\right)^{2/3}}$$

### C.6. T_F y Ē (pág. 9)
- **T_F=ε_F/k_B** («the energy of the Fermi level divided by k_B») — representa dónde la energía térmica media se vuelve comparable con ε_F.
- $$\bar E=\int_0^{\varepsilon_F}\varepsilon g(\varepsilon)d\varepsilon=\frac35N\varepsilon_F$$

### C.7. Baja temperatura: dN/dT y el C_V lineal (págs. 9–11) — el cierre técnico
- La física: «The distribution n_F(ε) differs from n_F at T=0 only in a small range around ε_F» (con el gráfico T≪T_F); μ independiente de T ⇒ dμ/dT|₀=0.
- **dN/dT=0:** N=∫g/(e^{β(ε−μ)}+1); con g(ε)≈g(ε_F) (justificado: solo cambia la vecindad de ε_F), el cambio de variable a=e/T (ε−ε_F) y la derivada «carried out using **Mathematica**» (la cadena completa: D[1/(Exp[a/T]+1),T]=(a/T²)e^{a/T}/(1+e^{a/T})² → 1/(2cosh(a/T)+2) → con 2cosh²(a/2T)=cosh(a/T)+1 ⇒ 1/(4cosh²(a/2T))):
  $$\frac{dN}{dT}\approx g(E_F)\int_0^\infty dE\,\frac{(E-E_F)}{k_BT^2}\frac1{4\cosh^2(\beta(E-E_F)/2)}=0$$
  «This integral vanishes because (E−E_F) is odd around E_F while the cosh() function is even» — N̄ no cambia con T a primer orden.
- **C_V (el clímax):** C_V=∫[Eg(E)]∂_T(n_FD)dE; Taylor de Eg(E)≈E_F g(E_F)+(3/2)g(E_F)(E−E_F) (con g∝√E ⇒ Eg∝E^{3/2}, d/dE E^{3/2}=(3/2)E^{1/2}); con X=(E−E_F)/kT:
  $$C_V\approx\frac32g(E_F)T\int dX\frac{X^2}{4\cosh^2(X/2)}\;\Rightarrow\;C_V\approx T\,g(E_F)$$
  — **el C_V lineal en T** (la firma de Sommerfeld que la Nota 27 necesitará para los metales).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 25 (n_FD y el DOS con delta — consumidos inmediatamente), 13pp (Γ en la fórmula d-dimensional), 23 (Ξ_FD), 13p/19 (la caja y su espectro).
- **Qué habilita:** Nota 27 (heat capacity of metals: el C_V∝T de electrones + el T³ de Debye de fonones — el C_V total de un metal); el cierre del curso recibido hasta ahora.
- **La cadena 22→24→26:** las tres aplicaciones del formalismo con DOS: fotones (22), fonones (24), electrones (26) — la estructura comparativa está servida.
- **La referencia interna curiosa:** ε_F=ℏ²/2m(6π²N/V)^{2/3} para g=1 es EXACTAMENTE la ω_D=(6π²N/V)^{1/3}c_s de la Nota 24 — MISMO conteo de estados en el espacio k (la esfera de Debye y la de Fermi son la misma geometría).
- **Referencias externas NUEVAS:** McQuarrie 1976 (*Statistical Mechanics*), David Tong 2012 (lecturas), F. Otermohle («Density of states», class notes, Feb 13, 2018) — se suman a McQuarrie/Greiner/Reif/Moore.

## E. Metodología del profesor (aportes de ESTA nota)

- **El uso de Mathematica como herramienta declarada:** «The differentiation can be carried out using Mathematica» con la sintaxis D[...] transcrita — el profesor muestra la herramienta computacional explícitamente (nuevo en la serie).
- **Las TRES fuentes del DOS cotejadas:** deriva la g, luego muestra las formas de McQuarrie 1976 y Tong 2012 y las compara — la verificación cruzada como hábito.
- **La cita del colega (Otermohle):** trae la fórmula d-dimensional de un documento de clase ajeno — el material del curso se enriquece con notas internas.
- **Anclas numéricas de metales reales:** ε_F 5–10 eV, Cu 7, Ag/Au 5 — la firma de las anclas del profesor aplicada al mundo de los metales.
- **El gráfico del escalón y el de T≪T_F:** dos figuras simples y centrales (el escalón n_FD; el redondeo cerca de ε_F).
- **El argumento de paridad como cierre:** «the integral vanishes because (E−E_F) is odd… cosh is even» — la simetría como herramienta de cálculo (elegancia matemática al servicio de la física).
- **Grafías conservadas:** «d-dimentional», «Fermion fill», «The average energy energy» (doble), «k_b», «ε/kT→ε/μT» (pág. 7, la copia duplicada tiene la errata).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el gas ideal de Fermi: por qué a T=0 los fermiones forman una esfera en el espacio de momentos (ε_F), y por qué a baja temperatura SOLO la superficie de esa esfera participa — produciendo el C_V lineal de los metales.

**Lagunas didácticas del material (para la web):**
1. **La convención de la caja:** el apunte escribe k=2πn/L (condiciones periódicas) con la /L² caída en un paso (ver erratas) mientras 13p/19/McQuarrie usan h²/8ma²n² ( paredes duras) — la web debe unificar mostrando que ambas cuentan lo mismo a gran N (el mismo octante).
2. **El paso ∑_k→V∫d³k/(2π)³:** llega sin justificación (es la pieza más delicada — la densidad de puntos en el espacio k) — la web debe derivarlo (conexión con 18p Problem 18-42 y 13p).
3. **El origen de la fórmula d-dimensional (Otermohle):** llega citada sin desarrollo — la web puede derivarla (misma maquinaria Γ de 13pp/25) como complemento marcado.
4. **ε_F vs T_F:** el apunte introduce T_F con una explicación densa — la web debe dar el dato impactante (T_F~10⁴–10⁵ K: por qué los electrones de un metal son «fríos» incluso a 300 K).
5. **El doble desarrollo (dN/dT y C_V):** la cadena Mathematica+cosh es laboriosa — la web debe visualizar el integrando (el pico en E_F con anchura kT) ANTES del álgebra.
6. **La integral ∫X²/4cosh²(X/2)dX=π²/3:** el apunte la deja sin evaluar («C_V≈T g(E_F)») — la web puede completarla (conexión con la integral de Fermi y el resultado de Sommerfeld C_V=(π²/2)Nk(T/T_F)... mostrar el paso final marcado como complemento).
7. **La nota 27 continúa** exactamente este material — enlazar.

**Ejercicios representativos a preparar (desde el material):**
1. Derivar g(ε) del gas de Fermi 3D completo (de la delta al √ε) — el ejercicio central (con la parte angular 4π).
2. Calcular ε_F para el Cu (n=N/V con densidad y valencia; verificar ~7 eV) — el número real del profesor.
3. Construir la esfera de Fermi: contar N=2·V/(2π)³·(4/3)πk_F³ y despejar k_F, ε_F.
4. Verificar Ē=3/5Nε_F con la integral.
5. El argumento de paridad de dN/dT (por qué N no cambia) — con el gráfico del integrando.
6. El C_V lineal: repetir el Taylor de Eg(E) y el cambio X=(E−E_F)/kT.
7. Comparar T_F del Cu (~8×10⁴ K) con T ambiente — el contraste conceptual.

**Conceptos que requerarán desarrollo progresivo:** la evaluación completa de la integral (π²/3), la conexión con el C_V de los metales (Nota 27: electrónico lineal + T³ de Debye), y el régimen clásico (criterio de degeneración — cuando el gas de Fermi se vuelve clásico).

## Anexo — Erratas y deslices de transcripción

1. **Pág. 1 (C.1):** «ε_x=(2π/L·n_xℏ)²/2m=4π²ℏ²/2m·n_x²» — la L² del denominador se cae en el trazo (dimensión: [ℏ²/mL²]); la forma continua E(k)=ℏ²k²/2m (pág. 2) es la usada en todo el desarrollo. La convención k=2πn/L (periódica) convive en la serie con la de paredes duras (h²/8ma²n² de 13p/19) — ambos conteos coinciden en el límite; marcar la convención.
2. **Pág. 1:** «(2πnε_x/ℏ²)=k_x²» — línea garbled del trazo (la relación ε_x=ℏ²k_x²/2m).
3. **Pág. 3 (Θ):** «Θ(ε)={0 si ε≥∞; 1 si ε<∞}» — trastoque del trazo: la función escalón es Θ(ε)=1 para ε>0 y 0 para ε<0 («to denote that the energy values start from ε=0» lo fija).
4. **Pág. 3:** «Γ(k/2)=√π(k−2)!!/2^{(k−1)/2}» con «Γ(3/2)=√π·1!/2» — la fórmula del doble factorial con k impar (k=3: (3−2)!!=1!!=1) ✓; «F. Otermohle» — nombre de la cita tal como transcrito (verificar grafía contra el original si se usa).
5. **Pág. 4:** la cadena de conversiones ℏ↔h con tachones y π tachados (2/π→2^{1/2}/π² etc.) — el profesor opera en vivo; el RESULTADO encajado (N̄=4π(2m/h²)^{3/2}V∫…) es el confiable; los pasos intermedios tienen trazos garbled («R.³/²m», «√(phantom)»).
6. **Págs. 6–7: DESARROLLO DUPLICADO** — el bloque «when ε>μ… n_FD cases… μ(T=0)=ε_F… the explanation of the behavior… Fermi energy» aparece DOS veces (págs. 5b–6 y 7) con mínimas variantes de grafía («ε/μT» por ε/kT en la 7; «Fermion fill» vs «Fermions fill»): el original contiene una copia repetida (¿fotocopia/reescritura?) — se conserva ambas como evidencia (numeración propia del cuaderno: las marcas circulares 9,10,(1/2),93,13,(B),14,15,16,11/12 — no correlativas).
7. **Pág. 9:** «The average energy energy» (duplicado) — trazo del original.
8. **Pág. 10:** «e^{a/T}» con «a=(ε−ε_F)/k» — k por k_B en el trazo; la cadena de cosh transcrito completa y consistente.
9. **Pág. 11:** «C_V≈T g(E_F)» — el resultado final sin la constante (3/2·∫X²/4cosh²X/2=π²/12·… la evaluación no se completa en el original).
