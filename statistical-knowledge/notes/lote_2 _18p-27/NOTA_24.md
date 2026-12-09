# NOTA 24 — The Debye Model for Crystals (El modelo de Debye: el fonón y la ley T³)

**Lote de recepción:** 2 · **Archivo origen:** `24 The Debye Model for Crystals.pdf` (5 págs.) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L2-N24.md`

## A. Identificación

- Número original de Nota: **24** («(24)» circular arriba-izquierda en pág. 1). Sin fecha de clase visible.
- Título: **The Debye Model for Crystals**.
- Temas que contiene: (i) el FONÓN como cuantización de las ondas de sonido (E=ℏω=ℏkc_s, en paralelo con el fotón); (ii) la densidad de estados de fonones g(ω)dω=(3/2)Vω²/π²c_s³ dω (misma del fotón con c→c_s y TRES polarizaciones); (iii) la frecuencia de corte ω_D y la temperatura de Debye T_D (longitud de onda mínima = espaciado atómico); (iv) la función de partición del gas de fonones (Q=∏(1-e^{-βℏω})^{-1}); (v) U por integral con g(ω); (vi) la LEY T³ (C_V∝T³ para T≪T_D) y el límite Dulong-Petit (T≫T_D).
- **Rol en la serie:** la aplicación culminante del bloque de sólidos — EXTIENDE el modelo de Einstein (20) contando TODAS las frecuencias hasta ω_D, con la maquinaria de fonones anunciada en la pág. 5 de la Nota 23.

## B. Objetivo pedagógico

- Punto de partida (la frase-motor de la pág. 1): «In the same way that quantum mechanics turns the electromagnetic waves into discrete entities with a given energy, namely, photons, and so we can describe black body radiation using Bose-Einstein statistics applied to those photons, we can also describe the sound waves in a solid by introducing discrete entities with a given energy: these are the phonons» — la ANALOGÍA ESTRUCTURAL fotón↔fonón como método.
- Conocimiento previo: Nota 22 (gas de fotones: densidad de estados de fotones), Nota 23 (la Q del gas de fotones como ∏(1-e^{-βε_k})^{-1}; «ideal phonons»), Nota 20 (Einstein: el cristal con UNA frecuencia; su fallo cualitativo implícito — aquí se corrige con un espectro), Nota 13p (densidad de estados como conteo geométrico).
- Qué quiere demostrar: que el sólido real tiene modos de vibración de TODAS las frecuencias hasta un corte ω_D fijado por el espaciado atómico, y que re-empaquetando el conteo el Einstein ω única se vuelve el Debye g(ω).
- Resultado al que llega: C_V∝T³ (T≪T_D, la ley de Debye) y C_V→3Nk_B (T≫T_D, Dulong-Petit recuperado) — con el gráfico c_V vs T (aluminio vs diamante, asíntota 3R).
- Propósito: cerrar la física térmica del cristal unificada por el fonón.

## C. Reconstrucción del contenido académico

### C.1. El fonón por analogía con el fotón (pág. 1)
- El paralelo cuantización: ondas EM→fotones (E=ℏω=ℏkc, c = velocidad de la luz) || ondas de sonido→**fonones** (E=ℏω=ℏkc_s, c_s = velocidad del sonido).
- La densidad de estados de fonones = la de fotones con DOS cambios (págs. 1–2):
  1. c → c_s;
  2. los fonones tienen **TRES estados de polarización** (dos transversales ⊥ a la dirección de propagación + una longitudinal en la dirección de propagación) — los fotones tienen dos.
- La fórmula (pág. 2):
  $$g(\omega)\,d\omega=\frac{V\omega^2}{\pi^2c_s^3}d\omega\ (\text{fotones})\qquad g(\omega)\,d\omega=\frac32\frac{V\omega^2}{\pi^2c_s^3}d\omega\ (\text{fonones})$$

### C.2. La frecuencia de corte ω_D (pág. 2)
- «While light can have an arbitrarily high frequency, this is not the case with sound waves» (transcrito «while hight can have ane arbitrarly high frequency» — grafía del original).
- La longitud de onda λ=2πc_s/ω tiene un MÍNIMO fijado por la distancia entre átomos: «Atoms can approach each other only until the equilibrium distance is attained. They cannot get closer (at a given pressure)».
- La frecuencia máxima = **frecuencia de Debye ω_D**:
  $$\lambda_D^3=\frac VN\ (\text{volumen atómico})\qquad \lambda_D=\left(\frac VN\right)^{1/3}\;\Rightarrow\;\omega_D\approx\left(\frac NV\right)^{1/3}c_s$$
- El número de estados de un solo fonón (verificación, pág. 2):
  $$\int_0^{\omega_D}g(\omega)d\omega=\frac{V\omega_D^3}{2\pi^2c_s^3}$$

### C.3. La condición 3N y la temperatura de Debye (pág. 3)
- «Since there are N [átomos] with 3 polarizations» ⇒ $3N=\frac{V\omega_D^3}{2\pi^2c_s^3}$ ⇒
  $$\omega_D=\left(\frac{6\pi^2N}{V}\right)^{1/3}c_s$$
- **T_D≡ℏω_D/k** («Debye temperature»): «the temperature at which the highest phonon frequency ω_D starts to become excited».
- El dato numérico: T_D va de ~100 K (materiales blandos) a ~2000 K (materiales duros como el diamante).

### C.4. La Q del gas de fonones (pág. 3)
- «Like photons… The number of phonons is not counted» (anotación encajada) — mismo régimen que el fotón de la Nota 22: N no se fija ⇒ canónico por modo:
  $$Q(V,T)=1+e^{-\beta\hbar\omega}+e^{-2\beta\hbar\omega}+\cdots=\frac1{1-e^{-\beta\hbar\omega}}$$
  (la función de partición BE de la Nota 23, aplicada al modo de frecuencia ω — SIN el e^{-βℏω/2} del punto cero: aquí el conteo empieza en 1 = n=0.)

### C.5. ln Q y U por integrales (pág. 4)
- $$\ln Q(v,T)=-\int_0^{\omega_D}g(\omega)\,\ln\left(1-e^{-\beta\hbar\omega}\right)d\omega$$
- $$U\equiv\langle E\rangle=\int_0^{\omega_D}d\omega\,\hbar\omega\,g(\omega)\,\frac1{e^{\beta\hbar\omega}-1}=\frac{3V\hbar}{2\pi^2c_s^3}\int_0^{\omega_D}\frac{\omega^3\,d\omega}{e^{\beta\hbar\omega}-1}$$
- Con la densidad espectral de energía de Debye: ρ_D(ω,T)=(3ℏ/2π²c_s³)·ω³/(e^{βℏω}−1), U/V=∫ρ_D ℏ dω (la notación del profesor; ver erratas — la transcripción muestra ρ_D^{D} con ℏ dentro).

### C.6. La ley T³ y el gráfico (pág. 4)
- Para T≪T_D (la transcripción escribe el resultado y la integral auxiliar):
  $$C_V=\left(\frac{dE}{dT}\right)_V=\frac{2\pi^2Vk_B^4}{5\hbar^3c_s^3}T^3\qquad(T\ll T_D)$$
  con $\int_0^{T_D/T}dx\,\frac{x^3}{e^x-1}$ (la integral de Debye; en el límite T alto, e^x≈1+x ⇒ x³/(e^x−1)≈x² ⇒ ∫≈(1/3)(T_D/T)³ — el paso del Dulong-Petit transcrito en la pág. 4).
- El GRÁFICO (descrito): C_V vs T(K) con la asíntota horizontal 3R; dos curvas S: aluminio (sube pronto) y diamante (más lenta — T_D mayor).

### C.7. El cierre: C_V→3Nk_B y el estatus del modelo (pág. 5)
- $$C_V=\frac{Vk_B^4T_D^3}{2\pi\hbar^3c_s^3}=3Nk_B\qquad(T\gg T_D)$$ — «The high T behavior conforms to the Dulong–Petit rule».
- «The Debye model is an extention of the Einstein model which takes into account all the vibrations up to ω_D (or T_D)» — la definición del estatus: Debye = Einstein con el espectro completo.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 22 (gas de fotones — la densidad de estados y la Q se reciclan por analogía), Nota 23 (la Q BE del gas de fotones/oscilador; «ideal phonons»), Nota 20 (el Einstein que aquí se extiende; su C_V con una sola ω), 13p (densidad de estados como concepto geométrico).
- **Qué habilita:** Nota 27 (heat capacity of metals — el mismo aparato aplicado a los ELECTRONES, con Fermi en vez de Bose); el cierre del bloque de sólidos (20→24) con los dos niveles de estructura: Einstein (una frecuencia) → Debye (espectro con corte).
- **Continuación directa de 23:** la pág. 5 de la 23 anunció «We treat the vibrations by means of ideal phonons» — esta nota lo realiza.
- **Contraste físico Einstein/Debye:** en 20, C_V depende de «the vibrational frequency ω» fija por material (diamante 2.75×10¹³ s⁻¹); aquí el espectro g(ω) hasta ω_D — mismo N de osciladores (3N modos), distinto empaquetado.

## E. Metodología del profesor (aportes de ESTA nota)

- **La analogía como método de construcción:** el fonón NO se introduce desde cero — se introduce COMO el fotón («in the same way that…»): cada propiedad se hereda por sustitución (c→c_s; 2→3 polarizaciones). El profesor construye por transferencia estructural — patrón didáctico destacable.
- **El corte físico motivado con física de átomos:** ω_D no cae de un postulado: llega de «los átomos no pueden acercarse más que la distancia de equilibrio» — el límite del continuo explicado con la microfísica.
- **Anclas numéricas:** T_D 100 K (blando) → 2000 K (diamante) — la firma de las «anclas numéricas» del profesor continúa.
- **El gráfico comparativo:** aluminio vs diamante con la asíntota 3R — el contraste visual de dos materiales (mismo estilo que el gráfico del diamante de la Nota 20 pág. 4).
- **La palabra final como síntesis:** «The Debye model is an extention of the Einstein model…» — la nota se cierra NOMBRANDO la relación con lo anterior (patrón de las notas-síntesis del profesor).
- **Grafías conservadas:** «extention», «hight/ane arbitrarly» (pág. 2), «wavelenght»-style — firma de puño.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el modelo de Debye del calor específico de los sólidos: el fonón, la densidad de estados con corte ω_D, la ley T³ y la recuperación de Dulong-Petit.

**Lagunas didácticas del material (para la web):**
1. **La densidad de estados g(ω) llega por herencia:** la nota la escribe como «la misma de fotones» sin derivarla — la web debe derivarla (o enlazar a la derivación de la Nota 22) mostrando el factor 3/2 = 3 polarizaciones × 1/2.
2. **El paso U = ∫ℏω g(ω)⟨n⟩dω:** el ⟨n⟩=1/(e^{βℏω}−1) aparece como 1/(e^{βℏω}−1) sin nombre — nómbrelo («ocupación media BE», la distribución que las notas aún no derivan formalmente — pendiente del curso).
3. **La integral de Debye:** ∫₀^∞ x³/(e^x−1)dx = π⁴/15 no se evalúa en la nota (solo se usa) — la web debe desarrollarla (conexión con la función ζ y la integral de la Nota 22).
4. **La ley T³ completa:** la constante con N: C_V=12π⁴/5·Nk(T/T_D)³ — la nota la escribe por unidad de volumen (2π²Vk_B⁴/5ℏ³c_s³); la web puede mostrar ambas formas y su equivalencia vía 3N=Vω_D³/2π²c_s³.
5. **El gráfico interactivo:** C_V(T) con T_D deslizante (aluminio/diamante) — el material del profesor da el molde (las dos curvas + asíntota 3R).
6. **El paralelo fotón↔fonón como visual:** tabla lado a lado (c↔c_s; 2↔3 polarizaciones; sin corte↔corte ω_D).

**Ejercicios representativos a preparar (desde el material):**
1. Verificar ∫₀^{ω_D} g(ω)dω = 3N (con la g del profesor) y despejar ω_D=(6π²N/V)^{1/3}c_s.
2. De λ_D=(V/N)^{1/3} a ω_D: estimar T_D para un sólido con datos (a≈2×10⁻¹⁰ m, c_s≈5×10³ m/s).
3. Mostrar el límite T≫T_D: e^x≈1+x en la integral de Debye ⇒ C_V→3Nk_B (Dulong-Petit).
4. El límite T≪T_D: cambiar variable x=βℏω y evaluar ∫₀^∞ x³/(e^x−1)dx=π⁴/15 ⇒ C_V∝T³.
5. Comparar C_V de Einstein vs Debye a baja T (por qué Debye ajusta el T³ experimental y Einstein no).

**Conceptos que requerán desarrollo progresivo:** la integral de Debye/ζ(4) (compartida con la 22), la ocupación ⟨n⟩=1/(e^{βℏω}−1) (todavía sin derivación formal en el curso), y el puente con la Nota 27 (electrones: la contraparte fermiónica de esta misma maquinaria).

## Anexo — Erratas y deslices de transcripción

1. **Pág. 2, integración:** «∫₀^{ω_D} g(ω)dω = Vω_D³/2π²c_s³» — con g=(3/2)Vω²/π²c_s³ la integral da (3V/2π²c_s³)(ω_D³/3)=Vω_D³/2π²c_s³ ✓ consistente; en la pág. 3 la transcripción muestra «3N = Vω_D³/(2πc_s³)» con UN π (omisión del exponente ² del π² del original) — la ω_D=(6π²N/V)^{1/3}c_s final de la pág. 3 CONFIRMA que el original tenía π².
2. **Pág. 2:** «while hight can have ane arbitrarly high frequency» = «while light can have an arbitrarily high frequency» — grafía del original (o del trazo), sentido claro.
3. **Pág. 3:** «Since there are N phonons with 3 polarizations» — en realidad «N [átomos/osciladores] con 3 polarizaciones» (los modos son 3N); el sentido lo fija la ecuación 3N=… que sigue.
4. **Pág. 4:** «U/V = ∫₀^{ω_D} ρ_D^{D}(ω,T) ℏ dω» con «ρ_D^{D}=(3ℏ/2π²c_s³)ω³/(e^{βℏω}−1)» — notación del profesor algo cargada (ρ con ℏ dentro y otro ℏ fuera); la forma operativa es U=(3Vℏ/2π²c_s³)∫ω³/(e^{βℏω}−1)dω de la línea anterior.
5. **Pág. 4:** el orden de la transcripción pone C_V (T³) ANTES de la integral auxiliar ∫x³/(e^x−1)dx≈(1/3)(T_D/T)³ — en el original el desarrollo de la integral sirve al límite ALTO (Dulong-Petit) que la pág. 5 cierra; la ley T³ (límite bajo) usa ∫₀^∞=π⁴/15 no transcrito.
6. **Pág. 4:** «c_V=(2π²Vk_B⁴/5ℏ³c_s³)T³» — coeficiente del T³ de Debye: con k_B⁴ y T³ (el ℏ³ c_s³ en denominador ✓); consistente con C_V=12π⁴/5·Nk(T/T_D)³ vía 3N.
7. **Pág. 5:** «C_V=Vk_B⁴T_D³/2πℏ³c_s³» — la transcripción comprime la forma de T alto; el «=3Nk_B» es la igualdad física (Dulong-Petit) — ver C.7.
8. **Pág. 4:** el número de página circular transcrito como «9» — las marcas circulares del original no son correlativas (mismo fenómeno registrado en 18 pág. 4); sin impacto.
