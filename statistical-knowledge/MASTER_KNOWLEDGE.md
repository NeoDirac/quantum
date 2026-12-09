# CONOCIMIENTO MAESTRO — síntesis acumulativa (Física Estadística)

**Actualizado:** 2026-12-09 (cierre del Lote 1) · **Lotes procesados:** 1 · **Notas analizadas:** 10 (13, 13p, 13pp, 14, 14p, 15, 16, 17, 18, 18a — 109 págs.)

## Perfil general del curso (con evidencia del Lote 1)

- **Asignatura:** Física Estadística (el profesor la titula «Statistical Mechanics»/«Statistical Physics» indistintamente en cabeceras — 13: «Statistical Mechanics»; 13p/16/17/18: «Statistical Physics»).
- **Profesor:** Eduardo Ludeña (registrado en la capa de asignaturas de la plataforma QuantumNeo — ronda 10).
- **Estructura del curso (hasta ahora):** marcha por NOTAS numeradas con sub-designaciones (13, 13p, 13pp, 14, 14p, …): la nota base lleva la física; las «p/pp/a» son herramientas matemáticas o material anexo. Cadencia de clases ~semanal (20-marzo → 9-abril 2025 en las fechadas).
- **Libros de referencia detectados (citados por el profesor):**
  1. **McQuarrie** (*Statistical Mechanics* / con Simon *Physical Chemistry*): Problem 1-24 (13p), ch. 1 (14p), **ch. 17 completo entregado como 18a**.
  2. **Greiner** (*Thermodynamics and Statistical Mechanics*): ch. 5 (15).
  3. **Reif** (*Statistical and Thermal Physics* — o *Fundamentals*): ch. 1 random walk (14p).
- **Bloque recibido (marzo–abril):** la CONSTRUCCIÓN del edificio estadístico: conteo → entropía → distribuciones → ensembles → funciones de partición → estadísticas cuánticas. Las notas 1–12 NO han llegado (si existen).

## Cadena temática acumulativa (eslabón por eslabón, con procedencia)

1. **Micro ↔ macro; espacio de fases 6N** (13) — la motivación y el escenario.
2. **Contar microestados: σ(E), ω(E), Cavalieri; celdas h^{3N}** (13) — el conteo como geometría.
3. **S = k ln Ω; tercera ley como Ω(T=0)=1** (13) — la entropía como conteo.
4. **La caja 3D y el octante; Φ(E); densidad de banda ~10²⁸** (13p) — el primer conteo explícito cuántico.
5. **La N-esfera y Γ** (13p, 13pp) — la herramienta de N grande.
6. **Macro/microestados y la distribución {n_i}; Ω=N!/∏n_i!; el pico agudo; S=−k∑n_i ln(n_i/N); la maximización con α,β → Z → P_i=e^{−ε_i/kT}/Z** (14) — la maquinaria de equilibrium.
7. **El aparato de probabilidad: Poisson, Gaussiana, binomial/multinomial, random walk, 1/√N** (14p) — las herramientas de fluctuaciones.
8. **La S del gas ideal calculada (proto-Sackur–Tetrode, sin N!)** (15) — la primera entropía completa.
9. **Ensembles: microcanónico → canónico (Q) → gran canónico (Ξ)** (16, 17) — el formalismo de promedios con la tabla-síntesis de los tres.
10. **El factor de Boltzmann y Q con aplicaciones** (18a McQuarrie ch. 17) — el material impreso de referencia con 43 problemas.
11. **Las tres estadísticas (MB/BE/FD): tablas 9/6/3, factorización q^N/N!, pesos g, Ξ^BE/Ξ^FD/Ξ^MB** (18 + 18a) — el puente con la QM (simetría de Ψ).

## Ecuaciones centrales del curso (recopilación)

- $S=k\ln\Omega$ (13) · $\Omega=\sigma/\sigma_0$, $\sigma=\partial\omega/\partial E$ (13) · $h^{3N}$ (13)
- $\Phi(E)=\frac\pi6\left(\frac{8ma^2E}{h^2}\right)^{3/2}$ (13p) · $S_N=\frac{2\pi^{N/2}}{\Gamma(N/2)}$, $V_N=\frac{\pi^{N/2}a^N}{\Gamma(N/2)N/2}$ (13p) · $\Gamma(z+1)=z\Gamma(z)$, $\Gamma(n{+}1)=n!$, $\Gamma(\tfrac12)=\sqrt\pi$ (13pp)
- $\Omega=\frac{N!}{\prod n_i!}$ (14) · $S=-k\sum n_i\ln\frac{n_i}N$ (14) · $dS=-k\sum\ln\frac{n_i}Ndn_i$ (14)
- $\mathcal Z=\sum e^{\beta\varepsilon_i/k}$ (14) · $P_i=\frac{e^{-\varepsilon_i/kT}}Z$ (14, recuadrado rojo) · $\beta=-1/T$, $\mu=kT\ln Z$ (14)
- $S_{\text{gas ideal}}=Nk\left[\frac32+\ln\left\{\frac V{\sigma_0}\left(\frac{4\pi mE}{3N}\right)^{3/2}\right\}\right]$ (15)
- $p_j=\frac{e^{-\beta E_j}}Q$, $Q=\sum e^{-\beta E_j}$ (16, 18a) · $\langle E\rangle=-\partial_\beta\ln Q$ (16, 18a) · $\langle P\rangle=kT\partial_V\ln Q$ (16, 18a)
- $P_j=\frac{e^{-\beta U_j}}{\sum e^{-\beta U_j}}$, $Q(N,V,T)=\sum e^{-U_j/kT}$ (16) · $U=kT^2\partial_T\ln Q$, $S=k\ln Q+kT\partial_T\ln Q$, $F=-kT\ln Q$ (17 tabla)
- $\Xi=\sum_N\sum_j e^{-\beta U_{Nj}}e^{-\gamma N}$ (17) · $pV=kT\ln\Xi$ (17) · $\gamma=-\mu/kT$ (17)
- $Q=q^N$ distinguibles, $Q=q^N/N!$ indistinguibles (18, 18a) · criterio $\frac NV(\frac{h^2}{8mk_BT})^{3/2}\ll1$ (18a)
- $g^{MB}=1/\prod n_k!$, $g^B=1$, $g^{FD}=\mathbb 1[n_k\le1]$ (18) · $\Xi^{BE}=\prod(1-e^{-\beta(\varepsilon_k-\mu)})^{-1}$, $\Xi^{FD}=\prod(1+e^{-\beta(\varepsilon_k-\mu)})$ (18)

## Aportes por Nota

| Nota | Aporte | Fecha de análisis |
|---|---|---|
| 13 | Espacio de fases, Cavalieri, S=k ln Ω, h^{3N}, tercera ley | 2026-12-09 |
| 13p | Φ(E) octante, banda 10²⁸, N-esfera, McQuarrie 1-24 | 2026-12-09 |
| 13pp | Γ completa: recursión, n!, √π, medios enteros | 2026-12-09 |
| 14 | Macro/micro, Ω=N!/∏nᵢ!, S de Gibbs, maximización → Z → Boltzmann | 2026-12-09 |
| 14p | Poisson, Gaussiana, multinomial, random walk, 1/√N | 2026-12-09 |
| 15 | S del gas ideal completa (sin N!) | 2026-12-09 |
| 16 | Ensemble, micro/canónico, Q y conexiones | 2026-12-09 |
| 17 | Gran canónico Ξ, Legendre, tabla de los tres ensembles | 2026-12-09 |
| 18 | Las tres estadísticas: tablas 9/6/3, g{ }, Ξ^BE/Ξ^FD/Ξ^MB | 2026-12-09 |
| 18a | McQuarrie ch. 17 completo (texto de referencia + 43 problemas) | 2026-12-09 |

## Lagunas / por verificar (NO inventar; pendiente de lotes futuros)

1. **Notas 1–12:** no recibidas — se desconoce si existen (prerrequisitos del bloque recibido: ¿termodinámica formal? ¿cómo presentó S antes de la 13?).
2. **El N! de Gibbs / paradoja de la indistinguibilidad en la S del gas ideal:** la Nota 15 NO lo incluye; el 1/N! aparece en 18/18a para Q — el cierre de esta pieza puede llegar en notas posteriores.
3. **Las distribuciones de ocupación ⟨n_k⟩** (1/(e^{β(ε−μ)}∓1)): las Ξ están construidas pero las distribuciones NO se derivan en el lote.
4. **La demostración analítica de Stirling** y la identificación formal de β=1/kT (el libro la promete «later» — ¿en un capítulo posterior que el profesor entregará?).
5. **Transcripciones con dudas marcadas** (ver anexos de cada NOTA): h/ħ en 13p; «Groiner» vs Greiner en 15; el −μ del producto final de Ξ^BE en 18 pág. 8; la S de la pág. 7 de la Nota 16 (resuelta por la tabla de la 17 pág. 9).
6. **El final de la Ξ^MB** (18 pág. 9): el producto queda sin evaluar (la exponencial e^{e^{−β(ε−μ)}} no se escribe).
