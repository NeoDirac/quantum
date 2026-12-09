# FASE 3 (web) — Curso de Física Estadística + Simulador de Examen Final

**Fecha:** 2026-12-09 · **Base requerida:** tu `origin/main` actual (`e3aa3ce` o posterior — el Lote Final ya subido).

## Qué es

La Fase 3 web completa del curso de **Física Estadística** en QuantumNeo:

- **Curso de 26 clases** (3 unidades, numeración original del profesor: notas 13–32), cada una con
  ficha base + enriquecimiento: objetivos, ideas clave, ejemplos desarrollados, ejercicios con
  pistas y soluciones, y síntesis. Títulos verbatim del apunte; procedencia declarada por elemento.
- **Simulador de Examen Final**: 4 simulacros completos con solucionario de 7 bloques por literal
  (qué se pide, conocimientos, abordaje, desarrollo, justificación, resultado, interpretación
  física), temporizador configurable, autocalificación guiada (0–5 por problema, como el
  profesor) e historial de intentos persistente (hasta 10 por simulacro, sobrevive recargas).
- **Buscador SM** (las clases aparecen en la paleta de búsqueda global).

## CÓMO APLICARLO (PowerShell — sin .bat, tu método habitual)

El zip está armado para extraerlo DIRECTO sobre la raíz de tu clon (los archivos ya van en sus
rutas `src/...`):

```powershell
# 1) Abre PowerShell en la carpeta raíz de tu clon de quantum (donde está package.json)
# 2) Asegúrate de estar al día:
git pull
# 3) Aplica el paquete (ajusta la ruta si guardaste el zip en otro sitio):
Expand-Archive -Path "$env:USERPROFILE\Downloads\quantum-web-fase3.zip" -DestinationPath . -Force
# 4) Borra el enfoque provisional de la Fase 2 que este paquete reemplaza (un zip no puede borrar archivos):
Remove-Item -Recurse -Force src\data\sm-topics
Remove-Item -Force src\components\sm-topics-view.tsx
# 5) Revisa los cambios y súbelos (GitHub Desktop o terminal):
git add -A
git commit -m "fase3: curso completo de Física Estadística (26 clases) + simulador de examen final"
git push
# Vercel desplegará automáticamente.
```

**Nota:** el paso 4 es necesario porque un zip no puede borrar archivos: `src/data/sm-topics/`
(el enfoque provisional de la Fase 2) queda reemplazado por `src/data/sm-lessons/` — la
migración del Lote 1 es sin pérdida: `part-a/b/c` → `lote1-a/b/c` con las 10 primeras clases
intactas, con la misma numeración del profesor. Tras el `Remove-Item`, `git add -A` registra
tanto los archivos nuevos como esos borrados.

## Qué contiene

| Bloque | Contenido |
|---|---|
| **Contenido de las 26 clases** | 41 archivos de contenido (16 fichas base nuevas `notes/` + 25 enriquecimientos `enrich/`; el enriquecimiento dorado de la Nota 13 venía con la arquitectura) + `types/units/index` + el Lote 1 migrado |
| **Datos del simulador** | 2 de datos del simulador + 4 simulacros (`sm-exam/sim-1…4`, solucionario de 7 bloques cada uno) |
| **Vistas nuevas** | `sm-course` (curso), `sm-lesson` (lector de clase con stepper), `sm-exam` (simulador), `sm-figure` |
| **Integración** | dashboard, sidebar, buscador, subjects, progreso SM, progreso del simulador, navegación completa |
| **Registro** | `worklog.md` (entrada FASE 3 con commits y verificación) |
| **Bitácoras** | `agent-ctx/` con las bitácoras del proceso (W1–W5) — opcional committear agent-ctx |

## Verificación local (opcional)

```powershell
bun install   # no hay dependencias nuevas
bun run dev
```

`tsc` pasa con **0 errores** y `bun run build` quedó **verificado**: la verificación de tipos
del build está **ACTIVADA** (se quitó `ignoreBuildErrors` de `next.config.ts`). El build de
producción compila limpio (12/12 páginas, exit 0).

## Qué NO cambió

Nada de Mecánica Cuántica fue alterado salvo **5 correcciones puntuales de deuda técnica**:
`apiPost` en bookmarks, branches faltantes en decision-tree, export duplicado en exercises,
cast en store, y exclusión de `examples/` en tsconfig. El resto de la plataforma MQ queda
byte-idéntico.
