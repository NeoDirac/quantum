# QuantumNeo — Tareas y Study Problems resueltos · Física Estadística

Esta entrega es **la fase adicional** que pediste: el banco completo de
**tareas y study problems resueltos**, con la resolución didáctica de cada
pregunta paso a paso y en **notación de Tong** — pensado para que, si el
examen toma una pregunta de estos documentos, **la puedas resolver tú**.

## Qué contiene

**59 problemas · 111 literales · 514 pasos de resolución**, los seis
documentos de evaluación que subiste, en orden de prioridad de examen:

| # | Documento | Contenido | Tamaño |
|---|---|---|---|
| 1 | **HW 5** | Gas de Fermi ideal, gas de Bose ideal y condensación — el tramo que el propio profesor tituló el clímax del curso (E_F, U₀, T_F, Sommerfeld, T_c, condensado, no-BEC en 2D) | 10 probs · 68 pasos |
| 2 | **BEC Study Problems** | El nivel Tong completo: polilogaritmos, cúspide de C_V, plano P–v, fluctuaciones, d>2, trampa armónica, fotones | 10 probs · 120 pasos |
| 3 | **Study Problems # 6** | El índice de estudio priorizado por el profesor — gases cuánticos en preguntas cortas | 10 probs · 53 pasos |
| 4 | **HW 4** | El repaso de ensambles: microcanónico, canónico y gran canónico | 10 probs · 88 pasos |
| 5 | **Study Problems # 5** | El repaso ampliado 15+15+15 — un bloque por ensamble | 15 probs · 139 pasos |
| 6 | **Midterm real** | El examen del semestre anterior, resuelto y comentado | 4 probs · 46 pasos |

### El problema de las explicaciones pobres del set de BEC

El set de BEC es el que más trabajo llevó y el que más te va a servir: el
documento original da soluciones **muy comprimidas** (estilo apunte), así que
**cada paso que el documento salta está rellenado aquí**: de dónde sale el
λ³, cómo se invierte la serie de la que nace el virial, por qué aparece la
ζ, por qué se privilegia solo el estado base… Hasta detecta erratas del PDF
(p. ej. «U = 32PV» es U = (3/2)PV — la barra de la fracción se perdió al
maquetar; está verificado contra los Problemas 3 y 10 del mismo documento).

### Cómo se estudia con el banco

La ficha de cada problema está montada para el autoestudio activo:

1. **El enunciado tal cual aparece en el documento** — con su numeración y
   sus literales.
2. **QUÉ SE PIDE** — cada literal reinterpretado en una frase: qué te están
   pidiendo realmente.
3. **La estrategia** — por dónde empezar y por qué (el plan antes que la
   cuenta).
4. **Los pasos de uno en uno** — «Mostrar el primer paso», «el siguiente
   paso»… cada uno con la cuenta completa y la explicación de dónde sale
   cada pieza. **Inténtalo primero**; pide el paso solo cuando te atores.
5. **El resultado recuadrado** — para que compares tu cierre.
6. **Autoexámenes** — variantes rápidas de la misma idea («¿y si fueran
   fermiones?», «¿y en 2D?»), con su marca de completado.
7. **Las fórmulas clave** — las que conviene tener memorizadas, cada una con
   su nota de contexto.
8. **Enlaces a las clases** — cada problema conecta con las notas del curso
   (sm-13…sm-32) que desarrollan su contenido.

Y arriba de todo, dos paneles compartidos que abren la sección:

- **La notación de Tong** — z, λ, g_n(z), ζ y las tres relaciones maestras
  del gas de Bose (el set de BEC las declara en su «§1 Notation»).
- **La caja de herramientas** — las ocho operaciones matemáticas que se
  repiten en todo el banco; si las dominas, los problemas se leen casi como
  un periódico.

El progreso se guarda en el navegador: «Marcar dominado» cuando puedas
reproducir la resolución sin mirar — el panel de arriba muestra cuántos
llevas (y el badge del sidebar también).

## Instalación

### 1 · Archivos nuevos — copiar con las rutas

```
src/components/sm/sm-problems.tsx            (la vista del banco)
src/components/sm/sm-problem.tsx              (la ficha didáctica del problema)
src/data/sm-problems/types.ts                (tipos del banco)
src/data/sm-problems/primer.ts               (notación de Tong + caja de herramientas)
src/data/sm-problems/hw4.ts                  (HW 4 — 10 problemas)
src/data/sm-problems/hw5.ts                  (HW 5 — 10 problemas)
src/data/sm-problems/study5.ts               (Study 5 — 15 problemas)
src/data/sm-problems/study6.ts               (Study 6 — 10 problemas)
src/data/sm-problems/bec-study.ts            (BEC — 10 problemas)
src/data/sm-problems/midterm.ts              (Midterm — 4 problemas)
src/data/sm-problems/index.ts                (registro + utilidades)
src/lib/sm-problems-progress.ts               (progreso «dominado», localStorage)
```

### 2 · Archivos que reemplazan — diffs mínimos sobre tu versión actual

```
src/lib/store.ts             (+2 líneas: vistas 'sm-problems' y 'sm-problem')
src/lib/recently-viewed.ts   (+1 tipo: 'sm-problem' en la unión de RecentlyViewedItem)
src/data/subjects.ts         (+1 línea: 'sm-problems' y 'sm-problem' → asignatura Estadística)
```

Los tres están sobre tu estado actual (fase 3 + patch del sidebar) — si
prefieres editar a mano en vez de reemplazar:

- **store.ts**: dentro de `export type View`, agrega
  `| { name: 'sm-problems' } | { name: 'sm-problem'; problemId: string }`
  junto a las vistas `'sm-exam'`.
- **recently-viewed.ts**: en el `type` de `RecentlyViewedItem`, agrega
  `'sm-problem'` al final de la unión.
- **subjects.ts**: en `subjectOfView`, la línea de Estadística queda
  `... || viewName === 'sm-exam' || viewName === 'sm-problems' || viewName === 'sm-problem'`.

### 3 · El patch de integración — router, sidebar y recientes

```bash
git apply banco-problemas-integracion.patch
```

El patch (14 líneas) toca solo tres archivos, contra tu estado actual
(fase 3 + patch del sidebar ya aplicado):

- **`src/app/page.tsx`** — los dos `case` nuevos del router:
  `sm-problems` → `<SmProblemsView />` y
  `sm-problem` → `<SmProblemView problemId={view.problemId} />`.
- **`src/components/sidebar.tsx`** — el ítem «Tareas y Study Problems» en la
  sección de Mecánica Estadística (entre «Clases del curso» y «Simulador de
  examen»), con el contador `dominados/59`.
- **`src/components/recently-viewed-list.tsx`** — el caso de los problemas
  abiertos recientemente (navegación + icono birrete ámbar).

Si el patch no aplica limpio (porque tu repo tenga cambios propios en esos
archivos), son 14 líneas — están todas en el propio patch; se meten a mano
en dos minutos.

### 4 · Verifica

1. `bun run lint` (o tu comando de siempre) — no debe reportar nada nuevo.
2. En la barra lateral de **Mecánica Estadística** debe aparecer
   **«Tareas y Study Problems 0/59»**.
3. Abre **HW 5 → Problema 1**, pide «Mostrar el primer paso», luego «el
   siguiente paso», marca el problema como dominado y recarga: el contador
   del sidebar debe quedar 1/59.
4. Abre el set de **BEC** → Problema 1: los 7 pasos del literal (a) deben
   reconstruir de dónde sale cada pieza de
   `ln𝓩 = (V/λ³) g_{5/2}(z)`.

## Notas de diseño

- **Cero dependencias nuevas**: todo usa `react-katex` (ya en
  `sm-lesson.tsx`), `framer-motion`, `lucide-react` y shadcn/ui — nada que
  instalar.
- **Acento ámbar** (el de la asignatura) con soporte completo de modo
  claro/oscuro, y la misma tipografía matemática de las clases.
- **Sin tocar nada existente**: el patch solo agrega; las clases, las
  visuales interactivas y el simulador de examen quedan exactamente como
  están.
- Los enunciados son **fieles a cada documento** (incluidas sus erratas de
  maquetación — señaladas cuando el propio documento las contradice); las
  resoluciones son originales, en notación de Tong, y rellenan todos los
  saltos que los PDFs dejan.
