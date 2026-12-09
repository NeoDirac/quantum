# AUDITORÍA WEB — Fase 2 (Mecánica Estadística en la plataforma QuantumNeo)

**Fecha:** 2026-12-09 (3.ª cuenta · sesión de recuperación) · **Alcance:** inspección y diagnóstico de la implementación web actual (`src/`, commit `7abed21` «lote 2 y pagina») — **SIN reimplementación**, por instrucción del usuario (la implementación definitiva del curso viene después del Lote 3 y de recibir las pruebas del profesor).

## 1. Qué existe hoy (verificado)

**Plataforma QuantumNeo desplegada en `quantumneo.vercel.app`** (auto-despliegue por commit desde GitHub; producción = commit `aa5a057`, estado READY, 0 errores de runtime en los últimos 7 días — verificado vía Vercel):

- **Mecánica Cuántica (preexistente, 9 fases):** conceptos, 45+ ejercicios Griffiths Ch. 2, 8 problemas modelo, grafo de conceptos, SM-2 con estadísticas, exámenes con filtro, calendario de estudio, TISE solver, tareas 5–6, capítulos 4–5, simulacros escritos (3 versiones).
- **Mecánica Estadística (Fase 2, la parte a auditar):**
  - `src/data/sm-topics/` — tipos + índice + 3 partes (A/B/C): **10 fichas = las 10 notas del Lote 1** (13, 13p, 13pp, 14, 14p, 15, 16, 17, 18, 18a), 2.260 líneas de datos.
  - `src/components/sm-topics-view.tsx` (1.392 líneas): lista por lotes + ficha con viñeta, montaje, derivación guiada, resultados clave, pistas graduadas con aplicación paso a paso, preguntas de examen, errores comunes.
  - `src/lib/sm-progress.ts` + integración completa (subjects.ts, store, router de page.tsx, sidebar, home de la asignatura).
  - `subjects.ts` declara el Lote 2 como unidad `pending` (correcto: no está implementado).

## 2. Verificación técnica ejecutada (por esta cuenta)

| Prueba | Resultado |
|---|---|
| `tsc --noEmit` sobre el repo | **0 errores en el módulo sm-*** (datos + vista + integración de Física Estadística, limpio). 21 errores/avisos totales, todos en código MQ PREEXISTENTE o plantilla (ver §3.1). |
| Dev server local (puerto 3005) | Compila y renderiza: HTTP 200, «QuantumNeo · Mecánica Cuántica · Mecánica Estadística», sin errores en consola del server. |
| Producción (Vercel) | Despliegue READY en cada commit; **0 runtime errors** en 7 días. |
| Cobertura de contenido | 10/10 notas del Lote 1 con ficha completa; numeración y títulos originales conservados (`nota: 'Nota 13'`, `originalTitle`); trazabilidad declarada a `notes/NOTA_NN.md`. |

**Conclusión técnica: la implementación FUNCIONA.** La percepción de «mal implementado» no se debe a fallos de compilación/ejecución, sino a los problemas de fondo del §3.

## 3. Problemas detectados (a resolver en la reimplementación, no ahora)

### 3.1. Deuda técnica preexistente (MQ, no de la Fase 2 — pero lastran la calidad global)

- `next.config.ts` tiene `typescript.ignoreBuildErrors: true` → **oculta 21 errores reales**: `apiPost` no definido en `bookmarks-view.tsx:65` (bug real de una vista), `branches` faltante en 10 nodos de `decision-tree.ts`, redeclaración de `EXERCISES` en `exercises.ts`, cast dudoso de localStorage en `store.ts:79`, y los 2 imports de socket.io de `examples/` (plantilla). **Recomendación:** activar la verificación y limpiar, o al menos separar en CI.
- Ficheros de datos gigantes monolíticos (patrón historical del repo): `part-c.ts` 845 líneas, `sm-topics-view.tsx` 1.392 líneas en un solo componente. Funcional, pero cada lote nuevo (Lote 2: 10 fichas más; Lote 3: 6) lo agrava.

### 3.2. De la Fase 2 actual (arquitectura didáctica)

1. **Contenido: solo el 50% del material persistido.** La web cubre el Lote 1 (10 notas) pero NO el Lote 2 (18p–27, ya analizado y persistido). Hoy eso es CORRECTO por instrucción del usuario (no ampliar la web hasta consolidar la base) — pero es la principal brecha a cerrar en la implementación definitiva.
2. **Modelo de ficha orientado a «tema» más que a «clase universitaria completa».** El objetivo final del usuario: cada nota → una clase completa (qué se quiso conseguir · qué problema resuelve · cómo se razona · cómo se obtiene · qué significa físicamente · ejercicios resueltos y propuestos con demostraciones). El modelo actual (`SmTopic`: viñeta, setup, derivación, pistas, preguntas) ya tiene buena parte del esqueleto (derivation guiada + pistas con aplicación), pero:
   - los **ejercicios resueltos y propuestos** no son de primera clase (viven dentro de las pistas), y
   - no existe aún el **simulador de examen final** de Física Estadística (con simulacros de 3–4 preguntas y soluciones desarrolladas, según el estilo del profesor — requiere las pruebas que el usuario entregará).
3. **Pedagogía heredada de MQ.** El estándar de ficha se copió del sistema QM (se admite en `DIDACTIC_ORIENTATION.md`, cross-cutting 6). El usuario pidió una metodología didáctica PROPIA para Física Estadística; la decisión de arquitectura definitiva debe tomarse cuando lleguen el Lote 3 y las pruebas (por eso NO se amplió ahora).
4. **La numeración por «lotes» mapea bien** (unidades = lotes de recepción, etiqueta «Lote 1 · Notas 13–18a») — conserva la estructura original del profesor; este patrón SÍ es reutilizable.
5. Detalle menor: `SM_LOTE_LABELS` ya declara la etiqueta del Lote 2 aunque no haya datos — inofensivo.

## 4. Qué se considera REUTILIZABLE (evaluado tras inspección)

- **Tipos de datos** (`types.ts`): buen modelo base (nota/originalTitle/lote/trazabilidad/prerrequisitos). Ampliable con «lección completa + ejercicios» sin romperlo.
- **El contenido del Lote 1 en sí** (parte A/B/C): de alta calidad y fidelidad al análisis (viñetas con fechas de clase, frases del profesor, las erratas marcadas) — representa ~2.200 líneas ya válidas.
- **Integración** (subjects/store/router/sidebar): sólida, añadir lotes = añadir unidades sin rediseñar navegación.
- **El motor de pistas graduadas y derivación guiada** (reutiliza componentes de MQ): probado en producción.
- **Progreso** (`sm-progress.ts`): suficiente para fichas; el futuro simulador de examen necesitará su propio seguimiento.

## 5. Qué replantear en la implementación definitiva (decisión pospuesta a propósito)

1. **Estructura de ficha → clase completa** (las 8 preguntas del marco didáctico + ejercicios resueltos/propuestos de primera clase + demostraciones), validada ANTES de masificar con Lotes 2–3.
2. **División de archivos** por nota o por lote (evitar monolitos de 800–1.400 líneas) y vista descompuesta en secciones.
3. **Simulador de examen final** de Física Estadística: diseño nuevo (3–4 preguntas por simulacro, soluciones desarrolladas, dificultad calibrada con las pruebas reales del profesor — NO copiar preguntas: generar estilo equivalente).
4. **Activar verificación de tipos** y limpiar los 21 errores preexistentes.
5. Decidir si las «pistas» actuales se mantienen como mecánica o se integran en la clase completa.

**Estado: NO se tocó el código web en esta sesión** (solo inspección). La reimplementación se planifica cuando: (a) llegue el Lote 3 y se consolide; (b) lleguen las pruebas/tareas del profesor y se identifique su estilo de evaluación.
