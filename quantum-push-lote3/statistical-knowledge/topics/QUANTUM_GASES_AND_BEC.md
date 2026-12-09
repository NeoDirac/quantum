# TEMA — El gas de Bose y la condensación de Bose–Einstein (Notas 29, 30, 30p, 31)

**Actualizado:** 2026-12-09 (cierre del Lote 3) · **Notas de procedencia:** 29 (la reconstrucción: caja, DOS, $pV=\frac23E$), 30 (los polilogaritmos, $T_c$, la fracción de condensado), 30p (Schwartz Harvard 2019: la ruta pedagógica con el modelo de 2 estados), 31 ($C_V$, la transición, He-4) · **El tema integra:** el bloque Bose completo — el ESPEJO del bloque Fermi 25–27 con $+1\to-1$ en el denominador, desde la caja hasta la curva λ del Helio.

## El hilo conductor del bloque

1. **La plataforma (Nota 29):** caja $k=2\pi n/L$ (convención de la 26, aquí $g_s=1$) · $\sum_{\vec n}\to\frac V{(2\pi)^3}\int d^3k$ · **$g(\varepsilon)=\frac V{4\pi^2}(\frac{2m}{\hbar^2})^{3/2}\varepsilon^{1/2}$** · las fórmulas maestras $\bar N$, $U$, $pV=-\frac1\beta\int g\ln(1-ze^{-\beta\varepsilon})$ → por partes **$pV=\frac23E$** (ecuación de estado universal no relativista — cf. $\frac13$ de fotones en 22).
2. **El régimen clásico (Notas 29–30):** serie en $z\ll1$: $\frac NV=\frac z{\lambda^3}(1+\frac z{2^{3/2}}+\cdots)$ (con el desliz del original en 29 p.4, corregido en 30 p.1) → inversión de $z$ → **$PV=Nk_BT(1-\frac{\lambda^3}{4\sqrt2}\frac NV+\cdots)$** — «ideal gas plus the virial coefficient»: los bosones REDUCEN la presión (atracción estadística; Fermi la aumenta — completar con 27).
3. **El lenguaje único (Nota 30):** **los polilogaritmos $g_n(z)=\frac1{\Gamma(n)}\int\frac{x^{n-1}dx}{z^{-1}e^x-1}=\sum_m\frac{z^m}{m^n}$** (con la advertencia del profesor: nada que ver con el DOS $g(\varepsilon)$) · $\frac NV=\frac1{\lambda^3}g_{3/2}(z)$ · **$g_{3/2}(1)=\zeta(3/2)=2.612$** · el límite de baja T es $z\to1$ ($\beta\mu\to0$; $z\le1$ SIEMPRE porque $\mu\le0$).
4. **La temperatura crítica (Notas 30 y 30p por dos rutas):** $T_c=\frac{2\pi\hbar^2}{k_Bm}\left(\frac NV\frac1{\zeta(3/2)}\right)^{2/3}=3.31\frac{\hbar^2}{k_Bm}\left(\frac NV\right)^{2/3}$ (30 pág. 5 = 30p Ecs. 30–31 vía $\langle N_{excited}\rangle(\mu=0)$ saturado) — la MISMA fórmula por las dos rutas.
5. **El condensado (Notas 30 y 30p):** $n_{BE}(0)=\frac z{1-z}$ diverge si $z\to1$ ⇒ el nivel 0 va FUERA de la integral: $N=\frac V{\lambda^3}g_{3/2}(z)+\frac z{1-z}$ · **$z=1-\frac1N$** (= 30p Ec. 15: $e^{-\beta\mu}=\frac1{\langle N_{ground}\rangle}+1$) · **la fracción de condensado $\frac{N^{(0)}}N=1-(T/T_c)^{3/2}$** (30 pág. 7 = 30p Ec. 33) · solo el estado fundamental puede condensarse ($\mu\le\varepsilon_0$ — «The ground state is special», 30p).
6. **El modelo mínimo (Nota 30p):** el sistema de 2 estados resuelto EXACTO en el canónico: $\langle N_{ground}^{MB}\rangle=\frac N{1+e^{-\beta\varepsilon}}$ vs $\langle N_{ground}^{BE}\rangle=\frac1{e^{-\beta\varepsilon}-1}+\frac{N+1}{1-e^{-(N+1)\beta\varepsilon}}$ — 90% vs 52% a $k_BT=\frac N{10}\varepsilon$: el asombro cuantificado.
7. **La capacidad calorífica (Nota 31):** $E/V=\frac32\frac{k_BT}{\lambda^3}g_{5/2}(z)$ → **$T<T_c$: $C_V/V=\frac{15}4k_B(\frac{mk_B}{2\pi\hbar^2})^{3/2}T^{3/2}\zeta(5/2)$** (ley $T^{3/2}$) · la escalera $\frac d{dz}g_n=\frac1zg_{n-1}$ y la divergencia $g_{1/2}\sim z(1-z)^{-1/2}$ · $z\cong1-B((T-T_c)/T_c)^2$ · el pico en $T_c$ y la asíntota **$\frac32Nk_B=\frac32R$** («½R for each degree of freedom»).
8. **El límite del modelo y la materia real (Notas 31 y 30p):** He-4 es bosón (2e⁺2p⁺2n) y muestra la curva λ — pero **«BEC is not a superfluid»**: la superfluidez requiere interacciones (repulsivas, arbitrariamente débiles); el He-4 pide ME con interacciones. 30p añade: ³He por pares, superconductores BCS/cooper pairs, BEC de laboratorio (⁸⁷Rb, MOT, $T_c\approx170$ nK, tiempo de vuelo — Nobel 2001).

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| DOS del gas de Bose ($g_s=1$) | $g(\varepsilon)=\frac V{4\pi^2}(\frac{2m}{\hbar^2})^{3/2}\varepsilon^{1/2}$ | Nota 29 pág. 2 |
| Ecuación de estado | $pV=\frac23E$ | Nota 29 pág. 3 (integración por partes) |
| Serie de alta T | $\frac NV=\frac z{\lambda^3}(1+\frac z{2^{3/2}}+\cdots)$ | Notas 29 pág. 4 (desliz) / 30 pág. 1 (correcta) |
| **Coeficiente del virial (Bose)** | $PV=Nk_BT(1-\frac{\lambda^3}{4\sqrt2}\frac NV+\cdots)$ | Nota 30 pág. 2 |
| **Polilogaritmos** | $g_n(z)=\sum_{m=1}^\infty\frac{z^m}{m^n}$ | Nota 30 pág. 4 (la cancelación de Γ) |
| Número | $\frac NV=\frac1{\lambda^3}g_{3/2}(z)$ | Nota 30 pág. 3 |
| **ζ(3/2)** | $g_{3/2}(1)=\zeta(3/2)=2.612$ | Notas 30 pág. 5 / 30p Ec. 28 |
| **T_c** | $\frac{2\pi\hbar^2}{k_Bm}(\frac NV\frac1{\zeta(3/2)})^{2/3}=3.31\frac{\hbar^2}{k_Bm}(\frac NV)^{2/3}$ | Notas 30 pág. 5 / 30p Ec. 31 |
| Ocupación del nivel 0 | $n_{BE}(0)=\frac z{1-z}$; $N=\frac V{\lambda^3}g_{3/2}(z)+\frac z{1-z}$ | Nota 30 pág. 6 |
| Fugacidad del condensado | $z=1-\frac1N$ | Nota 30 pág. 7 (= 30p Ec. 15) |
| **Fracción de condensado** | $\frac{N^{(0)}}N=1-(T/T_c)^{3/2}$ | Notas 30 pág. 7 / 30p Ec. 33 |
| Energía excitados (μ=0) | $\langle N_{excited}\rangle=\zeta(3/2)(\frac{\pi k_BT}{4\varepsilon_1})^{3/2}$ | Nota 30p Ec. 28 |
| 2-estados BE | $\langle N_{ground}^{BE}\rangle=\frac1{e^{-\beta\varepsilon}-1}+\frac{N+1}{1-e^{-(N+1)\beta\varepsilon}}$ | Nota 30p Ec. 10 (errata Eq. 8: N−1→N+1) |
| **C_V bajo T_c** | $\frac{C_V}V=\frac{15}4k_B(\frac{mk_B}{2\pi\hbar^2})^{3/2}T^{3/2}\zeta(5/2)$ | Nota 31 pág. 2 |
| Escalera de polilogaritmos | $\frac d{dz}g_n(z)=\frac1zg_{n-1}(z)$ | Nota 31 págs. 3–4 |
| Divergencia | $g_{1/2}(z)\sim z(1-z)^{-1/2}$ | Nota 31 págs. 5–6 (completa 30 pág. 9) |
| z cerca de T_c | $z\cong1-B((T-T_c)/T_c)^2$ | Nota 31 pág. 6 |
| Asíntota clásica | $C_V\to\frac32Nk_B=\frac32R$ | Nota 31 pág. 7 |
| λ térmica | $\lambda=\sqrt{\frac{2\pi\hbar^2}{mk_BT}}$ | Notas 29 pág. 4 / 27 pág. 7 |

## Conexiones transversales

- Con **FERMI_GAS_AND_METALS**: el espejo completo — misma caja (26↔29), mismo lenguaje ($f_n$↔$g_n$), expansiones opuestas ($\ln z\gg1$ ↔ $z\ll1$), signos del virial opuestos (27↔30), mismas ζ; el usuario debe VER que la estadística es el único interruptor.
- Con **BLACKBODY_AND_PHOTONS** y **CRYSTAL_HEAT_CAPACITY**: el fotón (μ=0 desde el inicio, $\frac13$) y el fonón (ω_D de corte) son Bose CON normalizaciones distintas — el átomo masivo de 29–31 cierra la familia; la familia ζ completa: ζ(4)=π⁴/90 (22), ζ(2)=π²/6 (27), ζ(3/2)=2.612 (30), ζ(5/2) (31).
- Con **ENSEMBLES**: la decisión canónico→gran-canónico de 30p §2 («much easier … with μ instead of N») es la MISMA del curso (17, 23, 25).
- Los cortes de clase como documento: 29 p.5 «=» → 30 p.2; 30 p.9 g_{1/2} → 31 p.5 (tercera, cuarta y quinta vez del patrón 13→15, 26→27).
- Erratas del original relevantes al tema (ver anexos de cada NOTA): z líder ausente (29 p.4), «z<0» (30 p.3), ξ por ζ (30/31), ε por energía total (30 p.2), Eq. 8 N−1 (30p fuente).
