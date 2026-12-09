# EVAL HW5 — Homework 5 (enunciados, 2.º sem 2026) + cobertura de las soluciones resueltas

**Lote:** FINAL · **Archivo origen:** `SP HW # 5 Q.pdf` · **MD5:** `1954515987029ba87dfcbdb3c087fc6e` · **Págs.:** 3 · **Analizado:** 2026-12-09
**Tipo:** ENUNCIADOS de tarea del curso ACTUAL (Hand-out 5-nov · Hand-in 26-nov) · 10 problemas · título propio del profesor: **«Ideal Fermi Gas, Ideal Bose Gas, and Bose-Einstein Condensation»**

## A. Inventario de los 10 problemas (con trazabilidad)

| # | Enunciado (resumen fiel) | Nota(s) del curso | Nivel |
|---|---|---|---|
| 1 | Gas de Fermi no relativista de espín ½, T=0: **(a)** mostrar N = 2·V/(2π)³∫_{p≤p_F}d³p; **(b)** derivar E_F = ħ²(3π²n)^{2/3}/2m | **26** (la MISMA derivación, pág. 1–4) | Derivación completa |
| 2 | Con el resultado de P1: mostrar U₀ = (3/5)NE_F | **26** (Ē=(3/5)Nε_F, pág. 5) | Derivación |
| 3 | Electrones con n = 8×10²⁸ m⁻³: estimar T_F | **26–27** (el dato del metal del curso) | Estimación numérica |
| 4 | Mostrar C_V = (π²/2)Nk_B(T/T_F) para T≪T_F (hint: **expansión de Sommerfeld**) | **27** (el γT lineal de metales) | Derivación avanzada |
| 5 | Mostrar P = (2/5)nE_F (presión del gas de Fermi a T=0) | **26** (la presión de degeneración) | Derivación |
| 6 | Desde el gran canónico, derivar n̄_i = 1/(e^{β(ε_i−μ)}−1) | **25** (la distribución BE de la pág. 4) | Derivación canónica |
| 7 | Derivar T_c = (2πħ²/mk_B)(n/ζ(3/2))^{2/3} | **30** (la MISMA T_c, con ζ(3/2)=2.612) | Derivación completa |
| 8 | Mostrar N₀/N = 1−(T/T_c)^{3/2} para T<T_c | **30** (la fracción de condensado) | Derivación |
| 9 | Mostrar U = (3/2)Nk_BT·(ζ(5/2)/ζ(3/2))·(T/T_c)^{3/2} bajo T_c | **31** (la C_V∝T^{3/2} de la 31) | Derivación |
| 10 | Mostrar que NO hay BEC en un gas ideal homogéneo 2D | **30** (el límite del conteo: g(ε)∝ε^{d/2−1} diverge en 2D) | Demostración conceptual |

## B. Cobertura — el HW5 ES el programa del examen final

Los 10 problemas son EXACTAMENTE la U4 final + U5 de entrada (notas 25–31): 5 de gas de Fermi (1–5) + 5 de Bose/BEC (6–10). El título propio que el profesor le puso a la tarea («Ideal Fermi Gas, Ideal Bose Gas, and Bose-Einstein Condensation») es la declaración del bloque que él considera el clímax del curso — el mismo que cierra con la Nota 32 (matriz densidad) y el FINAL EXAM del syllabus.

**El dato numérico de P3 (n=8×10²⁸ m⁻³) es el estándar del curso** (aparece en las notas 26–27 como el metal típico): el profesor espera que T_F ≈ 8×10⁴ K salga de memoria operativa de potencias de diez.

## C. Estilo de evaluación del profesor (aportes de ESTE documento)

1. **«Show that…» en 8 de 10 problemas** — el estudiante NO deduce el objetivo, lo demuestra: conocer el resultado es el punto de partida verificado; lo que se evalúa es la ruta.
2. **El hint explícito marca la herramienta exigida** (P4: «Hint: Use the Sommerfeld expansion») — igual que en clase, el profesor nombra la herramienta antes de que el estudiante tropiece (patrón §9 de metodología).
3. **Las constantes especiales del curso son material de examen**: ζ(3/2)=2.612, ζ(5/2), la fracción 3/5, la presión 2/5 — números-firma que aparecen en notas 30–31 y ahora en la tarea.
4. **P10 es la única «demostración de imposibilidad»** del banco — el mismo músculo del «BEC is not a superfluid» (31): entender los LÍMITES del modelo ideal.
5. **La estructura 5+5 (Fermi | Bose) replica el espejo estructural del curso** (26–28 vs 29–31, el «espejo Bose» documentado en el análisis del Lote 3): el profesor evalúa los DOS gases con el mismo peso.

## D. Estado de las soluciones disponibles (los dos extractos «Tarea5_Resuelta»)

Los documentos `Páginas desdeTarea5_Resuelta (4).pdf` y `(6).pdf` (ver sus EVAL correspondientes) contienen las soluciones de ESTOS mismos problemas en formato bilingüe (solución EN para entregar + explicación ES paso a paso + autopruebas), producidos en una sesión anterior del proyecto (citan «professor's notes 26, p. 15»). Cobertura observada hasta ahora: P2–P7 al menos en el extracto (4).

## E. Implicaciones para el examen final

1. **Estos 10 problemas son el pronóstico más fuerte del contenido del final**: si el midterm reprodujo las notas de su tramo (P3=13/13p/15, P4=14), el final debería reproducir las de su tramo — y esta tarea ES el tramo, elegida por el propio profesor.
2. Las tres derivaciones-firma que NO pueden faltar en la práctica: **T_c con ζ(3/2)** (P7), **fracción de condensado** (P8), **C_V lineal del gas de Fermi vía Sommerfeld** (P4).
3. **La demostración de no-BEC en 2D (P10) es la candidata «conceptual»** — el tipo de pregunta-justificación que el midterm ya mostró (P3a del midterm: «justify»).
