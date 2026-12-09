# TEMA — Gases ideales y funciones de partición moleculares (Notas 19, 18p, 20-2.ª mitad)

**Actualizado:** 2026-12-09 (cierre del Lote 2) · **Notas de procedencia:** 19 (apunte del profesor — el gas ideal calculado), 18p (McQuarrie ch. 18 completo — material de referencia), 20 (2.ª mitad: estados vs niveles y q_elec) · **El tema integra:** cómo de Q=q^N/N! sale TODO lo que la termodinámica postulaba (U=3/2RT, PV=RT, van der Waals) y la estructura molecular de q (trans/rot/vib/elec).

## El hilo conductor del bloque

1. **La taxonomía de la factorización (Nota 19, págs. 1–6):** distinguibles+independientes ⇒ Q=q_a q_b q_c (sumas independientes); indistinguibles ⇒ sumas restringidas; el ejemplo 2 partículas × 4 niveles: BE con el /2! (10 estados), FD con j>i (6 estados), distinguibles (16); general: Q=q^N/N! (el gas ideal).
2. **La q_trans derivada paso a paso (Nota 19, págs. 7–8; 18p §18-1):** la caja h²/8ma²n² → la triple suma factorizada → la aproximación suma→integral (Figura 18.1 del libro: rectángulos≈curva) → ∫₀^∞e^{-αn²}dn=(π/4α)^{1/2} → **q_trans=(2πmkT/h²)^{3/2}V** (T y V como variables; q=f(T)·V).
3. **Las propiedades desde Q (Nota 19, págs. 9–12):** U=−∂_β lnQ ⇒ **U=3/2NkT=3/2RT** (la equipartición como consecuencia: RT/2 por dirección); ⟨P⟩=kT∂_V lnQ (la derivación de la pág. 10: P_i=−∂E_i/∂V, la suma ponderada) ⇒ **PV=RT**; y el van der Waals: de la Q construida (V−Nb)^N e^{aN²/kTV} ⇒ **p=NkT/(V−Nb)−aN²/V²**.
4. **La q_elec y las tablas de Moore (Nota 20-2.ª mitad; 18p §18-2):** estados vs niveles (g=2J+1); q_elec=g_{e1}+g_{e2}e^{-βε_{e2}}+⋯; las tablas C.E. Moore (H: 82258.907 cm⁻¹…); el porqué «most atoms are in the ground electronic state» (βε_elec≈10⁴K/T) — con el F como excepción (Example 18-1).
5. **La molecular completa (18p §18-3..18-9 — SOLO libro):** ε=ε_trans+ε_rot+ε_vib+ε_elec ⇒ q=q_trans q_rot q_vib q_elec; q_vib=e^{-Θ_vib/2T}/(1−e^{-Θ_vib/T}); q_rot=T/σΘ_rot (con el número de simetría σ); poliatómicos (modos normales, peones); C̄_V comparado con experimento (H₂O 3.028 vs 3.011).

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| Q distinguibles | $q^N$ | Nota 19 pág. 3; 18a 17.35 |
| Q gas ideal | $\frac{q^N}{N!}$ | Nota 19 págs. 5–6; 18a 17.38 |
| **q_trans** | $\left(\frac{2\pi mkT}{h^2}\right)^{3/2}V$ | Nota 19 pág. 8; 18p ec. 18.6 |
| U del gas ideal | $\frac32NkT=\frac32RT$ | Nota 19 pág. 9 (equipartición: RT/2 por dirección) |
| ⟨P⟩ | $kT(\partial\ln Q/\partial V)_{N,T}$ | Nota 19 pág. 10 (P_i=−∂E_i/∂V) — DERIVADA |
| van der Waals | $p=\frac{NkT}{V-Nb}-\frac{aN^2}{V^2}$ | Nota 19 págs. 11–12 (= Example 17-4 de 18a) |
| q_elec | $g_{e_1}+g_{e_2}e^{-\beta\varepsilon_{e_2}}+\cdots$ | Nota 20 pág. 6; 18p 18.9 |
| q molecular | $q_{trans}q_{rot}q_{vib}q_{elec}$ | Nota 18 pág. 5; 18p 18.18 |
| q_vib | $\frac{e^{-\Theta_{vib}/2T}}{1-e^{-\Theta_{vib}/T}}$ | 18p 18.23/18.24 |
| q_rot | $\frac{T}{\sigma\Theta_{rot}}$ | 18p 18.34/18.38 (σ: el número de simetría) |

## Cruces con los otros bloques

- **Con 13p/18p-18-42:** la q_trans y el Φ(ε) del octante son DOS vistas del mismo conteo (el puente está en 18-43).
- **Con 16/18a:** las identidades U=−∂_βlnQ y P=kT∂_VlnQ — la 19 las DERIVA (pág. 10) en vez de citarlas.
- **Con 20-1.ª mitad/23:** la q_ho (del Einstein) ES el factor vibracional de la q molecular (18.23=la q_ho de la 20).
- **El contraste 19/20 sobre el N!:** gases (átomos indistinguibles: /N!) vs cristales (sitios distinguibles: sin /N!) — la distinción más fina del curso.

## Lagunas conscientes (para Fase 2; NO inventadas)

- §18-3..18-9 de 18p (rotación/vibración/simetría/poliatómicos) es contenido SOLO de libro — las notas del profesor no lo desarrollan: en Fase 2 decidir estatus (complemento marcado).
- La S del gas ideal desde Q (la Sackur–Tetrode completa: S=Nk[ln(q^N/N!)+…] — ni 19 ni 18p la dan; el hueco del N! de 15 sigue abierto).
- La suma→integral: la 19 la aplica sin justificar (el libro la justifica con 18-2/18-41 y Euler-Maclaurin 18-14..16).
