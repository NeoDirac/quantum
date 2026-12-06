# Metodología del profesor — registro acumulativo de patrones

**Actualizado:** 2026-12-06 (cierre del Grupo 2) · **Lectures de evidencia:** 17 (26–30, 34, 36–44, 46, 47)

## Regla de oro

Solo se registran patrones **respaldados por al menos una Lecture citada**
(evidencia: Lecture NN + qué hizo exactamente). Se prohíbe inventar preferencias.
La confianza crece con el número de Lectures que la respaldan.

## 1. Planteamiento inicial típico

- **Pregunta retórica manuscrita como apertura/motor:** "What is the eigenvalue of $L_\pm$?" (L37); "What spin states can the two particles occupy?" (L40); "What is the z-component of the momentum for $t>\tau$…?" (L40); "What about edge effects?" (L46); "What spin states…" — la clase avanza por preguntas escritas. [12/12 Lectures — GRUPO 2 lo confirma como firma invariante]
- **Del sistema real a la simplificación:** Coulomb completo → BO (L27); cristal real → cadena 1D + δ-comb (L46) — mismo patrón aplicado al cap. 5.
- "Recall:" para reactivar (L42 λ=±1; L44 singlete/triplete).

## 2. Ansatz que utiliza

- **Separación de variables SIEMPRE etiquetada "Separability Ansatz"** (L28, L41 — reaparece en el cap. 5 con $\Psi(\vec R,\vec r)=\chi\phi$).
- **Factorización asintótica** (L29 ×3).
- **Fase general antes que la restricción:** el ansatz de intercambio lo escribe PRIMERO con $e^{i\theta}$ y solo después reduce a ±1 (L42) — no impone la respuesta.
- **Bloch como ansatz demostrado:** no lo postula — lo deriva del operador D (L46).

## 3. Cuándo recurre a separación de variables

- Siempre que hay simetría: V radial (L28); $V(\vec r_1-\vec r_2)$ (L41 — CM/relativa); potencial periódico (L46 — la simetría de translación).

## 4. Propiedades matemáticas que aplica

- **LA TÉCNICA MAESTRA: $\langle\Psi|[A,\mathcal H]|\Psi\rangle=0$ vía hermiticidad** — con $L_z$ (L36), con $P$ paridad de intercambio (L42, DOS rutas), con $D$ desplazamiento (L46) — la misma maquinaria en tres capítulos distintos. [Evidencia triple — patrón de confianza máxima; probable pieza de oral]
- Conmutadores paso a paso; hermiticidad explícita ("P is an observable" L42/L46).
- **Empalme de deltas con kink** (L47): $\psi'|_{0^+}-\psi'|_{0^-}=-\frac{2m\alpha}{\hbar^2}\psi(0)$ — técnica del cap. 2 transferida al peine.
- Doble/triple verificación de resultados (L40: escalera + $\vec S^2$ + $\vec S_1\cdot\vec S_2$ — tres rutas al singlete/triplete).
- Densidad de estados $d_k$ con el factor ⅛ (L47) — cuidado con degeneraciones.

## 5. Condiciones de frontera que considera

- Monodromía del azimut (L28); extremos asintóticos "blows up!/diverges!" (L29×3, L42 "empty state").
- **Periodicidad de la muestra** ("wrap the wavefunction around like on a circle of length $N_A L_x$" — Born–von Karman sin nombre, L46).
- **El "kink" en las deltas** (L47).
- Continuidad + salto de derivada (L47) — las dos condiciones del empalme.

## 6. Cómo obtiene los valores propios

- **Cuatro vías acumuladas:** (i) polinomio característico (L38); (ii) terminación de Frobenius (L29/L30); (iii) álgebra de escalera (L37 para los coeficientes $A_\pm$; **L35 para el espectro completo** — rung superior/inferior + conteo $N=2\ell$: la derivación canónica, "anunciar el teorema y ganarlo"); **(iv) NUEVA: autovalor de operador de simetría con $|λ|=1$ por normalización** ($P$: λ=±1, L42; $D$: λ=e^{ik_xL}, L46) → **θ=kL** — la cuantización por simetría.
- Identificación con ecuaciones canónicas con el manual en pantalla (Schaum's L28/L30; **el propio Griffiths en pantalla L44/L47**).

## 7. Cómo interpreta los resultados

- **Anclas numéricas:** 13.6 eV, 1836 mₑ, $N_A\sim10^{23}$ (L46), ~1000s °C (L47).
- Analogías: pozo finito ↔ asintótico (L29); $a_\pm$ ↔ $L_\pm$ (L34); **OCUPACIÓN de niveles con flechas ↑↓** (L40, L43, L44) → el lenguaje visual que lleva a las bandas.
- Diagramas: niveles espectroscópicos, escalera, Bloch, **cono de precesión (L39)**, **cadena de carbono 2p_x con Γ (L46)**, **espectro de Planck (L47)**, **esquema XPS (L44)**.
- **Nombres físicos para cada término del Hamiltoniano:** $V_{en}$, $V_{ee}$ (L27, L44) — anatomía consistente del many-body.
- Humor visual: caricaturas (L39 personaje; **L46 el peine del Dirac comb**).

## 8. Patrones transversales (aparecen en ≥2 clases)

| Patrón | Primera evidencia | Confirmaciones | Confianza |
|---|---|---|---|
| Pregunta retórica manuscrita como motor | L26 | L34–L38, **L39/L40/L46** | **alta (12)** |
| Colores semánticos (morado=definición; rojo=advertencia/cancelación; amarillo=recuadro-resultado) | L26 | L27–L30, L34–L38, **L39–L44, L46, L47** | **alta (17)** |
| Abreviaturas (w.l.o.g., s.t., i.e., ∴, Note:, Idea:, Recall:) | L27 | L28+, **L41 "w.l.o.g.", L46 "QED" + $\square$** | **alta (12+)** |
| Bilingüe: títulos/términos técnicos en inglés | L26 | todas | **alta (17)** |
| Cifras físicas como ancla | L26 | L27, L30, **L46 ($10^{23}$), L47 (mK)** | **alta (6)** |
| Recursos en pantalla: Schaum's/Spiegel; **el propio PDF de Griffiths (pp. 201, 228)** | L28/L30 | **L44, L47** | **alta (4)** |
| Se autocorrige en vivo (tachados rojos) | L30 | L29, L36, **L39 (ħ de exponentes), L40, L42, L43** | **alta (8)** |
| Computación cuántica integrada (gates, bit/phase flip, **Bell states**) | L26/L37 | L38, **L40** | **alta (4)** |
| "Blows up!"/"diverges!"/"empty state" como criterio físico | L29 | L34, L37, **L42 (a=b fermión = 0), L43 (Ψ₁₁=0)** | **alta (6)** |
| Convención φ=polar/θ=azimutal | L27 | L28, L36, L37 | **alta (4) — constante** |
| **Transferencia de técnica entre capítulos (⟨[A,H]⟩=0)** | L36 (Lz) | **L42 (P), L46 (D)** | **alta (3) — su herramienta maestra** |
| **El libro proyectado y anotado en vivo** | L30 (Schaum's) | **L44 (p. 201), L47 (p. 228)** | **alta (3)** |
| **Diagramas de ocupación de niveles con ↑↓** | L39 (Ag 5s¹) | **L43, L44, L46/L47 implícito** | **alta (4)** |

## 9. Relación con las tareas confirmadas

- **Cap. 4 — 4.39, 4.41, 4.43, 4.46, 4.48, 4.53 (Tarea 5 del app):** ver Grupo 1 (L34–L38 las preparan).
- **Cap. 5 — 5.27, 5.29, 5.30 (Assignment 6, entrega al final del examen 7-dic):**
  - **5.27** (Wien, cuerpo negro) ← **L47 págs. 4–6**: el espectro de Planck $\rho(\omega)$ se construye ÍNTEGRO en pizarrón; falta el cambio $\omega\to\lambda$ y maximizar (5.27 pide $\rho(\lambda)d\lambda$ y $\lambda_{max}T=2.9\times10^{-3}$ mK con $(5-x)e^x=5$).
  - **5.29** (3 partículas / 3 estados, distinguibles/bosones/fermiones) ← **L42 (fórmulas Ψ± y Pauli) + L43 (el caso N=2 del pozo) + L40 ("degeneracy 2^tot")** — el conteo con/sin repetición es exactamente la estructura clasificada en estas clases.
  - **5.30** (Fermi energy 2D) ← **L43 (2 por nivel ↑↓, base 5E₁) + L46 ($k_x=2\pi n/(N_A L_x)$: cuantización por tamaño) + L47 (ε_F, Fermi-Dirac T→0)**.

## 10. Guía del examen (dicho por el profesor, L47 pág. 7)

- Lunes 7-dic, 5–7 pm (extendible a 8); caps. 4+5; Assignment 6 al final;
  tres preguntas: 3D simple / H átomo / partículas idénticas. **La review de
  examen EN pizarrón es un patrón nuevo del cierre del curso** (clase de repaso
  final con la guía explícita).
