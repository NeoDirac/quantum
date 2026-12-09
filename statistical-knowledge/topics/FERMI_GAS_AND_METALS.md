# TEMA — El gas de Fermi y la física de los metales (Notas 25, 26, 27)

**Actualizado:** 2026-12-09 (cierre del Lote 2) · **Notas de procedencia:** 25 (las distribuciones ⟨n_k⟩ y el DOS formal), 26 (el gas ideal de Fermi completo), 27 (la síntesis del C_V de metales con Sommerfeld) · **El tema integra:** el bloque final del curso — de la distribución FD al C_V lineal de los electrones de un metal, con la maquinaria exacta (integrales de Fermi, ζ(2)).

## El hilo conductor del bloque

1. **Las herramientas (Nota 25):** las ⟨n_k⟩ DERIVADAS (λ∂_λ ln Ξ ⇒ 1/(e^{β(ε−μ)}±1)); el DOS formal (g(ε)=∑δ(ε−ε_k)/V_d, con V_d=π^{d/2}R^d/Γ(1+d/2) — la Γ de 13pp reciclada); las integrales maestras: **N̄=∫n_FD(ε)g(ε)dε y u=∫εn_FD(ε)g(ε)dε**.
2. **El gas de Fermi (Nota 26):** la caja con k=2πn/L; la g(ε)=m^{3/2}√2/π²ℏ³·ε^{1/2} por la delta con la parte angular y g_s=2; las TRES fuentes cotejadas (su derivación + McQuarrie 1976 + David Tong 2012 + la fórmula d-dim de Otermohle); N̄=4π(2m/h²)^{3/2}V∫ε^{1/2}/(e^{β(ε−μ)}+1)dε.
3. **El T=0 — el régimen degenerado (Nota 26, págs. 5–8):** el ESCALÓN de la n_FD (con el gráfico); **μ(T=0)=ε_F**; la explicación del llenado Pauli («Fermions fill the states with successively higher energies until we run out of Fermions»); la ESFERA/MAR de Fermi (los fermiones «localized in momentum space»); **ε_F=ℏ²/2m(6π²N/g₃V)^{2/3}**; las anclas: ε_F 5–10 eV (Cu 7, Ag/Au 5); **T_F=ε_F/k_B**; **Ē=3/5Nε_F**.
4. **La baja T (Nota 26, págs. 9–11 → 27):** solo la VECINDAD de ε_F cambia (kT); dN/dT=0 por paridad (el integrando impar × cosh² par — con Mathematica declarada); C_V∝T (la constante sin evaluar).
5. **La síntesis exacta (Nota 27):** C_V=γT+αT³ (electrones+fonones); y la maquinaria rigurosa: **las f_n(z) (integrales de Fermi)**, la expansión de Sommerfeld (el empalme η₁/η₂, la cancelación binómica del término impar, **ζ(2)=π²/6** por la suma alternada) ⇒ **f_n(z)=(ln z)^n/Γ(n+1)(1+π²/6·n(n−1)/(ln z)²+⋯)**; los finales: **U/N=3/5ε_F(1+5π²/12(kT/ε_F)²)**, **C_V=Nkπ²/2·T/T_F**, **PV=2/5Nε_F** (la ecuación de estado del gas degenerado).

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| **⟨n_k⟩_FD / ⟨n_k⟩_BE** | $\frac1{e^{\beta(\varepsilon_k-\mu)}\pm1}$ | Nota 25 págs. 3–4 (λ∂_λ ln Ξ) |
| N̄, u | $\int n_{FD}g\,d\varepsilon$; $\int\varepsilon n_{FD}g\,d\varepsilon$ | Nota 25 pág. 7 |
| **g(ε) del gas de Fermi** | $\frac{m^{3/2}\sqrt2}{\pi^2\hbar^3}\varepsilon^{1/2}$ | Nota 26 págs. 2–3 (la delta); =McQuarrie 1976/Tong 2012 |
| g d-dimensional | $\frac{m^{d/2}}{2^{d/2-1}\pi^{d/2}\hbar^d\Gamma(d/2)}\varepsilon^{(d-2)/2}\Theta(\varepsilon)$ | Nota 26 pág. 3 (cita Otermohle 2018) |
| λ térmica | $\sqrt{2\pi\hbar^2/mkT}$ | Nota 27 pág. 7 |
| **ε_F** | $\frac{\hbar^2}{2m}\left(\frac{6\pi^2N}{g_3V}\right)^{2/3}$ | Nota 26 pág. 8 (N=∫₀^{ε_F}g dε) |
| T_F, Ē | $\frac{\varepsilon_F}{k_B}$; $\frac35N\varepsilon_F$ | Nota 26 págs. 8–9 |
| **f_n(z)** | $\frac{(\ln z)^n}{\Gamma(n+1)}\left(1+\frac{\pi^2}6\frac{n(n-1)}{(\ln z)^2}+\cdots\right)$ | Nota 27 págs. 9–11 (Sommerfeld) |
| ζ(2) | $\sum\frac1{m^2}=\frac{\pi^2}6$ ⇒ $\int_0^\infty\frac{\eta\,d\eta}{e^\eta+1}=\frac{\pi^2}{12}$ | Nota 27 págs. 10 (la suma alternada) |
| **U/N (baja T)** | $\frac35\varepsilon_F\left(1+\frac{5\pi^2}{12}(\frac{kT}{\varepsilon_F})^2\right)$ | Nota 27 pág. 12 (doble encajado) |
| **C_V electrónico** | $Nk\frac{\pi^2}2\frac T{T_F}$ | Nota 27 pág. 12 — la constante de la 26 evaluada |
| **PV degenerado** | $\frac25N\varepsilon_F$ | Nota 27 pág. 13 |
| **El metal** | $C_V=\gamma T+\alpha T^3$ (T≪T_D) | Nota 27 pág. 6 (la síntesis con underbraces) |

## Cruces con los otros bloques

- **Con 22/24 (los otros dos gases cuánticos):** fotón (sin μ) / fonón (sin μ, con corte) / electrón (con μ y Pauli) — la MISMA maquinaria contar→DOS→Q→U; la 27 los sintetiza.
- **La MISMA geometría:** ε_F=ℏ²/2m(6π²N/V)^{2/3} usa el conteo exacto de la esfera que ω_D=(6π²N/V)^{1/3}c_s — la esfera de Fermi y la de Debye SON la misma construcción.
- **Con 13pp/25:** la Γ reaparece (V_d, Γ(3/2), Γ(n) en las f_n) — la nota-herramienta del Lote 1 corre por todo el curso.
- **Con 21:** el problema 2 (fluctuaciones, ⟨n(ε)⟩ a T=0) ES la hoja de ruta de este bloque; el (−∂_λ)^n de 21 anuncia el ∂_λ de 25.
- **Con la MQ del usuario:** la esfera de Fermi y el llenado Pauli = Griffiths §5.3.1 del usuario (el gas de fermiones de la MQ) — aquí con la estadística completa.

## Lagunas conscientes (para Fase 2; NO inventadas)

- **La evaluación de ∫X²/4cosh²(X/2):** la 26 la deja sin constante; la 27 la cierra vía f_n(z) — pero la conexión explícita (π²/12=2·π²/24…) queda a la web.
- **El criterio de degeneración** (λ≪interpartícula — cuándo el gas se vuelve clásico) no se enuncia como criterio (la λ térmica se introduce sin explotar su rol; conectar con la tabla 17.1 de 18a).
- **Las respuestas (b)–(d) del problema 2 de la 21** (fluctuaciones de n_i, P_i(n_i)) — cortadas en el original.
- **El término de corrección de U (27 pág. 13)** transcrito dimensionalmente dudoso — verificación visual pendiente contra el original.
- **La fuente «F. Otermohle»** y la atribución del problema 2 de la 21 (¿Tong?) — sin verificar.
