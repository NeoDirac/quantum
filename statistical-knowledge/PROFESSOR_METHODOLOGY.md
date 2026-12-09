# Metodología del profesor — registro acumulativo de patrones (Física Estadística)

**Actualizado:** 2026-12-09 (cierre del Lote 2) · **Notas de evidencia:** 20 (13, 13p, 13pp, 14, 14p, 15, 16, 17, 18, 18a, 18p, 19–27)

Profesor: **Eduardo Ludeña**. Todo patrón listado tiene al menos UNA nota citada como evidencia.

## Regla de oro

Solo se registran patrones **respaldados por al menos una Nota citada** (evidencia: Nota NN + pág. + qué hizo exactamente). Se prohíbe inventar preferencias. La confianza crece con el número de notas que respaldan cada patrón.

## 1. Planteamiento inicial típico

- **Contraste motivador como apertura:** la 13 abre Termodinámica↔Mecánica Estadística («las ecuaciones de estado suelen ser empíricas»); la 18 abre «la ecuación de Schrödinger de N cuerpos es insoluble» — cada bloque arranca con el problema-motor. [13 pág. 1; 18 pág. 1]
- **«Let us remember that…»:** la 17 abre repasando el canónico completo (tabla, restricciones, Q) antes de extenderlo. [17 pág. 1]
- **Listas de conceptos por adelantado:** «Important concepts: Microstate · Number of microstates · Ensemble · Probability densities · Phase space» (13 pág. 2) — el índice interno del curso anunciado.
- **El paso físico antes del formalismo:** «if we allow the walls to be permeable to particle transfer…» (17 pág. 2) — el gran canónico se MOTIVA físicamente antes de la maquinaria.

## 2. Herramientas y técnicas recurrentes

- **El principio de Cavalieri como puente σ↔ω:** «calcular superficies de E constante es muy difícil; mejor el volumen» [13 pág. 6; re-explicado 15 pág. 1] — con la analogía de la esfera 3D (W(R)=4πR³/3 → σ(R)=4πR²) repetida en ambas.
- **«The trick» gaussiano:** evaluar la misma integral de dos maneras (directa factorizada y en hiperesféricas) — el truco nombrado del curso. [13 pág. 11; 13p págs. 5–8; 15 págs. 4–5 — TRES apariciones]
- **La maximización con multiplicadores (α, β, γ):** nace informal en 14 («each term must be zero» + restricciones sumadas), se repite en 16 (Lagrange formal + Stirling), en 17 («following the same steps» con TRES multiplicadores) y estructura la 18 (los pesos g). [14 págs. 8–10; 16 pág. 6; 17 pág. 4] — **el algoritmo central del curso (4 apariciones)**.
- **El truco de derivar respecto a p** para promedios binomiales (n₁p^{n₁}=p∂p^{n₁}/∂p) [14p págs. 11–12 — 2 usos].
- **Stirling usada y controlada numéricamente:** «For x=100, ln 100!≈364 vs 100 ln 100 − 100 = 361 — for very large x the approximation is very accurate». [14 pág. 6; usada 15 pág. 6; 16 pág. 6]

## 3. Cómo construye el conteo

- **La tabla completa antes de la fórmula:** los 16 microestados A–P escritos UNO A UNO (14 págs. 1–2); las tablas 2×3 de MB/BE/FD (18 págs. 2–3); la enumeración E=5 en dos subsistemas (13 pág. 7) — el conteo siempre se toca antes de abstraerse.
- **Verificación fila a fila de las fórmulas:** Ω=4!/∏nᵢ! verificada para los 5 macroestados (14 pág. 4); las factoriales expandidas numéricamente (4·3·2·1/(3·2·1×1)).
- **La MISMA combinatoria reciclada con nombres distintos:** Ω de macroestados (14 pág. 3) → coeficiente multinomial (14p pág. 6) → W(a) del ensemble (16 pág. 4) → peso g^MB (18 pág. 7) — el profesor explicita que es la misma estructura.

## 4. Cómo presenta los resultados

- **Recuadros jerárquicos:** S=k ln Ω (13 pág. 8), h^{3N} (13 pág. 9), Γ(1)=1 (13pp), S=−k∑nᵢln(nᵢ/N) (14 pág. 7), dS (14 pág. 8), Pᵢ=e^{−εᵢ/kT}/Z (14 pág. 11, EN ROJO), Q (16 pág. 7), a*_j (16 pág. 6), S del gas ideal (15 pág. 6) — «esto es resultado que hay que memorizar».
- **Anclas numéricas que impresionan:** w(E,ΔE)≈10²⁸ (13p pág. 4); N≈10²², 10²³ partículas/10¹⁵ niveles (14 pág. 3); ln 100!≈364 (14 pág. 6).
- **Tablas-síntesis integradoras:** la tabla de los TRES ensembles en paralelo (17 págs. 8–9) — el cierre integrador de bloque.
- **Página-título literal de continuación:** la 13 termina escribiendo «Statistical calculation of the entropy of an ideal gas» — que es el TÍTULO de la 15.

## 5. Grafía y lenguaje (identidad de puño)

- **Bilingüe inglés con grafías propias:** «sen» por sin (13p), «Ensenblo» por Ensemble (17 pág. 9), «undistinguishable» (18), «Statististrical» (13 pág. 1), «Groiner» por Greiner (15), «Mathematicl» (nombre del archivo de 14p), «Lamor»-style. NO se corrigen — son firma del original.
- **Abreviaturas:** «ct.» por constante (13 pág. 7, 14 pág. 8), «∑*» para sumas restringidas (14p págs. 6–7), «st.» por «-th» (18 pág. 6).
- **Nombres de letras griegas nuevas se declaran:** «Greek letter Xi (Ξ, ξ)» subrayado al introducir la Ξ. [17 pág. 5]
- **«Ensenblo»/correcciones visibles:** tachones abundantes (13 págs. 2–3, 15 págs. 2–5, 17 pág. 2 «microcanonical»→canónico, 18a caja del μ) — piensa en vivo; las correcciones se conservan en el análisis.

## 6. Patrones transversales (aparecen en ≥2 notas)

| Patrón | Primera evidencia | Confirmaciones | Confianza |
|---|---|---|---|
| Tabla-completa de conteo antes de la fórmula | 13 (pág. 7, enumeración E=5) | 14 (16 microestados), 18 (tablas 2×3), **21 (las 14 funciones de N=2 desplegadas), 22 (rejilla del octante)** | **alta (5)** |
| Maximización con multiplicadores como algoritmo central | 14 (págs. 8–10) | 16 (pág. 6), 17 (pág. 4), 18 (estructura de pesos) | alta (4) |
| El truco gaussiano (misma integral dos maneras) | 13 (pág. 11) | 13p (5–8), 15 (4–5) | alta (3) |
| Cavalieri + analogía de la esfera | 13 (pág. 6) | 15 (pág. 2, idéntica) | alta (2) |
| Recuadros para resultados-memorables | 13 (pág. 8) | 13pp, 14 (×3), 15, 16, 17, **20 (U con underbraces), 23 (Ξ_FD/Ξ^BE/q_ho), 25 (⟨n_k⟩), 26 (ε_F), 27 (U/N, C_V, T_F, PV)** | **alta (14+)** |
| Anclas numéricas | 13p (10²⁸, pág. 4) | 14 (10²³, ln 100!), **22 (10²⁸ re-ancla), 24 (T_D 100–2000 K), 26 (ε_F 5–10 eV, Cu 7, Ag/Au 5)** | **alta (6)** |
| Re-derivación comprimida antes de aplicar | 15 (págs. 1–5 re-deriva 13/13p/13pp) | 17 (pág. 1), **22 (octante re-derivado), 23 (la Ξ de 18), 25 (la Ξ de 23), 27 (Einstein+Debye comprimidos)** | **alta (6)** |
| Notas-herramienta/libro anexas con numeración ligada | 13pp (Γ) | 14p (probabilidad), 18a (ch. 17) | **alta (4 — añade 18p, ch. 18)** |
| Material de libro integrado al dictado | 13p (Problem 1-24) | 14p, 15, 18a | **alta (5 — 19=dictado de §18-1, 20=Ex. 17-3+tabla 18.1)** |
| Autocorrecciones/tachones visibles | 13 (págs. 2–3) | 15, 17, 18a | alta (4+) — **20 (el Q tachado), 21 (autoexamen «Question…»), 26 (pág. 4 de conversiones)** |
| Enunciados honestos sin prueba | 16 (pág. 2) | 18 (Ξ^MB cortada) | media (2) — **21 (el problema 2 cortado en (b)–(d))** |
| **La nota-recordatorio como género** | — | 23 (antes de Debye), 25 (antes del gas de Fermi) | **alta (2) — NUEVO** |
| **La nota de EJERCICIOS como género** | — | 21 (26-4, entre teoría y aplicaciones) | **alta (1) — NUEVO** |
| **La analogía como método de construcción** | — | 24 (fotón→fonón: «in the same way that…») | **media (1) — NUEVO** |
| **Verificación numérica en casos pequeños** | 14 (pág. 4, Ω=4!/∏nᵢ!) | **21 (Ω N=1:3, N=2:14 con las tablas 1×5, 3×3)** | **alta (2)** |
| **El color rojo semántico para lo contable** | 14 (pág. 11, Pᵢ en rojo) | **22 (todas las g en rojo)** | **alta (2)** |
| **Underbraces con el significado físico DENTRO de la fórmula** | — | 20 (zero-point/increase with T), 27 (electron/phonon contribution) | **alta (2) — NUEVO** |
| **El truco de derivar elevado a operador** | 14p (págs. 11–12, ∂_p) | **21 ((−∂_λ)^n), 25 (λ∂_λ ln Ξ)** | **alta (3)** |
| **Herramienta computacional declarada** | — | 26 («carried out using Mathematica» con la sintaxis D[...]) | **media (1) — NUEVO** |
| **Cotejo de fuentes múltiples** | — | 26 (su g + McQuarrie 1976 + Tong 2012 + Otermohle comparadas) | **media (1) — NUEVO** |

## 7. Relación con el material de libro (McQuarrie)

- El profesor entrega capítulos completos del McQuarrie como material del curso (18a = ch. 17 íntegro, 30 págs.; **18p = ch. 18 íntegro, 33 págs.**) y dicta sus apuntes EN PARALELO semántico (18 ≈ §17-6/7; **19 ≈ §18-1 casi término a término; 20-2.ª mitad ≈ §18-2 + la tabla 18.1 copiada A MANO**).
- **La joya del Lote 2: Problem 18-42 del ch. 18 ES la Nota 13p** — la derivación del octante Φ(ε)=π/6(8ma²ε/h²)^{3/2} que el profesor desarrolló en clase (marzo) es un problema de un capítulo entregado en mayo: el ciclo libro↔clase queda documentado de punta a punta (13p ⇒ 18-42; 22 re-deriva lo mismo).
- **Rutas distintas para lo mismo:** McQuarrie deduce e^{βE} funcionalmente (§17-1); el profesor la obtiene maximizando S (14) — la web de Fase 2 puede mostrar ambas rutas como complementarias (trazabilidad doble).
- McQuarrie confirma grafías dudosas: la ec. 17.3 con h²/8ma² (13p); **el dato del diamante ν=2.75×10¹³ (20) = Example 17-3 de 18a; las tablas de Moore de 20 = tabla 18.1 de 18p.**
- **El banco de ejercicios crece a 86 problemas de McQuarrie** (43 del ch. 17 + 43 del ch. 18) — más los ejercicios de clase del profesor (21).

## 8. Comparación con el curso de MQ del mismo usuario (referencia cruzada, no mezcla)

- **Patrones compartidos con quantum-knowledge (Prof. de MQ):** colores semánticos (el rojo del recuadro final de la 14 pág. 11), tachones en vivo, anclas numéricas, recap antes del clímax — estilo docente común del entorno; **NO se mezclan contenidos** (asignaturas distintas, libros distintos: Griffiths vs McQuarrie/Greiner/Reif).
- El cruce LEGÍTIMO es el prerrequisito de QM citado en la 18 pág. 1 (simetría de Ψ — Griffiths §5.1): contenido de la asignatura de MQ del usuario, invocado como punto de partida aquí.


## 9. Patrones del Lote 3 (Notas 28–32 — añadido al cierre del lote)

- **El contraste de regímenes como estructura de nota completa:** la 28 está PARTIDA en «High T and low B» vs «Low T effects» — el mismo objeto (χ) con dos leyes (Curie vs Pauli); el patrón ya estaba en la 27 (heurística vs exacta) pero aquí organiza la nota entera.
- **Las derivaciones continuadas entre clases (3.ª–5.ª vez, ahora documentado de punta a punta):** 29 p. 5 termina en un «=» suelto y la 30 p. 2 completa la eliminación de z; 30 p. 9 deja el cálculo de g_{1/2} a medias y la 31 p. 5 lo re-deriva COMPLETO. El profesor NO re-encabeza: continúa — la clase es una sola derivación en varias sesiones.
- **El gráfico-avance como contrato:** la 30 p. 6 dibuja la C_V con pico («We will show that») y la 31 la deriva — el mismo patrón del final de la 13 (escribir el título de la 15). Tres contratos cumplidos verificables: 13→15, 30→31 (gráfica), 29→30 (el «=»).
- **La advertencia notacional explícita (rara y valiosa):** «Although these functions use the letter g, they have nothing in common with the density of states» (30 p. 3) — el profesor NOMBRA la colisión g_n(z)/g(ε) antes de que el estudiante tropiece. La ξ por ζ, en cambio, es grafía suya sin advertencia.
- **El ancla experimental con nombres propios:** 1995/Rubidium(/Sodium tachado/Lithium)/Cornell/Wieman/Ketterle/Nobel 2001 (30 p. 8) — la física anclada a sus autores, como Moore/McQuarrie/Tong en la 26. Y el anuncio de anexo («I am annexing E. Cornell's Nobel Lecture») — tercero del curso: 18a, 18p, 30p(+el Cornell no entregado).
- **El veredicto con matiz de rigor:** «BEC is not a superfluid» (31 p. 8) — marcar el LÍMITE del modelo ideal con la misma claridad con que marca las aproximaciones; contrastar con la equiparación heurística de Schwartz (30p p. 9: ⁴He «forms a BEC called a superfluid») — el matiz del profesor sobre la generalización del libro.
- **La re-fundación como cierre del curso:** tras terminar lo aplicado (metales, magnetismo, condensación), la 32 vuelve a LAS BASES (¿qué ES la Q?) — el orden pedagógico global del curso es «aplicar primero, fundamentar después», espejo del orden de la 13 (S primero, herramientas después).
- **La escalera operatorial mostrada peldaño a peldaño:** Ĥ²Ψ=E²Ψ → Ĥ^nΨ=E^nΨ → la serie de e^{−βĤ} (32 p. 6) — el paso abstracto se gana con dos pasos previos concretos. La traza introducida DOS veces (definición en p. 5, teorema de invarianza en p. 8).
- **Grafías del Lote 3 conservadas (el registro continúa):** «Currie's Law after Pierre Currie» (28), «presance», «magneti», «rupresent», «mergy stater», «Bosu gas» (29), «polylogarithth», «whuther», «condeusate», «Temparatures» (30), «w mite … expliat*ly», «Remamber», «temperatutis» (31), «Schrodiger», «wavefunctron» (32), «Idel»/«Transtion» (nombres de ARCHIVO 29/31).
- **Deslices del profesor detectados y verificados visualmente (nuevo en este lote — primera vez que se verifica contra la imagen):** el z líder ausente en 29 p. 4 (la 30 lo escribe bien), «z<0» por «z≤1» en 30 p. 3, la etiqueta «N/V» sobre la integral de energía en 29 p. 5. El patrón: deslices de escritura que NO se propagan (los resultados finales siempre correctos).

## 10. Patrones del Lote Final (material de EVALUACIÓN — syllabus, midterm real, HW4/HW5 — añadido al cierre del lote)

- **El examen REPRODUCE la clase (la ley de fidelidad, ahora con evidencia):** la P4 del midterm real ES la tabla de la Nota 14 (3 partículas×2 niveles en vez de la 4×2 de clase); la P3 ES la cadena 13→13p→13pp→15 comprimida (con la MISMA aproximación ln Γ≈n ln n−n). La P1 del HW4 = notas 13/13p/15; la P9 = Nota 28; la P10/HW5-P1 = notas 25–26. **Cada ejemplo de clase es una pregunta de examen candidata.**
- **El verbo del profesor es SHOW:** «show that this process is spontaneous», «justify the choice of Ω», «show that U₀=(3/5)NE_F» — el resultado se DA en el enunciado y lo evaluado es la RUTA desde el ensemble. En HW5, 8/10 problemas son «show that»; el hint nombra la herramienta exigida («Hint: Use the Sommerfeld expansion») — el mismo patrón docente de nombrar la herramienta antes del tropiezo (§9).
- **Sub-preguntas en escalera canónica:** find Q → then ⟨U⟩ → then C_V (HW4 P2/P3, HW5 estructura 5+5 Fermi|Bose): la escalera fuerza la ruta correcta y el espejo estructural Fermi/Bose del curso (26–28 vs 29–31) se replica EN la tarea.
- **Datos numéricos limpios y reales:** T₁=400 K/T₂=298 K → 349 y 345.3 K; ΔG°f=−16.45, ΔH°f=−46.11 kJ/mol → +47.1 kJ a 700 K; n=8×10²⁸ m⁻³ → T_F≈7.9×10⁴ K. El cálculo de potencias de diez con unidades ES parte de la nota — el profesor elige datos que dan resultados verificables de cabeza.
- **La demostración de imposibilidad como firma conceptual:** «Show that BEC does not occur in an ideal uniform 2D gas» (HW5 P10) — el mismo músculo del «BEC is not a superfluid» (31): el profesor evalúa los LÍMITES del modelo ideal tanto como sus resultados.
- **La equivalencia de ensambles se pide por enunciado** (HW4 P8: PV=Nk_BT en los TRES ensambles; Study5 P5/P15): la tabla-síntesis de la Nota 17 ES material de evaluación.
- **La metodología oficial del syllabus valida los study problems:** «Study problems (problems with answers are made available)» — el banco de práctica es material declarado del curso; el Set 6 lo confirma declarando «elaborated by EV Ludena with the help of Copilot» al nivel de Tong/Greiner (las fuentes principales del syllabus).
- **El hueco consciente apareció en el examen:** la solución del midterm recuadra S con V/N (Sackur–Tetrode) pero la derivación pedida no justifica el 1/N! (Gibbs) — el mismo hueco documentado en las Notas 15/19. El examen hereda los límites de los apuntes: quien sepa cerrar el hueco (de dónde sale el N!) tiene ventaja directa.
- **Grafías del lote conservadas (el registro continúa):** «Stydy» (nombre de archivo BEC), «YACHAT TECH» y «STATITICAL PHYSICS ECFN 108» (cabecera Study 6), «Idel»/«Transtion» persisten en los lotes 2–3; errata de documento «U = 32PV» (BEC Study P1a, fracción 3/2 sin barra — verificada contra la imagen, no se propaga).
