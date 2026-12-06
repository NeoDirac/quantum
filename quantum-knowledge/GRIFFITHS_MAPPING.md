# Mapeo Lectures ↔ Griffiths

**Referencia:** Griffiths, *Introduction to Quantum Mechanics*, 1.ª ed., 1994.
**Actualizado:** 2026-12-06 (cierre del Grupo 2) · **Mapeos:** 17 Lectures
**TOC de la 1.ª ed. EXTRAÍDO y verificado del PDF en `upload/` (pp. iii–vii).**

**Advertencia de ediciones:** el solucionario disponible es de la 2.ª ed. (numeración
de problemas distinta). Para los PROBLEMAS se mapea por contenido (precedente:
Tarea 5 — 4.39→4.38, 4.41→4.40, 4.43→4.43, 4.46→4.52, 4.48→4.55, 4.53→4.61 de 2.ª ed.).
Para SECCIONES del libro, la 1.ª ed. es la referencia del curso. **El profesor comparte
el PDF de la 1.ª ed. en pantalla en clase (L44: p. 201; L47: p. 228 — el mismo archivo
que está en `upload/`)** — coincidencia de edición verificada directamente.

## Estructura real del libro (1.ª ed. — verificada del TOC)

- Cap. 4: §4.1 (121) · §4.2 (133) · §4.3 (145) · §4.4 Spin (154), con subsecciones
  internas **4.4.1 Spin 1/2** y **4.4.2 Electron in a Magnetic Field** (incluye los
  ejemplos *Larmor precession* y *Stern-Gerlach*, y al final la adición de dos
  espines-½ — triplete/singlete, Ec. 4.178) · Further Problems (170).
- Cap. 5 IDENTICAL PARTICLES (177): **§5.1 Two-Particle Systems** (177: 5.1.1 Bosons
  and Fermions · 5.1.2 Exchange Forces) · §5.2 Atoms** (186: 5.2.1 Helium · 5.2.2 The
  Periodic Table) · **§5.3 Solids** (193: 5.3.1 The Free Electron Gas · 5.3.2 Band
  Structure) · **§5.4 Quantum Statistical Mechanics** (204: 5.4.1 Example · 5.4.2 The
  General Case · 5.4.3 The Most Probable Configuration · 5.4.4 Physical Significance
  of a and f) · Further Problems for Chapter 5 (218) — aquí viven **5.27, 5.29, 5.30**.

## Tabla de mapeo

| Lecture | Cap. Griffiths | Sección | Concepto/problema | Diferencias del profesor (notación/enfoque) | Confianza |
|---|---|---|---|---|---|
| 26 | 2 | §2.6 (conceptual) + numérico extra | bound/scattering; TISE numérica | Diferencias finitas, tridiagonal, `eigh`, soft-core: NADA en Griffiths | alta |
| 27 | 4 | §4.1 | TDSE 3D, laplaciano, separabilidad | Many-body Coulomb + BO: NO en Griffiths; ángulos invertidos; "Bohr Hamiltonian" | alta |
| 28 | 4 | §4.1.2 (+§4.2 arranque) | separación, m, Legendre, Y_ℓ^m, radial | Cita Schaum's; λr/λ₀ visibles; derivación completa; ángulos invertidos | alta |
| 29 | 4 | §4.2 | asintóticos, Frobenius, recursión | "Frobenius' Method" con indicial explícita; raíz espuria discutida; ángulos invertidos | alta |
| 30 | 4 | §4.2 | ρ₀=2n, E_n, degeneración, Ψ_nlm | N sin calcular; Spiegel en pantalla | alta |
| 34 | 4 | §4.3 | [Lx,Ly], incertidumbre, escalera | Conmutador en 2 págs. (Griffiths esquiva); analogía a± | alta |
| 35 | 4 | §4.3 (autovalores; 2.ª ed. §4.3.1) | [Lz,L±]=±ħL±, escalera, rung sup./inf., ħ²ℓ(ℓ+1), N=2ℓ, tabla partículas, conservación ⟨L⟩ | Anunciar-y-demostrar; conteo "4 rungs=3 steps"; tabla bosones/fermiones ANTICIPANDO §5; desliz de coeficientes (A± pospuestos a L37) | alta |
| 36 | 4 | §4.3.2 (+ probl. 4.18/4.19 2.ª ed.) | conmutadores con Lz; L esféricos; \|nlm⟩ | Conmutadores de Griffiths-problema EN CLASE; ángulos invertidos | alta |
| 37 | 4 | §4.3.1 final + §4.4.1 | A±, spin, tabla s, espín-½, Pauli | Espín ALGEBRAICO (no histórico); Bloch/qubits/bit-flip: EXTRA | alta |
| 38 | 4 | §4.4.1 | medición, autovectores Sx/Sy, ⟨S⟩ | Hadamard, S gate, medición secuencial: EXTRA QC | alta |
| 39 | 4 | §4.4.2 (ejemplo Larmor) | H_B=−μ·B, precesión, ⟨S_i⟩(t), arranque SG | γ=1/2 (a.u., valor g=1; Griffiths γ=−e/m); μ∥S en el dibujo (debería ser antiparalelo); "MII" Maxwell; Ag 5s¹ físico; 2s+1 haces | alta (nota en γ) |
| 40 | 4 | §4.4.2 final | SG con impulso ⟨p_z⟩=±ħγατ/2 · dos espines-½: triplete/singlete (Ec. 4.178) | ⟨p_z⟩ en pizarrón (problema en el libro); "Bell State/Maximally Entangled" EXTRA | alta |
| 41 | 5 | §5.1 + §5.1.1 | 2 partículas, r/R/μ, TISE separada, distinguibles vs idénticas | Regla de la cadena COMPLETA (Griffiths la abrevia); "hypothesis" etiquetada; N-partículas anticipada | alta |
| 42 | 5 | §5.1.1 | operador P, [P,H]=0, λ=±1, normalización δ_ab, Pauli | DOS derivaciones del conmutador (Griffiths lo da breve); fase general e^{iθ}→θ=nπ con círculo unitario | alta |
| 43 | 5 | §5.1.1 final + §5.1.2 | pozo infinito 2 part., base 5E₁, ⟨(x₁−x₂)²⟩ exchange | Verificación de autoestadidad explícita; repaso operatorial más formal que el libro | alta (literal) |
| 44 | 5 | §5.1.2 + §5.2.1 | fuerzas de intercambio cierre; espín⊗espacio; helio | **Pantalla del libro p. 201 anotada en vivo**; XPS/ε_F EXTRA; anatomía V_en/V_ee | alta |
| 46 | 5 | §5.3.2 | Bloch (DEMOSTRADO), Born–von Karman, k=2πn/(N_A L), δ-comb | **Demostración operatorial de Bloch NO está en Griffiths 1.ª ed.**; cadena de C 2p_x/Γ EXTRA; caricatura del peine | alta |
| 47 | 5 | §5.3.2 cierre + §5.4 | banda cos(KL)=cos z−β sinc z; Ec. 5.102 tres distribuciones; cuerpo negro/Planck | sinc(z) empaquetado (más compacto que el libro); pantalla p. 228 (.djvu); **review del examen (EXTRA libro)** | alta |
| **45 (hueco)** | 5 | §5.2.2 probable | tabla periódica | — | sin verificar |

## Contenidos de clase que NO están (o no igual) en Griffiths

1. Paquete numérico completo (L26): malla, tridiagonal, `eigh`, imágenes periódicas, soft-core.
2. Many-body de Coulomb + Born–Oppenheimer (L27).
3. Computación cuántica (L37/L38/L40): Bloch con qubits, bit/phase flip, H, S, "Bell state".
4. "Frobenius' Method" con indicial (L29).
5. Convención de ángulos invertida (todo el curso): φ polar / θ azimutal.
6. Nomenclatura: "Bohr Hamiltonian", "Bohr–Oppenheimer", "Lamor", "bulk-centered", "asymmetric" (por antisymmetric), "adsorbs" (por absorbs).
7. Problemas 4.18/4.19 (2.ª ed.) resueltos en clase (L36).
8. **XPS / fotoemisión / ε_F como figura puente (L44) — física de materiales.**
9. **Demostración operatorial del teorema de Bloch con D (L46).**
10. **Cadena de carbono 2p_x con punto Γ, bonding/antibonding (L46) — vocabulario de química del estado sólido.**
11. Review del examen en pizarrón (L47).

## Cobertura del cap. 4 y 5 por las Lectures (tras el Grupo 2)

- §4.1: **L27+L28** ✓
- §4.2: **L28+L29(×3)+L30** ✓ (normalización N y degeneración n² → L31–L33 no entregadas)
- §4.3: **L34+L35+L36(+L37 parte)** ✓ — §4.3 COMPLETO (autovalores L35 + esféricos L36)
- §4.4: **L37+L38+L39+L40** ✓ — **CAPÍTULO 4 COMPLETO CUBIERTO** (hueco restante 31–33 de refuerzo; L35 ya recibida)
- §5.1: **L41+L42+L43+L44** ✓
- §5.2: **L44 arranque (5.2.1)** — §5.2.2 probablemente L45 (no entregada)
- §5.3: **L46+L47** ✓ (5.3.1 free electron gas se toca implícito vía 5.30; 5.3.2 completo)
- §5.4: **L47** ✓ (distribuciones, Planck; 5.4.3/5.4.4 no vistos en detalle — conectan con 5.27/5.30)
- **El curso de las Lectures recibidas cubre los caps. 4+5 del examen salvo §5.2.2 (tabla periódica) y el detalle 5.4.3/5.4.4.**
