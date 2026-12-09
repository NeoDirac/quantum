# FASE3-W2-GAP1 — Clase completa de la Nota 22 «Blackbody Radiation» (cuerpo negro / gas de fotones, Lote 2)

**Agente:** GAP1 (oleada de clases — Nota 22, cierre del hueco dejado por el agente interrumpido tras las notas 18p–21)
**Proyecto:** /home/z/quantumneo
**Archivos propios (únicos tocados):** `src/data/sm-lessons/notes/22.ts` (stub → clase completa), `src/data/sm-lessons/enrich/22.ts` (nuevo, `ENRICH_22`)
**Estado:** COMPLETO — clase + enriquecimiento escritos, validados (tsc/eslint/KaTeX) y verificados contra fuentes.

## Qué se hizo

Reemplazado el stub de `notes/22.ts` por la clase completa (se conservaron EXACTAMENTE
id `sm-22`, `LESSON_22`, `order: 15`, `lote: 2`, `originalTitle: "Blackbody Radiation"`
verbatim, `pages: 10`, `figure: 'photon'`, `difficulty: 2`) y creado el enriquecimiento
`enrich/22.ts`. Mejoras de cabecera con criterio: `title` ahora enuncia la tesis del
encabezado del apunte («El gas ideal de fotones: la radiación de cuerpo negro»),
`tagline` ampliada, y `prerequisites` mejorado de `['sm-13p','sm-16','sm-18']` a
`['sm-13p','sm-16','sm-18','sm-13','sm-17']` según la sección D de NOTA_22.md (el
patrón esfera-volumen de la 13, y la 17 disponible pero prescindida — el contraste
estructural que la 23 explota).

## Estructura de la clase (notes/22.ts)

| Campo | Contenido |
|---|---|
| vignette | 3 párrafos: el problema físico de apertura (cavidad + «However» sin N fijo → sin μ; Planck DERIVADA desde la Q; aviso de que la catástrofe ultravioleta/Wien/RJ NO están en la nota), la cadena «derivar lo conocido y cambiar UN ingrediente» (calentamiento 13p con el ancla 10²⁸ → octante en k → g(ε) en rojo → ζ(4) → U), y la posición de bisagra (23 retro-referencia, 24 hereda, 25 generaliza, 27 repite con ζ(2)) |
| setup | 9 ítems: la cavidad; el fotón (masa 0, espín 1, bosón); el «However» sin N/restricción; el diccionario onda-partícula (k=2π/λ y ω=kc RECUADRADOS, ε=ℏω=ℏck, P=ℏk); ondas estacionarias y k_n=nπ/L; transversalidad σ⃗·k⃗=0 (2 polarizaciones); herramientas heredadas de 13p (octante, Φ(ε), banda EN ROJO, datos del ancla); herramientas de ensamble (Q de 16, serie geométrica de 18 sin μ, 17 prescindido); avisos de notación (Φ=Q misma función, ξ(4) por ζ(4), k doble vida, β=1/kT) |
| derivation | intro (1 párrafo con la cadena lógica) + 12 pasos: (1) fotón y diccionario onda-partícula; (2) ondas estacionarias y nodos → k_n=nπ/L; (3) 3D y transversalidad; (4) calentamiento masivo (reprise 13p, octante, Φ(ε)); (5) el ancla 10²⁸; (6) conteo del fotón (esfera R=kL/π, octante, Φ(k), g(k)); (7) cambio a energía + factor 2 → g(ε) EN ROJO; (8) la Q sin μ (producto de series geométricas); (9) ln Q como integral + expansión ln(1−x); (10) término a término + ζ(4)=π⁴/90 → ln Q; (11) U=kT²∂_T ln Q → U∝T⁴ RECUADRO; (12) tratamiento en ω + derivada limpia → ρ(ω,T) RECUADRO «Planck's blackbody radiation distribution» |
| keyResults | 8 (marcados los recuadros del profesor: k=2π/λ y ω=kc; U; ρ — y la g(ε) EN ROJO), cada uno con página y nota |
| hints | 9 (reconocimiento, planteamiento, técnica ×3, verificación ×2, interpretación ×2), con application.steps 3/4/4/3/4/3/3/4/3 — cubren: la tesis sin N (h1), por qué k_n=nπ/L y los dos k (h2), el octante heredado (h3), el ancla 10²⁸ con aritmética (h4), la integral patrón ∫ε²e^{−aε}=2/a³ (h5), la cadena ζ (h6), el doble tratamiento ε→ω y la derivada limpia (h7, laguna F.6), la lectura del espectro con RJ/Wien COMO COMPLEMENTO marcado (h8, lagunas F.7/F.8), verificaciones U/V=∫ρdω + dimensiones + por qué el fotón no necesita corte (h9) |
| examQuestions | 6 (e22-1…e22-6), con hintIndex 0/1/2/3/5/6 coherente con las pistas |
| commonMistakes | 6: imponer N o μ; confundir los dos k (y k vector vs k de kT); olvidar/duplicar el ×2 de polarización; perder el signo de ln(1−x)=−Σxⁿ/n; la integral patrón sin el 2 (Γ(3)=2); la derivada en β perdiendo ℏω o el signo |

## Enriquecimiento (enrich/22.ts)

| Campo | Contenido |
|---|---|
| objectives | 6 (tesis sin μ; modos estacionarios; DOS del fotón; técnica serie-integral con ζ(4); los dos recuadros U y ρ con la verificación U/V=∫ρdω; posición en la cadena del curso) |
| examples | 3: **ex22-1 (professor)** el ancla 10²⁸ con la aritmética completa (9.5×10²⁷) y el control de coherencia 1.5% contra Φ≈6×10²⁹; **ex22-2 (professor)** la integral patrón ∫₀^∞ε²e^{−aε}dε=2/a³ por el truco de derivar respecto al parámetro (Notas 14p/21) + escala Γ + ensamblaje de ln Q — la laguna F.4; **ex22-3 (complemento MARCADO)** los límites Rayleigh-Jeans (kTω²/π²c³, divergente — catástrofe ultravioleta), Wien (ℏω³e^{−βℏω}/π²c³) y la ley de desplazamiento λ_maxT=2.898×10⁻³ m·K (lagunas F.7/F.8: NO aparecen en la nota) |
| exercises | 4 con progresión d1→d3, todos con hint suave y solución completa: **ej22-1** d1 conceptual (por qué sin μ; qué pasa si se impone Σn_k=N; relación con Ξ^BE de 18 y la cita de la 23) — professor; **ej22-2** d2 derivación (del modo estacionario a g(ε), con el contraste masiva ε^{1/2} vs fotón ε²) — professor; **ej22-3** d2 cálculo (la cadena ζ(4) completa hasta U, citando el paso implícito y la errata de la línea intermedia garbled) — professor; **ej22-4** d3 integrador (el tratamiento en ω de punta a punta con la derivada limpia, Planck, verificación dimensional y U/V=∫ρdω con ∫x³/(e^x−1)=6ζ(4)=π⁴/15) — professor |
| applications | 4: fondo cósmico de microondas (T=2.725 K, marcado complemento); pirometría/temperatura de color vía el desplazamiento; el arquetipo μ=0 del curso (23/24/25 y la familia ζ: ζ(4)→ζ(2)→ζ(3/2)); la ley T⁴ en la práctica (a=π²k⁴/15ℏ³c³, nombre añadido en complemento) |
| synthesis | 6 (tesis sin N→Q=Π(1−e^{−βε_k})^{-1}; la geometría del octante en variable k con el factor 2; el ancla 10²⁸ re-reciclada; la técnica serie-integral-ζ que NACE aquí; los dos recuadros y el doble tratamiento; la bisagra 23/24/25/27 y el contraste sin-corte vs ω_D) |
| date | `'sin fecha visible (finales de abril – principios de mayo de 2025)'` — NOTA_22.md: sin fecha en las marcas; ventana contextual entre la 21 (26-4) y la 25 (6-5) |
| syllabus | `'U4 · Tema 23'` — verificado contra assessments/EVAL_SYLLABUS.md («notas 22–32 ⇒ syllabus 23–33»: la 21 es material extra sin tema propio) |
| provenance | 2 líneas: cuerpo página a página del apunte; ejemplos 1–2 = cálculos del propio profesor (ancla e integral patrón); ejemplo 3 = complemento marcado (RJ/Wien/desplazamiento no están en la nota) |

## Decisiones de procedencia y fidelidad

1. **TODO el cuerpo físico viene de NOTA_22.md + TRANS-L2-N22.md.** Los límites
   Rayleigh-Jeans/Wien, la catástrofe ultravioleta, la ley de desplazamiento, el nombre
   «Stefan-Boltzmann» y la prueba de ζ(4) NO están en la nota (secciones D y F del
   análisis): se desarrollan SOLO en pista h22-8, ejemplo ex22-3 y aplicaciones, SIEMPRE
   marcados como complemento — nunca como contenido del profesor. ζ(4)=π⁴/90 se trata
   como DATO (así lo da el apunte).
2. **El calentamiento masivo (págs. 4–5) se conserva como calentamiento** — es la
   re-derivación casi literal de 13p con el MISMO ancla 10²⁸ y los mismos datos;
   duplicación PRODUCTIVA según el análisis, no contenido a limpiar.
3. **Erratas detectadas/manejadas** (todas citadas, ninguna corregida en falso):
   (a) **NUEVA, detectada por esta clase:** la transcripción de la pág. 4 omite el
   exponente 3/2 del paréntesis en dΦ/dε — sin él la dimensional falla (J^{-1/2} en vez
   de J^{-1}) y el ancla cae a ~10⁸; con el 3/2 se recupera la w(E,ΔE) de 13p pág. 4 y
   el 10²⁸ (verificado numéricamente: 9.5×10²⁷). El cuerpo escribe la forma correcta y
   registra el desliz. (b) La primera línea garbled de ln(1−x) y el signo omitido de la
   última (erratas #7/#9 del anexo): se usa la línea correcta y se registran. (c) La
   línea intermedia garbled de U (errata #10: «3(k/k T)²k³» → 3k(kT)²): se cita y se
   corrige en el cuerpo. (d) Los signos garbled de la pág. 9 (errata #12): sustituidos
   por la derivación limpia que exige la laguna F.6, citando el desliz. (e) e^{ckx} de
   la pág. 3 (errata #3): reconstruido a la forma consistente. (f) Conservadas en cita:
   «Taking the logarithmetic» (sic), la forma tortuera ε=hν=ℏ·2πν·(2π/2π)=ℏω (errata
   #11), la grafía ξ(4) por ζ(4) (#13), Φ=Q la misma función (#9/F.9), el marginal
   «Actually k≡k_n so far…» parcialmente ilegible (#2), el ∞ leído como ω por el VLM
   (#7 — por eso las sumas del cuerpo van a ∞ explícito).
4. **Citas en inglés verificadas** contra TRANS-L2-N22.md (p. ej. «the atoms in the
   wall of the cavity constantly emit and absorb radiation», «a massless particle of
   spin angular momentum ℏ (a spin of 1)», «form an ideal Bose-Einstein gas», el
   «However» completo, «Let us now consider the same situation but for a photon
   instead of a particle in a cubic box», «In the case of the photon, it can have also
   a spin degeneracy (polarization) with 2 values», «we transform the [sum] to an
   integral», «Where ξ(4) is the Riemann Zeta function…», «Treatment based on the
   angular frequency ω», «How large is this degeneracy?», y la retro-referencia de la
   Nota 23 pág. 4 tal como la cita NOTA_22.md).
5. **Números recalculados a mano, todos cuadran:** el ancla (8mL²/h²=1.82×10⁴⁰ →
   9.5×10²⁷≈10²⁸; sin el 3/2 daría ~10⁸); la fracción de banda 1.5%=3/2·Δε/ε contra
   Φ≈6.3×10²⁹; ln Q=2V/π²(cℏβ)³·π⁴/90=π²V(kT)³/45(cℏ)³; U=3/45→1/15·π²V(kT)⁴;
   U/V=ℏ/π²c³·(kT/ℏ)⁴·π⁴/15 = el recuadro; λ_maxT=hc/(4.965k)=2.90×10⁻³ m·K.
6. **Gramática BookMarkdown** (verificada con simulación del renderer): todos los
   $$…$$ en línea propia; (a)/(b)/(c) de los enunciados INLINE (patrón dorado de 13/21,
   nunca a inicio de línea salvo chip intencional — no hay); sin #, sin listas con
   guión, sin enlaces; escapes dobles en TODO el LaTeX (única barra simple: los \n de
   párrafo, 13 en la base, verificados uno a uno).

## Verificación (comandos y resultados)

- `cd /home/z/quantumneo && bunx tsc --noEmit` → **0 errores en mis 2 archivos.**
  Lista COMPLETA de los 29 errores restantes (ninguno mío, todos preexistentes/ajenos):
  `examples/websocket/{frontend,server}.tsx` TS2307 ×2 · `src/components/bookmarks-view.tsx`
  TS2304 ×1 · `src/data/decision-tree.ts` TS2741 ×13 · `src/data/exercises.ts`
  TS2323/TS2484 ×3 · `src/data/sm-exam/sim-3.ts` TS2322 ×4 y `sim-4.ts` TS2322 ×4
  (archivos sin registrar, de otro agente) · `src/data/sm-lessons/enrich/15.ts` TS2353
  ×1 (agente de la Nota 15: 'hint' no existe en SmExample) · `src/lib/store.ts` TS2352
  ×1. (Los 14 errores anunciados en 32.ts ya NO están: el agente paralelo los reparó.)
- `bun run lint` → **0 errores globales**; `bunx eslint` sobre mis 2 archivos →
  0 errores, 0 warnings.
- **Validador runtime propio** (script efímero fuera del repo — `/home/z/tmp-validate-22/`,
  borrado tras la corrida; importa los 2 módulos con bun + katex desde
  node_modules del proyecto): **740 segmentos math extraídos, 0 errores KaTeX, 0
  avisos de gramática BookMarkdown** (chips involuntarios, $ impares, $$ fuera de línea
  propia, encabezados/listas/enlaces: nada).
- Servidor de quantumneo (puerto 3005): `GET /` 200 tras la incorporación (compila
  limpio con los datos nuevos).

## Para el siguiente agente / integrador

- **PENDIENTE de integración (fuera de mi alcance, ya documentado por el agente C2):**
  `index.ts` solo registra `'sm-13': ENRICH_13` — NI `ENRICH_22` NI los de ningún otro
  agente (14–21, 23–25, 28, 31, 32) están en el mapa `ENRICHMENTS`. Un paso central de
  registro debe añadir `'sm-22': ENRICH_22` (export ya verificado type-compatible con
  `Record<string, SmLessonEnrichment>`); con eso el lector de clase mostrará objetivos,
  ejemplos, ejercicios, aplicaciones, síntesis, fecha y sílabo de la Nota 22.
- **Errata nueva reportada al que mantenga statistical-knowledge/** (yo no puedo
  tocarlo): la pág. 4 de TRANS-L2-N22.md omite el exponente 3/2 del paréntesis en
  dΦ/dε — el anexo de erratas de NOTA_22.md no la registra; esta clase la detectó por
  dimensional + el propio ancla 10²⁸ (sin el 3/2 cae a ~10⁸).
- Contenido deliberadamente NO anticipado: las distribuciones ⟨n_k⟩ (llegan en la
  Nota 25) y el formalismo gran canónico de la 23 — solo se cita la relación μ=0 y la
  retro-referencia, como en el propio apunte.
