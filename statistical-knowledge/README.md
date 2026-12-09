# Repositorio de conocimiento — Apuntes de Física Estadística (proyecto QuantumNeo)

**Ubicación persistente:** `/home/z/my-project/statistical-knowledge/` (= «Statistical Knowledge»)
**Creado:** 2026-12-09 · **Actualizado:** 2026-12-09 · **Estado:** FASE 1 — **Lotes 1–3 cerrados** (26 notas: 13–18a, 18p–27, 28–32 · 272 págs.) + **LOTE FINAL CERRADO** (material de evaluación: syllabus firmado ECFN-1008, midterm real sem2-2025, HW4/HW5 actuales, 3 sets de práctica — 9 documentos, 89 págs., categoría nueva `assessments/` con síntesis de estilo de evaluación `EVAL_STYLE.md`) · **Todos los push aplicados por el usuario y verificados** (Lote 3: `origin/main` @ `12d27f3`, MD5 íntegros; 36 PDFs en `_raw/lote-{1,2,3,final}`) · Última nota recibida: **32 (27-5-2025)** — pendiente confirmar si hay material posterior · Auditoría de las dos versiones del Lote 2: `LOTE2_AUDIT.md` (referencia = versión externa + transcripts originales con MD5) · Fase 2 (web) con base documental COMPLETA Lotes 1–3 + evaluación (ver `AUDITORIA-WEB-FASE2.md` + MASTER_INDEX «Próxima acción»)

## 0. Las dos fases (contrato con el usuario)

- **FASE 1 — ACTIVA (este repositorio):** recepción, análisis y consolidación del
  conocimiento por lotes de ~10 PDF. Se ANALIZA y se ALMACENA.
- **FASE 2 — ACTIVADA (2026-12-09, autorización expresa del usuario):** desarrollo didáctico e
  implementación en la sección de Mecánica Estadística de QuantumNeo, usando este
  repositorio como única fuente. El usuario autorizó arrancarla EN PARALELO con el
  contenido ya analizado del Lote 1, sin esperar al cierre de los lotes restantes; el
  contenido de los lotes posteriores se irá incorporando a la web conforme se analice.
- **Restricciones de Fase 1 (obligatorias):**
  1. No modificar la página web ni implementar contenido de Física Estadística.
     *(Excepción activada el 2026-12-09: el usuario autorizó expresamente arrancar la
     Fase 2 en paralelo con el contenido del Lote 1 ya analizado.)*
  2. No reutilizar apuntes de Mecánica Cuántica como material de esta asignatura.
  3. No inventar documentos ni temas no proporcionados.
  4. No finalizar el análisis del curso hasta recibir TODOS los lotes.
- **Fin de Fase 1:** solo con confirmación expresa del usuario → presentar inventario
  general del curso (todas las notas: números, títulos, subtemas, relaciones entre ellas)
  y comprobar que todo quedó almacenado aquí.

## 1. Propósito

Conservar y organizar el análisis académico de los apuntes de Física Estadística del
profesor (Prof. Eduardo Ludeña, según la capa de asignaturas de la plataforma), de forma
que:

1. Sobreviva a reinicios del servidor (los archivos son la fuente de verdad, NO la
   memoria de conversación).
2. Permita reconstruir la metodología de enseñanza del profesor.
3. Sirva de fundamento para la Fase 2 (implementación didáctica en QuantumNeo:
   quantumneo.vercel.app · repo https://github.com/neodirac/quantum).
4. Registre la **orientación didáctica** necesaria para convertir los apuntes en
   material de aprendizaje autónomo (ver `DIDACTIC_ORIENTATION.md`).

## 2. Estructura

```
statistical-knowledge/
├── README.md                  ← este archivo (protocolo)
├── MASTER_INDEX.md            ← estado general: lotes procesados, conteos, historial
├── MASTER_KNOWLEDGE.md         ← síntesis acumulativa de conocimientos
├── NOTES_INDEX.md             ← todas las Notas (numeración ORIGINAL del profesor)
├── PROFESSOR_METHODOLOGY.md   ← patrones de enseñanza/resolución detectados
├── DIDACTIC_ORIENTATION.md    ← registro de la orientación didáctica para la Fase 2
├── LOTE2_AUDIT.md             ← auditoría de las dos versiones del Lote 2 + decisión de referencia
├── LOTE3_PROGRESO.md          ← log de progreso de la sesión del Lote 3 (bitácora anti-amnesia)
├── LOTEFINAL_PROGRESO.md      ← log de progreso de la sesión del Lote Final (bitácora anti-amnesia)
├── notes/                      ← NOTA_NN.md (un archivo por nota, plantilla §7)
│   └── lote_2 _18p-27/         ← versión alternativa del Lote 2 (complementaria; ver LOTE2_AUDIT.md)
├── assessments/                ← LOTE FINAL: análisis del material de EVALUACIÓN (EVAL_* por documento + EVAL_STYLE.md = síntesis del estilo del profesor)
├── topics/                     ← síntesis por tema (con procedencia de cada Nota)
├── transcripts/                ← transcripciones VLM página a página (TRANS-LX-NXX.md notas · TRANS-LF-* evaluación)
└── _raw/                       ← copias de los archivos originales recibidos (lote-1/10 · lote-2/10 · lote-3/6 · lote-final/9)
```

> **Nota de estado (2026-12-09):** los originales del Lote 1 quedaron subidos al repo en
> una ruta anidada accidental `statistical-knowledge/statistical-knowledge/_raw/lote-1/`
> (accidente de descompresión del snapshot). La normalización a `_raw/lote-1/` requiere
> un `git mv` local (el plugin de GitHub solo escribe archivos de texto, no binarios).
> Mientras tanto, ese anidamiento NO afecta a nada: la referencia a los originales es
> esa ruta y está registrada en `MASTER_INDEX.md`. El `.gitignore` de `_raw/` ya permite
> el seguimiento de `lote-*/` para los próximos lotes.
>
> **Nota de recuperación (2026-12-09, 3.ª cuenta):** el Lote 2 llegó a tener DOS versiones
> en el repo (notas y transcripts). La versión de referencia quedó decidida y documentada
> en `LOTE2_AUDIT.md` (notas externas + transcripts originales con MD5 de `7abed21`); los
> transcripts de referencia se restauran con `APLICAR-AUDITORIA.bat` (paso A). Las notas
> de la subcarpeta `lote_2 _18p-27/` se conservan como versión complementaria.

## 3. Protocolo por cada lote de archivos (~10 PDF)

1. Identificar todos los archivos recibidos y copiarlos intactos a `_raw/lote-N/`.
2. Comprobar legibilidad de cada uno (extracción de PDF; imágenes con visión — si el
   servicio falla, se reporta en el informe, NO se inventa contenido).
3. Identificar la numeración original de cada Nota y TODOS los temas que contiene
   (una nota puede contener varios temas: p. ej. **Nota 14** → *Mathematical Tools for
   Distribution* + *Some Statistical Concepts*). SIEMPRE se conserva la numeración y los
   títulos del profesor; huecos y saltos se anotan, jamás se renumera ni se reagrupa en
   capítulos inventados.
4. Analizar individualmente cada nota con la plantilla del §7 (comprender qué pretende
   enseñar el profesor, no transcribir literal).
5. Guardar cada análisis en `notes/NOTA_NN.md`.
5b. Conservar la transcripción VLM página a página en `transcripts/TRANS-LX-NXX.md`
    (materia prima re-verificable sin re-ejecutar el VLM).
6. Actualizar: NOTES_INDEX, MASTER_KNOWLEDGE, topics/*, PROFESSOR_METHODOLOGY,
   DIDACTIC_ORIENTATION.
7. Actualizar MASTER_INDEX (tabla de lotes + historial).
8. Commit git dedicado: `git add statistical-knowledge && git commit -m "knowledge: lote N"`.
9. Refrescar la copia de seguridad descargable:
   `download/statistical-knowledge-snapshot.zip` (todos los .md + originales).
10. Verificación (§4) e informe breve al usuario: qué documentos se procesaron, qué
    temas se identificaron, relaciones entre documentos, duplicaciones/continuaciones/
    inconsistencias detectadas.

Duplicados o numeraciones ambiguas: se reportan y se conservan ambos; NO se elimina
nada sin verificación previa.

## 4. Verificación de persistencia (obligatoria tras cada lote)

- Relectura de cada archivo escrito (existencia + tamaño esperado, `wc -l`).
- Commit con hash registrado en MASTER_INDEX → `git log --oneline` auditable.
- Snapshot zip refrescado y verificado con `unzip -l`.
- Nunca afirmar "guardado" sin haber releído el archivo en disco.

## 5. Recuperación tras un reinicio (protocolo de arranque)

1. Leer `README.md`, luego `MASTER_INDEX.md`, luego `NOTES_INDEX.md`.
2. Verificar con `git log --oneline` qué lotes quedaron commiteados.
3. Continuar desde el último estado guardado; NO volver a pedir archivos ya
   procesados; NO sobrescribir análisis anteriores.
4. Los originales siguen en `_raw/` (o en el snapshot zip) si hay que re-verificar algo.

## 6. Idioma y títulos

- Idioma del análisis: español. Matemáticas en LaTeX (`$...$`).
- **Los títulos originales en inglés SE CONSERVAN** (p. ej. «Nota 15 — Statistical
  Calculation of the Entropy»). Las traducciones al español se incorporan como
  COMPLEMENTO, nunca como sustitución.
- La numeración de Notas es SIEMPRE la original del profesor; una nota puede contener
  varios temas y esa organización interna se respeta rigurosamente.

## 7. Plantilla de `notes/NOTA_NN.md`

```markdown
# NOTA NN — [título(s) original(es) EN] (traducción ES complementaria)
**Lote de recepción:** N · **Archivo origen:** nombre.ext · **Analizada:** fecha
**Estado:** completa | parcial (indicar por qué) | ilegible

## A. Identificación
- Número original de Nota: NN
- Nombre del archivo recibido:
- Títulos/temas que contiene (EN + traducción ES):
- Páginas de referencia / fechas, cuando consten:

## B. Objetivo pedagógico
- Punto de partida (problema/concepto del que parte):
- Conocimiento previo que utiliza:
- Qué quiere introducir o demostrar:
- Resultado al que pretende llegar:
- Propósito de los procedimientos matemáticos:

## C. Reconstrucción del contenido académico
(Por tema y subtema, en el ORDEN del profesor: planteamiento → definiciones y
conceptos fundamentales → ecuaciones relevantes → hipótesis y condiciones de
validez → demostraciones matemáticas → ejemplos y ejercicios → aplicaciones
físicas → interpretación. Sin operaciones triviales, sí todas las derivaciones
y argumentos relevantes. Citar páginas cuando sea posible.)

## D. Relaciones con el resto del curso
- Prerrequisitos que utiliza (Notas anteriores citadas):
- Qué habilita (Notas posteriores):
- Duplicaciones / continuaciones / inconsistencias detectadas:

## E. Metodología del profesor (aportes de ESTA nota)
- Patrones detectados (con evidencia concreta y página de esta Nota):

## F. Orientación didáctica para la Fase 2
- Qué explicaciones adicionales necesitará (marco de las 8 preguntas — ver
  DIDACTIC_ORIENTATION.md): qué se estudia · por qué importa · qué problema
  físico resuelve · fundamentos · desarrollo de ecuaciones · demostraciones ·
  aplicaciones · cómo resolver ejercicios.
- Ejercicios representativos a preparar (enunciado + resolución detallada):
- Conceptos que requerarán desarrollo progresivo adicional:
```

## 8. Reglas de no-invención

- No inventar: lo no verificable se marca "sin verificar" o "pendiente".
- `topics/*.md` integran varias Notas **citando procedencia** (Nota NN).
- El material de `quantum-knowledge/` (Mecánica Cuántica) NO se usa como contenido de
  esta asignatura; a lo sumo como contexto de cruces, claramente marcado.
- Fase 2 solo con instrucción expresa del usuario. *(Concedida el 2026-12-09.)*
