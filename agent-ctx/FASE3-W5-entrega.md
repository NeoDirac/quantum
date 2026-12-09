# FASE3-W5 — Entrega final de la Fase 3 (Física Estadística web)

**Task ID:** FASE3-W5 · **Agente:** entrega final (main) · **Fecha:** 2026-12-09 (21:40–23:00 UTC)
**Alcance:** commit de QA, verificación de compilación, montaje permanente en puerto 3000, worklog, paquete de entrega (zip + LEEME PowerShell) y bitácora. NO se hizo push (el sandbox no puede).

---

## 1. Commit de QA

- `git add src/` + commit **5d9708e** «fase3: QA de contenido — validación KaTeX integral (26 clases + 4 simulacros), auditoría de fidelidad contra el KB (títulos verbatim, ecuaciones, procedencia) y correcciones puntuales».
- 25 archivos (150 inserciones / 150 eliminaciones): 15 en `src/data/sm-lessons/enrich/` + 10 en `src/data/sm-lessons/notes/` — correcciones KaTeX y de fidelidad heredadas del agente de QA (W4).
- Tras el commit: `git status --short` limpio salvo `agent-ctx/` (sin trackear, como debe ser).

## 2. Verificación de compilación

- Dev servers detenidos con cuidado quirúrgico (kill por PID, sin pkill):
  - Árbol del 3000 (my-project placeholder): 1197 (bun run dev) → 1200 (bash · tee dev.log) → {1202 (node next dev), 1203 (tee)} → 1218 (next-server) → 1252 (postcss).
  - Árbol del 3005 (quantumneo): 9246 (bunx next dev -p 3005) → 9248 (node next dev) → 25119 (next-server) → 25627 (postcss).
  - SIGTERM a los 10 PIDs → verificado con `ss -tlnp`: 3000 y 3005 libres.
- `bun run build` (timeout 480 s): **EXITOSO, exit 0** — «✓ Compiled successfully in 15.5 s», TypeScript ejecutado y sin errores (ignoreBuildErrors ya eliminado), 12/12 páginas estáticas generadas. Rutas: `/` + 9 API (`/api`, attempts, bookmarks, exam, progress, sm2, sm2/cards, study, training). **Sin correcciones necesarias** (0 de 2 intentos usados).

## 3. Montaje permanente en puerto 3000

- `cd /home/z/quantumneo && nohup bun run dev >/dev/null 2>&1 &` (script propio: `next dev -p 3000 | tee dev.log`).
- Nota técnica: el primer arranque con `nohup ... & disown` murió al cerrar la sesión del shell; se relanzó con **setsid** para desasociar la sesión — árbol estable con PPID 1:
  - 30575 (bun run dev, PPID 1) → 30576 (bash · tee dev.log) → {30577 (node next dev), 30578 (tee)} → 30590 (next-server).
- `curl http://localhost:3000` → **200** (estable en múltiples checks).
- `curl http://localhost:81 --max-time 10` → **200** (health check del contenedor vía Caddy).
- El dev server queda corriendo (reemplazo permanente del placeholder my-project).

## 4. Worklog

- Entrada «FASE 3 — Física Estadística web completa (curso de 26 clases + simulador de examen final)» añadida al final de `worklog.md` imitando el formato de las entradas previas (Task ID / Agent / Task / Work Log / Verification / Stage Summary / status / goals / recommendations), en español.
- Corregidos en la propia entrada dos detalles de precisión durante la revisión: los 7 bloques del solucionario son (qué se pide, conocimientos, abordaje, desarrollo, justificación, resultado, interpretación física) y la persistencia del simulador es localStorage (`qm-sm-exam-v1`), no BD (db:push verificado: already in sync).
- Commit **5e76566** «fase3: worklog de la fase» (amendado dos veces antes de zipear; hash final en `git log`).

## 5. Paquete de entrega

- **`LEEME-WEB-FASE3.md`** creado en la raíz del repo: qué es, estado requerido (origin/main ≥ e3aa3ce), CÓMO APLICARLO (PowerShell sin .bat, el método del usuario: git pull → Expand-Archive → git add -A → commit → push → Vercel), qué contiene, verificación local (bun install / bun run dev), nota de build con verificación de tipos ACTIVADA, y la lista de las 5 correcciones puntuales de deuda MQ (apiPost en bookmarks, branches en decision-tree, export duplicado en exercises, cast en store, exclusión de examples/ en tsconfig).
- **Zip:** `/home/z/my-project/download/quantum-web-fase3.zip` con `git diff --name-only e3aa3ce..HEAD` (80 archivos confirmados, rutas relativas al repo) + `agent-ctx/` (7 bitácoras W1–W5) + `LEEME-WEB-FASE3.md`. Verificado con `unzip -l`: sin `.next/` ni `node_modules/` ni `db/`. Conteo exacto en el bloque de resultados.

## 6. Verificación en navegador (agent-browser sobre :3000) — golden path completa

| # | Paso | Resultado |
|---|---|---|
| a | Dashboard | Carga OK; tarjeta SM «Curso activo · 26 clases» presente |
| b | SM → curso | 3 unidades «incorporado» (Lotes 1/2/3), 26 botones «Abrir la clase» (10+10+6), 0 apariciones de «en incorporación» |
| c | Nota 13 (dorada) | 13 secciones h2 (Objetivos, Motivación, El montaje, Desarrollo guiado, Resultados clave, Ejemplos resueltos, Ejercicios propuestos, Preguntas tipo examen, …, Síntesis); 183 fórmulas KaTeX sin `$` crudos; stepper del índice navega y hace scroll (Desarrollo guiado → scrollY 2769) |
| d | Clase nueva (Nota 30) | Abre OK: título, 295 fórmulas KaTeX, todas las secciones |
| e | Simulador completo | Selector: 4 tarjetas «Comenzar» + banner honesto «No predicen el examen real» + historial 0/8 → instrucciones (6 reglas + duración 45/60/90/120/sin límite) → comenzar (reloj 89:58, navegación P1–P4, contador 0/14) → respuesta escrita en P1(a) → P2 (contador 1/14, respuesta persistida) → «Entregar» con alertdialog honesto (13 sin responder) → review: 1/14 respondidos, 0/20 sin calificar, «Solución guiada — 7 bloques» revelada (QUÉ SE PIDE / QUÉ CONOCIMIENTOS HACEN FALTA / CÓMO ABORDARLO / DESARROLLO / JUSTIFICACIÓN / RESULTADO / INTERPRETACIÓN FÍSICA) con 219 fórmulas KaTeX → vuelta al selector: historial «1 de un máximo de 8» con fecha, duración y literales |
| f | MQ intacta | Concepto «Separación de variables» abre con sus 5 capas; «Examen · simulacro escrito» v1 abre igual («Tres preguntas, literales encadenados», Versión 1, modo examen, 43 fórmulas KaTeX) |
| g | Móvil 390px | Curso SM: scrollWidth 390 = clientWidth (0 overflow horizontal); clase Nota 15: idem, 249 fórmulas KaTeX |
| h | Footer | Página corta (dashboard, viewport alto): footer pegado al fondo (bottom 2400 = viewport) · Página larga (Nota 15): footer al fondo del documento (bottom = scrollHeight 19192, sin hueco). Nota: la primera medición señaló un hueco de 138 px, que resultó ser un artefacto de medir el `<footer>` semántico de «Procedencia» del contenido en vez del footer de página; verificado con el selector correcto |
| i | Consola | **0 errores, 0 advertencias** en todo el recorrido (solo mensajes dev estándar: React DevTools info, HMR, Fast Refresh) |

Screenshots de registro: `qa-fase3-entrega-footer-movil.png`, `qa-fase3-simulador-selector.png`.

## Resultado del zip (verificación final)

- Path absoluto: `/home/z/my-project/download/quantum-web-fase3.zip` (764 KB comprimido · 2.4 MB descomprimido).
- **85 archivos**, todos con ruta relativa a la raíz del repo:
  - 77 del diff `e3aa3ce..HEAD` que existen en disco (src/…, next.config.ts, tsconfig.json, worklog.md). Los otros 3 del diff son **borrados** de la Fase 2 (`src/data/sm-topics/index.ts`, `types.ts`, `src/components/sm-topics-view.tsx`) que un zip no puede transportar — el LEEME instruye su borrado con `Remove-Item` antes del commit.
  - 7 bitácoras de `agent-ctx/` (W1–W5) + `LEEME-WEB-FASE3.md`.
- Verificado con `unzip -l`: sin `.next/`, sin `node_modules/`, sin `db/`, sin zips anidados.

## Pendientes / limitaciones

- Este sandbox no puede hacer `git push`: el usuario aplica el zip con el LEEME y pushea él.
- Casos límite de procedencia documentados sin fix (defendibles, ver FASE3-W4-QA.md): atribución ej18-2 y ex26-2; hueco consciente del N! en la clase 15 (marcado como paradoja pendiente).
- Los commits de QA (5d9708e) y worklog (5e76566) NO están en origin/main: viajan en el zip.
