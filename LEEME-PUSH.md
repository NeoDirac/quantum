# Push manual — Lote 2 (conocimiento) + Fase 2 (app)

**Fecha:** 2026-12-09 · **Base:** commit `9417ff7b` (o posterior, el script hace `git pull` primero)

## Qué contiene este paquete

| Bloque | Archivos | Contenido |
|---|---|---|
| **Lote 2 — notas** | `statistical-knowledge/notes/NOTA_18P.md` … `NOTA_27.md` (10) | Análisis plantilla A–F de las 10 notas del Lote 2 (117 páginas) |
| **Lote 2 — transcripciones** | `statistical-knowledge/transcripts/TRANS-L2-N18P.md` … `N27.md` (10) | Transcripción VLM fiel con LaTeX, con MD5 por PDF |
| **Fase 2 — datos** | `src/data/sm-topics/` (5 archivos), `src/lib/sm-progress.ts` | Datos estructurados de las notas del Lote 1 (sm-13 … sm-18a) para la web |
| **Fase 2 — vista** | `src/components/sm-topics-view.tsx` | Vista del curso: lista por lotes, ficha con derivación guiada, pistas graduadas, preguntas de examen |
| **Fase 2 — integración** | `subjects.ts`, `page.tsx`, `sidebar.tsx`, `subject-stats-home.tsx`, `store.ts`, `recently-viewed.ts` | Física Estadística activa en la navegación de quantumneo.vercel.app |

**No incluye** (llegan por pushes del asistente vía plugin): los 4 índices actualizados
(`NOTES_INDEX.md`, `MASTER_INDEX.md`, `MASTER_KNOWLEDGE.md`, `DIDACTIC_ORIENTATION.md`),
el análisis del Lote 3 y sus transcripciones. Así evitamos conflictos entre tu push manual
y los míos.

## Cómo usarlo

1. Descomprime el ZIP en cualquier carpeta.
2. Edita `APLICAR.bat` con el Bloc de notas y ajusta las dos rutas de arriba:
   - `REPO` → tu clon local de `NeoDirac/quantum`
   - `PDFS` → la carpeta de tu PC con los 16 PDF (lote 2: 18p, 19–27 · lote 3: 28, 29, 30, 30p, 31, 32)
3. Doble clic en `APLICAR.bat` (o ejecútalo desde la terminal).

El script hace: `git pull` → copia los archivos → **5 commits de conocimiento** → push →
**3 commits de Fase 2** → push → copia los 16 PDF a `_raw/lote-2` y `_raw/lote-3` → commit →
**fix de la ruta anidada** `_raw/lote-1` → push final.

## Si algo falla

- **Push rechazado** (porque el asistente subió cosas mientras tanto): el script intenta
  automáticamente `git pull --rebase origin main` + `git push`. Los archivos que sube el
  asistente son distintos a los de este paquete, así que el rebase no da conflictos.
- **"no encuentro: \<pdf\>"**: revisa que el nombre del PDF en tu carpeta sea exactamente
  el mismo con el que me lo pasaste (conservo los nombres originales, incluidas las erratas
  del profesor como "Quamtun" o "Idel").
- **Vercel**: tras tu push, el despliegue tarda 1–3 minutos. La sección de Física
  Estadística aparecerá en quantumneo.vercel.app con las notas del Lote 1.

## Commits que creará (en orden)

1. `knowledge: Lote 2 - notas (1/3)` — NOTA_18P, 19, 20, 21
2. `knowledge: Lote 2 - notas (2/3)` — NOTA_22, 23, 24
3. `knowledge: Lote 2 - notas (3/3)` — NOTA_25, 26, 27
4. `knowledge: Lote 2 - transcripciones VLM (10)`
5. `fase 2: datos sm-topics` (types, index, part-a/b/c)
6. `fase 2: vista de las notas + progreso sm`
7. `fase 2: integración`
8. `raw: PDFs originales lotes 2 y 3` (16 PDF, 42 MB)
9. `fix: _raw/lote-1 a su ruta correcta`
