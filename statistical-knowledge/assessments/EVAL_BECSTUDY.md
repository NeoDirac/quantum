# EVAL BECSTUDY — Bose-Einstein Condensation Study Problems (8 págs., nov. 2026)

**Lote:** FINAL · **Archivo origen:** `Bose-Einstein Condensation Stydy Problems.pdf` (errata «Stydy» del nombre de archivo — conservada) · **MD5:** `4a138e877337438f1fc886bacd74cd4d` · **Págs.:** 8 · **Analizado:** 2026-12-09
**Tipo:** SET DE PRÁCTICA TYPESET con soluciones, atribuido en cabecera a «Prof. Eduardo Ludena, November 2026», bajo las convenciones de Tong («§1 Notation (Tong's conventions)»: z=e^{βμ}, λ, g_n(z), ζ tabulados). Procedencia fina (original del profesor vs. asistido tipo Set 6) **no confirmada** — el documento no lo declara. Es el material MÁS AVANZADO del lote.

## A. Inventario de los 10 problemas

| # | Título literal del documento | Contenido físico | Nota(s) del curso |
|---|---|---|---|
| 1 | Equation of state and the virial expansion | ln Ξ = V g_{5/2}(z)/λ³; N/V = g_{3/2}/λ³; P/k_BT = g_{5/2}/λ³; **U = (3/2)PV**; primera corrección cuántica y **segundo coeficiente del virial** con interpretación del signo | **29–30** (el virial NEGATIVO de los bosones) |
| 2 | Critical temperature and condensate fraction | T_c, N₀/N = 1−(T/T_c)^{3/2} | **30** |
| 3 | Thermodynamics below T_c | P ∝ T^{5/2} independiente de V (compresibilidad infinita); U, C_V = (15/4)(ζ(5/2)/ζ(3/2))Nk_B(T/T_c)^{3/2}; **C_V(T_c) = 1.925 Nk_B > 3/2 Nk_B clásico**; S/N_ex = (5/2)(ζ(5/2)/ζ(3/2))k_B ≈ 1.28 k_B; el condensado lleva entropía CERO (tercera ley) | **31** |
| 4 | Heat capacity above T_c: continuous, with a cusp | C_V/Nk_B = (15/4)·g_{5/2}/g_{3/2} − (9/4)·g_{3/2}/g_{1/2} para T>T_c; cúspide en T_c; **salto de dC_V/dT = (27/16π)ζ(3/2)²·Nk_B/T_c ≈ 3.66 Nk_B/T_c** | **31** (más allá: la nota solo llega al pico continuo) |
| 5 | BEC as a phase transition in the P–v plane | Isotermas; **línea de transición P·v^{5/3} = const**; el condensado como «fase» con v=0, s=0; calor latente por partícula L = (5/2)(ζ(5/2)/ζ(3/2))k_BT; verificación de Clausius–Clapeyron | **(nuevo — sin nota: la 31 no desarrolla el plano P–v)** |
| 6 | Why single out only the ground state? | μ ≈ −k_BT/N₀; n₁/N ~ N^{−1/3}/π → 0; por qué el estado base se separa de la integral | **30** (el z=1−1/N de la nota, formalizado) |
| 7 | Occupation-number fluctuations | ⟨(Δn)²⟩ = ⟨n⟩(1+⟨n⟩) vs fermiones vs clásicos; **«catástrofe gran canónica»**: ΔN₀ ~ O(N) — fluctuaciones dependen del ensemble, las medias no | **(nuevo — límite honesto del gran canónico)** |
| 8 | No BEC in two dimensions (exact result) | n = −ln(1−z)/λ²; μ(T) < 0 ∀T; generalización: BEC solo si d>2; **BEC SÍ ocurre en trampa armónica 2D** con su T_c | **29–30** + HW5-P10 (la versión exacta del problema de la tarea) |
| 9 | BEC in a harmonic trap (cold atoms) | El gas en trampa armónica (los átomos fríos REALES de 1995): T_c con ζ(3) | **30** (el anclaje experimental 1995, formalizado) |
| 10 | The photon gas as a Bose gas with μ = 0 | P = U/3V (ultrarelativista, ε=ħck); S = (4/3)U/T ∝ VT³; adiabática VT³=const; **n ≈ 410 fotones/cm³** numérico | **22** (el retorno del gas de fotones vía BEC) |

## B. Errata del documento fuente (verificada visualmente contra la imagen)

**Problema 1(a), pág. 1:** el documento imprime «U = 32PV» — la fracción 3/2 perdió la barra y el apilado al renderizar: los glifos «3» y «2» están a la misma altura, sin barra (verificación visual dirigida: «no fraction bar, no vertical stacking; it reads literally as 32»). El resultado físico correcto **U = (3/2)PV** aparece bien escrito en el Problema 3 y en el Problema 10 («the ultrarelativistic analogue of U = 3/2 PV»), lo que confirma que es errata tipográfica aislada, no conceptual.

## C. Aportes de ESTE documento (el nivel techo del lote)

1. **Es el puente notas→Tong completo:** los problemas 1–3 son exactamente las notas 29–31 con la maquinaria de polilogaritmos FORMALIZADA (g_{1/2}, g_{3/2}, g_{5/2} con la regla z·dg_n/dz = g_{n−1}); los problemas 4–10 van MÁS ALLÁ de las notas (cúspide de C_V, plano P–v con Clausius–Clapeyron, catástrofe gran canónica, d>2, trampa armónica, fotones).
2. **Los números-firma fijados para el examen:** ζ(3/2)=2.612, ζ(5/2)=1.341, C_V(T_c)=1.925 Nk_B, salto 3.66 Nk_B/T_c, S/N_ex≈1.28 k_B, L=(5/2)(ζ(5/2)/ζ(3/2))k_BT.
3. **El problema 8 ES la versión exacta del HW5-P10** (no-BEC en 2D): la tarea pide «show», este documento da la cadena completa con la generalización d-dimensional — practicar este problema ES preparar esa pregunta.
4. **El problema 7 ataca el punto débil clásico del gran canónico para condensados** — el tipo de matiz conceptual que el profesor valora (patrón «BEC is not a superfluid» de la 31).
5. La estructura problema→solución con secciones numeradas (#1 Notation, #2 Problem 1…) imita el formato de apunte académico de Tong — coherente con el nivel declarado en el syllabus.

## D. Posición en el plan de estudio del final

Este set + las notas 29–31 + el HW5 cubren el bloque BEC desde tres alturas: notas (derivación de clase), HW5 (lo mínimo verificable), este set (el nivel Tong completo). **Si el final incluye una pregunta BEC difícil, será del nivel de los problemas 4–5 o 7–8 de este documento.**
