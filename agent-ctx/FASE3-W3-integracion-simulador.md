# FASE3-W3 — Integración final: simulador de examen final de Física Estadística

Tarea: FASE3-W3 · Integración final: registro de enrichments, Simulador de Examen Final
(vista completa), cableado de navegación, reparación de deuda técnica de MQ y commits.
Fecha: 9 dic (sesión de integración). Repo: /home/z/quantumneo. Base: c04b595.

## 1. Commits de contenido (Parte 1)

- `19079a5` — fase3: contenido completo de las 26 clases (notas 18p-32 + enriquecimientos
  de todas): 41 archivos (16 notas modificadas + 26 enrich nuevos).
- `4e58634` — fase3: banco del simulador de examen final (4 simulacros con solucionario):
  sim-1..sim-4.ts (3475 líneas).
- La Parte 1 pedía «en 2 commits»: el comando de ejemplo era uno solo, así que se partió en
  2 commits temáticos (clases / banco del simulador) para cuadrar con la numeración de los
  «commit 3» y «commit 4» de la Parte 7. `git status` de notes/ y enrich/ quedó limpio.
- agent-ctx/ NO se incluyó.

## 2. Registro de los 26 enrichments (Parte 2) — CRÍTICO

- `src/data/sm-lessons/index.ts`: importados los 26 `ENRICH_*` y registrados TODOS en el mapa
  `ENRICHMENTS` con las claves exactas de las lecciones base: sm-13, sm-13p, sm-13pp, sm-14,
  sm-14p, sm-15, sm-16, sm-17, sm-18, sm-18a, sm-18p, sm-19…sm-30, sm-30p, sm-31, sm-32.
- Verificación con script efímero (`/tmp/verify-sm-lessons.ts`, ejecutado con bun):
  - `SM_LESSONS`: 26 clases.
  - Enrichments registrados presentes en SM_LESSONS: **26/26**.
  - Clases con objectives+examples+exercises+synthesis NO vacíos: **26/26**
    (objetivos 5–6 · ejemplos 3 · ejercicios 4 · síntesis 5–6 · aplicaciones 3–5).
  - Stubs (setup/hints vacíos): **0** (min setup=6, min hints=7) → los badges
    «en incorporación» del curso desaparecen solos.

## 3. Índice del simulador (Parte 3)

- Nuevo `src/data/sm-exam/index.ts`: `SM_MOCK_EXAMS` (SIM_1..SIM_4), `getSmMockExam(id)`,
  `countSmLiterals(exam)`, `smLiteralKey(examId, problemId, literalId)` → `'sim-1:p2:b'`,
  re-export de tipos + `SM_SOLUTION_BLOCK_META`, y `SM_EXAM_DIFFICULTY` (etiqueta de
  dificultad por tarjeta). Cabecera con el descargo honesto (no predicen el examen real;
  construidos a partir del estilo y contenidos de EVAL_STYLE, HW4/HW5, midterm y study sets).

## 4. Vista del simulador (Parte 4)

- Nuevo `src/lib/sm-exam-progress.ts` (patrón mock-exam-progress: localStorage
  `'qm-sm-exam-v1'` + useSyncExternalStore SSR-safe + storage cross-tab):
  - `ongoing` (un intento en curso: answers por clave de literal, startedAt, durationMin),
  - `finished` (máx. 10: fechas, duración efectiva, selfScores por problema, answers),
  - `openReviewExamId` + `review` (revealed/solved por literal).
  - API: start/set/bulk set/submit/abandon/closeReview/setSelfScore/reveal/toggleSolved.
- Nuevo `src/components/sm/sm-exam.tsx` (~1100 líneas), `SmExamView` con 4 fases:
  - **select**: cabecera «Simulador de Examen Final — Física Estadística» + banner honesto
    (no predicen; estilo del profesor: 4×5 pts, ~60% «demuestre que») + grid de 4 tarjetas
    (label, subtitle, scope, focus, nº problemas/literales, minutos, dificultad) + historial
    (últimos 8: simulacro, fecha, duración, autocalificación X/20, literales respondidos).
    Botón «Comenzar» / «Reanudar revisión» (+ secundario «Comenzar de nuevo» si hay revisión abierta).
  - **instructions**: instrucciones[] con BookMarkdown, chips de temporizador
    45/60/90/120/sin límite (default = suggestedMinutes = 90), «Comenzar examen».
  - **running**: barra sticky con cuenta regresiva mm:ss (reloj de pared startedAt+duración,
    setInterval 1 s, auto-entrega con toast al llegar a 0; sin límite → cronómetro ascendente),
    tabs P1–P4 (estado respondido = textarea no vacío), contador N/M literales, «Entregar» con
    AlertDialog (avisa cuántos quedan) y «Descartar intento» (destructivo, con confirmación —
    añadido para no dejar al usuario atrapado en un intento accidental; desviación reportada).
    Un problema a la vez (prev/next + tabs), enunciado BookMarkdown, chips de puntos/minutos,
    literales (a)(b)(c) con prompt y textarea autoguardada con debounce 600 ms + flush al
    desmontar. SIN soluciones/pistas/expected visibles durante el intento.
  - **review**: por problema: enunciado plegado, tu respuesta (textarea readonly), «Respuesta
    esperada» (KaTeX, caja emerald), checklist de criterios (checkboxes informativos),
    solucionario tras «Mostrar solución» con los 7 bloques etiquetados con
    SM_SOLUTION_BLOCK_META (development = BookMarkdown completo; result = caja emerald con
    \boxed), «Marcar como resuelto por mi cuenta» (persistido), chips de enlaces → sm-lesson,
    y errores comunes del problema tras revelar. Autocalificación 0–5 (pasos de 0.5) por
    Select + total X/20 con resumen por tema y enlaces de repaso de los problemas no resueltos.
  - Máquina de fases DERIVADA (userPhase + progreso persistido; sin setState en efectos,
    requisito de React Compiler/eslint): entrada → running si hay intento en curso (sobrevive
    recargas: respuestas + reloj de pared), selector si no; la revisión abierta se ofrece como
    «Reanudar revisión».
- `recordView` con tipo nuevo `'sm-exam'` (añadido al union de recently-viewed.ts y manejado
  en recently-viewed-list.tsx con icono Timer).

## 5. Cableado de navegación (Parte 5)

- `src/lib/store.ts`: `{ name: 'sm-exam' }` en el union `View`.
- `src/data/subjects.ts`: subjectOfView('sm-exam') → 'mecanica-estadistica'; lotes 2 y 3 →
  `status: 'developed'` con `entry: 'sm-course'`; descripción de la asignatura actualizada
  (curso completo: 26 notas en 3 lotes + simulador).
- `src/app/page.tsx`: import + case `'sm-exam'` → `<SmExamView />`.
- `src/components/sidebar.tsx`: «Simulador de examen» (Timer) en la sección SM, activo con
  view.name === 'sm-exam'.
- `src/components/subject-stats-home.tsx`: banner «Curso completo — 26 notas en 3 lotes»,
  sección retitulada «Qué hay en esta área», tarjeta destacada «Simulador de Examen Final»
  (CTA → sm-exam) junto al registro de unidades (todo «incorporado» ahora).
- `src/components/dashboard.tsx`: tarjeta SM → badge «Curso activo · 26 clases», chips
  (26 clases · 3 lotes / Simulador de examen final / Prof. Ludeña), CTA «Entrar a las clases
  del curso» → sm-course. Tarjetas de MQ intactas.
- `src/components/search-palette.tsx`: grupo nuevo «Simulador de examen final · Física
  Estadística (4 simulacros)» con los 4 sims (onSelect → sm-exam).
- Extra (fuera de lista del commit 3, reportado como desviación): `src/components/sm/sm-course.tsx`
  — el párrafo introductorio decía que los Lotes 2–3 «se incorporan por olas (marcados en
  incorporación)»; actualizado a curso completo (los badges ya no existen porque no hay stubs).

## 6. Deuda técnica de MQ (Parte 6) — sin cambios de comportamiento

| Fix | Antes | Después |
|---|---|---|
| bookmarks-view.tsx:7 | `apiPost` sin importar (error TS2304 + bug runtime real en el botón de borrar) | `apiGet, apiPost, getOrCreateStudentId` desde '@/lib/student' |
| decision-tree.ts | 13 nodos terminales sin `branches` (13 × TS2741) | `branches: []` en los 13 (el view nunca los itera: guarda `n.terminal`); tipos intactos |
| exercises.ts | doble export de `EXERCISES` (TS2323/TS2484) | interno renombrado a `PHASE1_EXERCISES`; el alias público `export { ALL_EXERCISES as EXERCISES }` se conserva → los 13 importadores reciben el conjunto completo (comentario original: «components importing { EXERCISES } get the full set») |
| store.ts:84 | `as Storage` (TS2352) | `as unknown as Storage` |
| tsconfig.json | examples/ dentro de la compilación (2 × TS2307 socket.io) | `"exclude": ["node_modules", "examples"]` (src/ sigue incluido) |
| next.config.ts | `typescript.ignoreBuildErrors: true` | **eliminado** (tsc 0 errores) |

- `bun run db:push`: OK («already in sync»; el DB de .env apunta a /home/z/my-project/db/custom.db).
  Antes del push `/api/study` devolvía 500 («table main.Student does not exist», visible en el
  log del dev server); después → 200 (verificado con curl y en el recorrido del navegador).

## 7. Verificación (Parte 7)

- `bunx tsc --noEmit` → **0 errores** en todo el proyecto (antes: 22 errores en 6 archivos).
- `npx eslint .` → **0 errores, 0 warnings** (exigió reestructurar sm-exam.tsx: máquina de
  fases derivada y ref actualizado en efecto, no en render).
- Dev server 3005 corriendo (nohup, log /tmp/qn-dev.log); GET / → 200; endpoints API → 200.

### agent-browser (http://localhost:3005), golden path completa

- **a. Dashboard**: carga sin errores de consola; tarjeta SM actualizada («Curso activo ·
  26 clases», CTA «Entrar a las clases del curso» → sm-course).
- **b. Curso SM**: 26 clases (Nota 13…32 con variantes), 3 lotes con sus regiones, unidades
  «incorporado», 0 badges «en incorporación».
- **c. Nota 13**: 5 objetivos · 3 ejemplos · 4 ejercicios · KaTeX (183 nodos, 0 errores) ·
  stepper de derivación (9 pasos) revela paso a paso.
- **d. Nota 27** (409 KaTeX, 0 err) y **Nota 22** (348 KaTeX, 0 err): todas las secciones
  (objetivos…síntesis) renderizan.
- **e. Simulador completo**: select (4 tarjetas + banner honesto + historial vacío) →
  instrucciones (chips 45/60/90/120/sin límite; 90 activo por defecto) → comenzar → running:
  reloj 89:58…, tabs P1–P4 con estado respondido, contador 2/14 → escribir 2 literales →
  navegar P2/P3 → volver a P1 (respuestas intactas) → **recarga durante el intento**: al
  volver al simulador se reanuda running con las 2 respuestas y el reloj de pared (88:55) →
  entregar (AlertDialog avisa «12 literales sin responder») → review: respuesta esperada +
  checklist + «Mostrar solución» con los 7 bloques (QUÉ SE PIDE…INTERPRETACIÓN FÍSICA, KaTeX
  219 nodos, 0 err) → «Marcar como resuelto por mi cuenta» → autocalificar P1 → total 2.5/20 →
  «Volver al selector» → historial con el intento (fecha, 1.2 min límite 90, 2.5/20, 2/14
  respondidos). Flujo «Reanudar revisión»: entregar sim-2, salir por el sidebar, volver →
  tarjeta muestra «Reanudar revisión» + «Comenzar de nuevo» → reanudar entra a la revisión.
  Descarte de intento con confirmación → vuelve al selector sin historial.
- **f. MQ sigue funcionando**: concepto «Separación de variables» ✓, problema 2.1 del libro
  (24 KaTeX, 0 err) ✓, simulacro escrito v1/2/3 (exam-prep) ✓, árbol de decisión (grafo +
  navegación hasta nodo terminal «Acción final») ✓ tras el fix de branches.
- **g. Móvil 390×844**: simulador (select/instructions/running) sin overflow horizontal
  (scrollWidth 390 = clientWidth 390) y usable vía drawer; curso y clase (Nota 24, 256 KaTeX)
  sin overflow. Capturas: /tmp/movil-running.png, /tmp/movil-lesson.png.
- **h. Consola**: 0 errores de página en TODO el recorrido. 0 warnings en recargas limpias de
  cada vista (dashboard, curso, notas 13/22/24/27, simulador completo, MQ). Nota: durante la
  sesión interactiva apareció UNA VEZ un bloque de 20 warnings de KaTeX strict-mode
  («LaTeX-incompatible input… — « » ó í á é ú») acumulado en el buffer; al re-probar cada vista
  limpia NO se reproducen (probable artefacto de los Fast-Refresh de las ediciones en caliente).
  Mensajes restantes solo informativos de dev (React DevTools, HMR, Fast Refresh).

## 8. Commits finales (Parte 7.4)

- Commit 3 (integración): sm-lessons/index.ts, sm-exam/index.ts, sm-exam-progress.ts,
  sm-exam.tsx, store.ts, subjects.ts, page.tsx, sidebar.tsx, subject-stats-home.tsx,
  dashboard.tsx, search-palette.tsx + sm-course.tsx (texto del banner, desviación) +
  recently-viewed.ts + recently-viewed-list.tsx (soporte del tipo 'sm-exam' para recordView,
  desviación) — «fase3: simulador de examen final de Física Estadística …».
- Commit 4 (deuda MQ): bookmarks-view.tsx, decision-tree.ts, exercises.ts, store.ts,
  tsconfig.json, next.config.ts — «fase3: limpieza de deuda técnica …».
- NUNCA push.

## 9. Desviaciones del spec

1. Parte 1 «en 2 commits»: dividido el comando único de ejemplo en 2 commits temáticos
   (razonado en §1) para que los «commit 3/4» de la Parte 7 cuadren.
2. Barra 'running': añadido un botón secundario «Descartar el intento» (con AlertDialog) —
   sin él, un intento empezado por error no tiene salida sin entregar y ensuciar el historial.
3. select: si hay revisión abierta se muestran «Reanudar revisión» (principal, como pide el
   spec) y un secundario «Comenzar de nuevo».
4. Historial: columna «literales respondidos» (answeredKeys) en vez de «resueltos» — lo que
   se registra al entregar son respuestas escritas; lo «resuelto por mi cuenta» es estado de
   revisión por literal y no corresponde 1:1 a un intento del historial.
5. Commit 3 añade 3 archivos fuera de la lista (sm-course.tsx por el texto «en incorporación»
   ya inexistente; recently-viewed.ts + recently-viewed-list.tsx para dar de alta el tipo
   'sm-exam' que exige el propio spec de recordView). El checklist de criterios de la revisión
   es estado local (spec: «checkboxes informativos»).
6. checklist de criterios + enunciado plegado en <details>: decisiones de UI no especificadas.

## 10. Pendientes / notas para la siguiente sesión

- Los 20 warnings KaTeX de la sesión interactiva no se reproducen; si reaparecen, buscar
  segmentos `$…$` con «», — o vocales acentuadas dentro de math (candidatos en sim-2.ts, ya
  que rg encuentra patrones así en el fuente, aunque al renderizar no llegan a dispararse).
- El DB de .env de quantumneo apunta a /home/z/my-project/db/custom.db (compartida con el
  sandbox); db/custom.db del repo no se usa.
- Sin más pendientes: fase cerrada.
