# ÍNDICE MAESTRO — estado del análisis

**Última actualización:** 2026-12-06 (cierre del Grupo 3)
**Grupos procesados:** 3 · **Lectures analizadas:** 18 (L26–L30, L34–L44, L46, L47) · **Grabaciones procesadas:** 21 (251 págs.) · **Archivos originales en `_raw/`:** 23 (10+10+2 PDF, con 2 duplicados byte a byte)

## Tabla de grupos

| Grupo | Fecha | Archivos recibidos | Lectures nuevas | Duplicadas/ilegibles | Commit | Verificación |
|---|---|---|---|---|---|---|
| 1 | 2026-12-06 | 10 PDF (117 págs. imagen) | 26, 27, 28, 29, 30, 34, 36, 37, 38 | L29 con 2 grabaciones (misma clase re-impartida; ambas transcripciones conservadas); 1 página en blanco (L30, reg. 6); huecos L31–33 y L35 no entregados | **2e66308** (grupo) + hash y snapshot registrados en commit propio | relectura `wc -l` de 32 archivos ✓ · hash ✓ · zip 15.7 MB con 32 .md + 10 PDF originales + prompt ✓ |
| 2 | 2026-12-06 | 10 PDF (118 págs. imagen; uno en subcarpeta `folder/31107081/`) | 39, 40, 41, 42, 43, 44, 46, 47 | **16-nov entregado 2 veces: re-export byte a byte idéntico (MD5 de las 18 págs. verificado — 1 sola transcripción, ambas copias en `_raw/`)**; "Lecture 29.1.pdf" = TERCERA grabación de L29 (transcripción TRANS-19 conservada; análisis unificado en LECTURE_29); "Lecture 4 \|" = 41; rec-07 PDF con xref dañado (reconstruido, legible); huecos L31–33, L35, **L45** no entregados | **970025d** (grupo) + hash y snapshot registrados en commit propio | relectura de 17 archivos nuevos (`wc -l` + bytes) ✓ · 49 .md totales (6203 líneas) ✓ · hash ✓ · zip con 49 .md + 20 PDF originales + prompt ✓ |
| 3 | 2026-12-06 | 2 PDF ("Lecture 35_20261105.pdf", 16 págs. + "Lecture 30.pdf", 8 págs.) | 35 | "Lecture 30.pdf" = MD5 `64aac0e8...` idéntico byte a byte al registro 20-oct del Grupo 1 (L30 YA analizada — sin re-proceso, copia conservada en `_raw/grupo-3/`); L35 llena el hueco 29-oct → 9-nov (fecha 5-nov en el nombre); quedan huecos L31–33 y L45 | **ad3725b** (grupo) + hash y snapshot registrados en commit propio | relectura `wc -l`/bytes de TRANS-20 + LECTURE_35 ✓ · 16/16 págs. legibles (mejor nitidez de los 3 grupos) ✓ · 51 .md totales ✓ · zip 35.7 MB (85 entradas: 51 .md + 23 originales + prompt/script) ✓ |

*(cada fila se rellena al cerrar un grupo; la verificación registra relectura +
conteo de líneas + hash del commit + snapshot zip)*

## Historial de actualizaciones

- 2026-11-23 · init — estructura creada, protocolo listo (README §3–§6).
- 2026-12-06 · **GRUPO 1 CERRADO** — 10 registros PDF (12-oct → 12-nov 2026):
  9 Lectures (L26–L38), 10 transcripciones VLM, pipeline pdftoppm 72 dpi →
  z-ai vision (2 workers, backoff 429), masters y topics actualizados.
- 2026-12-06 · **GRUPO 2 CERRADO** — 10 registros PDF (16-nov → 3-dic 2026):
  1. Mismo pipeline (pdftoppm 72 dpi → z-ai vision glm-5.3-flash, 2 workers,
     reintentos; 100 páginas únicas transcritas de las 118 — 18 eran duplicado
     byte a byte).
  2. **8 Lectures nuevas analizadas: 39, 40, 41, 42, 43, 44, 46, 47** + tercera
     grabación de L29 unificada en su análisis. Total: 17 Lectures.
  3. **Hallazgos mayores:** (a) **P3 COMPLETO** — la pregunta 3 del examen
     (partículas idénticas) está cubierta por L41–L44; (b) **review del examen
     en L47 pág. 7: examen lunes 2026-12-07 17:00–19:00 (ext. 20:00), caps. 4+5,
     Assignment 6 = 5.27/5.29/5.30 entregada al final del examen**; (c) los tres
     enunciados de la Assignment 6 IDENTIFICADOS en el libro 1.ª ed. (pp. 217–218)
     y mapeados a las Lectures; (d) TOC real de la 1.ª ed. extraído del PDF y
     estructura §4.4.1/§4.4.2 y §5.1–§5.4 verificada; (e) el profesor proyecta el
     MISMO PDF del libro en clase (pp. 201 y 228 en pantalla).
  4. Actualizados: LECTURES_INDEX, MASTER_KNOWLEDGE, PROFESSOR_METHODOLOGY,
     GRIFFITHS_MAPPING, EXAM_RELEVANCE, los 6 `topics/` y LECTURE_29 (nota de
     la 3.ª grabación).
  5. Erratas de transcripción detectadas y marcadas en cada LECTURE_NN.md §F
     (ninguna afecta el análisis).

- 2026-12-06 · **GRUPO 3 CERRADO** — 2 archivos (1 nuevo + 1 duplicado):
  1. **L35 ANALIZADA COMPLETA** — la clase que faltaba del §4.3: autovalores de
     $L^2$ y $L_z$ por escalera (rung superior/inferior → $\hbar^2\ell(\ell+1)$),
     conteo $N=2\ell$ ⇒ $\ell$ entero/semi-entero, tabla bosones/fermiones y
     conservación de $\langle\vec L\rangle$. Pipeline idéntico (pdftoppm 72 dpi →
     z-ai vision glm-5.3-flash; 16/16 págs. sin reintentos).
  2. "Lecture 30.pdf" confirmado duplicado MD5 del Grupo 1 — L30 ya estaba
     analizada; copia conservada en `_raw/grupo-3/`.
  3. Actualizados: LECTURES_INDEX, MASTER_KNOWLEDGE, PROFESSOR_METHODOLOGY,
     GRIFFITHS_MAPPING, EXAM_RELEVANCE, topics/QUANTUM_3D y SPIN_AND_PAULI;
     notas de continuidad en LECTURE_34/36/37 (donde decían "L35 no entregada").
  4. Erratas marcadas en §C/§F (desliz de coeficientes en págs. 7/9/16;
     "photons"→ℓ=0; "l=N−l" por N=2ℓ) — ninguna afecta los resultados finales.

## Próxima acción

- **El examen es el 2026-12-07 (mañana): uso prioritario de la base = preparación
  P1/P2/P3 + tareas 5.27/5.29/5.30. La nueva L35 aporta la derivación por
  escalera completa (procedimiento evaluable de P1) y el conteo 2ℓ+1.**
- Pendiente de recibir (si existen y el usuario quiere): L31–L33 y L45 (huecos
  restantes). Cualquier Lectures ≥ 48 (post-examen).
- Recordatorio de pausa activa: SIN código de la web hasta que el usuario lo diga
  (el único trabajo realizado ha sido el knowledge base, sin tocar `src/`).

## Reglas de mantenimiento

1. Este archivo se actualiza SIEMPRE al cerrar cada grupo (estado auditable).
2. Nunca borrar filas de la tabla de grupos; corregir en su caso con nota.
3. Tras reinicio del servidor: arrancar por README §5 → este archivo → LECTURES_INDEX.
