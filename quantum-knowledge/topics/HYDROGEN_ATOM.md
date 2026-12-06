# ÁTOMO DE HIDRÓGENO (P2)

**Actualizado:** 2026-12-06 (Grupo 1: L27, 28, 29×2, 30 · Grupo 2: tercera grabación de L29 = TRANS-19) · **PRIORIDAD 2 del examen — bloque COMPLETO recibido**

## Síntesis acumulativa

- **Cómo se llega al H (L27):** del Hamiltoniano de Coulomb completo
  ($N_e$ electrones, $N_I$ iones) → dependencia paramétrica de las posiciones
  iónicas → $M_{H^+}=1836m_e$ → Born–Oppenheimer ("the electrons will drop to the
  ground state before the ion has moved") → caso $N_e=N_I=1$, $\vec R=0$:
  $$\hat H_{\text{Bohr}}=-\frac{\hbar^2}{2m_e}\nabla^2-\frac{e^2}{4\pi\epsilon_0r}\;\xrightarrow{\text{a.u.}}\;-\frac12\nabla^2-\frac1r$$
- **Separación (L28):** $\Psi=R(r)Y(\theta,\varphi)$ → ecuación radial para $u=rR$:
  $$-\frac{\hbar^2}{2m}u''+\left(V+\frac{\hbar^2\ell(\ell+1)}{2mr^2}\right)u=Eu$$
  (barrera centrífuga = potencial efectivo; $\int|u|^2dr=1$).
- **TISE adimensional (L28→L29):** $\rho=\kappa r$ con $\kappa=\sqrt{2m|E|}/\hbar$,
  $\rho_0=\frac{me^2}{2\pi\epsilon_0\hbar^2\kappa}=\frac2\kappa$ (a.u.):
  $$u''(\rho)=\left[1-\frac{\rho_0}{\rho}+\frac{\ell(\ell+1)}{\rho^2}\right]u$$
- **Asintóticos (L29):** $\rho\gg\rho_0\Rightarrow u\sim e^{-\rho}$ (analogía pozo
  finito cap. 2); $\rho\ll1\Rightarrow u\sim\rho^{\ell+1}$ ⇒ ansatz
  $u=\rho^{\ell+1}e^{-\rho}v$ → $\rho v''+2(\ell+1-\rho)v'+(\rho_0-2\ell-2)v=0$.
- **Frobenius (L29):** indicial $\alpha=0$ (viable) / $\alpha=-(2\ell+1)$
  (diverge); recursión $a_{k+1}=\frac{-a_k[\rho_0-2(k+\ell+1)]}{(k+1)(k+2\ell+2)}$;
  $k\gg1$: $a_{k+1}\sim\frac2{k+1}a_k\Rightarrow v\sim e^{2\rho}\Rightarrow u$ diverge
  ⇒ **terminación** ⇒ $\rho_0=2n$, $n=k_{\max}+\ell+1$.
- **Espectro (L30):** $$E_n=-\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2}\frac1{n^2}=-\frac{Ryd}{n^2}=-\frac{Ha}{2n^2},\qquad E_1=-13.6\ \text{eV}$$
  (Ha = me⁴/((4πε₀)²ħ²) = 2 Ryd). Diagrama de niveles con subniveles (ℓ,m):
  1s; 2s, 2p(x,y,z); 3s, 3p, 3d…
- **Función de onda completa (L30):**
  $$\Psi_{nlm}=N\,e^{-r/na_0}\left(\frac{2r}{na_0}\right)^{\ell}L_{n-\ell-1}^{2\ell+1}\!\left(\frac{2r}{na_0}\right)Y_\ell^m(\theta,\varphi)$$
  con Laguerre identificado en Spiegel/Schaum's: $L_n^m=\frac{d^m}{dx^m}L_n$,
  $L_n=e^x\frac{d^n}{dx^n}(x^ne^{-x})$; $\chi=1/na_0$.
- **Espín del electrón** (para el "modelo simple" con n,l,m_l + espín): ver
  `SPIN_AND_PAULI_MATRICES.md` (L37/L38).

## Ecuaciones y procedimientos clave

1. Derivar el H del H desde el sistema completo (paramétrico → 1836 → BO).
2. Cadena radial completa: separar → u=rR → ρ → asintóticos → ansatz → Frobenius → terminación → E_n → Ψ.
3. Contar degeneración por nivel (subniveles ℓ=0..n−1, m=−ℓ..ℓ) — conteo formal
   $n^2$ pendiente de las Lectures no entregadas.
4. Conversiones: a.u. ↔ eV/Å (Ha×27.211386=eV, a₀×0.529177=Å — L29 pizarrón).

## Aportes por Lecture

| Lecture | Aporte | Fecha de análisis |
|---|---|---|
| 27 | Justificación completa del H del H (many-body → BO); arranque de la separación | 2026-12-06 |
| 28 | TISE_ρ adimensional; barrera centrífuga; adimensionalización | 2026-12-06 |
| 29 (×2) | Asintóticos, ansatz, Frobenius con indicial, recursión, e^{2ρ} divergencia | 2026-12-06 |
| 30 | ρ₀=2n, E_n=−Ryd/n², degeneración por subniveles, Ψ_nlm con Laguerre | 2026-12-06 |

## Conexión con la plataforma Quantum

- Ya existe: sección «Tarea 5» (4.39–4.53) — 4.39/4.43 usan esta maquinaria
  (Y_ℓ^m, ecuación radial). La cadena de oral P2 de este archivo ES la derivación
  completa para reforzar esos temas con el método literal del profesor.

## NUEVO Grupo 2 — tercera grabación de L29 (TRANS-19, "Lecture 29.1.pdf")

- Recibida una **tercera sesión de la Lecture 29** (13 págs., sin fecha, archivo titulado "Lecture 29.1"): MISMA cadena (asintóticos → ansatz → Frobenius → recursión → "diverges!") **con más detalle algebraico visible**: la sustitución del ansatz $u=\rho^{\ell+1}e^{-\rho}v$ expandida término a término (9 términos reagrupados en $v$, $v'$, $v''$) y el reindexado $a_{k+1}$ de Frobenius paso a paso; el análisis de la recursión con $a_{k+1}\sim\frac{2^{k+1}a_0}{(k+1)!}\Rightarrow v\approx a_0e^{2\rho}$.
- **Sin contradicciones** con las dos grabaciones del Grupo 1; el análisis permanece unificado en `lectures/LECTURE_29.md`.
- Erratas de transcripción de TRANS-19: κ transcrito como χ/x ($\rho=\chi r$ etc.); "If α=−2(ℓ+1)" = α=−(2ℓ+1); "R(ρ)=ρ·u(ρ)" = u/ρ; "If x=0" = "If α=0".

## Lagunas / por verificar

- Normalización explícita de N (Griffiths la da; el profesor la dejó en N) —
  probable en L31–L33 no entregadas.
- Efectos de espín-órbita/fina estructura: no vistos (fuera del "modelo simple").
- El hilo numérico de Assignment 4 calcula el "1D H atom" soft-core (L26) —
  relacionado pero NO es el H real 3D.
