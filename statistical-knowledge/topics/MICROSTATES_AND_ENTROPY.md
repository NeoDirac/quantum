# TEMA — Microestados, conteo y entropía (Notas 13, 13p, 13pp, 15)

**Actualizado:** 2026-12-09 (Lote 1) · **Notas de procedencia:** 13, 13p, 13pp, 15 · **Referencias de libro detectadas:** McQuarrie (Problem 1-24), Greiner ch. 5

## El hilo conductor del bloque

1. **La motivación micro↔macro (Nota 13, pág. 1):** la Termodinámica maneja promedios de propiedades microscópicas; la Mecánica Estadística monta los procedimientos para calcularlos. Conceptos declarados: microestado, número de microestados, ensemble, densidades de probabilidad, espacio de fases.
2. **El espacio de fases (Nota 13, págs. 2–4):** $(q_1p_1\ldots q_Np_N)\in\mathbb R^{6N}$; ecuaciones de Hamilton; corchete de Poisson $[A,H]$ y $[H,H]=0$ (conservación); celda de fase $d\omega=d^3q\,d^3p$.
3. **El conteo de estados (Notas 13→13p→13pp):** superficie σ(E) vs volumen ω(E) — **principio de Cavalieri** («calcular superficies de E constante es difícil; mejor el volumen»); $\sigma(E)=\partial\omega/\partial E$ con la analogía de la esfera ($\frac43\pi R^3\to4\pi R^2$); el conteo explícito de la partícula en caja 3D (octante, $\Phi(E)=\frac\pi6(\frac{8ma^2E}{h^2})^{3/2}$, banda por binomio, $w(E,\Delta E)\approx10^{28}$); la N-esfera con el truco gaussiano ($S_N=\frac{2\pi^{N/2}}{\Gamma(N/2)}$) y la herramienta Γ (Γ(z+1)=zΓ(z), Γ(n+1)=n!, Γ(1/2)=√π).
4. **La cuantización del espacio de fases (Nota 13, pág. 9):** $\Delta x\Delta p\ge h$ ⇒ celdas de $h^{3N}$ ⇒ número FINITO de microestados (el puente continuo→conteo).
5. **La entropía como conteo (Nota 13, págs. 7–10):** equilibrio = macroestado más probable = máximo Ω; equiprobabilidad como POSTULADO; para sistemas compuestos Ω multiplica, S suma ⇒ **S = k ln Ω** (recuadrado); tercera ley como Ω(T=0)=1.
6. **La primera entropía calculada (Nota 15):** gas ideal → esfera 3N de radio √(2mE) → Ω(E,V,N)=σ⁻¹∂ω/∂E → S(E,V,N) = Nk[3/2 + ln{V/σ·(4πmE/3N)^{3/2}}] con Stirling — la forma proto-Sackur–Tetrode.

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| Ecuaciones de Hamilton | $\dot q_i=\partial H/\partial P_i$, $\dot P_i=-\partial H/\partial q_i$ | Nota 13 pág. 3 |
| Superficie/volumen | $\sigma(E)=\partial\omega/\partial E$ | Nota 13 pág. 6; 15 pág. 2 |
| Número de microestados | $\Omega(E,V,N)=\sigma(E)/\sigma_0$ | Nota 13 pág. 5 |
| **Entropía de Boltzmann** | $S=k\ln\Omega$ | Nota 13 pág. 8 (recuadrado); 14 pág. 5 |
| Celdas cuánticas | $h^{3N}$ | Nota 13 pág. 9 (recuadrado) |
| Φ(E) partícula en caja | $\frac\pi6(\frac{8ma^2E}{h^2})^{3/2}$ (octante) | Nota 13p pág. 3 |
| Banda de energía | $w(E,\Delta E)=\frac\pi4(\frac{8ma^2}{h^2})^{3/2}E^{1/2}\Delta E\approx10^{28}$ | Nota 13p pág. 4 |
| Superficie de la N-esfera | $S_N=\frac{2\pi^{N/2}}{\Gamma(N/2)}$ | Nota 13p pág. 8 |
| Volumen de la N-esfera | $V_N=\frac{\pi^{N/2}a^N}{\Gamma(N/2)\cdot N/2}$ | Nota 13p pág. 8; 15 pág. 5 |
| Función Γ | $\Gamma(z+1)=z\Gamma(z)$, $\Gamma(n+1)=n!$, $\Gamma(\tfrac12)=\sqrt\pi$, $\Gamma(n+\tfrac12)=\frac{1\cdot3\cdots(2n-1)}{2^n}\sqrt\pi$ | Nota 13pp págs. 1–3 |
| Ω del gas ideal | $\frac1{\sigma_0}E^{\frac{3N}2-1}V^N\frac{\pi^{3N/2}}{\Gamma(3N/2)}(2m)^{3N/2}$ | Nota 15 pág. 6 |
| **S del gas ideal** | $Nk[\frac32+\ln\{\frac V{\sigma_0}(\frac{4\pi mE}{3N})^{3/2}\}]$ | Nota 15 pág. 6 (recuadrado) |
| Tercera ley | Ω(T=0)=1 ⇒ S=0 | Nota 13 pág. 10 |

## Conexión con las notas de herramientas

- La Nota 13 deja el cálculo del gas ideal ARRANCADO en su última página — y la Nota 15 se titula EXACTAMENTE esa frase (continuidad literal del bloque).
- 13p/13pp son las notas-herramienta del bloque (conteo geométrico; Γ) — el profesor las desenvuelve al lado de la física, no antes.

## Lagunas conscientes del bloque (para Fase 2; NO inventadas)

- **El N! de Gibbs no aparece** en la S del gas ideal de la Nota 15 (sin el factor de indistinguibilidad) — pendiente de una nota futura del profesor (o del desarrollo de 18/18a).
- **Stirling se usa sin demostración** (15 pág. 6; 14 pág. 6 la controla numéricamente con x=100).
- **La verificación termodinámica** de la S del gas ideal (∂S/∂E=1/T ⇒ E=3NkT/2) no se hace en los apuntes.
