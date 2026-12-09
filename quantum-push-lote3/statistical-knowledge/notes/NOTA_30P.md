# NOTA 30P — Schwartz (Harvard 2019) Lecture 12 — Bose-Einstein Condensation (Material de referencia del profesor)

**Lote de recepción:** 3 · **Archivo origen:** `30 p 2019-Mathew Schwartz Bose Einstein Condensate Harvard.pdf` (9 págs.) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L3-N30P.md`

## A. Identificación

- Número original de Nota: **30p** — material de APOYO del profesor: lecture 12 («Bose-Einstein Condensation») del curso *Statistical Mechanics, Spring 2019* de **Matthew Schwartz (Harvard)**, impreso y entregado junto con la Nota 30. La sub-designación «p» sigue el patrón de 18a/18p (material de libro/anexo ligado a la nota base).
- **Naturaleza distinta del resto del lote:** NO es apunte manuscrito del profesor — es TEXTO DE LIBRO/notas de curso impresas (numeración de ecuaciones (1)–(33), figuras 1–6, secciones 1–4). Se analiza como material de referencia respaldado por el profesor, NO como desarrollo manuscrito suyo.
- ⚠ **Discrepancia con el anexo anunciado:** la Nota 30 pág. 8 dice «I am annexing E. Cornell's Nobel Lecture published in 2002» — ese documento NO fue entregado; el anexo recibido es ESTA lecture de Schwartz 2019. Se registra la discrepancia sin inventar resolución (¿cambio de anexo del profesor? ¿falta de escaneo?).
- Tema: la condensación de Bose–Einstein derivada PEDAGÓGICAMENTE: modelo de 2 estados (canónico, MB vs BE exacto) → ensemble gran-canónico con numerico exacto → solución analítica ($T_c$, fracción $1-(T/T_c)^{3/2}$) → evidencia experimental (JILA 1995, 170 nK) → superfluidos y superconductores.
- Es la TERCERA fuente externa impresa del curso (McQuarrie 18a/18p, y ahora Schwartz) y la primera de un curso universitario moderno con figuras a color.

## B. Objetivo pedagógico (de la lecture, y su rol en el curso)

- La lecture responde a la pregunta «¿por qué la condensación es SORPRENDENTE?»: con estadística MB haría falta $k_BT\lesssim\varepsilon_1$ para llenar el estado fundamental; con estadística BE «you can find more than half of the particles in the ground state even [at] $k_BT$ well above $\varepsilon$» — el contraste MB/BE llevado al extremo con un modelo resoluble EXACTO.
- Rol en el curso del profesor: ES la fuente impresa de lo que las notas 29–31 desarrollan manuscrito: el MISMO $T_c$ (Ecs. 30–31 ≡ fórmula de la Nota 30 pág. 5), la MISMA fracción $1-(T/T_c)^{3/2}$ (Ec. 33 ≡ Nota 30 pág. 7), la MISMA relación $e^{-\beta\mu}=\frac1{\langle N_{ground}\rangle}+1$ (Ec. 15 ≡ $z=1-\frac1N$ de la Nota 30 pág. 7). Donde el profesor va por las $g_n(z)$ (polilogaritmos, serie $\sum z^m/m^n$), Schwartz va por el modelo de 2 estados y el numérico — dos rutas, un resultado.
- Añade lo que el curso manuscrito NO tiene: la caja de imágenes del experimento JILA (Fig. 6), la discusión de detección (velocidades, tiempo de vuelo 100 ms), los conectores hacia superfluidos/superconductores (⁴He, ³He por pares, BCS/cooper pairs) y los laboratorios de Harvard (Greiner, Hau — ¡luz a 17 m/s!).

## C. Reconstrucción del contenido académico (por secciones de la lecture)

### C.1. §1 Introducción (pág. 1)
- BEC: «a quantum phenomenon in Bose gases in which a large number of bosons simultaneously occupy the ground state» — predicha 1925 (Bose), descubierta 70 años después (Weimann [sic — Wieman], Cornell, Ketterle; Nobel 2001).
- El argumento del «first thought»: con MB, $n_i\sim e^{-\varepsilon_i/k_BT}$ es plano para $\varepsilon_i\ll k_BT$ (100 estados bajo $k_BT$ ≈ igualmente poblados) ⇒ para ½ de las partículas en el fundamental haría falta $k_BT<\varepsilon_1$. «The amazing thing is that with Bose-Einstein statistics this isn't true».

### C.2. §2 El modelo de 2 estados en el canónico (págs. 1–3)
- 1 partícula: $Z_1=1+e^{-\beta\varepsilon}$, $P_{ground}=1/Z_1$ (Ecs. 1–2).
- N partículas MB: $Z_N^{MB}=\frac1{N!}(Z_1)^N$ (Ec. 3); probabilidades binomiales $\binom Nk e^{-k\beta\varepsilon}$; la suma de control $\sum_kP_k=1$ (Ec. 5); el promedio ponderado por ocupación del fundamental (Ec. 6) ⇒
  $$\langle N_{ground}^{MB}\rangle=\frac N{1+e^{-\beta\varepsilon}}\tag{7}$$
  («To do the sum, I used Mathematica») — a T alta → N/2.
- N partículas BE: SOLO N+1 microestados (m en el fundamental, N−m en el excitado):
  $$Z_N^{BE}=1+e^{-\beta\varepsilon}+\cdots+e^{-N\beta\varepsilon}=\frac{1-e^{-(N-1)\beta\varepsilon}}{1-e^{-\beta\varepsilon}}\tag{8}$$
  (⚠ errata del documento fuente: el exponente del numerador debe ser $(N+1)$ — la suma tiene N+1 términos y la Ec. (10) confirma; ver erratas) ⇒
  $$\langle N_{ground}^{BE}\rangle=\frac1{e^{-\beta\varepsilon}-1}+\frac{N+1}{1-e^{-(N+1)\beta\varepsilon}}\tag{10}$$
- **Las Figs. 1–2 (numérico, N=100):** BE mantiene ~90% en el fundamental a $k_BT=\frac N{10}\varepsilon\gg\varepsilon$ donde MB solo da 52% — «This demonstrates Bose-Einstein condensation».
- Las expansiones de los dos regímenes de la Ec. 10:
  $$\frac{\langle N_{ground}^{BE}\rangle}N=\frac12+\frac{N\varepsilon}{12k_BT}+\cdots\quad\left(\frac{k_BT}\varepsilon\gg N\right)\tag{11}\qquad\qquad\frac{\langle N_{ground}^{BE}\rangle}N=1-\frac{k_BT}{N\varepsilon}+\cdots\quad\left(N\gg\frac{k_BT}\varepsilon\gg1\right)\tag{12}$$
- El crossover: $k_BT=\frac{N\varepsilon}6$ ↔ $k_BT=N\varepsilon$ ⇒ **$T_c\sim\frac{N\varepsilon}{6k_B}\sim\frac{N\varepsilon}{k_B}$** para el modelo de 2 estados — «indicating the onset of BEC» (impreciso en 2 estados; exacto en el sistema real de §3).
- La moraleja de extrañeza: «for N = 10 million, with a temperature 1 million times the excited state energy, 90% of the atoms are in the ground state».
- El puente metodológico: el canónico exacto es intratable para infinitos estados → **«It turns out to be much easier to compute the general case using the grand-canonical ensemble with μ instead of N»** (la MISMA decisión estratégica del curso del profesor — notas 17/23/25).

### C.3. §3 El gran-canónico: numérico exacto y analítico (págs. 4–6)
- $\langle n_i\rangle=\frac1{e^{\beta(\varepsilon_i-\mu)}-1}$ (Ec. 13); el fundamental ($\varepsilon_0=0$): $\langle N_{ground}\rangle=\frac1{e^{-\beta\mu}-1}$ (Ec. 14, con gráfica vs $\mu\beta$); $\mu<0$ SIEMPRE (μ por debajo de todas las energías).
- La inversión: $e^{-\beta\mu}=\frac1{\langle N_{ground}\rangle}+1$ (Ec. 15) — idéntico al $z=\frac{N_0}{N_0+1}\approx1-\frac1N$ de la Nota 30; la estrategia $N=\sum_i\langle n_i\rangle$ (Ec. 16).
- **¿Por qué SOLO el fundamental se condensa?** Para el estado i excitado haría falta $\mu\approx\varepsilon_i$, pero $\mu\le\varepsilon_0=0$ «so condensation cannot happen in any excited state. The ground state is special.»
- **§3.1 Numérico (pág. 5):** la caja con $\vec k_n=\frac\pi L\vec n$ (⚠ convención πn/L — la de 13p/22/24, distinta de la 2πn/L de las notas 26/29 del profesor), $\varepsilon_n=\varepsilon_1n^2$, $\varepsilon_1=\frac{\hbar^2\pi^2}{2mL^2}$; la Ec. 20 con ⟨N_ground⟩ y T dados → N (ejemplo: 80 y $T=10\frac{\varepsilon_1}{k_B}$ → N=167.5); MB analítico: $\frac{\langle N_{ground}^{MB}\rangle}N\approx\left(\frac{4\varepsilon_1}{\pi k_BT}\right)^{3/2}$ (Ec. 21); **Fig. 4: re-escalando $k_BT\to\frac{k_BT}{N^{2/3}\varepsilon_1}$ las curvas colapsan** (la huella numérica de $T_c\propto n^{2/3}$).
- **§3.2 Analítico (pág. 6):** $\sum_{\vec n}\to\frac18\int_0^\infty4\pi n^2dn$ (el octante de 13p/18-42/22/24 — ¡otra vez!), $\varepsilon=\varepsilon_1n^2$, $g(\varepsilon)=\frac\pi{4\varepsilon_1^{3/2}}\sqrt\varepsilon$ (Ec. 26).
- **La advertencia clave** (la misma lección de la Nota 30 pág. 6): «This is a little too quick, however… converting a sum to an integral can only be justified if we do not care at all about the discreteness. For BEC we DO care about the discreteness: the ground state is qualitatively different» → integral para TODOS menos el fundamental; $\mu=0$ para los excitados:
  $$\langle N_{excited}\rangle=\left(\frac{\pi k_BT}{4\varepsilon_1}\right)^{3/2}\zeta_{3/2}\tag{28}$$
  con $\zeta(3/2)\approx2.61$; la aproximación se rompe cuando $\langle N_{excited}\rangle>N$:
  $$N=\zeta_{3/2}\left(\frac{\pi k_BT_c}{4\varepsilon_1}\right)^{3/2}=2.612\left(\frac{mk_BT_c}{8\hbar^2\pi}\right)^{3/2}V\tag{30}\qquad\Rightarrow\qquad\boxed{T_c=\frac{4\varepsilon_1}{\pi k_B}\left(\frac N{\zeta_{3/2}}\right)^{2/3}=3.31\,\frac{\hbar^2}{k_Bm}\left(\frac NV\right)^{2/3}}\tag{31}$$
- **§4/pág. 7 — el cierre analítico:** $\frac{N_{excited}}N=(T/T_c)^{3/2}$ (Ec. 32) ⇒ $\frac{\langle N_{ground}\rangle}N=1-(T/T_c)^{3/2}$ (Ec. 33, con gráfica y Fig. 5 comparando contra el numérico para N=10², 10³, 10⁴ — «good agreement»).

### C.4. §4 Evidencia experimental (págs. 7–8)
- «It took 70 years from when BECs were first conjectured (by Satyendra Nath Bose in 1924) to when technology… could produce and detect (Cornell, Weimann [sic] and Ketterle in 1995)».
- La lectura de la Ec. 31: más átomos, menor volumen o átomos más livianos → $T_c$ más alta; el hidrógeno era el candidato natural PERO «lasers weren't available… for cooling hydrogen» → ⁸⁷Rb («convenient set of energy levels»); MOTs + laser + evaporative cooling; ~2000 átomos; **$T_c\approx170$ nK**, «in excellent agreement with the general formula $3.31\frac{\hbar^2}{k_Bm}(N/V)^{2/3}$».
- **La detección (Fig. 6):** los átomos del fundamental tienen menor velocidad → se dispersan menos; fotografía tras $t=100$ ms de tiempo de vuelo; las tres distribuciones 2D de velocidades (~200 nK suave, ~100 nK pico emergente, ~0 nK pico dominante; escala 0.2 mm) — «consistent with expectations from a BEC»; Ketterle (MIT) confirmó propiedades termodinámicas (densidad de energía, calor específico).
- **Los laboratorios de Harvard:** Greiner (retículo óptico de Rb, «essentially choosing whatever Hamiltonian he wants», hacia computación cuántica/superconductores a temperatura ambiente); **Hau (1999, BEC de sodio): luz frenada a 17 m/s y luego luz DETENIDA** (control de transparencia inducida y relación de dispersión).

### C.5. Superfluidos y superconductores (pág. 9)
- Los BEC de laboratorio tienen interacciones «very restricted»; Rb/Na inestables a condensar en sólido (truco: campos magnéticos + trampas ópticas).
- **El ⁴He:** gas noble de interacciones débiles; solo solidifica a alta presión; a baja T y P «forms a Bose-Einstein condensate called a **superfluid**» — viscosidad CERO, relacionado con «the bosons all being in the same state» (estado de momento no nulo por la corriente de densidad).
- **El ³He:** fermiónico, pero los PARES de ³He son bosónicos → superfluido por apareamiento (el mismo mecanismo conceptual de BCS).
- **Los superconductores:** Hg sólido a T<4.2 K sin resistividad; BCS: **cooper pairs** (pares de electrones que actúan como bosones) se condensan; al estar cargados, la condensación de pares apantalla el campo magnético → corriente sin resistencia. «Superconductors are much like superfluids with charged bosons instead of neutral ones.»

## D. Relaciones con el resto del curso

- **Prerrequisitos (en términos del curso):** Notas 23/25 (el gran-canónico, ⟨n_k⟩, μ), Nota 13p/22/24 (el octante y el conteo de fotones/fonones — aquí reciclado para átomos), Nota 26 (la caja y el DOS — con la salvedad de convención πn/L vs 2πn/L), 13pp (Γ).
- **Es la fuente impresa DE:** el $T_c$ de la Nota 30 pág. 5 (Ecs. 30–31 — mismo resultado, rutas distintas), la fracción $1-(T/T_c)^{3/2}$ de la 30 pág. 7 (Ec. 33), la relación $z=\frac{N_0}{N_0+1}$ de la 30 pág. 7 (Ec. 15), la advertencia del estado fundamental fuera de la integral (30 pág. 6 ≡ pág. 6 de la lecture), y la discusión de He-4/superfluidez que la Nota 31 pág. 8 cierra con «BEC is not a superfluid» (matiz de la 31 vs la equiparación de Schwartz).
- **Complementa lo que el profesor NO hace:** el modelo canónico de 2 estados (toda la §2), el numérico exacto (Figs. 3–5), el aparato experimental (MOTs, tiempo de vuelo, Fig. 6), la conectividad tecnológica (Greiner, Hau, BCS).
- **Tercera fuente externa del curso:** McQuarrie (18a, 18p), Schwartz (30p) — el patrón «entregar el capítulo/lecture impreso que respalda el bloque» se confirma; esta vez de un curso de Harvard disponible en la web (lecturas públicas del curso de Schwartz).
- **Diferencias de convención a documentar (Fase 2):** πn/L (Schwartz, 13p, 22, 24) vs 2πn/L (profesor en 26/29) — la MISMA física con cajas de lado L vs 2L; ζ vs ξ (30) vs $f_n$ vs $g_n$; ε₁ como escala vs ε_F.
- **Cronología:** sin fecha de clase; se entrega con la Nota 30 (ventana 15-5 → finales de mayo).

## E. Metodología (material de referencia — rol en la didáctica del profesor)

- **El contraste pedagógico clase↔libro queda explotable en Fase 2:** el profesor (29–31) construye el gas de Bose con las $g_n(z)$ y las series; Schwartz construye el MISMO resultado desde el modelo mínimo de 2 estados y el numérico. Las dos rutas verificándose mutuamente son el mejor material didáctico posible para el bloque BEC.
- **La escritura de Schwartz es un modelo de honestidad metodológica:** «This is a little too quick, however» (el paso suma→integral), «I used Mathematica» (la suma), «the crossover point … is not at a precise temperature» (el T_c del 2-estados) — los mismos candados que el profesor pone en sus tachones.
- **La pregunta retórica como motor:** «Your first thought might be, of course a lot of bosons are in the ground state! … This is a good thought, and I'm glad you had it.» — el estilo dialogante de las lectures de Schwartz (contraste con el estilo derivativo del profesor).
- **Los nombres propios como anclas:** Bose, Cornell, Wieman, Ketterle, Greiner, Hau — y los números memorables: 1995, 2001, 170 nK, 17 m/s.
- **El profesor entrega este material por el ANUNCIO de la pág. 8 de la 30** («I am annexing…») — pero anunciaba la Nobel Lecture de Cornell: la discrepancia queda registrada; el Schwartz cumple el mismo papel (la historia experimental del BEC).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la condensación BEC por la ruta pedagógica de Schwartz (2 estados → gran-canónico → analítico → experimento → superfluidos) como complemento de la ruta del profesor (g_n → T_c → fracción → C_V).

**Lagunas didácticas detectadas:**
1. **La errata de la Ec. (8):** el exponente $(N-1)$ debe ser $(N+1)$ (verificado visualmente contra el impreso) — el estudiante que intente verificar la suma geométrica la detectará; corregir en la ficha con nota de procedencia.
2. **La convención πn/L vs 2πn/L:** la lecture usa $\vec k_n=\frac\pi L\vec n$ y el profesor $k=\frac{2\pi}L n$ — tabla de doble entrada (caja de lado L con condiciones Dirichlet vs periódicas) para que el estudiante no se pierda el factor 2.
3. **El ζ_{3/2}=2.612 de la Ec. 28 llega sin serie:** conectar con la serie $\sum m^{-3/2}$ y con la $g_{3/2}(z)$ de la Nota 30 (la MISMA constante por las dos rutas).
4. **El salto Eq. 28 → 31:** el re-escalamiento $(\pi k_BT/4\varepsilon_1)^{3/2}$ → $(mk_BT/8\hbar^2\pi)^{3/2}V$ usa $\varepsilon_1=\hbar^2\pi^2/2mL^2$ con V=L³ — paso intermedio a reconstruir explícitamente.
5. **El «2.612» de la Ec. 30 vs el «2.61» de la Ec. 28:** el mismo número con precisión distinta — unificar.
6. **El matiz 31 vs Schwartz sobre superfluidez:** Schwartz (pág. 9): «liquid ⁴He … forms a Bose-Einstein condensate called a superfluid»; el profesor (31 pág. 8): «BEC is not a superfluid — superfluidity is a consequence of the arbitrarily weak interactions». AMBOS: la equiparación heurística de Schwartz y el matiz de rigor del profesor — material de disción perfecta para Fase 2 (¿qué se necesita además de la condensación? interacciones).
7. **Las Figs. 1–6 describibles pero no reproducidas del PDF:** las transcripciones las describen entre corchetes — en Fase 2 regenerar las gráficas clave (la Fig. 1 MB vs BE y la Fig. 6 JILA) con datos reales.
8. **El ³He por pares y BCS:** mencionados de pasada (pág. 9) — si el usuario los quiere en Fase 2, marcar como complemento (el curso del profesor no los desarrolla).

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. El modelo de 2 estados COMPLETO: reproducir las Ecs. (7) y (10) paso a paso (las sumas binomiales y la geométrica), verificar la errata de la Ec. (8) corrigiéndola, y expandir la Ec. (10) en los dos límites (11)–(12).
2. El numérico de la Ec. (20): para N=100 y varios T, resolver $\langle N_{ground}\rangle$ numéricamente (el «Mathematica notebook» de Schwartz no está — re-implementarlo) y verificar el colapso $N^{2/3}$ de la Fig. 4.
3. La Ec. 31 con números de JILA: para ⁸⁷Rb a la densidad de los experimentos, calcular $T_c$ y comparar con 170 nK (verificación de «excellent agreement»).
4. El puente μ ↔ z: demostrar que la Ec. (15) de Schwartz es exactamente el $z=1-1/N$ de la Nota 30 pág. 7 (con $z=e^{\beta\mu}$).
5. La comparación de las dos derivaciones de T_c: la ruta del profesor (g_{3/2}(1)=ζ(3/2)) vs la ruta Schwartz (⟨N_excited⟩(μ=0) saturado) — un ejercicio integrador que las muestre idénticas.
6. La detección por tiempo de vuelo: estimar cuánto se expande en 100 ms una nube a T=100 nK vs el pico del condensado (velocidad térmica vs velocidad del estado fundamental) — la física de la Fig. 6 con números.

**Conceptos que requerirán desarrollo progresivo:** el contraste canónico/gran-canónico y cuándo cambia el resultado; el papel de μ como frontera (μ ≤ ε₀); el estado fundamental como caso de medida cero; T_c ∝ n^{2/3}; el BEC de laboratorio (Rb, MOT, nK) vs el ⁴He superfluido; el puente hacia BCS (fuera del alcance del curso, marcado como complemento).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **Ec. (8), exponente $(N-1)$ (pág. 2):** ERRATA DEL DOCUMENTO FUENTE (verificado visualmente): la suma $1+e^{-\beta\varepsilon}+\cdots+e^{-N\beta\varepsilon}$ tiene N+1 términos y su forma cerrada es $\frac{1-e^{-(N+1)\beta\varepsilon}}{1-e^{-\beta\varepsilon}}$ — coherente con la Ec. (10) que sí usa $(N+1)$. No es desliz del VLM: el impreso dice $(N-1)$.
2. **«Weimann» (págs. 1 y 7):** grafía del documento fuente (dos veces) — Carl Wieman (con una n); el Nobel 2001 es Cornell–Wieman–Ketterle.
3. **«trasform» (pág. 6):** grafía de la lecture — «transform».
4. **«using using» (pág. 6):** duplicación tipográfica del fuente.
5. **«then» por «than» (pág. 4, «μ will always be lower then all the energies»):** grafía del fuente.
6. **«the the particles» (pág. 3):** duplicación del fuente.
7. **Las Figuras 1–6:** descritas entre corchetes (curvas, ejes, leyendas, escalas) — las descripciones de las Figs. 2 y 5 difieren en color/leyenda de lo esperable (verificar contra el PDF si se usan en Fase 2; p. ej. la Fig. 2 transcrito como curva que «drops steeply to 0 near 125» para la aproximación (12) es consistente con el cruce $k_BT=N\varepsilon=100\varepsilon$).
8. **«$Z_N^{BE}$» en Ec. (9) escrita «$Z_N^{BE}$» con superíndices a veces perdidos:** menores de lectura; las ecuaciones clave están verificadas visualmente (Ecs. 8, 10, 15, 30, 31).
9. **Cabeceras de página («2 SECTION 2», «Grand Canonical Ensemble — 5»):** numeración de la lecture original conservada; la paginación del PDF (1–9) coincide con la de la lecture.
