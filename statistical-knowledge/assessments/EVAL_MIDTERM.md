# EVAL MIDTERM — Midterm resuelto (sem2-2025, Daniela López)

**Lote:** FINAL · **Archivo origen:** `SP Midterm Daniela López .pdf` · **MD5:** `4dc91acb6f79693b0e2274f6fb1150d0` · **Págs.:** 5 · **Analizado:** 2026-12-09
**Tipo:** EXAMEN REAL del profesor (edición ANTERIOR: sem2-2025, recibido 7-10-2025), resuelto a mano por la estudiante Daniela López (paralelos ECFN 1008, 10 estudiantes)
**Nota técnica:** el nombre del archivo llegó en Unicode NFD y se almacena normalizado NFC (contenido byte-idéntico).

## A. Estructura del examen (el formato del profesor)

- **4 preguntas × 5 puntos = 20 puntos · 90 minutos.** Instrucciones formales: llenar con tinta, sin deshonestidad académica (LOES), revisión y firma final.
- **Reparto temático: 2 preguntas de U1 (termodinámica clásica) + 2 de U2 (entropía estadística)** — el midterm es EXACTAMENTE el corte del syllabus (tras el tema 17).

## B. Inventario de preguntas (con trazabilidad a las notas)

| # | Enunciado (resumen fiel) | Tema syllabus | Nota(s) del curso | Nivel |
|---|---|---|---|---|
| 1 | Dos bloques idénticos a T₁=400 K y T₂=298 K. **(a)** T_f con ΔE=0 y prueba de espontaneidad vía ΔS>0; **(b)** T_f del proceso reversible (ΔS=0, ΔE=0); **(c)** trabajo del proceso reversible | U1: 4 (entropía), 6–7 (reversibilidad, Carnot) | (U1 — notas 1–12 no recibidas; el patrón termodinámico es el de las notas: la reversible termina en media geométrica) | Derivación + cálculo numérico |
| 2 | Reacción N₂(g)+3H₂(g)=2NH₃(g) a 298 K, ΔG°f[NH₃]=−16.45 kJ/mol, ΔH°f[NH₃]=−46.11 kJ/mol. **(a)** integrar Gibbs–Helmholtz ∂(ΔG/T)/∂T\|_p = −ΔH/T² para obtener ΔG°_r(700 K) | U1: 14 (Gibbs en reacciones químicas) | (U1 — enfoque químico: coincide con el libro propio del profe, Ludeña 1982, físico-química) | Integración con datos reales |
| 3 | Dado ω(E,V,N) (volumen de la bola 6N), σ(E)=dω/dE, Ω=σ/σ₀. **(a)** justificar S=k ln Ω (aditividad → logaritmo); **(b)** obtener la entropía del gas ideal con ln Γ(n)≈n ln n − n | U2: 15 | **NOTAS 13, 13p, 13pp, 15** (la cadena completa del conteo) | Derivación larga completa |
| 4 | 3 partículas distinguibles (A,B,C), 2 niveles ε₁, ε₂. **(a)** número de microestados; **(b)** tabla de macroestados y sus microestados; **(c)** probabilidad de cada macroestado | U2: 16 | **NOTA 14** (la MISMA tabla 2-niveles que el profesor usa para abrir el tema — su ejemplo de clase ES la pregunta del examen) | Conceptual + conteo |

## C. Las soluciones de la estudiante (verificadas contra el enunciado)

- **P1:** T_f irreversible = (400+298)/2 = **349 K** ✓ · ΔS = C ln(T_f²/T₁T₂) > 0 ✓ · reversible: ln(T_f/T₂)=−ln(T_f/T₁) ⇒ T_f=√(T₁T₂) = **345.3 K** ✓ · W = C(T₁+T₂−2√(T₁T₂)) = **7.48·C J** ✓ (el trabajo extraído del proceso reversible).
- **P2:** ΔG°_r(298) = 2×(−16.45) = −32.90 kJ · ΔH°_r(298) = 2×(−46.11) = −92.22 kJ · integrando: ΔG°(700)/700 − ΔG°(298)/298 = ΔH°(1/700 − 1/298) ⇒ **ΔG°_r(700) ≈ +47.1 kJ** ✓ — la reacción exotérmica pasa a no-espontánea a 700 K (el signo físico es coherente). *Desliz de la estudiante:* escribe «2×(−49.11)» donde el dato es −46.11 (el resultado final −92.22 sí corresponde a −46.11×2).
- **P3:** Ω(E) = (π^{3N/2}/Γ(3N/2))·(2m)^{3N/2}·V^N·E^{3N/2−1} ✓ (cancela el 3N/2 con la derivada de E^{3N/2}) · S con ln Γ ≈ n ln n − n ⇒ **S = Nk ln[(V/N)(4πmE/3N)^{3/2}] + (5/2)Nk** (la forma Sackur–Tetrode). **Observación documentada:** en las líneas de derivación solo aparece N ln V — el −N ln N (factor de Gibbs 1/N!) aparece SOLO en el recuadro final: el mismo «hueco consciente» del apunte 15 (el N! de Gibbs sin derivar) se reproduce EN EL EXAMEN; el resultado encajado de memoria. La estudiante usa κ por k_B.
- **P4:** 2³=**8 microestados** ✓ · tabla (3,0)(2,1)(1,2)(0,3) con Ω=1,3,3,1 ✓ (binomio — igual que la Nota 14) · **responde «probabilidad de cada MICROestado = 1/8»** cuando la pregunta pedía la de cada MACROestado (Ω/8 = 1/8, 3/8, 3/8, 1/8) — la respuesta queda corta tal como está escrita.

## D. Estilo de evaluación del profesor (aportes de ESTE documento)

1. **El examen REPRODUCE sus propios ejemplos de clase:** la P4 es la tabla de la Nota 14 con 3 partículas en vez de la 4×2 de clase; la P3 es la cadena 13→13p→13pp→15 comprimida en una pregunta. **Estudiar las notas ES estudiar el examen.**
2. **Formato fijo: 4×5 puntos, 90 min, una pregunta por gran bloque** (2 termodinámica + 2 estadística en el midterm ⇒ esperar 3–4 grandes bloques del segundo tramo en el final: ensembles/distribuciones, aplicaciones de sólidos/fotones, gases cuánticos Fermi/Bose/BEC, matriz densidad).
3. **Tres tipos de demanda por pregunta:** (i) derivación canónica completa (P3), (ii) cálculo numérico con datos reales limpios (P1: 349/345.3 K; P2: −16.45/−46.11 kJ/mol), (iii) justificación conceptual en palabras (P3a: por qué el logaritmo; P1a: por qué espontáneo).
4. **La termodinámica química está presente** (Gibbs–Helmholtz con NH₃): el perfil físico-químico del profesor (su libro de 1982) aparece en el examen — para el final, el análogo sería Gibbs/químico aplicado vía ensambles (χ, μ, T_c…).
5. **Los datos numéricos se eligen para dar resultados limpios** (349, 345.3, 7.48·C, 47.1 kJ): el cálculo de potencias de diez con unidades es parte de la nota.
6. **Pide DEMOSTRAR/SHOW, no solo resolver:** «show that this process is spontaneous», «justify the choice of Ω», «show that…» — el verbo del examen es el mismo de los HW.

## E. Implicaciones para el examen final

1. El midterm muestrea U1+U2; **el final (tras el tema 33) muestreará U3+U4+U5 — NOTAS 16–32**. Los análogos esperados de cada tipo: derivación canónica completa (⟨n_k⟩, T_c, fracción de condensado, C_V del gas de Fermi…), números limpios (ζ(3/2)=2.612, T_F≈10⁵ K con n=8×10²⁸ m⁻³ — el MISMO dato del HW5-P3), y justificación conceptual (¿por qué BEC no en 2D?, ¿por qué Pauli vs Curie?).
2. **La P3 del midterm usa la MISMA aproximación que la Nota 13p/15** (ln Γ(n)≈n ln n−n): las herramientas de las notas son material de examen directo.
3. **El hueco del N! de Gibbs (Notas 15/19) apareció en el midterm real** — saber encajar el resultado Sackur–Tetrode completo (con 1/N!) y poder explicar DE DÓNDE sale es ventaja directa.
