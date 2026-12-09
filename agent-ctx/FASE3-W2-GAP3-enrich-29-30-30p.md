# FASE3-W2-GAP3 — Enriquecimientos dorados de las Notas 29, 30 y 30p (arco Bose/BEC del Lote 3)

**Agente:** GAP3 (ola de enriquecimiento — Notas 29/30/30p, arco Bose/BEC)
**Proyecto:** /home/z/quantumneo
**Archivos propios (únicos creados/modificados):** `src/data/sm-lessons/enrich/29.ts` (ENRICH_29), `enrich/30.ts` (ENRICH_30), `enrich/30p.ts` (ENRICH_30P)
**Estado:** COMPLETO — 3/3 enriquecimientos escritos, validados (tsc/eslint/KaTeX) y verificados contra fuentes.

## Qué se hizo

Los tres enrichments del arco Bose/BEC (29→30→30p), sobre las clases base ya
completas por el agente anterior (notes/29.ts, 30.ts, 30p.ts) y con el estilo
de enrich/13.ts (patrón dorado) y enrich/28.ts (hermano del Lote 3). El arco
es de probabilidad ALTÍSIMA en el examen final (EVAL_STYLE §4: HW5 P7–P9 +
notas 30–31) — máxima rigurosidad, sin saltos.

## Contenido por archivo

| Archivo | Objetivos | Ejemplos (fuente) | Ejercicios (progresión d1→d3) | Aplicaciones | Síntesis | date | syllabus |
|---|---|---|---|---|---|---|---|
| `29.ts` (ENRICH_29) | 6 | 3 (professor ×3: DOS págs. 1–2, integración por partes pág. 3, serie de alta T pág. 4) | 4: conceptual d1 (interruptor ±1 + λ³N/V) · derivación d2 (E/V de la pág. 5 re-etiquetada) · cálculo d2 (Ar a 300 K: nλ³≈10⁻⁷, corrección ≈2×10⁻⁸) · integrador d3 (el «=» cortado: eliminación de z hasta el virial + cadena Tong del BEC Study P1) | 3 | 6 | 15-5-2025 | U4 · Tema 30 |
| `30.ts` (ENRICH_30) | 6 | 3 (professor ×3: inversión de z + virial págs. 1–2, cancelación de Γ pág. 4, fracción de condensado págs. 6–7 con el paso intermedio de T_c) | 4: conceptual d1 (z≤1 + caza del desliz «z<0») · derivación d2 (T_c — ES el HW5 P7, marcada 'professor') · cálculo d2 (saturación numérica de g_{3/2}: 0.62/1.6/2.3→2.612) · integrador d3 (T_c del ⁸⁷Rb: 40 nK para n=10²⁰; densidad pico ≈9×10²⁰ detrás de los 170 nK del JILA; fracción a T_c/2; H vs Rb) | 4 | 6 | sin fecha visible (sigue a la 29, 15-5-2025) | U4 · Tema 31 |
| `30p.ts` (ENRICH_30P) | 6 | 3 (complement ×3 — Schwartz con numeración de ecuaciones: Z_BE del modelo de 2 estados Ecs. 8/10 con verificación N=1, la binomial MB Ec. 7 «sin Mathematica» con el truco de derivar de la 14p, ruta analítica octante→Ec. 26→Ec. 28→T_c Ecs. 30–31 ≡ profesor) | 4: conceptual d1 (first thought + moraleja 10⁷/10⁶ verificada) · derivación d2 (los dos límites Ecs. 11–12 + crossover Nε/6k_B…Nε/k_B) · cálculo d2 (90% vs 52% en k_BT=(N/10)ε, N=100: verificado 90.5%/52.5%) · integrador d3 (puente 30p↔30: Ec. 15 ≡ z=1−1/N, μ≤ε₀, del crossover difuso a la transición precisa) | 4 | 6 | sin fecha de clase (material de referencia con la Nota 30) | U4 · Tema 30–31 (material de apoyo) |

## Decisiones de procedencia

- **29 y 30 — ejemplos 'professor'**: los 6 desarrollan cadenas que el propio
  pizarrón dejó comprimidas («integrating by parts we obtain», «Replacing z we
  obtain», el paso intermedio de T_c que la pág. 7 de la 30 omite — laguna §F.4).
- **30 — ej30-2 marcada 'professor'**: su enunciado ES el HW5 P7 del profesor
  (assessments/EVAL_HW5.md); ex30-3 cita el HW5 P8 (la fracción).
- **30p — TODO 'complement'** (regla de la tarea): el modelo de dos estados es
  desarrollo de Schwartz, no del profesor; cada ejemplo/ejercicio cita las
  ecuaciones/figuras del documento fuente (Ecs. 1–33, Figs. 1–6).
- **Erratas citadas como documentadas, jamás replicadas**: el z líder ausente
  (29 p. 4), la etiqueta «N/V» (29 p. 5), el ħ sin cuadrado (29 p. 2),
  «The limit of 1 is attained because z<0» (30 p. 3), ξ por ζ, ε por energía
  total (30 p. 2), Z mayúscula (30 p. 7); en 30p (documento FUENTE, no del
  profesor): Ec. (8) con (N−1) donde va (N+1), «Weimann» por Wieman ×2, la
  agrupación de la Ec. (30) mal transcrita por un factor 8. La errata
  «U=32PV» (BEC Study Problems P1a — fracción 3/2 sin barra, verificada contra
  el impreso) se cita UNA vez, en ej29-4, como errata tipográfica documentada
  con el resultado correcto U=(3/2)PV (= inverso del pV=(2/3)E de la Nota 29).
- **Complementos numéricos** (marcados como tales en el texto o la procedencia):
  argón a 300 K (orientación §F N29 ej. 3), T_c del Rb (orientación §F N30 ej. 3),
  escala He-4 ~3 K en las aplicaciones de la 30 (densidad del líquido + punto
  λ 2.17 K real, con el matiz «BEC is not a superfluid» de la 31).
- **Solapamiento gestionado 29↔30**: el empalme (eliminación de z hasta el
  virial) lo piden AMBAS orientaciones (§F N29 ej. 3 y §F N30 ej. 1). Se
  resolvió con ángulos distintos: ej29-4 (integrador) parte de las DOS series
  corregidas de la 29 y completa la manipulación cortada con la cadena Tong;
  ex30-1 (ejemplo) sigue la pág. 2 del profesor paso a paso (bautizar a,
  inversión iterada, «band [based] on the fact…», la combinación
  −1/2^{3/2}+1/2^{5/2}, el signo como física). La fracción de condensado y T_c
  viven solo en 30; los 90%/52% y el modelo de 2 estados solo en 30p.

## Verificación (comandos y resultados)

- `bunx tsc --noEmit`: **CERO errores en mis 3 archivos**. Quedan 29 errores
  GLOBALES, todos ajenos/preexistentes: `src/data/decision-tree.ts` (13),
  `sm-exam/sim-3.ts` (4), `sim-4.ts` (4), `exercises.ts` (3), `lib/store.ts` (1),
  `enrich/15.ts` (1 — otro agente paralelo: `hint` no existe en SmExample),
  `bookmarks-view.tsx` (1), `examples/websocket/*` (2). NOTA: los 14 errores de
  enrich/32.ts/notes/32.ts que reportó el agente C2 YA NO están (ese agente los
  reparó).
- `bunx eslint enrich/{29,30,30p}.ts` → **0 errores**; `bun run lint` global →
  **exit 0**.
- Validador runtime propio (efímero, `/tmp/validate-enrich-gap3.ts`: importa los
  3 módulos con bun + katex 0.19): **777 segmentos math renderizados, 0 errores
  KaTeX, 0 errores de estructura BookMarkdown** (todos los `$$` en línea
  propia, `$` balanceados), 46 bloques display, 33 chips (a)/(b)/(c)
  intencionales, 0 escapes rotos (detector de comandos sin barra) y 0
  caracteres de control. El validador ATRAPÓ 2 defectos reales en la primera
  pasada, corregidos: (1) `$$` incrustado tras negrita en ex30-2 (30.ts);
  (2) `\varepsilon` con barra simple en el hint de ej30p-1 (30p.ts) — el `\v`
  producía un vertical-tab silencioso.
- Números recalculados a mano (todos cuadran): prefactor λ⁻³ vía
  (4π)^{3/2}·√π/(8π²)=1; escalera 1/2^{3/2}=1/(2√2), 1/2^{5/2}=1/(4√2);
  combinación del virial −1/2^{3/2}+1/2^{5/2}=−1/2^{5/2}; g_{3/2}(0.5)≈0.62,
  (0.9)≈1.6, (0.99)≈2.27→"2.3", ζ(3/2)=2.612; Ec. (10) en k_BT=10ε, N=100:
  101.00−10.51=90.5 (el "90%") y MB 100/1.905=52.5 (el "52%"); moraleja
  N=10⁷, k_BT=10⁶ε → 1−0.1=0.9 ✓; T_c(Rb, n=10²⁰ m⁻³)=3.31·5.6×10⁻²²·2.15×10¹³
  ≈ 4.0×10⁻⁸ K = 40 nK; densidad de los 170 nK ≈ 9×10²⁰ m⁻³; prefactor
  2π/ζ(3/2)^{2/3}=6.283/1.897=3.31; π/4·√π/2=(π/4)^{3/2}; DOS Schwartz ≡ DOS
  profesor (verificado algebraicamente); Ar a 300 K: λ≈1.6×10⁻¹¹ m,
  nλ³≈10⁻⁷, corrección ≈2×10⁻⁸.

## Para el siguiente agente / integrador

- **PENDIENTE de integración (fuera de mi alcance):** `index.ts` solo registra
  `'sm-13': ENRICH_13` — NI los míos NI los de ningún otro agente están en el
  mapa `ENRICHMENTS`. El paso de registro central debe añadir `ENRICH_29`,
  `ENRICH_30`, `ENRICH_30P` (exportes verificados type-compatibles con
  `Record<string, SmLessonEnrichment>`).
- **Pendiente ajeno:** `enrich/15.ts` (otro agente) tiene 1 error tsc
  (`hint` en un SmExample) — bloquea el tsc global junto con los errores
  preexistentes de decision-tree/exercises/sim-3/sim-4/store/bookmarks-view
  (no de esta ola).
- El validador KaTeX queda en `/tmp/validate-enrich-gap3.ts` (efímero):
  reutilizable para otras olas cambiando los imports.
