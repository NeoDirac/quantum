# TEMA — Conceptos estadísticos y herramientas de probabilidad (Notas 14, 14p)

**Actualizado:** 2026-12-09 (Lote 1) · **Notas de procedencia:** 14, 14p · **Referencias de libro detectadas:** McQuarrie ch. 1, Reif ch. 1

## El hilo conductor del bloque

1. **Microstates ↔ macrostates (Nota 14, págs. 1–4):** la tabla 4 partículas × 2 niveles (16 microestados A–P; 5 macroestados I–V con Ω=1,4,6,4,1 y probabilidades 1/16,4/16,6/16,…); el macroestado se especifica por la **distribución {n_i}**; el conteo multinomial Ω=N!/∏nᵢ! verificado fila a fila.
2. **La escala real (Nota 14, pág. 3):** 10²³ partículas, 10¹⁵ niveles — y el pico: «P_J y Ω_J tienen un pico extremadamente agudo en el macroestado máximo; los vecinos son despreciables» ⇒ «el macroestado máximo ES el estado de equilibrio» (recuadro).
3. **La entropía de una distribución (Nota 14, págs. 5–8):** hipótesis de Boltzmann S=k ln Ω + Stirling (control numérico: ln 100!≈364 vs 361) ⇒ **S=−k∑nᵢln(nᵢ/N)** (Gibbs) ⇒ forma diferencial **dS=−k∑ln(nᵢ/N)dnᵢ**.
4. **La maximización (Nota 14, págs. 8–11):** sistema aislado (dU=0, dN=0); αdN+βdU junto a dS ⇒ «each term must be zero» ⇒ nᵢ/N=e^{α/k}e^{βεᵢ/k} ⇒ normalización ⇒ **la función de partición** Z=∑e^{βεᵢ/k} («plays a very important role») ⇒ comparando dS con la 1.ª ley: β=−1/T, μ=kT ln Z ⇒ **Pᵢ=e^{−εᵢ/kT}/Z** (recuadro rojo final).
5. **El aparato de probabilidad (Nota 14p):** promedios $\bar u=\sum u_jp(u_j)$ (verificado con la tabla: $\overline{\mathcal E}_T=6.0$); momentos; varianza σ²=u²‾−ū²; **Poisson** (p(m)=a^me^{−a}/m!, media=m‾=a, normalización e^{−a}e^a=1, uso: fotones de láser); **Gaussiana** (forma estándar, σ controla la anchura, bandas ±σ 68-95-99.7 dibujadas, «fundamental for linking microscopic phenomena to macroscopic ones», conexión con la Maxwell de velocidades); **binomial/multinomial** (el coeficiente ES el Ω de la Nota 14 — el vínculo explícito; la notación ∑* para sumas restringidas); **random walk (Reif ch. 1):** W_N(n₁)=N!/(n₁!n₂!)p^{n₁}q^{n₂}, P_N(m), el truco de derivar respecto a p ⇒ n̄₁=pN, m̄=N(p−q); varianza Npq ⇒ **anchura relativa 1/√N** (p=q=1/2) ⇒ **límite gaussiano** W(n₁) con σ²=Npq.
6. **El cierre conceptual:** 1/√N es la matemática del «pico agudo» de la pág. 5 de la Nota 14 — y reaparece en 18a (17-38: σ_E/⟨E⟩∼N^{−1/2}).

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| Conteo multinomial | $\Omega=\frac{N!}{n_1!\cdots n_r!}$ | Nota 14 pág. 3 (ec. 1, recuadrada); verificada pág. 4 |
| Probabilidad del macroestado | $P_J=\Omega_J/r^N$ | Nota 14 pág. 4 (ec. 2) |
| Entropía de Gibbs de la distribución | $S=-k\sum n_i\ln\frac{n_i}N$ | Nota 14 pág. 7 (ec. 6''' recuadrada) |
| Forma diferencial | $dS=-k\sum\ln\frac{n_i}Ndn_i$ | Nota 14 pág. 8 (ec. 3 recuadrada) |
| **Función de partición** | $\mathcal Z=\sum e^{\beta\varepsilon_i/k}$ | Nota 14 pág. 9 |
| **Distribución de Boltzmann** | $P_i=\frac{e^{-\varepsilon_i/kT}}Z$ | Nota 14 pág. 11 (recuadro rojo) |
| Media/moments | $\bar u=\sum u_jp(u_j)$; $\overline{f(u)}$ | Nota 14p pág. 1–2 |
| Varianza | $\sigma^2=\overline{u^2}-\bar u^2$ | Nota 14p pág. 3 |
| Poisson | $p(m)=\frac{a^me^{-a}}{m!}$, $\bar m=a$ | Nota 14p págs. 3–4 |
| Gaussiana | $p(x)=\frac1{\sqrt{2\pi\sigma^2}}e^{-(x-\bar x)^2/2\sigma^2}$ | Nota 14p pág. 4 |
| Random walk | $W_N(n_1)=\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}$; $P_N(m)$ | Nota 14p págs. 9–10 |
| Promedios RW | $\bar n_1=pN$, $\bar m=N(p-q)$ | Nota 14p pág. 11 (recuadrado) |
| Fluctuaciones RW | $\sigma^2=Npq$; **$\frac{\sigma}{\bar n_1}\propto\frac1{\sqrt N}$** | Nota 14p pág. 13 |
| Límite gaussiano | $W(n_1)=(2\pi Npq)^{-1}e^{-(n_1-\bar n_1)^2/2Npq}$ | Nota 14p pág. 14 |

## El patrón didáctico del bloque

- La MISMA combinatoria (N!/∏nᵢ!) aparece en: conteo de macroestados (14 pág. 3) → coeficiente multinomial (14p págs. 6–7) → W(a) del ensemble (16 pág. 4) → peso g^MB (18 pág. 7) — el profesor la reutiliza deliberadamente.
- La MISMA técnica de maximización nace en 14 (α, β informales) y reaparece formalizada en 16 y 17.
- Nota 14 pág. 1 ↔ Nota 14p pág. 1: la tabla 4×2 es compartida (la segunda con ε₁=1, ε₂=2 y las probabilidades) — continuidad literal del par 14/14p.

## Lagunas conscientes (para Fase 2; NO inventadas)

- La demostración analítica de Stirling (solo control numérico).
- La derivación de la Poisson desde la binomial (solo se enuncia y se usa).
- La conexión random walk → difusión (no aparece en los apuntes).
- El nombre «densidad de estados» para w(E,ΔE) (13p) — no se usa todavía.
