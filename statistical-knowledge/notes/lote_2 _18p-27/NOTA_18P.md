# NOTA 18p — McQuarrie Ch 18 — Partition Functions and Ideal Gases (Material de referencia del profesor)

**Lote de recepción:** 2 · **Archivo origen:** `18 p McQuarrie Ch 18 Canonical Partition Function.pdf` (33 págs.) · **Analizada:** 2026-12-09
**Estado:** completa (págs. 9 y 22 fueron reparadas tras errores 429 iniciales) · **Transcripción VLM:** `transcripts/TRANS-L2-N18P.md`

## A. Identificación

- Número original de Nota: **18p** — material de APOYO del profesor: capítulo 18 completo del McQuarrie & Simon (*Physical Chemistry: A Molecular Approach*), impreso y entregado (pp. 731–763). La sub-designación «p» lo vincula a la Nota 18 (misma familia que 18a = ch. 17).
- **Naturaleza:** TEXTO DE LIBRO (no apunte manuscrito) — se analiza como material de referencia del curso. Continúa EXACTAMENTE donde 18a terminó (18a ch. 17: factor de Boltzmann y Q; 18p ch. 18: Q aplicada a los gases ideales).
- Título del capítulo: **Partition Functions and Ideal Gases**.
- Contenido: q_trans (§18-1), q_elec y las tablas de Moore (§18-2), la separación de energía molecular (§18-3, D_e/D_0), q_vib con Θ_vib (§18-4), q_rot con Θ_rot (§18-5), el número de simetría σ (§18-6), moléculas poliatómicas: q_vib por modos normales (§18-7), q_rot por peones (§18-8), comparación con experimento (§18-9) + Problemas 18-1 a 18-43.

## B. Objetivo pedagógico (del capítulo, y su rol en el curso)

- El capítulo aplica Q=q^N/N! (17.38) a gases ideales mono/di/poliatómicos y calcula C_V comparando con datos experimentales.
- **Rol en el curso del profesor:** es la fuente impresa de la **Nota 19** (§18-1: la derivación de q_trans con la caja y la integral; U=3/2NkT; PV=RT) y de la segunda mitad de la **Nota 20** (§18-2: estados vs niveles, q_elec, la MISMA tabla de Moore con H y He). El profesor dictó 19/20 EN PARALELO a este capítulo.
- Contiene además el material de MOLÉCULAS (rotación, vibración, simetría, poliatómicos) que las notas del profesor todavía no han desarrollado — banco de contenido para Fase 2.

## C. Reconstrucción del contenido académico (por secciones del libro)

### C.1. §18-1: q_trans = (2πmk_BT/h²)^{3/2}V (págs. 1–3)
- La separación atómica: ε=ε_trans+ε_elec ⇒ q=q_trans q_elec (18.1); los niveles de la caja (18.2 — la MISMA fórmula de 13p/19: h²/8ma²(n_x²+n_y²+n_z²)).
- La triple suma → producto de tres sumas (e^{a+b+c}=e^ae^be^c) → [∑e^{-βh²n²/8ma²}]³ (18.4).
- **La aproximación suma→integral** (Figura 18.1 descrita: rectángulos de ancho unitario vs curva continua): «If the heights of successive rectangles differ by a very small amount…» — el argumento visual del paso (Problems 18-2/18-41 lo justifican).
- Con α=βh²/8ma²: ∫₀^∞e^{-αn²}dn=(π/4α)^{1/2} ⇒ **q_trans=(2πmk_BT/h²)^{3/2}V (18.6)**; ⟨ε_trans⟩=3/2k_BT (18.7).

### C.2. §18-2: la q_elec y las tablas de Moore (págs. 3–6)
- q_elec=∑g_{e_i}e^{-βε_i} (18.8) — suma sobre NIVELES; con el cero en el fundamental: q_elec=g_{e1}+g_{e2}e^{-βε_{e2}}+⋯ (18.9).
- La estimación clave: βε_elec≈(40000 cm⁻¹/0.6950 cm⁻¹K⁻¹)(1/T)≈10⁴K/T ⇒ «only the first term… is significantly different from zero» — salvo halógenos (excitado a ~10² cm⁻¹).
- **Tabla 18.1** (niveles de H, He, Li, F; fuente C.E. Moore) — la MISMA tabla que la Nota 20 copia a mano para H y He.
- Las familias: gases nobres ¹S₀ (exc. ~10⁵ cm⁻¹); álcalis ²S_{1/2} (~10³); halógenos ²P₃/₂ con el ²P₁/₂ a ~10².
- EXAMPLE 18-1 (fracción de F en el 1.er excitado a 300/1000/2000 K: f₂=0.0672/0.219/0.272 — el halógeno como excepción con DOS términos necesarios).
- Resumen monoatómico: Q=(q_trans q_elec)^N/N! (18.12); U=3/2Nk_BT+términos electrónicos (18.14); **PV=Nk_BT (18.15)** — «because q(V,T) is of the form f(T)V»; C̄_V=3/2R.

### C.3. §18-3: separación de energía molecular (págs. 7–9)
- Rigid rotator–harmonic oscillator: ε=ε_trans+ε_rot+ε_vib+ε_elec (18.16) ⇒ Q=(q_trans q_rot q_vib q_elec)^N/N! (18.19); q_trans diatómica con M=m₁+m₂ (18.20).
- **Los ceros de energía:** rotación J=0; vibración: dos opciones (estado fundamental o fondo del pozo — se elige el fondo ⇒ hν/2); electrónica: átomos separados en reposo ⇒ ε_{e1}=−D_e, q_elec=g_{e1}e^{D_e/k_BT}+… (18.21); **D_0=D_e−hν/2** medible espectroscópicamente.
- **La pág. 9 (reparada) — la Figura 18.2 y la Tabla 18.2:** la figura de los dos estados electrónicos vs R (el pozo con el mínimo −D_e, la línea de disociación, hν/2, D_0 y D_e marcados) + **la Tabla 18.2 completa de constantes moleculares** (14 diatómicos: H₂, D₂, Cl₂, Br₂, I₂, O₂, N₂, CO, NO, HCl, HBr, HI, Na₂, K₂ con Θ_vib, Θ_rot, D_0 y D_e — p. ej. H₂: 6215/85.3/432.1/457.6; N₂: 3374/2.88/941.6/953.0; CO: 3103/2.77/1070/1085) — el banco de datos del capítulo.

### C.4. §18-4: q_vib y Θ_vib (págs. 10–13)
- ε_v=(v+½)hν (18.22) ⇒ **q_vib=e^{-βhν/2}/(1−e^{-βhν}) (18.23)** (serie geométrica) — «the vibrational term encountered in Example 17-2»; Θ_vib=hν/k_B ⇒ q_vib=e^{-Θ_vib/2T}/(1−e^{-Θ_vib/T}) (18.24).
- ⟨E_vib⟩=Nk_B(Θ_vib/2+Θ_vib/(e^{Θ_vib/T}−1)) (18.25); **C̄_{V,vib}=R(Θ_vib/T)²e^{-Θ_vib/T}/(1−e^{-Θ_vib/T})² (18.26)** — la MISMA forma que el C_V de Einstein de la Nota 20 (por modo).
- Figure 18.3 (C̄_{V,vib}/R vs T/Θ_vib; asíntota R; mitad en T/Θ_vib=0.34); EXAMPLE 18-2 (N₂ a 1000 K: 3.48 vs 3.43 J·K⁻¹·mol⁻¹ «agreement quite good»).
- Fracciones: f_v=(1−e^{-Θ_vib/T})e^{-vΘ_vib/T} (18.28); EXAMPLE 18-3 (N₂ a 300 K: f₀≈1, f₁≈1.31×10⁻⁵); Figure 18.4 (poblaciones de Br₂); f_{v>0}=e^{-Θ_vib/T} (18.29) + **Tabla 18.3** (fracciones excitadas a 300/1000 K: H₂ 10⁻⁹… I₂ 0.36).

### C.5. §18-5: q_rot y Θ_rot (págs. 13–16)
- ε_J=ℏ²J(J+1)/2I (18.30a), g_J=2J+1 (18.30b) ⇒ q_rot=∑(2J+1)e^{-Θ_rot J(J+1)/T} (18.33), Θ_rot=ℏ²/2Ik_B=hB/k_B (18.32).
- Suma→integral con x=J(J+1), dx=(2J+1)dJ: **q_rot=T/Θ_rot=8π²Ik_BT/h² (18.34)** (límite Θ_rot≪T; CO: Θ_rot=2.77 K).
- ⟨E_rot⟩=Nk_BT; C̄_{V,rot}=R («two rotational degrees of freedom, each R/2»); f_J=(2J+1)(Θ_rot/T)e^{-Θ_rot J(J+1)/T} (18.35).
- EXAMPLE 18-4 (poblaciones rotacionales de CO a 300 K: tabla f_J, máximo en J≈7) + Figure 18.5; **J_mp≈(T/2Θ_rot)^{1/2}−1/2 (18.36)**; la conexión con las ramas P/R del espectro roto-vibracional (Figura 13.2).
- «Contrary to the case for vibrational levels, most molecules are in EXCITED rotational levels at ordinary temperatures» — el contraste vib/rot.

### C.6. §18-6: el número de simetría σ (págs. 16–17)
- Homonuclear: la función de onda exige simetría nuclear (bosones/fermiones) ⇒ q_rot=T/2Θ_rot (18.37); unificación: **q_rot=T/(σΘ_rot) (18.38)** con σ=1 heteronuclear, 2 homonuclear («number of indistinguishable orientations»).
- El ensamblado completo diatómico (18.39): q=q_trans·q_rot·q_vib·q_elec = (2πMk_BT/h²)^{3/2}V·T/σΘ_rot·e^{-Θ_vib/2T}/(1−e^{-Θ_vib/T})·g_{e1}e^{D_e/k_BT}.
- EXAMPLE 18-5: Ū diatómico término a término (18.40: 3/2RT trans + RT rot + RΘ_vib/2 punto cero + térmico − N_A D_e) y **C̄_V=5/2R+(Θ_vib/T)²e^{-Θ_vib/T}/(1−e^{-Θ_vib/T})² (18.41)** — la comparación con el O₂ (Figura 17.3) y la promesa de correcciones (centrifugal distortion, anharmonicity) «more accurate than calorimetric ones».

### C.7. §18-7: poliatómicos — modos normales (págs. 19–21)
- Q=(q_trans q_rot q_vib q_elec)^N/N! (18.42); ε_vib=∑_j(v_j+½)hν_j (18.45) con α=3n−5 (lineal) / 3n−6 (no lineal) modos ⇒ q_vib=∏_j e^{-Θ_vib,j/2T}/(1−e^{-Θ_vib,j/T}) (18.46); E_vib y C_{V,vib} por sumas sobre modos (18.47/18.48).
- **Tabla 18.4** (Θ_rot/Θ_vib/D_0/σ para CO₂, H₂O, NH₃, CH₄… con degeneraciones entre paréntesis); EXAMPLE 18-6 (CO₂ a 400 K por modo: el doblemente degenerado 954 K contribuye 0.635R×2) + Figure 18.6.

### C.8. §18-8: q_rot poliatómica — peones (págs. 22–24; pág. 22 reparada)
- **La pág. 22 (reparada):** el título completo de la sección («…Depends Upon the Shape of the Molecule»); la lineal poliatómica: mismas ε_J y g_J que la diatómica con I=∑m_j d_j² (distancias al centro de masas) ⇒ **q_rot=8π²Ik_BT/σh²=T/σΘ_rot (18.50)**; «the symmetry number is the number of different ways the molecule can be rotated into a configuration indistinguishable from the original» + **EXAMPLE 18-7 (el σ del NH₃=3, con los tres diagramas de orientaciones alrededor del eje trigonal)**; la clasificación de peones por momentos principales.
- Tres Θ_rot,j por momentos principales (18.51): spherical top (Θ_A=Θ_B=Θ_C), symmetric, asymmetric top; ε_J y g_J=(2J+1)² (18.52) ⇒ q_rot=π^{1/2}/σ(T/Θ_rot)^{3/2} (18.54 spherical; con la derivación ∫4J²e^{-aJ²}dx); 18.55/18.56 symmetric/asymmetric (consistencia de límites).
- Ū_rot=3RT/2 no lineal (C̄_{V,rot}=3R/2 — tres grados).

### C.9. §18-9: comparación con experimento (págs. 24–26)
- Los ensamblados 18.57/18.60 (lineal/no lineal), U y C_V (18.58/18.59, 18.61/18.62); EXAMPLE 18-8 (H₂O a 300 K: 3.028 calculado vs 3.011 experimental; a 1000 K: 3.948 vs 3.952) + Figure 18.7 y **Tabla 18.5** (contribuciones vibracionales por molécula a 300 K).

### C.10. Problemas 18-1 a 18-43 (págs. 27–33)
- **Derivaciones:** 18-3 (q_trans 1D/2D y k_BT/2 por dimensión), 18-6 (R/2 por dimensión), 18-33 (I=µR_e²), 18-34 (H₂/HD/D₂ — Born-Oppenheimer), 18-36 (P y C_V independientes del cero de energía), 18-41 (∫₀¹≪∫₀^∞).
- **La joya: 18-42** — la degeneración translacional como puntos de red en el espacio (n_x,n_y,n_z): **Φ(ε)=π/6(8ma²ε/h²)^{3/2} (el OCTANTE)** y ω(ε,Δε)=π/4(8ma²/h²)^{3/2}ε^{1/2}Δε con el ejemplo O(10³⁰) para una partícula a 300 K — ES EXACTAMENTE el contenido de la **Nota 13p** (Lote 1) y su Problem 1-24 de McQuarrie: el profesor desarrolló en clase, en marzo, el problema 18-42 de un capítulo que entrega ahora.
- **Euler-Maclaurin (18-14/15/16/27):** el control del error suma→integral (correcciones 1/3, 1/15 de Θ/T; «corrections very large for O₂ — Fortunately, we don't need to replace the summation by an integration in this case» — la discusión de CUÁNDO la aproximación falla).
- **Aplicaciones:** 18-4/18-5 (fracciones Na/Li), 18-7..18-13 (D_e, Θ de H₂/D₂, poblaciones), 18-17..18-20 (poblaciones rot y C_V experimental N₂/CO), 18-21 (H₂O 600 K), 18-22 (O con 3 términos), 18-23 (σ de 6 moléculas), 18-24/18-25 (HCN/C₂H₂ completos), 18-30..18-32 (NH₃/SO₂/CH₄ vs fórmulas empíricas), 18-37 (temperatura vibracional del N₂ en un arco), 18-38 (gas diatómico 2D), 18-39 (C_V clásicos esperados), 18-40 (anharmonicidad en q_vib), 18-43 (q_trans vía ω(ε)).

## D. Relaciones con el resto del curso

- **Fuente impresa de:** Nota 19 (§18-1 palabra por palabra: la integral, el α, la q_trans, U=3/2NkT, PV=RT — el profesor añadió el van der Waals, que es Example 17-4 de 18a) y de la Nota 20 segunda mitad (§18-2 + la tabla de Moore H/He).
- **18a (ch. 17) → 18p (ch. 18):** continuación tipográfica directa (pp. 693–722 → 731–763): el factor de Boltzmann → las funciones de partición de gases ideales.
- **La joya retrospectiva:** Problem 18-42 (el octante y Φ(ε)) = el corazón de la **Nota 13p** — el material de marzo (Lote 1) era el desarrollo de clase de material de libro de este capítulo (junto al Problem 1-24 de 13p y el ch. 17 de 18a). El ciclo del profesor: libro entregado ANTES/durante, notas manuscritas como desarrollo.
- **Habilita para Fase 2:** todo el contenido molecular (q_rot/q_vib/σ/poliatómicos) que las notas manuscritas aún no tienen — el capítulo define el banco de ejercicios molecular.
- El Example 17-3 de 18a (Einstein, diamante) se integra: aquí C̄_{V,vib} (18.26) es el MISMO término por modo — el Einstein de la Nota 20 = 3N modos idénticos.

## E. Metodología (material de referencia — rol en la didáctica del profesor)

- **El patrón se confirma y amplifica:** capítulos del McQuarrie entregados como material del curso: ch. 17 (18a, Lote 1) → ch. 18 (18p, Lote 2). Las notas 19/20 del profesor son los comentarios de clase de §18-1/§18-2 — el «dictado en paralelo» registrado en el Lote 1 continúa exactamente.
- El estilo del libro complementa: títulos-declaración («Most Atoms Are in the Ground Electronic State…»), ejemplos con datos espectroscópicos reales, las Figuras con datos experimentales, las Tablas 18.1–18.5.
- **43 problemas más** (sumados a los 43 del ch. 17 de 18a) — el banco de Fase 2 crece a ~86 problemas de McQuarrie.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la maquinaria completa de las funciones de partición moleculares: de q_trans (ya en las notas 19) a q_rot/q_vib/σ de moléculas reales con datos espectroscópicos, y la comparación cuantitativa con C_V experimental.

**Lagunas didácticas del material (para la web):**
1. **§18-3..18-9 es contenido SOLO de libro** (las notas del profesor no lo desarrollan aún): la web deberá decidir (en Fase 2, con el usuario) el estatus de esta parte — libro citado como complemento, claramente marcado.
2. **Las Θ como notación-unificadora:** Θ_vib/Θ_rot/Θ_elec (18-22 define Θ_elec!) — la web puede presentar la familia de «temperaturas características» como organizador.
3. **El número de simetría σ:** la explicación del libro es parcial («analysis somewhat involved and will not be done here») — la web debe decidir entre desarrollarla o marcarla como pendiente.
4. **Euler-Maclaurin:** los problemas 18-14..16 son la justificación rigurosa de la suma→integral — candidatos a material avanzado opcional.
5. **La tabla 18.1:** ya copiada a mano por el profesor en la Nota 20 — la web puede unificar la fuente (mostrar la tabla del libro y las notas a mano como vistas del mismo dato).
6. **18-42/18-43:** el puente con 13p (octante) y con la futura densidad de estados — piezas de primer nivel para la web.

**Ejercicios representativos a preparar (desde el material):**
1. 18-3 (q_trans 1D/2D con ⟨ε⟩=k_BT/2 por dimensión — equipartición por construcción).
2. 18-14/18-15 (Euler-Maclaurin: el error de la suma→integral para N₂/H₂).
3. 18-16 (el «contrapeso»: por qué la suma→integral FALLA para vibración).
4. 18-2/18-41 (por qué los rectángulos ≈ curva — la Figura 18.1 interactiva).
5. EXAMPLE 18-1 + 18-22 (q_elec multitérmino: F y O — los casos halógenos).
6. EXAMPLE 18-6 + 18-24/18-25 (C_V por modos: CO₂ y HCN/C₂H₂ completos).
7. 18-42 (el octante — ya preparado en el análisis de 13p; enlazar).
8. 18-37 (temperatura vibracional ≠ temperatura translacional — pieza conceptual fina).

**Conceptos que requerirán desarrollo progresivo:** σ para poliatómicos más allá de 2 (18-23), las correcciones no-rígidas (centrifugal distortion/anharmonicity, 18-40), y lo que venga en capítulos futuros si el profesor los entrega.

## Anexo — Erratas y deslices de transcripción

1. **Págs. 9 y 22 (reparadas):** la pág. 9 contiene la Figura 18.2 y la **Tabla 18.2** (Θ_vib/Θ_rot/D_0/D_e de 14 diatómicos — los símbolos de estado electrónico transcritos «¹Σ⁺₉» mezclan trazo/subíndice g/u del original); la pág. 22 contiene el §18-8 completo (18.50 + Example 18-7 con los diagramas del NH₃). Ambas recuperadas al 100%.
2. **Pág. 8 (18.21):** «q_elec=g_{e1}e^{D_e/k_BT}+g_{e2}e^{-ε_{e2}/k_BT}» — el libro mide las excitadas desde el fundamental; consistente.
3. **Pág. 11 (18.25):** «Nκ_BT²» — kappa por k (trazo); el sentido es k_B.
4. **Pág. 17 (18.39):** el factor electrónico transcrito «g_{v1}e^{D_0/k_BT}» — el libro escribe g_{e1}e^{D_e/k_BT} (el Example 18-5 usa +D_e/k_BT en ln q y −N_A D_e en Ū): la D_0/g_{v1} transcrita es errata de trazo.
5. **Pág. 19 (18.44):** «h_B T» por k_BT — errata de trazo.
6. **Pág. 20 (18.46–18.48):** los productos/sumas transcritos «∏_{j=1}^{n}»/«∑_{j=1}^{n}» — el límite correcto es sobre los α modos (3n−5/3n−6); el «n» transcrito confunde con el número de átomos (el propio libro usa α en 18.45 y n en la tabla de símbolos — ambigüedad del propio texto).
7. **Pág. 21:** «degerate» (twice) = degenerate — grafía del trazo/original.
8. **Pág. 25 (Example 18-8):** «e^{2290/300}/(e^{2290/300}−1)²» — el libro usa e^{-Θ/T} en numerador (la ec. 18.26); el signo se perdió en la transcripción (el valor 0.0282 lo confirma).
9. **Pág. 28 (Euler-Maclaurin):** los términos finales transcritos repiten «|_{n=b}−|_{n=b}» — el original alterna b y a en cada corchete.
10. **Pág. 30 (18-34):** «Θ_rib» = Θ_rot — trazo.
11. **Paginación del libro conservada en las marcas de página (731–763)** — sigue a 18a (693–722).
