# ORIENTACIÓN DIDÁCTICA — registro para la Fase 2 (Física Estadística)

**Actualizado:** 2026-12-09 (cierre del Lote 1) · **Notas con orientación registrada:** 10

Los apuntes originales contienen el fundamento académico, pero no siempre están
redactados para el aprendizaje autónomo. Este archivo registra, por cada Nota/tema,
qué explicaciones adicionales serán necesarias para convertirlos en material
didáctico en la Fase 2.

## El marco de las 8 preguntas (del protocolo del usuario)

Cada tema, al implementarse, debe permitir comprender:

1. **Qué se está estudiando.** 2. **Por qué es importante.** 3. **Qué problema físico permite resolver.** 4. **Qué fundamentos teóricos utiliza.** 5. **Cómo se desarrollan sus ecuaciones.** 6. **Qué demostraciones matemáticas lo sustentan.** 7. **Qué aplicaciones tiene.** 8. **Cómo se pueden resolver ejercicios relacionados.**

## Regla de fidelidad

- **NO transcripción literal** de los apuntes en la página web: explicaciones más didácticas, completas y progresivas, **fieles al contenido científico del profesor**.
- **Ejercicios representativos**: cada tema con ejercicios de enunciado + resolución detallada.
- **Trazabilidad**: cada tema digital rastreable a la Nota y tema original (numeración del profesor conservada en la implementación).
- La orientación se aplica a **todos** los temas, no solo a los primeros.

## Registro por Nota — lagunas didácticas detectadas

| Nota | Tema | Lagunas didácticas (qué explicará la web que el apunte da por supuesto) | Ejercicios a preparar | Comentarios |
|---|---|---|---|---|
| 13 | Microestados y entropía | (1) por qué R^{6N} con visual; (2) Hamilton sin nombre → qué dicen físicamente las ecs.; (3) el corchete [A,H] sin nombre → Poisson y conservación; (4) superficie vs volumen con figura de la capa; (5) S∝lnΩ en pasos (aditividad→máximo→proporcionalidad, qué mide k); (6) unificar σ₀=h^{3N}; (7) tercera ley con matiz de degeneración (S residual); (8) colisión de símbolos dω/ω | (i) conteo 2 partículas×2 niveles; (ii) elipse del oscilador y ∮p dq; (iii) esfera ω→σ; (iv) d lnΩ=0 en dos sistemas (germen de T) | Anclas del profesor reutilizables: elipse E₀, cubos d³q, caja closed system, esfera de momentos |
| 13p | Conteo bajo E | (1) retículo de n-cuánticos con visual; (2) por qué el octante; (3) validez del límite continuo (puntos vs área); (4) repaso del binomio interactivo; (5) NOMBRAR «densidad de estados» para w(E,ΔE); (6) motivar el truco gaussiano; (7) orden pedagógico 13pp→13p; (8) conservar 10²⁸ como destacado | (i) tabla de degeneraciones M=3..12; (ii) verificación numérica del ≈10²⁸ con los datos del profesor; (iii) S_N del truco; (iv) Φ(E) para N partículas | Conflicto h/ħ marcado — McQuarrie 17.3 (h²/8ma²) lo resuelve a favor de h |
| 13pp | Función Γ | (1) dominio/convergencia de la integral; (2) motivación física («los volúmenes de N-esferas la traen»); (3) la gaussiana no se prueba aquí → repaso polar; (4) tríada Γ↔factorial↔permutaciones; (5) Stirling como continuación natural (el apunte no la tiene — pendiente) | (i) Γ(z+1)=zΓ(z) guiado; (ii) Γ(1/2), Γ(3/2), Γ(5/2); (iii) inducción del «Prove» del profesor; (iv) N-esfera con N=100 órdenes | El «Prove Γ(n+1/2)=…» de la pág. 2 es un encargo escrito — ejercicio tipo examen |
| 14 | Conceptos estadísticos | (1) «idénticos físicamente» vs etiquetas a,b,c,d (EL matiz MB — anticipa paradoja de Gibbs); (2) Stirling demostrada (no solo x=100); (3) formalizar Lagrange (el apunte lo hace informal); (4) unificar convención de β (el profesor β<0 vs McQuarrie β>0); (5) equiprobabilidad como hipótesis recordada; (6) por qué el pico se aguda (→ 14p 1/√N) | (i) la tabla 4×2 completa interactiva; (ii) variante 3 niveles; (iii) S=−k∑nᵢln con Stirling paso a paso; (iv) maximización completa; (v) verificar Pᵢ del sistema 4×2 | La tabla A–P es oro didáctico; el «Boltzmann hypothesis» y «partition function» con sus frases-motivación literales |
| 14p | Herramientas de probabilidad | (1) discreto→continuo explícito; (2) regla 68-95-99.7 interactiva; (3) Poisson derivada desde binomial (complemento); (4) random walk→difusión (complemento); (5) explicar la ∑* del profesor; (6) el truco de derivar demostrado paso a paso; (7) 1/√N destacado (10²³→10⁻¹¹) | (i) Ē_T=6.0 de la tabla + su σ; (ii) m̄ y σ del RW guiado; (iii) simulación interactiva RW N=100; (iv) Gaussiana vs binomial N=10/50/100; (v) Poisson de fotones | La frase «fundamental for linking microscopic to macroscopic» es la motivación del bloque |
| 15 | S del gas ideal | (1) el reescalado γᵢ=Pᵢ/R limpio y lento; (2) el paso ∂ω/∂E explícito; (3) Stirling ANTES del resultado (gráfica de error); (4) hueco del N! marcado como paradoja pendiente (NO resolverla en falso); (5) σ₀ unificada con h^{3N}; (6) verificación termodinámica (∂S/∂E=1/T ⇒ E=3NkT/2) como complemento | (i) todos los pasos de Ω como revelables; (ii) sacar T, P, μ del S; (iii) S de 1 mol en condiciones estándar vs tablas; (iv) requisito: N-esfera | La S final SIN N! — didácticamente crítico anticipar la pieza que falta |
| 16 | Ensembles | (1) visualización del ensemble (A réplicas, histograma); (2) micro vs canónico lado a lado (reutilizar 4×2); (3) derivar W(a)=A!/∏aᵢ!; (4) equivalencia intuitiva con 1/√N; (5) cerrar el círculo β↔∂S/∂U (lo que el apunte deja abierto); (6) desarrollar las derivadas de Q; (7) S de Gibbs general conectada a S=k ln Ω (verificación 2 líneas) | (i) ensemble canónico numérico A=100, 3 niveles; (ii) maximización guiada; (iii) uniforme maximiza W sin restricción; (iv) Q de 2 niveles → U, S, P | La estructura del apunte (tabla de ocupaciones) ya ES un buen organizador visual |
| 17 | Gran canónico | (1) ejemplo físico de permeabilidad (adsorción/solución); (2) la doble rejilla N×j visual; (3) explicar el paso de Legendre como construcción (por qué se agrega d(βŪ)+d(γN̄)); (4) el reemplazo del trabajo por pdV como hipótesis; (5) comparador interactivo de los TRES ensembles; (6) unificar δ/γ; (7) la S canónica estándar (la tabla pág. 9 la trae bien) | (i) maximización con 3 restricciones; (ii) derivar S, N, P de d ln Ξ; (iii) Ξ de 2 niveles con N∈{0,1}; (iv) pV=kT ln Ξ vía identidad de Euler | La tabla final de la pág. 9 ES el comparador — reutilizable directamente |
| 18 | Las tres estadísticas | (1) tender el puente tablas→fórmulas (g generaliza 9/6/3); (2) explicar por qué g^MB=1/∏n_k! (cambio de base de conteo); (3) demostrar la factorización con caso mínimo 2×2; (4) conectar el criterio con 17.40+tabla 17.1; (5) NO anticipar ⟨n_k⟩ (pendiente del profesor); (6) serie geométrica interactiva; (7) visualizar ∑{n_k} | (i) las tres tablas 2×3 interactivas + 3 partículas×3 niveles (= «5.29»); (ii) Q=q_aq_b verificado a mano; (iii) peso MB derivado; (iv) Ξ^BE/Ξ^FD de 2 niveles; (v) límite clásico | Las tablas 9/6/3 son el corazón didáctico; cruce con Griffiths §5.4 del usuario |
| 18a | McQuarrie ch. 17 (referencia) | (1) unir la ruta del profesor (maximizar S) con la del libro (e^{βE} funcional); (2) la S/F canónica llega tarde en el libro — organizar con la tabla de la Nota 17; (3) conservar los datos reales (O₂, diamante, Na, yodo, NMR); (4) β=1/k_BT: el libro la posterga — cerrarla con la ruta de la Nota 14 | (i) 17-5/17-6 (protón cosh/tanh + gráfico); (ii) 17-4 (van der Waals desde Q); (iii) 17-19 (dos niveles, C_V con máximo); (iv) 17-24..17-27 + Ex. 17-5/6 (conteos); (v) 17-38/39 (fluctuaciones); (vi) 17-41 (poblaciones del Na) | Los 43 problemas del capítulo definen el banco de ejercicios de Fase 2; Example 17-1 cruza con la MQ del usuario (Larmor) |

## Cross-cutting (aplica a TODAS las notas — decisiones de implementación)

1. **Convención de signos de β:** el profesor usa $e^{\beta\varepsilon/k}$ con β=−1/T en la 14; McQuarrie usa $e^{-\beta E_j}$ con β=+1/k_BT. La web unifica con la forma estándar $e^{-\varepsilon/kT}$ mostrando la equivalencia una vez.
2. **Grafías del profesor:** se conservan en citas textuales y trazabilidad; el cuerpo didáctico usa grafía estándar.
3. **Numeración:** cada tema digital lleva su etiqueta de origen «Nota NN — título EN» (trazabilidad del protocolo).
4. **Los huecos conscientes** (N! de Gibbs, ⟨n_k⟩, Stirling demostrada, notas 1–12) NO se rellenan con contenido inventado: se muestran como «pendiente de material del profesor» cuando procede, o se desarrollan claramente marcados como complemento didáctico del libro citado.
5. **Anclas numéricas del profesor** (10²⁸, 10²³/10¹⁵, ln 100!≈364): conservarlas como destacados — son su firma didáctica.
6. **El estándar de contenido por ficha** (de la plataforma QM): enunciado parafraseado → por qué importa → desarrollo guiado → resultados clave → pistas graduadas → preguntas de examen → errores comunes → prerrequisitos/puentes navegables. Las notas 18a (ejemplos con solución) ya proveen el material aplicado.

## Estado

- Lote 1 completo (10/10 notas con orientación registrada). Pendiente: lotes futuros (¿notas 1–12? ¿distribuciones ⟨n_k⟩? ¿McQuarrie caps. 18+?) — se irá llenando por lote sin inventar.
