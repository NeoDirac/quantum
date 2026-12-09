# AUDITORÍA DOCUMENTAL — Lote 2: comparación de las dos versiones y decisión de referencia

**Fecha:** 2026-12-09 (3.ª cuenta · sesión de recuperación y continuidad)
**Resuelve:** la existencia de DOS versiones de las notas del Lote 2 y de DOS versiones de sus transcripciones dentro del repositorio.
**Decisión:** la **versión EXTERNA** (`notes/NOTA_18P.md` … `NOTA_27.md`) junto con las **transcripciones ORIGINALES** (las del commit `7abed21`, con MD5 registrado) quedan establecidas como **PAREJA DE REFERENCIA** documental del Lote 2.

---

## 1. Origen de las dos versiones (reconstrucción con evidencia git)

| | Versión EXTERNA | Versión SUBCARPETA |
|---|---|---|
| Ubicación | `notes/NOTA_18P.md` … `NOTA_27.md` (nivel externo de `notes/`) | `notes/lote_2 _18p-27/NOTA_18P.md` … `NOTA_27.md` |
| Introducida por | commit `7abed21` «lote 2 y pagina» — push manual del usuario a partir del zip del primer agente (`quantum-push-lote2-fase2.zip`, ver `LEEME-PUSH.md`) | commit `c416019` «recuperación de trabajo anterior» — push manual del usuario a partir del zip de la 2.ª cuenta (la sesión que falló al delegar commits en subagentes) |
| Extensión | 1.574 líneas totales (124–188 por nota) | 1.192 líneas totales (98–133 por nota) |
| Transcripción compañera | `transcripts/TRANS-L2-*` versión ORIGINAL: verbatim-literal, **MD5 del PDF registrado en cada archivo** (3.702 líneas) | `transcripts/TRANS-L2-*` versión RE-TRANSCRITA (la que hoy ocupa el árbol): lectura normalizada y anotaciones visuales, **sin MD5** (3.733 líneas) |

Ambas parejas analizan **los mismos 10 PDF originales** (mismos archivos origen citados nota por nota); son dos pasadas independientes de análisis + transcripción del mismo material.

## 2. Comparación con los transcripts (criterio del protocolo §3.2)

El protocolo (README §3.2 y §4) exige: transcripciones con **MD5 único por PDF registrado en cada TRANS**, verificación de persistencia y coherencia con los índices.

**MD5 de los 10 PDF del Lote 2, registrados SOLO en los transcripts ORIGINALES (`7abed21`):**

| Nota | MD5 del PDF origen | Nota | MD5 del PDF origen |
|---|---|---|---|
| 18P | `e5b6c84d8d9dd3b0b8176d0f2a73e80a` | 23 | `8392acc2875665e63fa6c4fec78af2da` |
| 19 | `10acd614fff36cf431904bdd64a452da` | 24 | `3c2d6030b2668f4c825accfe519469af` |
| 20 | `73538005a0dc31182215696dc3f1905c` | 25 | `838a3af96f8a23705ff016a287982a54` |
| 21 | `2f5e6dee0712d2e90e39598de59a7957` | 26 | `b1482abf062536c6bcecccd9a4676202` |
| 22 | `912b4dd073b321a5990a4f664eda1d2b` | 27 | `50f7791ce2c64d046514a86fb4aa164a` |

Los transcripts ACTUALES (los de `c416019`, que hoy están en el árbol) **no registran ningún MD5** — incumplen el protocolo que el propio MASTER_INDEX describe en su fila del Lote 2 («10 MD5 únicos, registrados en cada TRANS»): esa fila del índice describe los transcripts ORIGINALES, no los que hoy ocupan la carpeta.

**Coherencia notas ↔ anexos de erratas:** los análisis EXTERNOS traen un «Anexo — Erratas y deslices de transcripción» que cita los garbles tal como aparecen en la transcripción ORIGINAL (p. ej. NOTA_19 cita «Statistrecal Physics», «om» por «on», «moroatomic», «ilactronic», «triatid», «intraction», «am ideal gas», «dypends om», «contaiming», «energius»). Esos garbles EXISTEN en los transcripts ORIGINALES y están NORMALIZADOS (corregidos) en los actuales: los anexos de erratas de la versión externa solo son verificables contra los originales. La pareja (notas externas + transcripts originales) es la coherente.

## 3. Comparación de contenido de las notas

- Ambas versiones siguen la plantilla §7 (A–F + anexo de erratas) y cubren el mismo contenido de las 10 notas.
- La EXTERNA es sistemáticamente más completa: cita página por página (p. ej. NOTA_18P mapea págs. 1–33 del PDF a pp. 731–763 del McQuarrie sección a sección), transcribe frases literales del profesor entre comillas, encuadra los resultados clave, incluye la sección «Lo que NO contiene» (para no anticipar contenido de otras notas) y verificaciones numéricas (p. ej. Ω^BE(N=1)=3 y Ω^BE(N=2)=14 contra la tabla en NOTA_21).
- La SUBCARPETA es un análisis condensado (98–133 líneas por nota), correcto pero menos granular; contiene algunas observaciones propias valiosas (ver §4).

## 4. Contenido valioso EXCLUSIVO de la versión alternativa (se conserva, no se descarta)

De la versión de subcarpeta y sus transcripts (re-transcripción de la 2.ª cuenta) se conservan y quedan documentados estos aportes que faltan en la referencia:

1. **Anotaciones visuales de la transcripción alternativa** (ausentes en los originales): color de tinta («handwritten notes in blue ink»), marcas circuladas de paginación, subrayados marcados `<u>…</u>`, cabeceras descriptivas por página (p. ej. N19: «[Page 1 of 12 — handwritten notes in blue ink; page number "19" circled at top left; date "20-4-2025" and circled "1" at top right]», N22: «[Top right corner, underlined twice: "B/BR" with a circled mark "(1)"]», «(Circled: 32)»).
2. **Lecturas normalizadas**: la versión alternativa resolvió garbles de lectura (útil como segunda opinión de lectura del manuscrito; p. ej. «Statistrecal»→«Statistical», «om»→«on»).
3. **Observaciones de análisis propias** (p. ej. NOTA_23 subcarpeta: «el índice ∑_i corregido a ∑_k — el profesor revisa su propia grafía en vivo»).
4. **Fecha alternativa de la Nota 19** — ver §5.

Acceso permanente de ambas versiones alternativas (nada se pierde; git conserva todo):
- Transcripts alternativos: `git show c416019:statistical-knowledge/transcripts/TRANS-L2-NXX.md` (también en `aa5a057`).
- Notas de subcarpeta: siguen EN el árbol en `notes/lote_2 _18p-27/` (conservadas como versión complementaria).

## 5. Discrepancia detectada: fecha de la Nota 19

- Versión EXTERNA + transcript ORIGINAL: cabecera «(19) — **30-4-2025** ①».
- Versión SUBCARPETA + transcript ALTERNATIVO: «date "**20-4-2025**" and circled "1" at top right».
- MASTER_INDEX (fila Lote 2) y MASTER_KNOWLEDGE usan **30-4-2025** («la clase de la 21 (26-4-2025) fue ANTERIOR a esta (30-4-2025)»).
- Indicio de patrón: las clases fechadas del curso caen en martes/miércoles (8-4 y 9-4-2025 son martes y miércoles); el 30-4-2025 es miércoles, el 20-4-2025 es domingo — apunta a 30-4, pero **no es concluyente sin el PDF**.

**Resolución pendiente:** verificar contra el PDF original `19 Considerations on Distributions.pdf` cuando se suba a `_raw/lote-2/` (pendiente de subida manual). Hasta entonces, la fecha de referencia sigue siendo 30-4-2025 (la del par de referencia), con la alternativa documentada aquí.

## 6. Decisión y estado resultante

**REFERENCIA DEL LOTE 2** = notas EXTERNAS (`notes/NOTA_18P..27.md`) + transcripts ORIGINALES de `7abed21`. Justificación: (a) cumplimiento del protocolo de MD5; (b) coherencia interna notas↔anexos de erratas↔índices; (c) mayor completitud y trazabilidad página a página; (d) son la pareja que la fila del Lote 2 del MASTER_INDEX describe.

Estado del árbol tras esta auditoría:
- `notes/NOTA_18P..27.md` — REFERENCIA (sin cambios).
- `notes/lote_2 _18p-27/` — versión alternativa CONSERVADA (complementaria; minar sus observaciones únicas, no borrar).
- `transcripts/TRANS-L2-*` — a restaurar a la versión ORIGINAL de `7abed21` (ver `APLICAR-AUDITORIA.bat`, paso A — un `git checkout 7abed21 -- statistical-knowledge/transcripts/` + commit). Hasta ejecutarlo, los que están en el árbol son los alternativos sin MD5.
- Índices actualizados en esta misma sesión: NOTES_INDEX (+10 filas del Lote 2 — la pasada perdida con la sesión fallida), MASTER_INDEX (corrección del falso cierre del Lote 3), README, DIDACTIC_ORIENTATION (movida de `topics/` a la raíz, en su versión Lote 2).
