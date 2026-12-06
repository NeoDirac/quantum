# Repositorio de conocimiento — Apuntes de Mecánica Cuántica (proyecto Quantum)

**Ubicación persistente:** `/home/z/my-project/quantum-knowledge/`
**Creado:** 2026-11-23 · **Estado:** Grupo 2 cerrado (2026-12-06) — 17 Lectures analizadas (L26–L47 con huecos 31–33/35/45); esperando posibles grupos 3+ (L31–L33, L35, L45) tras el examen del 7-dic.

## 1. Propósito

Conservar y organizar el análisis académico de los apuntes de las clases del profesor de
Mecánica Cuántica, de forma que:

1. Sobreviva a reinicios del servidor (los archivos son la fuente de verdad, NO la
   memoria de conversación).
2. Permita reconstruir la metodología de enseñanza del profesor.
3. Sirva de fundamento para reestructurar la plataforma Quantum
   (deploy confirmado: quantumneo.vercel.app · repo público:
   https://github.com/neodirac/quantum).
4. Priorice la preparación del examen oral (tres preguntas confirmadas: 3D, hidrógeno,
   partículas idénticas).

## 2. Estructura

```
quantum-knowledge/
├── README.md                  ← este archivo (protocolo)
├── MASTER_INDEX.md            ← estado general: grupos procesados, conteos, historial
├── MASTER_KNOWLEDGE.md         ← síntesis acumulativa de conocimientos
├── LECTURES_INDEX.md          ← todas las Lectures (numeración ORIGINAL del profesor)
├── PROFESSOR_METHODOLOGY.md   ← patrones de enseñanza/resolución detectados
├── GRIFFITHS_MAPPING.md       ← Lectures ↔ capítulos/secciones de Griffiths (1.ª ed.)
├── EXAM_RELEVANCE.md          ← organización por relevancia para el examen
├── lectures/                  ← LECTURE_NN.md (un archivo por clase, template §6)
├── topics/                    ← síntesis por tema (con procedencia de cada Lecture)
└── _raw/                       ← copias de los archivos originales recibidos (no git)
```

## 3. Protocolo por cada grupo de archivos (≤10)

1. Identificar todos los archivos recibidos y copiarlos a `_raw/` (intacto).
2. Comprobar legibilidad de cada uno (formatos: .md/.txt lectura directa; .pdf y .docx
   con herramientas de extracción; imágenes con visión — si el servicio de visión falla,
   se reporta en el informe, NO se inventa contenido).
3. Identificar la numeración original de cada Lecture (SIEMPRE se conserva la del
   profesor; huecos y saltos se anotan, jamás se renumera).
4. Analizar individualmente cada clase con la plantilla del §6.
5. Guardar cada análisis en `lectures/LECTURE_NN.md`.
6. Actualizar: LECTURES_INDEX, MASTER_KNOWLEDGE, topics/*, PROFESSOR_METHODOLOGY,
   GRIFFITHS_MAPPING, EXAM_RELEVANCE.
7. Actualizar MASTER_INDEX (tabla de grupos + historial).
8. Commit git dedicado: `git add quantum-knowledge && git commit -m "knowledge: grupo N"`.
9. Refrescar la copia de seguridad descargable:
   `download/quantum-knowledge-snapshot.zip`.
10. Verificación (§4) e informe breve al usuario (§7 del protocolo del usuario).

Duplicados o numeraciones ambiguas: se reportan y se conservan ambos; NO se elimina
nada sin verificación previa.

## 4. Verificación de persistencia (obligatoria tras cada grupo)

- Relectura de cada archivo escrito (existencia + tamaño esperado, `wc -l`).
- Commit con hash registrado en MASTER_INDEX → `git log --oneline` auditable.
- Snapshot zip refrescado y verificado con `unzip -l`.
- Nunca afirmar "guardado" sin haber releído el archivo en disco.

## 5. Recuperación tras un reinicio (protocolo de arranque)

1. Leer `README.md`, luego `MASTER_INDEX.md`, luego `LECTURES_INDEX.md`.
2. Verificar con `git log --oneline` qué grupos quedaron commiteados.
3. Continuar desde el último estado guardado; NO volver a pedir archivos ya
   procesados; NO sobrescribir análisis anteriores.
4. Los originales siguen en `_raw/` si hay que re-verificar algo.

## 6. Plantilla de `lectures/LECTURE_NN.md`

```markdown
# LECTURE NN — [título detectado]
**Grupo de recepción:** N · **Archivo origen:** nombre.ext · **Analizada:** fecha
**Estado:** completa | parcial (indicar por qué) | ilegible

## A. Identificación
- Número original de Lecture: NN
- Fecha de la clase (si consta):
- Capítulo/tema del curso:
- Sección de Griffiths relacionada (cap. y §, o "sin verificar"):

## B. Objetivo pedagógico
- Punto de partida (problema/concepto del que parte):
- Conocimiento previo que utiliza:
- Qué quiere introducir o demostrar:
- Resultado al que pretende llegar:
- Propósito de los procedimientos matemáticos:

## C. Reconstrucción del desarrollo de la clase
(Orden en que el profesor presenta las ideas; por parte importante:
planteamiento → definiciones → ecuaciones → supuestos → procedimientos →
justificación → resultados → interpretación física. Sin operaciones triviales,
sí todas las derivaciones y argumentos relevantes.)

## D. Comparación con Griffiths
- Cap./sección correspondiente:
- Concepto/problema del libro que explica:
- Diferencias de desarrollo / notación / simplificaciones:
- Contenidos de la clase que NO están así en Griffiths:
- Confianza de la correspondencia: alta | media | sin verificar

## E. Metodología del profesor (aportes de ESTA clase)
- Patrones detectados (con evidencia concreta de esta Lecture):

## F. Importancia para el examen
- P1 (3D) / P2 (hidrógeno) / P3 (partículas idénticas): directa / complementaria / no prioritaria
- Procedimientos que podrían necesitar:
- Señales para las tareas: 4.39–4.53 (tarea 3D) · 5.27/5.29/5.30 (tarea estadística)
```

## 7. Convenciones

- Idioma: español. Matemáticas en LaTeX (`$...$`).
- La numeración de Lectures es SIEMPRE la original del profesor.
- `topics/*.md` integran varias Lectures **citando procedencia** (Lecture NN).
- No inventar: lo no verificable se marca "sin verificar" o "pendiente".
- Referencia bibliográfica: Griffiths, *Introduction to Quantum Mechanics*, 1.ª ed.
  1994 (el solucionario del usuario es de la 2.ª ed.: numeración distinta — mapeo por
  contenido, como ya se documentó para la Tarea 5).
