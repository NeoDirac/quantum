# NOTA 18a — McQuarrie Ch 17 — Boltzmann Factor and Partition Functions (Material de referencia del profesor)

**Lote de recepción:** 1 · **Archivo origen:** `18 a McQuarrie Ch 17  Boltzmann Factor and Partition Functions.pdf` (30 págs.) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L1-N18A.md`

## A. Identificación

- Número original de Nota: **18a** — material de APOYO del profesor: capítulo 17 completo del McQuarrie (*Statistical Mechanics*, University Science Books; aquí en la versión de "Physical Chemistry" — el texto transcrito es de McQuarrie & Simon, *Physical Chemistry: A Molecular Approach*), impreso y entregado junto con la Nota 18.
- **Naturaleza distinta del resto del lote:** NO es apunte manuscrito del profesor — es TEXTO DE LIBRO (pp. 693–722 del cap. 17). Se analiza como material de referencia del curso (contenido respaldado por el profesor), NO como desarrollo manuscrito suyo. La numeración 18a lo vincula a la Nota 18.
- Tema: el factor de Boltzmann y las funciones de partición — desde la deducción del factor $e^{-E_j/k_BT}$ hasta las aplicaciones (energía media, C_V, presión, ecuación de estado) y la factorización de Q (distinguibles → q^N; indistinguibles → q^N/N!).

## B. Objetivo pedagógico (del capítulo, y su rol en el curso)

- El libro presenta el pilar del formalismo canónico: si un sistema tiene estados $E_j$, la probabilidad $p_j\propto e^{-E_j/k_BT}$ y la normalización Q.
- Rol en el curso del profesor: ES la fuente impresa de lo que las Notas 16/18 desarrollan manuscrito (la nota 18 sigue §17-6/§17-7 casi punto por punto); las identidades $U=k_BT^2(\partial\ln Q/\partial T)$, $P=k_BT(\partial\ln Q/\partial V)$ de la pág. 7 de la Nota 16 son las Ecs. 17.21/17.32 de este capítulo.
- Contiene además los EJEMPLOS y PROBLEMAS del capítulo (17-1 a 17-43) — material de ejercicios directo para la Fase 2.

## C. Reconstrucción del contenido académico (por secciones del libro)

### C.1. Introducción (pág. 1 = p. 693)
- Estados cuantizados; pregunta motora: ¿cómo se distribuyen las moléculas sobre los estados a temperatura dada? (fracción en el estado vibracional fundamental, excitados…).
- $p_j\propto e^{-E_j/k_BT}$ (el factor de Boltzmann, «one of the most fundamental and useful quantities of physical chemistry"); normalización:
  $$Q=\sum_je^{-E_j/k_BT}$$
  «we can calculate the energy, heat capacity, and pressure of a system in terms of Q».

### C.2. §17-1: el ensemble y la deducción funcional de e^{βE} (págs. 2–4)
- Sistema macrotípico: Ĥ_NΨ_j=E_jΨ_j (ec. 17.1), $E_j(N,V)$; gas ideal: $E_j=\varepsilon_1+\cdots+\varepsilon_N$ (17.2); translación: $\varepsilon_{n_xn_yn_z}=\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ (17.3 — la MISMA fórmula de la Nota 13p).
- Ensemble: colección enorme de sistemas en contacto térmico con un reservorio a T; a_j sistemas en el estado j; 𝒜 total (Figura 17.1 descrita: sistema dentro del reservorio dentro del aislamiento).
- **La deducción elegante del libro (no está en los apuntes del profesor):**
  - $\frac{a_2}{a_1}=f(E_1,E_2)$; por arbitrariedad del cero de energía: $f(E_1-E_2)$ (17.5).
  - $\frac{a_3}{a_1}=\frac{a_2}{a_1}\cdot\frac{a_3}{a_2}$ ⇒ $f(E_1-E_3)=f(E_1-E_2)f(E_2-E_3)$ (17.8).
  - La única solución continua: $f(E)=e^{\beta E}$ (con $e^{x+y}=e^xe^y$; Problem 17-2 lo formaliza).
  - ⇒ $a_j=Ce^{-\beta E_j}$ (17.11).

### C.3. §17-2: p_j y Q (págs. 4–5)
- $C=\mathcal A/\sum e^{-\beta E_j}$ ⇒ $\frac{a_j}{\mathcal A}=\frac{e^{-\beta E_j}}{\sum e^{-\beta E_j}}$ (17.12) → (A→∞) $p_j$ (17.13).
- $$Q(N,V,\beta)=\sum_je^{-\beta E_j(N,V)}\ \text{(17.14)},\qquad p_j=\frac{e^{-\beta E_j}}{Q}\ \text{(17.15)}$$
- **β = 1/k_BT (17.16)** («later we will present several different arguments» — el libro posterga la identificación; el profesor la hace comparando con la 1.ª ley en Nota 14).

### C.4. §17-3: energía media y el postulado (págs. 6–9)
- $\langle E\rangle=\sum p_jE_j$ (17.18) ⇒ **$\langle E\rangle=-(\partial\ln Q/\partial\beta)_{N,V}$ (17.20)** y $\langle E\rangle=k_BT^2(\partial\ln Q/\partial T)_{N,V}$ (17.21).
- **EXAMPLE 17-1 (protón en campo B_z):** $E_{\pm\frac12}=\pm\frac12\hbar\gamma B_z$; $Q=e^{\beta\hbar\gamma B_z/2}+e^{-\beta\hbar\gamma B_z/2}$; $\langle E\rangle=-\frac{\hbar\gamma B_z}2\frac{e^{x}-e^{-x}}{e^{x}+e^{-x}}$ con límites T→0 (orientación paralela) y T→∞ (equiprobable) — Figura 17.2. **(Ejercicio listo para Fase 2 — puente natural con la MQ del usuario: Larmor/espín.)**
- Gas ideal monoatómico: $Q=[q(V,\beta)]^N/N!$ (17.22) con $q=\left(\frac{2\pi m}{h^2\beta}\right)^{3/2}V$ (17.23) ⇒ $\langle E\rangle=\frac32Nk_BT$ ⇒ $\bar U=\frac32RT$ — «fundamental postulate: the ensemble average = observed value».
- **EXAMPLE 17-2 (diatómico rotador-oscilador):** $q=q_{\text{trans}}\cdot\frac{8\pi^2I}{h^2\beta}\cdot\frac{e^{-\beta h\nu/2}}{1-e^{-\beta h\nu}}$ ⇒ $\bar U=\frac32RT+RT+\frac{N_Ah\nu}2+\frac{N_Ah\nu\,e^{-\beta h\nu}}{1-e^{-\beta h\nu}}$ (17.24) — «first term translational, second rotational, third zero-point vibrational, fourth average vibrational».

### C.5. §17-4: capacidad calorífica (págs. 10–12)
- $C_V=(\partial\langle E\rangle/\partial T)_{N,V}$ (17.25) ⇒ monoatómico $\bar C_V=\frac32R$ (17.26); diatómico (17.27) con la comparación teoría-experimento del O₂ (Figura 17.3, hν/k=2240 K — «agreement excellent»).
- **EXAMPLE 17-3 (modelo de Einstein del cristal):** $Q=e^{-\beta U_0}\left(\frac{e^{-\beta h\nu/2}}{1-e^{-\beta h\nu}}\right)^{3N}$ (17.28) ⇒ $\bar C_V=3R\left(\frac{h\nu}{k_BT}\right)^2\frac{e^{-h\nu/k_BT}}{(1-e^{-h\nu/k_BT})^2}$ (17.29); diamante con ν=2.75×10¹³ s⁻¹ (Figura 17.4); límite T alta → **ley de Dulong-Petit** $\bar C_V\to3R=24.9$ J K⁻¹mol⁻¹ (con la expansión $e^x\approx1+x$).

### C.6. §17-5: presión y ecuaciones de estado (págs. 12–14)
- $P_j=-(\partial E_j/\partial V)_N$ (17.30) ⇒ $\langle P\rangle=k_BT(\partial\ln Q/\partial V)_{N,\beta}$ (17.32).
- Monoatómico: $\ln Q=N\ln V+\ldots$ ⇒ **PV=Nk_BT** («as you might have expected»); la ecuación de gas ideal sale porque q∝V — vale para mono/di/poliatómico.
- **EXAMPLE 17-4 (reconocer la ecuación de estado):** $Q=\frac1{N!}\left(\frac{2\pi m}{h^2\beta}\right)^{3N/2}(V-Nb)^Ne^{\beta aN^2/V}$ ⇒ $\left(P+\frac{aN^2}{V^2}\right)(V-Nb)=Nk_BT$ — **van der Waals** (ejercicio magnífico para Fase 2).

### C.7. §17-6/17-7: factorización e indistinguibilidad (págs. 15–21) — el corazón compartido con la Nota 18
- Distinguibles: $Q=q_aq_bq_c\cdots$ (17.33); iguales: $Q=q^N$ (17.35).
- Indistinguibles: el problema de las sumas restringidas (Pauli) — Examples 17-5/17-6 (2 fermiones/2 bosones con ε₁..ε₄: 6 vs 10 términos).
- **El criterio del límite clásico (17.40):** $\frac NV\left(\frac{h^2}{8mk_BT}\right)^{3/2}\ll1$ — «favored by large mass, high temperature, low density»; **tabla 17.1** (He líquido 1.5, electrones en Na 1400 — los contraejemplos); N₂ a 20°C: 1.23×10⁻⁷; N₂ líquido: 6.37×10⁻⁴ ⇒ $Q=\frac{q^N}{N!}$ (17.38) con «Boltzmann statistics».

### C.8. §17-8: descomposición de q por grados de libertad (págs. 21–24)
- $\varepsilon=\varepsilon^{trans}+\varepsilon^{rot}+\varepsilon^{vib}+\varepsilon^{elec}$ (17.45) ⇒ $q=q_{trans}q_{rot}q_{vib}q_{elec}$ (17.46); las probabilidades factorizadas $\pi_{ijkl}$ (17.48) y la marginalización (17.49); ⟨ε^{vib}⟩=−∂ln q_vib/∂β (17.50); Example 17-7 (⟨ε^{vib}⟩=hν/2+…, consistente con 17.24).
- **Estados vs niveles (17.53/17.54):** $q=\sum g_je^{-\varepsilon_j/k_BT}$ con degeneración; el ejemplo del rotador rígido: $q_{rot}=\sum_J(2J+1)e^{-\hbar^2J(J+1)/2Ik_BT}$ (17.55).

### C.9. Problemas 17-1 a 17-43 (págs. 24–30)
- **Deducción formal:** 17-2 (f(x+y)=f(x)f(y)⇒f∝e^{ax} — complementa la §17-1), 17-3, 17-4, 17-5 (cosh/tanh del protón), 17-6 (límites), 17-7 (espín 1 — generalización), 17-8 (N↑/N↓ = e^{−hνγB_z/k_BT} NMR, con γ del protón y B=5T), 17-9, 17-20 (Q del oscilador armónico con serie geométrica), 17-21/17-22/17-23 (sumas dobles/factorización), 17-32 (mezcla de gases).
- **Aplicaciones físicas:** 17-10 (gas 2D), 17-11 (van der Waals), 17-12 (esferas duras), 17-13/17-14 (C_V), 17-15/17-16 (PV=NkT), 17-17 (C_V del O₂), 17-18 (ley de estados correspondientes), 17-19 (dos niveles — C_V con máximo, βε=2.40), 17-24/17-25/17-26/17-27 (conteos fermiones/bosones 2 y 3 partículas), 17-28..17-31 (criterio 17.40 para O₂/He/Na/H₂), 17-34..17-37 (oscilador/rotador: probabilidades y fracciones), 17-41 (estados electrónicos del Na a 1000/2500 K), 17-42 (NaCl C_V), 17-43 (yodo, 2% excitado).
- **17-38 (la joya conceptual):** $\sigma_E^2=\langle E^2\rangle-\langle E\rangle^2=k_BT^2C_V$ y $\sigma_E/\langle E\rangle\sim N^{-1/2}$ — «What does this trend say about the likely observed deviations?» (misma Física que 14p pág. 13); 17-39 (σ_ε a nivel molecular), 17-40 (C_V≥0).

## D. Relaciones con el resto del curso

- **Es la fuente impresa de:** Nota 16 (Q, p_j, U, P, S canónicos = Ecs. 17.14/17.13/17.21/17.32 + la S de la tabla del libro), Nota 18 (la factorización §17-6/7 y el criterio 17.40), Nota 17 (el estilo de desarrollo termodinámico).
- **Complementa a los apuntes con lo que los apuntes NO tienen:** (i) la deducción funcional e^{βE} (§17-1 — elegante y autocontenida); (ii) los EJEMPLOS con física real (protón, O₂, diamante, van der Waals); (iii) los 43 PROBLEMAS; (iv) la tabla 17.1 con los números del criterio clásico.
- **Solapamiento con la MQ del usuario:** Example 17-1 (protón en B_z) es el Larmor/espín de Griffiths §4.4.2 (Lecture 39 de quantum-knowledge) — puente inter-asignaturas explotable en la plataforma.
- Nota 13p: la ec. 17.3 del libro CONFIRMA la forma con $8ma^2$ y **h** (resuelve la duda h/ħ de la transcripción de 13p — el McQuarrie escribe $h^2/8ma^2$).

## E. Metodología (material de referencia — rol en la didáctica del profesor)

- **El profesor entrega capítulos del McQuarrie como material del curso** (18a junto a 18; McQuarrie ch.1 citado en 14p; Problem 1-24 en 13p) — patrón: apuntes manuscritos para la estructura + capítulos de libro para el desarrollo y los problemas.
- El capítulo encarna un estilo complementario al del profesor: títulos-declaración («We Postulate That…»), ejemplos con soluciones completas y datos experimentales (O₂, diamante, Na, yodo).
- Para la Fase 2 este material define el estándar de ejercicios (43 problemas listos, varios con datos reales) y el estilo de ejemplos aplicados.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el formalismo completo del factor de Boltzmann y la función de partición — el corazón matemático del curso entero de Física Estadística, con aplicaciones y problemas.

**Lagunas didácticas del material (para la web):**
1. **La identificación β=1/k_BT:** el libro la posterga («several different arguments… later»); el apunte del profesor la obtiene de la 1.ª ley (Nota 14 pág. 10) — la web debe unir ambas rutas (la del profesor como desarrollo, la del libro como referencia).
2. **La S canónica:** el capítulo la introduce tarde y en función de F — la web tiene la versión de la Nota 17 pág. 9 (tabla de los tres ensembles) como organizador.
3. **Ejemplos con física real:** O₂, diamante, Na, yodo, NMR — CONSERVARLOS como anclas numéricas (son exactamente el estilo de «anclas numéricas» del profesor).
4. **Los problemas 17-2 (f(x)f(y)), 17-19 (dos niveles), 17-38 (σ_E):** los tres son piezas didácticas de primer nivel — candidatos naturales a fichas de ejercicio.
5. **Example 17-1 (protón):** aprovechar el cruce con la sección de MQ de la plataforma (espín, Larmor) — enlaces navegables inter-asignatura.
6. **La tabla 17.1:** para la web, un visual interactivo del criterio 17.40 (masa/T/densidad ↔ degeneración cuántica).

**Ejercicios representativos a preparar (desde el material):**
1. 17-5/17-6 (protón: cosh/tanh y límites) — con el gráfico interactivo de la Fig. 17.2.
2. 17-4 (van der Waals desde Q) — el clásico «reconoce la ecuación de estado».
3. 17-19 (sistema de dos niveles: C_V con máximo) — Schottky-like.
4. 17-24/17-26 + Examples 17-5/17-6 (conteos de fermiones/bosones) — enlazar con las tablas de la Nota 18.
5. 17-38/17-39 (fluctuaciones) — cierre conceptual del «por qué el promedio funciona».
6. 17-41 (poblaciones electrónicas del Na) — Boltzmann aplicado con datos espectrales reales.

**Conceptos que requerarán desarrollo progresivo:** la deducción formal de e^{βE} (17-2), las funciones termodinámicas canónicas completas (F, S — el libro las reparte), los capítulos futuros que el profesor entregue (18: q de gases perfectos; 19-25 según su programa — NO anticiparlos).

## Anexo — Erratas y deslices de transcripción

1. **Pág. 4 (17.8-17.9):** la sustitución transcrita repite $e^{\beta(E_2-E_3)}e^{\beta(E_2-E_3)}$ — el original es $e^{\beta(E_1-E_2)}e^{\beta(E_2-E_3)}=e^{\beta(E_1-E_3)}$; el resultado estándar 17.9 lo corrige.
2. **Pág. 8 (17.22/17.23):** «We will learn in Chapter 18» — referencia cruzada del propio libro (correcta).
3. **Pág. 7 (Example 17-1):** $\bar U=\langle\bar E\rangle=\frac32RT$ transcrito en pág. 8 — el original usa la barra molar; consistente.
4. **Pág. 9:** «For $n$ moles… $Q(T,B_z)$» — mezcla de contextos; sin impacto.
5. **Pág. 21 (17.41):** $\langle E\rangle=Nk_BT^2(\partial\ln q/\partial T)_V$ — el paso intermedio transcrito omite el subíndice V en un lugar.
6. **Pág. 24 (17.55):** «$\tilde B^2$» aparece en el problema 17-37 — constante rotacional en cm⁻¹ (notación del libro).
7. **Las págs. 28-29 fueron recuperadas por reparación** (429 inicial) — verificadas legibles.
8. La numeración de páginas del libro (693–722) se conserva en las marcas de cada sección transcrita.
