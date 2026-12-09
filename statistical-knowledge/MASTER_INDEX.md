# ÍNDICE MAESTRO — estado del análisis (Física Estadística)

**Última actualización:** 2026-12-09 (cierre del Lote 1) · **Lotes procesados:** 1 · **Notas analizadas:** 10 (13, 13p, 13pp, 14, 14p, 15, 16, 17, 18, 18a) · **Temas identificados:** 4 bloques temáticos (microestados/entropía; conceptos estadísticos/herramientas; ensembles; estadísticas cuánticas) · **Archivos originales en `_raw/lote-1/`:** 10 (109 págs.)

## Tabla de lotes

| Lote | Fecha | Archivos recibidos | Notas nuevas | Duplicados/ilegibles | Commit | Verificación |
|---|---|---|---|---|---|---|
| 1 | 2026-12-09 | 10 PDF (109 págs. imagen, escaneos RICOH + 1 print-to-PDF) | 13, 13p, 13pp, 14, 14p, 15, 16, 17, 18, 18a | 0 duplicados; 0 ilegibles; 18 págs. fallaron por 429 del servicio VLM en el pipeline inicial y fueron **reparadas al 100%** en pasada de reparación (0 errores finales) | **0f558b8** (lote) + **d12cf83** (untrack _work) | relectura `wc -l` de 32 archivos del conocimiento ✓ · snapshot zip 15.5 MB (43 entradas: 30 .md + 10 PDF originales) verificado con `unzip -l` ✓ |

## Historial de actualizaciones

- 2026-12-09 · **INIT** — estructura creada, protocolo listo (README §0–§8, plantilla de `notes/NOTA_NN.md`). FASE 1 ABIERTA.
- 2026-12-09 · **LOTE 1 CERRADO** — 10 documentos (Notas 13–18 con sub-designaciones p/pp/a):
  1. **Pipeline:** pdftoppm 100 dpi → z-ai vision glm-5.3-flash (2 workers, backoff 429 hasta 60s, checkpoint por página). 109/109 páginas transcritas (91 directas + 18 reparadas en 2.ª pasada con pausa anti-429 de 4s y backoff hasta 120s).
  2. **Las 10 notas analizadas** con la plantilla §7 del README (A–F + anexo de erratas de transcripción cuando aplica).
  3. **Hallazgos mayores:** (a) el bloque 13→15 ES UNA CADENA (la Nota 13 termina escribiendo el título de la 15); (b) el algoritmo central del curso = maximización con multiplicadores (4 apariciones: 14→16→17→18); (c) el profesor entrega material de libro: McQuarrie Problem 1-24 (13p), ch. 1 (14p), **ch. 17 COMPLETO como 18a**, Greiner ch. 5 (15), Reif ch. 1 (14p); (d) sistema de numeración con sub-designaciones (13p=13', 13pp=13", 14p=14', 18a) = notas-herramienta/material anexo ligadas a la base — conservado rigurosamente; (e) 4 huecos conscientes detectados y NO inventados: notas 1–12 no recibidas, el N! de Gibbs ausente en la S de la Nota 15, las distribuciones ⟨n_k⟩ sin derivar, Stirling usada sin demostrar.
  4. Actualizados: NOTES_INDEX, MASTER_KNOWLEDGE, PROFESSOR_METHODOLOGY, DIDACTIC_ORIENTATION, topics/ (4 archivos nuevos).
  5. Erratas de transcripción detectadas y marcadas en cada análisis (h/ħ en 13p — resuelto a favor de h por McQuarrie 17.3; «Groiner»≈Greiner; el −μ de Ξ^BE; la S canónica de la pág. 7 de la 16 — resuelta por la tabla de la 17 pág. 9).

## Próxima acción

- **Esperar el Lote 2 (~10 PDF)** del usuario. Al llegar: mismo protocolo README §3 (copia a `_raw/lote-2/`, legibilidad, numeración original, análisis §7, índices, commit, snapshot, verificación, informe).
- Preguntas abiertas para lotes futuros (NO formular todavía): ¿existen las Notas 1–12? ¿viene la derivación de las distribuciones ⟨n_k⟩ y el N! de Gibbs? ¿más capítulos del McQuarrie?
- La Fase 1 NO finaliza hasta confirmación expresa del usuario; entonces: inventario general del curso + comprobación de persistencia.

## Reglas de mantenimiento

1. Este archivo se actualiza SIEMPRE al cerrar cada lote (estado auditable).
2. Nunca borrar filas de la tabla de lotes; corregir en su caso con nota.
3. Tras reinicio del servidor: arrancar por README §5 → este archivo → NOTES_INDEX.
