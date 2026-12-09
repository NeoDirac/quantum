# TEMA — Radiación de cuerpo negro y el gas de fotones (Notas 22, 23-C4)

**Actualizado:** 2026-12-09 (cierre del Lote 2) · **Notas de procedencia:** 22 (el desarrollo completo), 23 (pág. 4: la Q del gas de fotones como BE canónica) · **El tema integra:** la primera aplicación completa del formalismo a un gas cuántico real — con el octante de la Nota 13p re-derivado en la variable k y la distribución de Planck como cierre.

## El hilo conductor del bloque

1. **El sistema físico (Nota 22, pág. 1):** la cavidad en el metal a T — «the atoms in the wall constantly emit and absorb radiation»; el fotón: masivo=0, espín 1, bosón; **«the number of photons is not conserved»** — sin N fijo (la razón física de la ausencia de μ).
2. **El fotón como onda-partícula (pág. 2):** k=2π/λ, ω=ck; ε=hν=ℏω=ℏck; P=ℏk — y las ondas estacionarias de la cavidad: 2sin(kx)cos(ωt) con nodos kx=nπ ⇒ k_n=nπ/L; en 3D: k⃗=(π/L)n⃗ (la transversalidad σ⃗·k⃗=0).
3. **El conteo de modos (págs. 4–5) — el octante OTRA VEZ:** los puntos de la rejilla n⃗ y la esfera R=kL/π ⇒ Φ(k)=Vk³/6π² ⇒ g(k)dk=Vk²dk/2π²; la ancla re-reciclada: **g≈10²⁸** (m=10⁻²²g, L=10cm, Δε=0.01ε).
4. **La g de fotones (pág. 6):** con ε=ℏck: g(ε)dε=Vε²dε/2π²ℏ³c³; ×2 polarizaciones ⇒ **g(ε)dε=Vε²dε/π²ℏ³c³** (la g marcada en ROJO).
5. **La Q del gas de fotones (págs. 6–7; 23-C4):** sin conservación de N, la suma factoriza LIBRE (sin restricción): Q=∏_k∑_{n_k}e^{-βε_kn_k} ⇒ **Q=∏_k(1−e^{-βε_k})^{-1}** — la BE canónica sin μ (la 23 la cita: «In the calculation of the photon gas we used the canonical ensemble»).
6. **ln Q y la ζ(4) (págs. 7–8):** ∑→∫ con la g; la serie del logaritmo ln(1−x)=−∑xⁿ/n ⇒ integración término a término ⇒ ln Q=2V/π²(cℏβ)³·∑1/n⁴ con **ζ(4)=π⁴/90** ⇒ ln Q=π²V(kT)³/45(cℏ)³.
7. **U y Planck (págs. 8–9):** **U=π²V(kT)⁴/15(ℏc)³ (encajado)**; el tratamiento en ω: g(ω)=Vω²/π²c³ ⇒ U/V=∫ρ(ω,T)dω con **ρ(ω,T)=ℏω³/π²c³·1/(e^{βℏω}−1) — «Planck's blackbody radiation distribution» (encajada)**.

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| ε y P del fotón | $\varepsilon=\hbar ck$, $P=\hbar k$ | Nota 22 pág. 2 |
| Modos de la cavidad | $k_n=n\pi/L$; 3D: $\vec k=(\pi/L)\vec n$ | Nota 22 págs. 2–3 |
| Φ(k) del octante | $\frac{Vk^3}{6\pi^2}$ | Nota 22 pág. 5 (= 13p re-derivado) |
| g(k) | $Vk^2dk/2\pi^2$ | Nota 22 pág. 5 |
| g(ε) de fotones | $\frac{V\varepsilon^2d\varepsilon}{\pi^2\hbar^3c^3}$ (×2 polarizaciones) | Nota 22 pág. 6 |
| **Q del gas de fotones** | $\prod_k(1-e^{-\beta\varepsilon_k})^{-1}$ | Nota 22 pág. 7; 23 pág. 4 |
| ln Q | $\frac{\pi^2V(kT)^3}{45(c\hbar)^3}$ con $\zeta(4)=\pi^4/90$ | Nota 22 págs. 7–8 |
| **U** | $\frac{\pi^2V(kT)^4}{15(\hbar c)^3}$ | Nota 22 pág. 8 (encajado) |
| **Planck** | $\rho(\omega,T)=\frac{\hbar}{\pi^2c^3}\frac{\omega^3}{e^{\beta\hbar\omega}-1}$ | Nota 22 pág. 9 (encajada) |

## Cruces con los otros bloques

- **Con 13p/18p-18-42:** el octante re-derivado (la misma geometría, la variable k en vez de n cuánticos) — y la MISMA ancla 10²⁸.
- **Con 18/23:** la Q por productos sin restricción (la Ξ_BE con μ→0/ausente) — el fotón como caso particular del formalismo general.
- **Con 24:** el fonón hereda TODO por sustitución (c→c_s, 2→3 polarizaciones, corte ω_D) — la analogía está explícita en la pág. 1 de la 24.
- **Con 27:** la ζ(4) anticipa la ζ(2) — la MISMA técnica de serie-integral aparece dos veces.
- **Con la MQ del usuario:** ondas EM/fotones/espín 1 = Griffiths §5.4; el usuario conoce Planck desde la MQ — aquí llega DERIVADA desde la función de partición.

## Lagunas conscientes (para Fase 2; NO inventadas)

- **La ζ(4)=π⁴/90 sin demostración** (dada como dato — derivarla es idéntico a la ζ(2) de la 27; complemento marcado).
- **Wien y Stefan-Boltzmann sin nombres:** la nota da U/V∝T⁴ y ρ(ω) sin bautizar las leyes clásicas — la web puede nombrarlas (el profesor bautizó solo Planck).
- La equivalencia formal con la gran canónica μ=0 (la Q sin μ ES Ξ con μ→−∞ o el canónico del modo) no se discute.
