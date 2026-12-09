# FASE3-W2-C2 — Enriquecimiento dorado de las clases 16, 17, 18, 18a (Lote 1 de Física Estadística)

**Agente:** C2 (oleada de enriquecimiento — Notas 16/17/18/18a)
**Proyecto:** /home/z/quantumneo
**Archivos propios (únicos tocados):** `src/data/sm-lessons/enrich/16.ts`, `17.ts`, `18.ts`, `18a.ts`
**Estado:** COMPLETO — 4/4 enriquecimientos dorados escritos, validados y verificados.

## Qué se hizo

Al recibir la tarea, los 4 archivos ya existían con contenido completo de una ejecución
previa interrumpida de esta misma tarea (archivos sin registrar en git, sin bitácora).
Esta ejecución los **verificó a fondo contra las fuentes** y **corrigió dos defectos
reales de renderizado** que la validación runtime detectó:

1. **BUG de escapes (18a.ts, ex18a-1, solución (b)):** la última frase tenía LaTeX con
   barras simples (`\left`, `\frac12`, `\right`, `\frac`, `\hbar`, `\gamma`) que TS
   interpreta como escapes → en runtime la fórmula quedaba como `left(p_{+frac12}...)`
   (con un CR literal de `\r`ight). Corregido duplicando las barras
   (`\\left(p_{+\\frac12}-p_{-\\frac12}\\right)`, `$\\frac{\\hbar\\gamma B_z}{2}$`).
2. **GRAMÁTICA BookMarkdown rota (49 párrafos en los 4 archivos):** todos los bloques
   `$$...$$` estaban INCRASTRADOS en mitad de línea. El renderer (book-markdown.tsx)
   es línea a línea: solo una línea que ES exactamente `$$...$$` renderiza como
   display; incrustado produce `$` sueltos, texto devorado como math y párrafos
   rotos (verificado con simulación del regex de renderInline). Corregido moviendo
   los 49 bloques a línea propia (`\n$$...$$\n`, el patrón de lote1-a.ts y de los
   enrich de los agentes paralelos) + limpieza de espacios alrededor de `\n`.
   - Excepción deliberada: en `ex18a-2.statement` y `ej18a-3.statement` (18a) la
     fórmula se dejó INLINE (`$...$`) para que `(a)`/`(c)` no caigan a inicio de
     línea (regla: `(a)` al inicio = chip; el patrón dorado 13.ts mantiene las
     partes inline).
3. **Estética fiel (16.ts, ex18-2 statement):** la tabla del profesor «ε₁ε₂/22» estaba
   escrita como una fracción doble con denominador vacío (`\frac{2\ \ 2}{}`); ahora
   es UNA fracción limpia `$\frac{\varepsilon_1\ \ \varepsilon_2}{2\ \ 2}$` (energías
   arriba, ocupaciones abajo), fiel a la tabla de la pág. 5 / Nota 14.

## Contenido final por archivo (todo verificado contra fuentes)

| Archivo | Objetivos | Ejemplos (fuente) | Ejercicios (progresión d1→d3) | Aplicaciones | Síntesis | date | syllabus |
|---|---|---|---|---|---|---|---|
| `16.ts` (ENRICH_16) | 6 | 3 (professor, professor, complement) | 4: conceptual d1 · derivación d2 · cálculo d2 · integrador d3 | 3 | 6 | 2-4-2025 | U3 · Tema 18 |
| `17.ts` (ENRICH_17) | 6 | 3 (professor, professor, complement) | 4: idem | 3 | 6 | 8-4-2025 | U3 · Tema 19 |
| `18.ts` (ENRICH_18) | 5 | 3 (professor ×3) | 4: idem (ej18-2 = professor, McQuarrie Ex. 17-5/6) | 3 | 6 | 9-4-2025 | U3 · Tema 20 |
| `18a.ts` (ENRICH_18A) | 6 | 3 (professor: Ex. 17-1, 17-3, 17-4 del McQuarrie) | 4: idem (17-2, 17-19, 17-38 del banco = professor; ej18a-1 complement) | 4 | 6 | — (material de referencia) | U3 · Tema 18–20 (material de apoyo) |

Fuentes usadas: `notes/NOTA_16.md`, `NOTA_17.md`, `NOTA_18.md`, `NOTA_18A.md` (+ spot-checks
de `transcripts/TRANS-L1-N16.md` para las citas en inglés), `DIDACTIC_ORIENTATION.md`
(filas 16/17/18/18a — lagunas y ejercicios representativos), `assessments/EVAL_SYLLABUS.md`
(mapeo nota 16→Tema 18, 17→19, 18→20), `topics/ENSEMBLES.md` y `QUANTUM_STATISTICS.md` no
fueron necesarias para decisiones (las NOTA_* cubrían todo). Se respetó la advertencia
clave de la Nota 18: las distribuciones ⟨n_k⟩ NO se derivan ni anticipan (quedan para
la Nota 25, como el propio enriquecimiento documenta).

## Verificación (comandos y resultados)

- `bunx tsc --noEmit` → 14 errores, TODOS en `enrich/32.ts` (10) y `notes/32.ts` (4)
  — archivos de OTRO agente paralelo, preexistentes a esta ejecución, fuera de mi
  alcance (regla 6). **CERO errores en mis 4 archivos.**
- `bunx eslint enrich/{16,17,18,18a}.ts` → **0 errores**. (`bun run lint` global da
  2 errores de parsing en `enrich/32.ts` y `notes/32.ts` — mismo origen ajeno.)
- Validador runtime propio (importa los 4 módulos TS con bun + katex):
  **1104 segmentos math, 0 errores KaTeX, 0 errores BookMarkdown**; 12 campos
  `result` renderizan en `\boxed{...}`; 0 macros sin barra; 0 chips involuntarios.
- Números de los ejercicios recalculados a mano (todos cuadran): ensemble A=100
  (Q=1.5032, Ū=0.425ε, pico lnW 83.3 vs 77.8), Ξ mínima (Ξ=1.830, N̄=0.454),
  BE/FD dos niveles (1.217/1.192, N̄ 0.209/0.167), Einstein (hν/k=1320 K,
  C_V(300K)≈6.1), Schottky (máx 0.44R en βε=2.40), NMR (0.01 K, 1−3×10⁻⁵).
- Citas en inglés verificadas contra `transcripts/TRANS-L1-N16.md` (p. ej. «In the
  microcanonical ensemble the maximum occurs when a₁=a₂=…», «This yields (using
  Stirling's approximation)», «the aᵢ's need not be all equal»).

## Para el siguiente agente / integrador

- **PENDIENTE de integración (fuera de mi alcance):** `index.ts` solo registra
  `'sm-13': ENRICH_13` — NI los míos NI los de ningún otro agente (18p, 19, 20, 21,
  23–25, 28, 31, 32) están en el mapa `ENRICHMENTS`. Un paso de registro central
  debe añadir `ENRICH_16/17/18/18A` (exportes ya verificados type-compatibles con
  `Record<string, SmLessonEnrichment>`).
- **PENDIENTE del agente de la Nota 32:** `enrich/32.ts` y `notes/32.ts` tienen 14
  errores TS1125 (hexadecimal escapado roto) y 2 errores de lint — bloquean el
  `bun run lint` global.
- Erratas de las notas ya manejadas en el contenido: S de la Nota 16 (forma estándar
  por la tabla pág. 9 de la 17), δ/γ unificado en γ, v/V unificado en V, −μ SIEMPRE
  dentro del exponente en Ξ^BE (errata de transcripción), «undistinguishable»
  normalizado en didáctico.
