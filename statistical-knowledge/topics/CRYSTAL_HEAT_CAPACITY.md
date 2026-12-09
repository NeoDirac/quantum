# TEMA — Calor específico de los cristales: Einstein, Debye y la síntesis de metales (Notas 20-1.ª mitad, 23-C5, 24, 27)

**Actualizado:** 2026-12-09 (cierre del Lote 2) · **Notas de procedencia:** 20 (Einstein del cristal), 23 (pág. 5: q_ho como función de partición BE — «ideal phonons»), 24 (Debye completo), 27 (la síntesis γT+αT³ y las re-derivaciones comprimidas) · **El tema integra:** las DOS aproximaciones al sólido (una frecuencia vs un espectro con corte) y su fusión en el C_V total del metal.

## El hilo conductor del bloque

1. **El modelo de Einstein (Nota 20, págs. 1–4):** N átomos en sitios de red = 3N osciladores armónicos con UNA ω; q_ho=e^{-βℏω/2}/(1−e^{-βℏω}) (serie geométrica); **Q=[(q_ho)³]^N SIN dividir por N!** — «Since the locations of the lattice sites… are distinguishable» (el contraste con el gas de la 19); U con los underbraces (punto cero + térmico); **C_V=3R(ℏω/kT)²e^{-ℏω/kT}/(1−e^{-ℏω/kT})²**; el diamante (ω=2.75×10¹³/s) con el gráfico de datos; T alta ⇒ **Dulong-Petit C_V→3R** (con e^x≈1+x).
2. **La reinterpretación BE (Nota 23, pág. 5):** la q_ho ES una función de partición BE — «We treat the vibrations by means of ideal phonons»: el anuncio del fonón.
3. **El modelo de Debye (Nota 24):** «In the same way that quantum mechanics turns the electromagnetic waves into photons… we can also describe the sound waves by introducing phonons» (E=ℏω=ℏkc_s); la g de fonones = la de fotones con c→c_s y **TRES polarizaciones**: g(ω)=(3/2)Vω²/π²c_s³; **el corte:** λ mínima = distancia interatómica ⇒ ω_D≈(N/V)^{1/3}c_s, con 3N modos exactos ⇒ ω_D=(6π²N/V)^{1/3}c_s; **T_D=ℏω_D/k** (100 K blando → 2000 K diamante); Q=∏(1−e^{-βℏω})^{-1} (número de fonones no contado); U=∫ℏω g(ω)/(e^{βℏω}−1)dω; **C_V∝T³ (T≪T_D)** y →3Nk_B (Dulong-Petit, T≫T_D) — «The Debye model is an extention of the Einstein model which takes into account all the vibrations up to ω_D».
4. **La síntesis del metal (Nota 27):** las dos contribuciones — electrones (gas de Fermi: γT, de la 26) + red (fonones: αT³, de la 24):
   $$C_V=\gamma T+\alpha T^3\qquad(T\ll T_D)\qquad\text{con underbraces «electron/phonon contribution»}$$
   — la firma de la física de metales a baja T (con el Einstein y el Debye re-derivados comprimidos en las págs. 4–6).

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| q_ho | $e^{-\beta\hbar\omega/2}/(1-e^{-\beta\hbar\omega})$ | Nota 20 pág. 2; 23 pág. 5 (= McQuarrie 17.28) |
| **Q de Einstein** | $\left(\frac{e^{-\beta\hbar\omega/2}}{1-e^{-\beta\hbar\omega}}\right)^{3N}$ (SIN /N!) | Nota 20 pág. 2 |
| U de Einstein | $\frac{3N\hbar\omega}2+\frac{3N\hbar\omega e^{-\beta\hbar\omega}}{1-e^{-\beta\hbar\omega}}$ | Nota 20 pág. 3 (underbraces) |
| **C_V de Einstein** | $3R(\frac{\hbar\omega}{kT})^2\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}$ | Nota 20 pág. 4 (= 17.29); diamante 2.75×10¹³/s |
| Dulong-Petit | $C_V\to3R$ ($3Nk_B$) | Nota 20 pág. 4 (e^x≈1+x); 24 pág. 5 |
| g de fonones | $\frac32\frac{V\omega^2}{\pi^2c_s^3}$ (3 polarizaciones) | Nota 24 pág. 2 |
| **ω_D, T_D** | $(\frac{6\pi^2N}{V})^{1/3}c_s$; $\frac{\hbar\omega_D}k$ | Nota 24 págs. 2–3 (3N=Vω_D³/2π²c_s³) |
| U de Debye | $\frac{3V\hbar}{2\pi^2c_s^3}\int_0^{\omega_D}\frac{\omega^3d\omega}{e^{\beta\hbar\omega}-1}$ | Nota 24 pág. 4 |
| **Ley T³** | $C_V=\frac{2\pi^2Vk_B^4}{5\hbar^3c_s^3}T^3$ (T≪T_D) | Nota 24 pág. 4; 27 pág. 6 |
| **La síntesis** | $C_V=\gamma T+\alpha T^3$ | Nota 27 pág. 6 (con underbraces) |

## Cruces con los otros bloques

- **La analogía estructural fotón↔fonón (22→24):** todo heredado por sustitución — la nota 24 lo hace explícito en su primera frase.
- **La MISMA geometría del octante:** ω_D=(6π²N/V)^{1/3}c_s (24) y ε_F=ℏ²/2m(6π²N/g₃V)^{2/3} (26) — el mismo conteo de la esfera en el espacio k para fonones y electrones.
- **Con 25:** la ocupación 1/(e^{βℏω}−1) del U de Debye ES la ⟨n_k⟩_BE derivada en la 25 (en 24 aparece sin nombre).
- **Con 26/27:** γT (electrones) + αT³ (fonones) = el metal completo — la 27 es la síntesis de TODO el lote.
- **Con la MQ del usuario:** el oscilador armónico (la q_ho) es Griffiths §2.3/§2.5 del usuario — el puente conceptual directo.

## Lagunas conscientes (para Fase 2; NO inventadas)

- **La integral de Debye ∫₀^∞ x³/(e^x−1)dx=π⁴/15** no se evalúa en la nota (solo se usa el T³) — derivarla conecta con la ζ(4) de la 22.
- **La g(ω) de fonones llega por herencia** (sin derivar en 24 — la derivación está en la de fotones de la 22).
- **El fallo del Einstein a baja T** (cae como e^{-ℏω/kT} en vez de T³) no se discute explícitamente — el contraste experimental (por qué Debye ajusta y Einstein no) queda para la web.
- Las correcciones por anarmonicidad/espaciado discreto (más allá del continuo) — ni mencionadas (material de libro avanzado).
