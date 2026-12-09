# TEMA — El paramagnetismo del gas de electrones (Nota 28)

**Actualizado:** 2026-12-09 (cierre del Lote 3) · **Notas de procedencia:** 28 (nota única del tema) · **El tema integra:** el CIERRE aplicado del bloque Fermi (25–27): la respuesta magnética del gas degenerado como segunda propiedad macroscópica (junto al C_V lineal de la 27) que sale del MISMO $g(\varepsilon_F)$.

## El hilo conductor del bloque

1. **El problema (28 pág. 1):** un gas de electrones en $\vec B$ tiene DOS efectos — la fuerza de Lorentz $\vec F_L=\vec v\times\vec B$ (no altera la energía: fuera del cálculo) y el acoplamiento espín-campo $\varepsilon_{spin}=\mu_BBm_s$ con $\mu_B=\frac{|e|\hbar}{2mc}$ (unidades gaussianas).
2. **Dos gases de Fermi desplazados (28 págs. 1–2):** $N_\uparrow$ y $N_\downarrow$ con espectros $\varepsilon\mp\mu_BB$ → $M=\mu_B(N_\uparrow-N_\downarrow)$ y en lenguaje $f_{3/2}$: $N_{\uparrow,\downarrow}/V=\frac1{\lambda^3}f_{3/2}(ze^{\pm\beta\mu_BB})$.
3. **El régimen clásico (Curie, 28 págs. 2–3):** alta T/bajo B ⇒ $f\approx$ argumento ⇒ $M=2\mu_BVz\sinh(\beta\mu_BB)$, $N=2Vz\cosh(\beta\mu_BB)$ → **$M=\mu_BN\tanh(\beta\mu_BB)$** → **$\chi(B=0)=N\mu_B^2/kT$** (ley de Curie: $\chi\propto1/T$).
4. **El régimen degenerado (Pauli, 28 págs. 4–5):** término menor de la expansión de Sommerfeld (27) ⇒ $M=\frac{\mu_BV}{6\pi^2}(\frac{2m}{\hbar^2})^{3/2}[(\varepsilon_F+\mu_BB)^{3/2}-(\varepsilon_F-\mu_BB)^{3/2}]$ → binomio → **$M\approx\mu_B^2g(\varepsilon_F)B$**, **$\chi=\mu_B^2g(\varepsilon_F)$ CONSTANTE**.
5. **La lectura microscópica (28 pág. 5):** el principio de Pauli impide voltear espines por debajo de $\varepsilon_F$; SOLO la superficie de Fermi gana energía alineándose — «This alignment at the Fermi surface is called **paramagnetism (Pauli)**».

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| Magnetón de Bohr (gaussianas) | $\mu_B=\frac{\|e\|\hbar}{2mc}$ | Nota 28 pág. 1 |
| Magnetización | $M=\mu_B(N_\uparrow-N_\downarrow)$ | Nota 28 pág. 2 (recuadrado) |
| Poblaciones con B | $\frac{N_{\uparrow,\downarrow}}V=\frac1{\lambda^3}f_{3/2}(ze^{\pm\beta\mu_BB})$ | Nota 28 pág. 2 |
| **Magnetización exacta (Curie)** | $M=\mu_BN\tanh(\beta\mu_BB)$ | Nota 28 pág. 3 |
| **Ley de Curie** | $\chi(B=0)=\frac{N\mu_B^2}{kT}$ | Nota 28 pág. 3 (recuadrado; «Currie» en el original) |
| **M a baja T** | $M\approx\mu_B^2\,g(\varepsilon_F)\,B$ | Nota 28 pág. 4 (recuadrado, $g(\varepsilon_F)$ circulado con flecha) |
| **Susceptibilidad de Pauli** | $\chi=\mu_B^2g(\varepsilon_F)$ — constante | Nota 28 pág. 5 |
| Cociente de regímenes | $\chi_{Pauli}/\chi_{Curie}\sim T/T_F$ | implícito en 28 (desarrollo Fase 2) |

## Conexiones transversales

- Con **FERMI_GAS_AND_METALS**: el mismo $g(\varepsilon_F)$ produce $C_V=Nk\frac{\pi^2}2\frac T{T_F}$ (27) y $\chi=\mu_B^2g(\varepsilon_F)$ (28) — la doble firma experimental del gas degenerado; el heurístico «solo la vecindad de $\varepsilon_F$» explica AMBAS leyes lineales/constantes.
- Con **QUANTUM_STATISTICS**: la estructura de dos ramas de espín de la 18 (tablas 2×3) aquí se vuelve cálculo continuo.
- Huecos conscientes (a marcar en Fase 2, NO inventar): el diamagnetismo de Landau (el efecto 1 que el profesor enumera y descarta) y la χ total $\frac23\mu_B^2g(\varepsilon_F)$ de Landau–Lifshitz; la función de Langevin/Brillouin como generalización $J$.
