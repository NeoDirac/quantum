# NOTA 19 — Considerations on Distributions (Consideraciones sobre distribuciones: del conteo 2 partículas a la q del gas ideal)

**Lote de recepción:** 2 · **Archivo origen:** `19 Considerations on Distributions.pdf` (12 págs.) · **Fecha de clase:** 20-4-2025 · **Analizada:** 2026-12-09
**Estado:** completa (la pág. 10 fue reparada tras un error 429 inicial) · **Transcripción VLM:** `transcripts/TRANS-L2-N19.md`

## A. Identificación

- Número original de Nota: **19** («19» circular arriba-izquierda, pág. 1). Cabecera: «Statistical Physics — 20-4-2025» (la clase siguiente a la Nota 18 del 9-4-2025).
- Título: **Some further considerations on distributions** (subrayado).
- Temas que contiene: (i) la re-flexión sobre DISTINGUIBLES vs INDISTINGUIMBLES en la función de partición canónica (sumas independientes vs restringidas); (ii) el EJEMPLO 2 partículas × 4 niveles evaluado para BE (con el /2!) y FD (6 estados); (iii) las formas generales de Q para las tres estadísticas; (iv) las funciones de partición del gas ideal: Q=q^N/N!; (v) la DERIVACIÓN COMPLETA de q_trans (suma→integral con α=βh²/8ma²) y Q_trans; (vi) U=3/2NkT (teorema de equipartición); (vii) P y la ecuación de estado PV=RT desde Q; (viii) el gas de van der Waals desde una Q construida.
- **Rol en la serie:** la nota que convierte el formalismo de 18 en CÁLCULO CONCRETO del gas ideal — es el desarrollo manuscrito del §18-1 del McQuarrie (entregado como 18p en este mismo lote).

## B. Objetivo pedagógico

- Punto de partida: «A low-density gas where there is no interaction between the particles: an ideal gas» — el sistema modelo E_I(N,V)=ε_1+ε_2+⋯+ε_N.
- Conocimiento previo: Nota 18 (factorización Q=q^N, q^N/N!, restricciones), 13p/19 (la caja h²/8ma²), 16/18a (U, P como derivadas de Q), la serie geométrica.
- Qué quiere construir: primero CLARIFICAR cuándo Q factoriza (distinguibles/independientes) y cuándo no; luego derivar q_trans paso a paso y sacar las propiedades del gas ideal (U, P) desde la función de partición.
- Resultado al que llega: q_trans=(2πmkT/h²)^{3/2}V, Q_trans=q^N/N!; U=3/2NkT=3/2RT (equipartición); PV=RT; y para el van der Waals: p=NkT/(V−Nb)−aN²/V².
- Propósito: mostrar que «todo sale de Q» — la función de partición como generador de propiedades físicas medibles.

## C. Reconstrucción del contenido académico

### C.1. Distinguibles/independientes: cuándo factoriza Q (págs. 1–3)
- El gas ideal y su espectro: E_I(N,V)=ε_1+ε_2+⋯+ε_N; para el monoatómico en V=a³ ignorando los estados electrónicos: ε_{(n_x,n_y,n_z)}=h²/8ma²(n_x²+n_y²+n_z²) (la MISMA fórmula de 13p y del McQuarrie 18.2).
- El etiquetado por partícula: «label the individual particle energy levels by ε_i^a where a denotes the particle and i the energy levels» ⇒ E_I=ε_i^a+ε_j^b+ε_k^c+⋯ (N términos).
- **Distinguibles E independientes** (anotación del profesor: «being independent» insertada sobre «distinguishable»): la suma sobre I se parte en sumas independientes ⇒ Q=q_a q_b q_c ⋯ con q_a(V,T)=∑_i e^{-βε_i^a} — «This happens if the particles are independent and distinguishable».
- **Indistinguibles:** «We cannot use a label to identify a given particle because although they are independant, they are indistinguishable» ⇒ Q=∑̄_i ∑̄_j ∑̄_k e^{-β(ε_i+ε_j+ε_k+⋯)} (sumas con barra — restringidas; la grafía ∑* de 14p/25).

### C.2. El ejemplo 2 partículas × 4 niveles (págs. 4–6)
- **Bose-Einstein (pág. 4):** cada partícula puede estar simultáneamente en el mismo nivel; el profesor despliega las parejas por columnas (ε_1+ε_1, ε_1+ε_2, …, ε_4+ε_4): «For [bos]ons, the summation is over the 10 different states … (ε_i+ε_i) are included» ⇒
  $$Q(2,V,T)=\sum_{i=1}^{4}\sum_{j=1}^{4}\frac{e^{-\beta(\varepsilon_i+\varepsilon_j)}}{2!}$$
  (los términos con i=j marcados con círculos/cajas en el despliegue — el conteo visual de C(4+2−1,2)=10 estados.)
- **Fermi–Dirac (pág. 5):** «no two particles can occupy the same energy level»: los 6 estados (ε_1+ε_2, ε_1+ε_3, ε_1+ε_4, ε_2+ε_3, ε_2+ε_4, ε_3+ε_4) ⇒
  $$Q(2,V,T)=\sum_{i=1}^{3}\sum_{j>i}^{4}e^{-\beta(\epsilon_i+\epsilon_j)}$$
  «This is tantamount to writing Q=∑∑e^{-β(ε_i+ε_j)}/2!» — la equivalencia de la suma restringida y la suma total con /2! (excluyendo diagonales).
- **Las formas generales (págs. 5–6):**
  - BE: $Q(N,V,T)=\frac{\sum_i\sum_j\cdots e^{-\beta(\varepsilon_i+\varepsilon_j+\cdots)}}{N!}$ ⇒ **Q(N,V,T)=q(V,T)^N/N!**
  - FD: $Q(N,V,T)=\sum_i\sum_j\sum_h\frac{e^{-\beta(\varepsilon_i+\varepsilon_j+\cdots)}}{N!}$, i≠j≠h (restricción explícita de índices)
  - Distinguibles: $Q(N,V,T)=[q(V,T)]^N$
- **La sección-puente (pág. 6):** «Partition Function for Ideal Gases — ideal gases are independent and undistinguishable atoms or molecules. Hence Q(N,V,T)=q(V,T)^N/N!»; para el gas monoatómico: ε_atomic=ε_trans+ε_electronic ⇒ **q(V,T)=q_trans(V,T)·q_elec(V,T)** (la descomposición que la Nota 20 desarrolla para q_elec).

### C.3. La derivación de q_trans (págs. 7–8) — el corazón de la nota
- «We take, instead, the quantum description of an atom moving in a box» — el mismo contraste clásico/cuántico de 13p: ε=h²/8ma²(n_x²+n_y²+n_z²), n=1,2,3,…
- $$q_{trans}(V,T)=\sum_{n_x,n_y,n_z=1}^\infty e^{-\beta\varepsilon}=\sum_{n_x}\sum_{n_y}\sum_{n_z}e^{-\frac{\beta h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)}=\left[\sum_{n=1}^\infty e^{-\frac{\beta h^2}{8ma^2}n^2}\right]^3$$
  (la factorización de la triple suma — el paso «e^{a+b+c}=e^ae^be^c» del McQuarrie 18.3/18.4.)
- **La aproximación suma→integral** («Approximation of a summation by an integral»):
  $$\sum_{n=1}^\infty e^{-\alpha n^2}\approx\int_0^\infty dn\,e^{-\alpha n^2}=\left(\frac{\pi}{4\alpha}\right)^{1/2}\qquad\left(\alpha\equiv\frac{\beta h^2}{8ma^2}\right)$$
- La cadena de sustituciones (pág. 8, transcrita completa):
  $$q_{trans}\cong\left(\frac{\pi}{4\alpha}\right)^{3/2}=\left(\frac{2\pi ma^2}{\beta h^2}\right)^{3/2}=\left(\frac{2\pi mkT}{h^2}\right)^{3/2}a^3\;\Rightarrow\;\boxed{q_{trans}(V,T)=\left(\frac{2\pi mkT}{h^2}\right)^{3/2}V}$$
  y $Q_{trans}(N,V,T)=q_{trans}^N/N!$.

### C.4. U y el teorema de equipartición (pág. 9)
- U=⟨E⟩=∑E_j e^{-βE_j}/Q; ln Q=(3N/2)ln(2πmkT/h²)+NlnV−lnN! (con Stirling lnN!≈NlnN−N anotada);
- U=−(∂lnQ/∂β)_{N,V}: la derivada transcrita término a término (d lnβ/dβ=1/β ⇒ 3N/2·kT) ⇒
  $$\boxed{U=\frac32NkT=\frac32RT\ (\text{1 mol})}$$
- «There were three directions of motion: x, y, z. So for each direction, the translational energy is U_x=U_y=U_z=RT/2. **This is the Equipartition Theorem**» — la equipartición como CONSECUencia de la q factorizada (1/2RT por grado).

### C.5. La ecuación de estado desde la función de partición (pág. 10, reparada)
- Título: «Equation of state from a partition function» (subrayado doble). La presión media:
  $$\langle P\rangle=\frac{\sum_i P_{i(N,V)}e^{-\beta E_{i(N,V)}}}{\sum_ie^{-\beta E_{i(N,V)}}},\qquad P_{i(N,V)}=-\left(\frac{\partial E_{i(N,V)}}{\partial V}\right)_N$$
- El empalme con Q: $(\partial Q/\partial V)_{N,\beta}=-\beta\sum_j(\partial E_j/\partial V)_Ne^{-\beta E_j}$ ⇒
  $$\langle P\rangle=\frac{kT}{Q}(\partial Q/\partial V)_{N,T}=kT\left(\frac{\partial\ln Q}{\partial V}\right)_{N,T}$$
  — la derivación COMPLETA del puente P↔Q (que en 16/18a se citaba): aquí el profesor la hace antes de aplicarla al gas ideal (pág. 11) y al van der Waals (págs. 11–12).

### C.6. P y la ecuación de estado (pág. 11)
- «But we have the partition function» — de ln Q=N ln q−lnN! y q=(2πmkT/h²)^{3/2}V:
  $$\left(\frac{\partial\ln Q}{\partial V}\right)_{N,T}=\frac NV\;\Rightarrow\;P\equiv\langle P\rangle=kT\frac NV\;\Rightarrow\;P=\frac{RT}{V}\ (1\ \text{mol})\;\Rightarrow\;\boxed{PV=RT\ \text{equation of state for an ideal gas}}$$

### C.7. El gas de van der Waals (págs. 11–12) — el cierre aplicado
- «Consider the partition function» (la Q se da CONSTRUIDA):
  $$Q(N,V,T)=\frac1{N!}\left(\frac{2\pi mkT}{h^2}\right)^{\frac{3N}{2}}(V-Nb)^Ne^{\frac{aN^2}{kTV}}$$
  «where a and b are constants» — la misma Q del Example 17-4 de 18a.
- ln Q y (∂lnQ/∂V): N/(V−Nb)−aN²/kT·1/V² ⇒
  $$\boxed{p=\frac{NkT}{(V-Nb)}-\frac{aN^2}{V^2}}\qquad\text{«The Van-der Waals equation»}$$

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 18 (Q=q^N/q^N·N! con las restricciones — aquí se aterriza con el ejemplo 2×4), 13p (la caja y su conteo — la MISMA fórmula reaparece como espectro del gas), 16/18a (U, P como derivadas de Q), 14 (Stirling), 14p (sumas restringidas).
- **Es el desarrollo manuscrito del §18-1 de 18p (McQuarrie ch. 18, entregado EN ESTE MISMO LOTE):** la derivación de q_trans con α y la integral (págs. 7–8) es la Ec. 18.5–18.6 del libro; U=3/2NkT=18.7/18.14; PV=RT=18.15. El van der Waals es el Example 17-4 de 18a.
- **Qué habilita:** la Nota 20 (Einstein — la q del oscilador como siguiente aplicación) y toda la línea molecular (18p §18-3+); el teorema de equipartición se citará como referencia.
- **El ejemplo 2×4 de BE/FD (págs. 4–5) replica el método de las tablas 2×3 de la Nota 18** (págs. 2–3) ahora con la Q canónica en lugar del conteo de microestados — el mismo contenido visto desde la suma.
- **El contraste 9/6/3 de la 18 aquí es 16/10/6-style:** para 2 partículas × 4 niveles: distinguibles 16, BE 10, FD 6 — el patrón general (n², C(n+1,n), C(n,n) para n=4).

## E. Metodología del profesor (aportes de ESTA nota)

- **El contraste clasificatorio como apertura:** distinguibles/independientes vs indistinguibles — la taxonomía ANTES del cálculo (mismo estilo que la apertura de 18 con fermiones/bosones).
- **El ejemplo enumerable de nuevo:** 2 partículas × 4 niveles desplegado a mano con las parejas marcadas (círculos para las diagonales) — el conteo tocable antes de la fórmula (patrón registrado: tabla-completa antes de fórmula, 4 apariciones en Lote 1).
- **La derivación con la cadena de sustituciones explícita:** α=βh²/8ma², π/4α, 2πma²/βh², 2πmkT/h², V=a³ — cada sustitución escrita (la maquinaria se muestra, no se resume).
- **La equipartición NOMBRADA al final de derivarla** — el sello conceptual llega tras el cálculo (no como postulado de apertura): «This is the Equipartition Theorem».
- **El van der Waals como «reconoce la ecuación de estado»:** la Q se da construida (a, b sin motivación microscópica) y el estudiante deriva p — MISMO formato que Example 17-4 de 18a (que el profesor ya entregó): el ejercicio aplicado.
- **Grafías conservadas:** «undistinguishable» (sistemático), «independant», «ξ ε_i^a» con ξ (trazo), «h⋯» en las sumas, «For Bc sons» («For bosons» — ver erratas), «The're are».

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** cómo la estructura de las sumas (independientes vs restringidas) codifica la física de distinguibilidad, y cómo de la función de partición del gas ideal sale TODO lo que la termodinámica clásica postulaba (U=3/2RT, PV=RT) — e incluso el van der Waals.

**Lagunas didácticas del material (para la web):**
1. **La justificación de suma→integral:** el apunte la aplica sin discusión (el libro la justifica con la Figura 18.1 y los problemas 18-2/18-41 de 18p) — la web debe mostrar el argumento visual (rectángulos≈curva) y los órdenes de magnitud (n~10⁶).
2. **El /2! de BE con diagonales:** el despliegue de la pág. 4 marca (ε_i+ε_i) como casos especiales — la sutileza de por qué la forma ∑∑/2! es aproximada para las diagonales NO se discute (la web debe marcarla con cuidado, sin falsear: la forma exacta es la suma restringida j>i para FD; para BE la suma con i≤j).
3. **La equivalencia de las dos formas de FD** (j>i vs ∑∑/2!): «tantamount to writing» — merece demostración visual (el triángulo de parejas).
4. **La conexión q_trans ↔ Φ(ε) de 13p:** el conteo del octante (Lote 1) y esta q son DOS vistas del mismo objeto (la degeneración ω(ε) del Problem 18-42) — la web puede tender el puente retrospectivo.
5. **La pág. 10 (reparada):** la derivación ⟨P⟩=kT∂lnQ/∂V desde P_i=−∂E_i/∂V — un puente que la web debe conservar (la identidad aparece aquí DERIVADA por primera vez en el curso, con la suma ponderada explícita).
6. **El teorema de equipartición:** llega como consecuencia del 3/2 — la web puede enunciarlo general (kT/2 por grado cuadrático) mostrando sus límites (falla para vibración a baja T — el hueco que el Einstein de la 20 y el McQuarrie 18-26 llenan).

**Ejercicios representativos a preparar (desde el material):**
1. El despliegue 2×4: escribir las 10 parejas BE y las 6 FD y verificar contra las fórmulas (con el caso distinguible 16 para el contraste).
2. Derivar q_trans completa (factorización de la triple suma → integral gaussiana → V=a³) — EL ejercicio central (en paralelo con 18p 18-2/18-41).
3. Sacar U=3/2NkT de Q (con Stirling) y verificar la equipartición por direcciones.
4. Sacar PV=RT de (∂lnQ/∂V) — y explicar por qué SOLO q_trans contribuye a P.
5. Derivar el van der Waals desde la Q dada (el clásico «reconoce la ecuación de estado») — con el Example 17-4 de 18a como material paralelo.

**Conceptos que requerán desarrollo progresivo:** q_rot/q_vib de moléculas (18p §18-3+, solo libro por ahora), la conexión con la S del gas ideal (Nota 15 — falta aquí el puente S=f(Q) que la tabla de la 17 da), y el N! de Gibbs ya presente en Q (la paradoja sigue viva en paralelo).

## Anexo — Erratas y deslices de transcripción

1. **Pág. 2:** «label the individual particle energy levels by ξ ε_i^a» y «E_I=ε_i^a+ξ_j^b+ε_k^c+⋯ε» — el ξ es grafía de trazo por ε (los superíndices a,b,c sí son del original); «ξ_j^b»=ε_j^b.
2. **Pág. 4 (despliegue BE):** las columnas 3–4 transcritas con repeticiones confusas («ε_3+ε_3» repetida; «ε_4+ε_4» etc.) — el despliegue correcto son las 10 parejas i≤j; las marcas (círculos/cajas) señalan justamente las DIAGONALES i=j. «The state status» = «The states [circled] have two identical…»; «For Bc sons» = «For bosons» — grafía del original/trazo.
3. **Pág. 5 (FD):** el tercer par transcrito «ε_3+ε_4» en la línea de ε_1+ε_4/ε_2+ε_4 debería ser ε_2+ε_4 (la lista de 6: 12,13,14,23,24,34) — desliz de transcripción; «The're are only 6 states» = «There are».
4. **Pág. 5 (BE general):** los límites transcritos «∑_{i=1}^{N}» — el límite correcto es el número de NIVELES (la caja muestra la estructura; el resultado final q^N/N! lo corrige); en FD (pág. 6) igual.
5. **Pág. 8:** «∑e^{-αβh²/8ma²}» — el exponente de la primera línea es e^{-αn²} con α=βh²/8ma² (definido en la línea siguiente); la transcripción funde los dos.
6. **Pág. 9:** «(d lnQ/dβ)=−(3N/2)(1/β)=−(3/2)NkT» — la cadena de signos se enreda en el trazo; el resultado U=+3/2NkT (encajado) es el correcto.
7. **Pág. 10 (reparada):** «Equation of state from a parti'tiom function», «The avarage prissure» — grafías del original; el símbolo ⟨P⟩ transcrito con tachones («Pw»/#) del trazo original; la derivación es la descrita en C.5.
8. **Pág. 11:** «q(N,T)» en la primera Q — q(V,T) (el V se pierde en el trazo); consistente con el resto.
9. **Pág. 12:** «+N ln N−N» en ln Q — el término de Stirling escrito en dos líneas (continuidad del renglón); p=NkT/(V−Nb)−aN²/V² ✓ la ecuación de van der Waals final.
