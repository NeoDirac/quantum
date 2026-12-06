# MECÁNICA CUÁNTICA EN 3D (P1)

**Actualizado:** 2026-12-06 (Grupo 1: L26, 27, 28, 34, 36 · Grupo 2: L46 periodicidad/Bloch) · **PRIORIDAD 1 del examen**

## Síntesis acumulativa

- **TDSE/TISE 3D:** $i\hbar\partial_t\Psi=\hat{\mathcal H}\Psi$, con
  $\hat{\mathcal H}=-\frac{\hbar^2}{2m}\nabla^2+V(\vec r,t)$ (L27).
- **Laplaciano esférico (convención del profesor — φ polar, θ azimutal):**
  $$\nabla^2=\partial_r^2+\frac2r\partial_r+\frac{1}{r^2\sin^2\varphi}\partial_\theta^2+\frac{1}{r^2}\partial_\varphi^2+\frac{\cot\varphi}{r^2}\partial_\varphi$$
  (L27; ⚠ invertir nombres de ángulos al leer Griffiths).
- **Simetría radial ⇒ separación total:** $\Psi=R(r)Y(\theta,\varphi)$ →
  $Y=\Theta\Phi$; cuantización $m\in\mathbb Z$ por monodromía $\Theta(\theta+2\pi)=\Theta(\theta)$;
  $\lambda_r=\ell(\ell+1)$ por Legendre asociada (regularidad) (L28).
- **Estructura de autoestados comunes:** $[L_z,H_{V(r)}]=0$ (derivado con
  $[L_z,r^2]=[L_z,p^2]=0$) ⇒ $|nlm\rangle=R_{nlm}(r)Y_\ell^m$ autoestados de
  $H,L^2,L_z$ (L36 — la justificación estructural de todo el cap. 4).
- **Momento angular:** $\vec L=\vec r\times\vec p$ (cero en 1D — L34);
  $[L_i,L_j]=i\hbar\epsilon_{ijk}L_k$; $[L^2,L_z]=0$;
  $\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2|\langle L_z\rangle|$ (L34);
  escalera $L_zL_\pm|\Psi\rangle=(\mu\pm\hbar)L_\pm|\Psi\rangle$, top/bottom rung,
  $|\langle L_z\rangle|\le\sqrt{\langle L^2\rangle}$ (L34, L37).
- **Autovalores por escalera (L35 — la derivación completa):** $[L_z,L_\pm]=\pm\hbar L_\pm$ ⇒
  $L_z(L_\pm|\ell m\rangle)=\hbar(m\pm1)(L_\pm|\ell m\rangle)$; con $L_\pm L_\mp=L^2-(L_z\mp\hbar)L_z$ y
  los extremos $L_+|\ell\ell\rangle=0$, $L_-|\ell,-\ell\rangle=0$:
  $L^2|\ell m\rangle=\hbar^2\ell(\ell+1)|\ell m\rangle$, $L_z|\ell m\rangle=\hbar m|\ell m\rangle$;
  conteo de peldaños $N=2\ell$ ⇒ $\ell\in\{0,\frac12,1,\frac32,\ldots\}$, $m\in\{-\ell,\ldots,\ell\}$
  ($2\ell+1$ estados; ejemplos "4 rungs=3 steps"→$\ell=3/2$, "2 rungs=1 step"→$\ell=1/2$ electrón);
  conservación $\frac{d\langle\vec L\rangle}{dt}=0$ en autoestado de $L^2,L_z$ ($V(r)$) —
  $\langle L_x\rangle=\langle L_y\rangle=0$ por ortogonalidad $\langle\ell m|\ell,m\pm1\rangle=0$.
- **$L$ en esféricos (profesor):** $L_z=\frac\hbar i\partial_\theta$;
  $L_\pm=\mp\hbar e^{\pm i\theta}(\partial_\varphi\pm i\cot\varphi\,\partial_\theta)$ (L36).

## Ecuaciones y procedimientos clave

1. Separar variables para V(r) hasta las tres ODE (con $\lambda_r$, $\lambda_0$ visibles).
2. Cuantizar $m$ por periodicidad azimutal.
3. Reducir la radial: $u=rR$ → $-\frac{\hbar^2}{2m}u''+(V+\frac{\hbar^2\ell(\ell+1)}{2mr^2})u=Eu$.
4. Calcular conmutadores en cascada ($[L_z,x]$, $[L_z,p]$, $[L_z,H]$).
5. Escribir $Y_\ell^m$ normalizado (N de Schaum's).

## Aportes por Lecture

| Lecture | Aporte | Fecha de análisis |
|---|---|---|
| 26 | Grid numérico 1D, bound/scattering, unidades atómicas, matriz tridiagonal | 2026-12-06 |
| 27 | TDSE 3D, laplaciano esférico, Coulomb many-body→BO→"Bohr H", arranque de separación | 2026-12-06 |
| 28 | Separación completa, cuantización de m y ℓ, Y_ℓ^m normalizados, ecuación radial con u=rR | 2026-12-06 |
| 34 | Conmutadores, incertidumbre, [L²,Lz]=0, escalera L±, analogía con a± | 2026-12-06 |
| 35 | Autovalores por escalera: rung sup./inf. → ħ²ℓ(ℓ+1); N=2ℓ ⇒ ℓ entero/semi-entero; 2ℓ+1 estados; tabla bosones/fermiones; conservación de ⟨L⟩ | 2026-12-06 |
| 36 | [Lz,x,p,r²,p²,H]=0 (cascada), L esféricos, L± esféricos, síntesis \|nlm⟩=R·Y | 2026-12-06 |

## Conexión con la plataforma Quantum

- Ya existe: sección «Capítulo 4 · 3D y espín» (temas ch4-41 a ch4-47, con §4.1
  esféricas, §4.3 momento angular). Este archivo alimenta la futura vista por
  Lectures y el refuerzo de esos temas.
- Las derivaciones de L28/L36 pueden reforzar los pasos de ch4-41…ch4-47 con el
  estilo EXACTO del profesor (constantes de separación visibles, colores, "Idea:").

## NUEVO Grupo 2 (L46) — periodicidad como simetría (§5.3.2)

- **Bloch demostrado en clase (L46):** para $V(x+L_x)=V(x)$: operador de desplazamiento $D\psi(x)=\psi(x+L_x)$; $[D,\mathcal H]=0$ (misma técnica de L36/L42); $D|\Psi\rangle=\lambda|\Psi\rangle$ con $|\lambda|^2=1$ → $\lambda=e^{ik_xL_x}$, $k_x\in[-\frac{\pi}{L_x},\frac{\pi}{L_x}]$ — **QED con $\square$ en pizarrón** (la demostración NO está en Griffiths 1.ª ed.).
- **Periodicidad de la muestra (Born–von Karman):** "wrap the wavefunction around like on a circle of length $N_A L_x$" ($N_A\sim10^{23}$) → **$k_x=\frac{2\pi n}{N_A L_x}$** — cuantización por tamaño (la misma lógica de monodromía de L28: la simetría fija la forma; el tamaño fija el espectro casi continuo).
- Cadena de carbono con $2p_x$ (L46): $\Gamma$ ($k_x=0$, periodicidad $L_x$, antibonding) vs $k_x=\frac{\pi}{L_x}$ ($\psi(x+L)=-\psi(x)$, periodicidad $2L_x$, bonding) — el puente química↔bandas.
- δ-comb (L46/L47): $V=-\alpha\sum\delta(x-jL)$; $\psi=A\cos kx+B\sin kx$ entre deltas; kink en cada delta; **ecuación de bandas $\cos(KL)=\cos(kL)-\frac{m\alpha}{\hbar^2k}\sin(kL)=\cos z-\beta\,\mathrm{sinc}(z)$, $\beta=\frac{m\alpha L}{\hbar^2}$** — bandas donde $|f(z)|\le1$.
- **Conexión con 5.30 (Fermi 2D):** la cuantización $k=\frac{2\pi n}{NL}$ en 2D + llenado 2 por nivel (↑↓) ES el conteo de estados del Fermi energy.

## Lagunas / por verificar

- Oscilador armónico 3D (§4.1.3 Griffiths): NO apareció en las Lectures recibidas —
  probablemente L31–L33 (no entregadas) o no se cubrió.
- Degeneración $n^2$ explícita: mostrada en diagrama (L30) pero sin conteo formal.
- L31–L33, L35: pendientes de recibir.
