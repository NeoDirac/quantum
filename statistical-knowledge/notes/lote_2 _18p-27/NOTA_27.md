# NOTA 27 — The Heat Capacity of Metals (El C_V de los metales: γT+αT³ y la expansión de Sommerfeld)

**Lote de recepción:** 2 · **Archivo origen:** `27 The Heat Capacity of Metals.pdf` (13 págs.) · **Analizada:** 2026-12-09
**Estado:** completa (la pág. 9 fue reparada tras un error 429 inicial) · **Transcripción VLM:** `transcripts/TRANS-L2-N27.md`

## A. Identificación

- Número original de Nota: **27** («27» circular arriba-izquierda, pág. 1). Sin fecha de clase visible en la transcripción.
- Título: **Heat Capacity of Metals**.
- Temas que contiene: (i) las DOS contribuciones al C_V de un metal (electrones de conducción como gas de Fermi a baja T + vibraciones de red como fonones); (ii) re-derivación comprimida del C_V electrónico de la Nota 26 (Taylor de εg(ε), el resultado C_v≈g(ε_F)T) + la EXPLICACIÓN INTUITIVA (solo los electrones a distancia kT de ε_F cuentan); (iii) re-derivación comprimida de Einstein (20) y Debye (24); (iv) **LA CONCLUSIÓN C_V=γT+αT³** (electrones + fonones a T≪T_D); (v) la evaluación más precisa de las integrales: **las funciones f_n(z) (integrales de Fermi) y la expansión de Sommerfeld** con ζ(2)=π²/6; (vi) los resultados finales: **U/N=3/5ε_F(1+5π²/12(kT/ε_F)²+…)**, **C_V=Nk(π²/2)(T/T_F)**, y **PV=2/5Nε_F** (la ecuación de estado del gas de Fermi degenerado).
- **Rol en la serie:** el CIERRE técnico del bloque de metales (22→24→26→27) y la nota más avanzada matemáticamente del curso recibido: aquí el profesor completa lo que la 26 dejó sin evaluar (la integral X²/4cosh²) por la ruta de las f_n(z).

## B. Objetivo pedagógico

- Punto de partida (la frase-marco de la pág. 1): «In the statistical mechanics explanation of the heat capacity for metals there are two contributions which one must take into account: Contribution of free conduction electrons – Fermions at low temperature; Contributions from the lattice vibrations (Phonons)».
- Conocimiento previo: Notas 26 (el gas de Fermi, ε_F, T_F, C_V≈g(E_F)T), 20 (Einstein), 24 (Debye), 25 (distribuciones y DOS).
- Qué quiere construir: (i) el C_V total del metal como suma de las dos piezas YA derivadas (γT+αT³); (ii) el tratamiento EXACTO de las integrales del gas de Fermi: f_{3/2}(z), f_{5/2}(z) y su expansión sistemática — la maquinaria de Sommerfeld.
- Resultado al que llega: la tríada final encajada: U/N=3/5ε_F(1+5π²/12(kT/ε_F)²+⋯), C_V=Nkπ²/2·T/T_F, PV=2/5Nε_F.
- Propósito: mostrar que el formalismo entrega números finales de física de metales con el rigor completo — el cierre de calidad del curso.

## C. Reconstrucción del contenido académico

### C.1. La contribución electrónica: re-derivación y la intuición (págs. 1–3)
- El resumen del método de la 26: c_v=∫dε·εg(ε)·∂_T(1/(e^{β(ε−ε_F)}+1)) con el Taylor de εg(ε) alrededor de ε_F; g(ε)=m^{3/2}√2/π²ℏ³·ε^{1/2} ⇒ f(ε)=εg(ε)=Aε^{3/2}.
- La cadena con x=β(ε−ε_F) (págs. 2–3): la derivada del térmico (a/T², 1/4cosh²(x/2) — la MISMA cadena cosh de la 26) ⇒
  $$C_v\approx\frac32g(\varepsilon_F)T\int dx\frac{x^2}{4\cosh^2(x/2)}\;\Rightarrow\;\boxed{C_v\approx g(\varepsilon_F)\,T}$$
- **La explicación intuitiva de la linealidad** (pág. 3): «only electrons which have a distance equal to kT of the Fermi energy E_F contribute»:
  $$n=g(\varepsilon_F)kT,\qquad\varepsilon\cdot n=(kT)g(\varepsilon_F)(kT),\qquad C_v=\partial_T(\varepsilon n)\sim2k_B^2\,g(\varepsilon_F)T$$
  — el orden de magnitud por el conteo de la vecindad de ε_F (ver erratas por el factor).
- «At low temperatures the contribution to the heat capacity of a metal is due to the electrons (Fermions) which satisfy a Fermi-Dirac distribution».

### C.2. La contribución de la red: Einstein y Debye comprimidos (págs. 4–6)
- **Einstein (pág. 4):** «It assumes that all atoms in a solid vibrate at a single frequency»; φ(T)=e^{-βℏω/2}/(1−e^{-βℏω}); Q=([q³]^N)=(e^{-βℏω/2}/(1−e^{-βℏω}))^{3N}; U=3Nℏω/2+3Nℏωe^{-βℏω}/(1−e^{-βℏω}); el C_V con el gráfico hacia 3R («high T → C_V⇒3R; low T»).
- **Debye (págs. 5–6):** «assumes that phonons vibrate with frequencies up to a maximum one… limited by the finite distance when the lattice particles can approach each other. The highest frequency is ω_D»; ln Q=−∫₀^{ω_D}g(ω)ln(1−e^{-βℏω}); U=(3Vℏ/2π²c_s³)∫ω³/(e^{βℏω}−1)dω;
  $$C_V\cong\frac{2\pi^2Vk_B^4}{5\hbar^3c_s^3}T^3\ (T\ll T_D);\qquad C_V\cong3R\ (\text{Dulong-Petit, T alta})$$
- **LA CONCLUSIÓN (pág. 6, con underbraces):**
  $$C_V=\gamma T+\alpha T^3\qquad(T\ll T_D)$$
  con «electron contribution» bajo γT y «phonon contribution» bajo αT³ — la firma de la física de metales a baja T.

### C.3. La evaluación precisa: las f_n(z) (págs. 7–8)
- Las dos integrales exactas: N/V=g_s/4π²(2m/ℏ²)^{3/2}∫ε^{1/2}/(e^{β(ε−μ)}+1)dε; U/V=…∫ε^{3/2}/…
- **La fugacidad de nuevo:** z=e^{βμ}; **la longitud de onda térmica** λ=√(2πℏ²/mkT) (introducida aquí por primera vez en el curso):
  $$\frac NV=g_s\frac1{\lambda^3}f_{3/2}(z),\qquad\frac UN=g_s\frac1{\lambda^3}\frac32kT\,f_{5/2}(z)\ (\text{encajadas})$$
- **La definición general:** f_n(z)=1/Γ(n)∫₀^∞dx·x^{n−1}/(z^{-1}e^x+1) — las integrales de Fermi.
- **La expansión de f_n(z):** Γ(n)f_n(z)=∫₀^{βμ}+∫_{βμ}^∞; la identidad x^{n−1}/(z^{-1}e^x+1)=x^{n−1}−x^{n−1}/(1+ze^{-x}) (la manipulación algebraica transcrita en pág. 8); los cambios η₁=βμ−x, η₂=−βμ+x («If x starts at βμ, then n₂ starts from zero»).

### C.4. El empalme y la expansión binómica (pág. 9, reparada)
- «We use the approximations: βμ≫1 allows us to change the integration limit βμ→∞. Then we can add both integrals»:
  $$\Gamma(n)f_n(z)=\frac{(\ln z)^n}n+\int_0^\infty d\eta\,\frac{[(\beta\mu+\eta)^{n-1}-(\beta\mu-\eta)^{n-1}]}{1+e^\eta}$$
- **La expansión binómica:** $(\beta\mu+\eta)^{n-1}-(\beta\mu-\eta)^{n-1}=(\beta\mu)^{n-1}[2(n-1)\eta/\beta\mu+\cdots]=2(n-1)\eta(\beta\mu)^{n-2}+\cdots$ — solo el término IMPAR de η sobrevive (los pares se cancelan) — la cancelación estructural que genera el 2(n−1).
- $$\Gamma(n)f_n(z)=\frac{(\ln z)^n}n+2(n-1)(\ln z)^{n-2}\int_0^\infty d\eta\,\frac{\eta}{e^\eta+1}$$
- La integral vía la serie: «∫η/(e^η+1)=∑(−1)^{m+1}∫ηe^{-ηm}» (la expansión 1/(1+e^{-η}) transcrita con el garble «x/(−x)^{-x²}») — el empalme EXACTO con la ζ(2) de la pág. 10.

### C.5. ζ(2) y la integral ℘/(e^℘+1) (pág. 10)
- «changing variables» (U=m℘, ℘=U/m): ∫₀^∞d℘·℘/(e^℘+1)=∑_{m=1}^∞(−1)^{m+1}/m² — la expansión en serie con el ∫Ue^{-U}=1;
- la suma alternada reordenada: (1+1/2²+1/3²+⋯)−2(1/2²+1/4²+1/6²+⋯)=(1−2/2²)(1+1/2²+⋯);
- **ζ(2)=∑1/m²=π²/6** ⇒ ∫℘/(e^℘+1)d℘=(1/2)π²/6=**π²/12** — la evaluación completa de la integral que la 26 dejó pendiente (¡la misma integral!: ∫x²/4cosh²(x/2) y π²/12 son parientes).
- El paso final: f_n(z)=(ln z)^n/(nΓ(n)){1+n(n−1)π²/6/(ln z)²+⋯} ⇒
  $$f_n(z)=\frac{(\ln z)^n}{\Gamma(n+1)}\left(1+\frac{\pi^2}6\frac{n(n-1)}{(\ln z)^2}+\cdots\right)$$

### C.6. El límite de baja T aplicado (págs. 11–12)
- βμ≫1 (μ≫kT; «when ε=μ we have ε=ε_F; so for T≪T_F»):
  $$\frac NV=\frac{g_s}{6\pi^2}\frac{(2m\mu)^{3/2}}{\hbar^3}\left(1+\frac{\pi^2}8\left(\frac{kT}\mu\right)^2+\cdots\right)\ (\text{doble encajado})$$
- Para la energía: U/V=g_s(2m)^{3/2}/4π²ℏ³∫ε^{3/2}/(z^{-1}e^{βε}+1)dε=g_s(1/λ³)(3/2)kT f_{5/2}(z) ⇒
  $$\frac UV=\frac{g_s(2m)^{3/2}}{10\pi^2\hbar^3}\mu^{5/2}\left(1+\frac{5\pi^2}8\left(\frac{kT}\mu\right)^2+\cdots\right)$$
- **El resultado final (encajado, doble subrayado):**
  $$\boxed{\frac UN=\frac35\varepsilon_F\left(1+\frac{5\pi^2}{12}\left(\frac{kT}{\varepsilon_F}\right)^2+\cdots\right)}$$
  y
  $$\boxed{C_V=Nk\,\frac{\pi^2}2\frac{T}{T_F}},\qquad\boxed{T_F=\frac{\varepsilon_F}k}$$
  — el C_V de Sommerfeld completo (la constante que la 26 dejó como g(ε_F) ahora evaluada: π²/2·Nk/T_F).

### C.7. La ecuación de estado del gas degenerado (pág. 13)
- «Previously we had found U=∫₀^{ε_F}εg(ε)dε=3/5Nε_F. Similarly **PV=2/5Nε_F — The equation of state of a degenerate Fermi gas**»;
- «When the corrections are made (which are valid for low temperature cases) we obtain U=3/5Nε_F+ε_F(π²/4)(kT/ε_F)²+⋯» (ver erratas por la forma del término).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Notas 26 (todo el gas de Fermi — esta nota lo perfecciona), 24 (Debye), 20 (Einstein), 25 (z/λ ya introducidas — aquí la fugacidad REGRESA y se completa la λ térmica).
- **Es la síntesis de las tres ramas del lote:** 22 (fotones) → 24 (fonones) → 26 (electrones) ⇒ 27 (metal = electrones + fonones: γT+αT³).
- **La integral pendiente de la 26 se evalúa aquí:** ∫℘/(e^℘+1)=π²/12 vía ζ(2) — el nudo 26↔27; y f_n(z) generaliza el resultado.
- **La λ térmica NUEVA:** √(2πℏ²/mkT) — aparece por primera vez en el curso (es la pieza del criterio de degeneración λ≪interpartícula que conecta con 18a 17.40).
- **El cierre del arco del curso:** desde S=k ln Ω (13) hasta C_V=γT+αT³ (27) — la plataforma recibida cubre el edificio completo.

## E. Metodología del profesor (aportes de ESTA nota)

- **La estructura «dos contribuciones» como marco:** la nota abre declarando el mapa (electrones+fonones) y cada sección ejecuta una pieza — el estilo de estructura anunciada.
- **La re-derivación comprimida como resumen:** Einstein y Debye re-derivados en 2 páginas cada uno («This was done by using the relations…») — el patrón recordatorio ahora al servicio de la síntesis.
- **La intuición después del cálculo:** primero la integral (C_v≈g(ε_F)T), DESPUÉS la explicación física («only electrons which have a distance equal to kT of E_F contribute») — el profesor verifica la comprensión física del resultado.
- **El rigor completo como clímax:** ζ(2)=π²/6 demostrada (la suma alternada reordenada paso a paso — la joya de la pág. 10), Γ(n) en las f_n, la expansión sistemática — la nota más «de libro» del puño del profesor.
- **Los underbraces semánticos:** «electron contribution»/«phonon contribution» bajo γT/αT³ — el significado anotado DENTRO de la fórmula (patrón de la 20 con el punto cero).
- **La ecuación de estado como cierre:** PV=2/5Nε_F «of a degenerate Fermi gas» — termina la nota con el resultado de estado (eco del PV=RT de la 19 — el libro se cierra con su propio eco).
- **Grafías conservadas:** «temperaturas», «dimention», «P_{(n)} f_m^{(2)}» (la pág. 10 garbled), ζ escrita con trazo ℘-like, π como Π (transcrito).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el calor específico de los metales como suma de dos historias cuánticas (electrones de Fermi: γT; fonones de Debye: αT³) y la maquinaria exacta (integrales de Fermi, expansión de Sommerfeld, ζ(2)) que da las constantes.

**Lagunas didácticas del material (para la web):**
1. **El salto C_v≈g(ε_F)T → C_V=Nkπ²/2·T/T_F:** la nota da la versión aproximada (26) y la exacta (27) — la web debe conectarlas explícitamente (g(ε_F)·k²=3/2·N/ε_F·… la sustitución final) mostrando que son EL MISMO resultado con la constante evaluada.
2. **La pág. 10 (ζ(2)) es densa:** la reordenación de la suma alternada merece una visual paso a paso (η(2)=(1−2/2²)ζ(2)) — pieza didáctica de primer nivel; la pág. 9 (reparada) añade la cancelación binómica (el término impar) — mostrar juntas las dos piezas del método.
3. **λ térmica:** su significado físico (la longitud de onda de de Broglie térmica) y su rol en el criterio de degeneración — la web debe nombrarlo (conexión con 18a tabla 17.1: electrones en metales como contraejemplo clásico).
4. **PV=2/5Nε_F:** llega «similarly» sin derivación (es la integral con ε_F del conjunto) — la web puede mostrarla en una línea desde E=3/5Nε_F y el análogo de U=−∂lnQ/∂β… o marcarla como resultado.
5. **El término de corrección de U (pág. 13):** la transcripción lo muestra dudoso (ver erratas) — verificar contra el original antes de didactizarlo; el estándar es Nπ²/4·(kT)²/ε_F.

**Ejercicios representativos a preparar (desde el material):**
1. La explicación intuitiva de γT: contar n=g(ε_F)kT y estimar el C_V (el ejercicio de estimación de Fermi del profesor, pág. 3).
2. Verificar que γ=Nkπ²/2·1/T_F a partir de g(ε_F) (la sustitución entre 26 y 27).
3. La suma alternada → ζ(2)=π²/6 (la manipulación de la pág. 10 paso a paso).
4. Derivar f_n(z) hasta el término π²/6 (la estructura completa de págs. 7–11) — el ejercicio «de libro» del curso.
5. Calcular T_F del Cu (n≈8.5×10²² e/cm³) y estimar γ — el número de metal real.
6. El C_V total: γT+αT³ con datos (graficar el ajuste experimental de C_V/T vs T² — la gráfica clásica que VALIDA todo el lote).

**Conceptos que requerirán desarrollo progresivo:** la conexión con el experimento (los datos de κ/γ de metales reales), el régimen clásico (λ≪d — el puente hacia MB), y las correcciones de orden mayor de la expansión.

## Anexo — Erratas y deslices de transcripción

1. **Pág. 2:** la cadena de sustituciones con x, a, kT tiene trazos redundantes («x·T=a», «dx/kT») — el resultado de pág. 3 (C_v≈(3/2)g(ε_F)T∫X²/4cosh²) es el confiable; los pasos intermedios mezclan notaciones (a=ε−ε_F/k por (ε−ε_F)/k).
2. **Pág. 3:** «C_v=∂(ε·n)/∂T=2k_B²g(ε_F)T» — el conteo intuitivo con (kT)²: ∂_T[k²T²g]=2k²Tg ✓ (el «2k_B²» transcrito correcto); OJO: el encajado C_v≈g(ε_F)T de la línea anterior no lleva la constante — la nota convive con las dos versiones (≈ y 2k²); la constante exacta (π²/2·Nk/T_F) llega en pág. 12.
3. **Pág. 5:** «C_v=3R(ℏω/kT)²{e^{-ℏω/4T}/(1−e^{-ℏω/4T})²}» — el «4» en el exponente es trazo dudoso (la forma de la 20/McQuarrie 17.29 no lo tiene: e^{-ℏω/kT}/(1−e^{-ℏω/kT})²); el garble «…ision» tachado en el margen del gráfico es ilegible.
4. **Pág. 5:** U transcrito «3Nℏω/2+3Nℏωe^{-βℏω}/(1−e^{-βℏω})» ✓ consistente con 20 pág. 3.
5. **Pág. 7:** «U/N=g_s(1/λ³)(3/2)kT f_{5/2}(z)» — es U/V en el original (la división por N llega en pág. 12); trazo de subíndice perdido.
6. **Pág. 8:** «Γ(n)f_n(z)=∫₀^{βμ}x^{n−1}dx−∫₀^{βμ}x^{n−1}/(1+ze^{-x})dx+∫_{βμ}^∞…» — la descomposición con el signo: la identidad de la 1.ª línea (x^{n−1}/(z^{-1}e^x+1)=x^{n−1}−x^{n−1}/(1+ze^{-x})) fija los signos ✓; los límites de la segunda integral tras el cambio (0→βμ en η₁) correctos.
7. **Pág. 10:** «P_{(n)} f_m^{(2)}=(ln z)^n/n+2(n−1)(ln z)^{n-2}·(1/2)(π²/6)» — línea garbled de trazo; el resultado limpio de pág. 11 lo fija; «Π» por π y la ζ con trazo ℘ — grafías del original conservadas.
8. **Pág. 11:** «(1+π²/8(kT/μ)²)» en N/V ✓ (el (3/2)(1/2)π²/6=π²/8 de la expansión con n=3/2); la caja doble con (2mμ)^{3/2} ✓.
9. **Pág. 13:** «U=3/5Nε_F+ε_F(π²/4)(kT/ε_F)²+⋯» — dimensionalmente el término correcto es N(π²/4)(kT)²/ε_F (la U/V de pág. 12 ÷ N/V: [g_s(2m)^{3/2}/10π²ℏ³μ^{5/2}·(5π²/8)(kT/μ)²]/[g_s/6π²(2mμ)^{3/2}/ℏ³(1+π²/8(kT/μ)²)]→3/5μ[1+(5π²/8−3π²/8·…) (kT/μ)²]… el profesor aproxima: el ε_F delante del corchete es N· que se perdió en el trazo); marcar para verificación visual del original.
10. **Pág. 9 (reparada):** «P(n) f_n(z)» con «(kn_Bz)^n» — grafías de trazo por Γ(n)f_n(z) y (ln z)^n; «2(n+1)η(βμ)^{n−2}» — el subrayado del original dice (n−1) (la caja de la línea siguiente lo fija); la expansión de x/(1+x) transcrite garbled («x/(−x)^{-x²}(1+x)/(x−x²+x³…)») — la serie de la pág. 10 la limpia.
