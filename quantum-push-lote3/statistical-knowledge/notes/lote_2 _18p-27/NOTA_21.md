# NOTA 21 — Quantum Statistics Problems (Problemas de estadística cuántica: conteo Ω(N) y el truco generador)

**Lote de recepción:** 2 · **Archivo origen:** `21 Quamtun Statistics Problems.pdf` (15 págs.; las 10, 14 y 15 en blanco) · **Fecha de clase:** 26-4-2025 · **Analizada:** 2026-12-09
**Estado:** completa en págs. 1–9 y 11–13 (3 págs. en blanco) · **Transcripción VLM:** `transcripts/TRANS-L2-N21.md`

## A. Identificación

- Número original de Nota: **21** («(21)» circular, pág. 1). Cabecera: «Statistical Physics — 26-4-2025».
- Título: **Problems on Quantum Statistics** (el archivo: «Quamtun Statistics Problems» — grafía del nombre de archivo).
- Temas que contiene: **PROBLEMA 1 (págs. 1–9):** el conteo completo de Ω(E) para 2 partículas idénticas con espectro degenerado E_n=nε con degeneración (2n+1): las funciones de onda simétrica/antisimétrica; el conteo BE para N par/impar con las sumas explícitas; el espín ½ y el singlete/triplete; Ω^FD=4Ω^BE; la Ω^MB con el 1/2!; las relaciones entre las Ω (encajadas); y el TRUCO GENERADOR: de Ω(N) microcanónica a Q canónica con (−∂_λ)^n sobre la serie geométrica. **PROBLEMA 2 (págs. 11–13, «Another illustration»):** el sistema por números de ocupación con (a)–(d) (Ξ gran canónica, P/⟨N⟩/U, fluctuaciones, ⟨n(ε)⟩ a T=0, recuperación de BE/FD/MB) — con la respuesta (a) iniciada (el producto con M finito y el ln Ξ integral).
- **Rol en la serie:** la nota de EJERCICIOS del bloque (entre la 20 y la 22): consolida 18/19 (contar, Q) con un problema completamente resuelto y anuncia la maquinaria de 25/26 (⟨n(ε)⟩, DOS, fluctuaciones).

## B. Objetivo pedagógico

- Punto de partida: 2 partículas idénticas no interactuantes con HΨ=EΨ y espectro E_n=nε con degeneración (2n+1) — un problema de CONTABILIDAD cuántica completo.
- Conocimiento previo: 18 (simetrías, tablas), 19 (el ejemplo 2 partículas), 14p (sumas y truco de derivar), la MQ del usuario (singlete/triplete — Griffiths §4.4.4/5.1).
- Qué quiere construir: (i) la Ω(N) exacta para las tres estadísticas con degeneración 2n+1; (ii) las relaciones entre las Ω; (iii) el puente Ω→Q vía operadores de derivada sobre la serie geométrica.
- Resultado al que llega: Ω^BE_odd=⅓N³+N²+7/6N+½, Ω^BE_even=⅓N³+3/2N²+13/6N+1, Ω^MB=(2S+1)²{⅓N³+N²/2+7/6N+½}, Ω^FD=4Ω^BE; las relaciones encajadas; y Q^BE como combinación de (−∂_λ)^n[1/(1−e^{-λ})].
- Propósito: entrenar el conteo explícito con degeneración — la habilidad que 22/24/26 requieren.

## C. Reconstrucción del contenido académico

### C.1. El problema 1: el sistema (pág. 1)
- «Consider 2 non-interacting identical particles satisfying ĤΨ_m^{(1,2)}=E_mΨ_m» con M niveles {E_n}; la pareja de funciones:
  $$\Psi^{sym}_{n_1n_2}(1,2)=\frac1{\sqrt2}\left(\psi_{n_1m_1}(1)\psi_{n_2m_2}(2)+\psi_{n_2m_2}(1)\psi_{n_1m_1}(2)\right)$$
  (la antisimétrica: la misma con −; en el original queda con el paréntesis en blanco a completar).
- **El espectro con degeneración:** E_{m_1}=n_1ε «pero para cada nivel E_n hay (2n_1+1) estados degenerados» — m_1 ∈ {1,…,2n_1+1} (la estructura del oscilador armónico 3D/rotador: degeneración 2n+1).
- E=E_{m_1}+E_{m_2}=n_1ε+n_2ε=Nε ⇒ las parejas (n_1=n, n_2=N−n).

### C.2. El conteo BE par/impar (págs. 2–4)
- Casos: N impar → n=0,…,(N−1)/2; N par → n=0,…,N/2.
- «For symmetric states (Bosons) if n_1≠n_2 there are (2n_1+1)(2n_2+1) different Ψ^sym states»:
  $$\Omega^{BE}_{odd}(E)=\sum_{n=0}^{(N-1)/2}(2n+1)(2(N-n)+1)=\sum\{4nN-4n^2+(2N+1)\}$$
- Las fórmulas de suma (n, n², 1) con (N−1)/2 — «There are (N−1)/2 terms counting from n=1. We add another one for n=0» (el conteo de términos explicado):
  $$\Omega^{BE}_{odd}(E)=\frac13N^3+N^2+\frac76N+\frac12$$
- **La verificación N=1:** Ω=3 («three degenerate states for n_2=1 when n_1=0») con la tabla de las 3 posiciones de ε; **N=2 (par):** Ω^BE_even=⅓N³+3/2N²+13/6N+1 → 14, verificada EXPLÍCITAMENTE: n=0 (n_1=0,g=1 × n_2=2,g=5 → 5) y n=1 (n_1=1,g=3 × n_2=1,g=3 → 9); 5+9=14 ✓.

### C.3. El despliegue de funciones para N=2 (pág. 5)
- Las Ψ^sym de (0,2): las 5 combinaciones con m_2=1..5; las de (1,1): el bloque 3×3=9 (las ψ_{1,m}(1)ψ_{1,m'}(2)+… con las llaves «3·3=9») — el conteo tocado función por función (el mismo patrón de las tablas 2×3 de la Nota 18).

### C.4. Fermiones, el espín y el singlete/triplete (págs. 5–6)
- «For Fermions we have a spin ½ wave function»: Ψ^ant(1,2)=(1/√2)(ψ_{n_1m_1}(1)ψ_{n_2m_2}(2)−ψ_{n_2m_2}(1)ψ_{n_1m_1}(2)) × los espines:
  - **Triplete:** {α(1)α(2); ½[α(1)β(2)+β(1)α(2)]; β(1)β(2)} — «these w.f. are anti-symmetric because they are the product of an anti-symmetric space function times a symmetric spin function»;
  - **Singlete:** (1/√2)(espacio SIMÉTRICO) × (1/√2)(α(1)β(2)−β(1)α(2)) — el producto antisimétrico-espín.
- **Ω^FD=4Ω^BE (par e impar):** «in each case, there are 4 possibilities due to spin» — con la anotación lateral: g_s=(2s+1)=2, «the total spin degeneracy is (2s+1)²» (=4).
- (El contenido de espín es EXACTAMENTE el prerrequisito de Griffiths §4.4.4/5.1 del usuario — el cruce inter-asignaturas más directo del lote.)

### C.5. La Q y la Ω^MB (págs. 6–8)
- Q(V,T)=∑_EΩ(E)e^{-βE} → «because Ω(E) can be rewritten as a function of N»: ∑_{N even}+∑_{N odd}.
- **La Ω^MB con el /2!:** $\Omega^{MB}=\frac{(2s+1)^2}{2}\sum_{n=0}^N(2n+1)(2(N-n)+1)=(2S+1)^2\{\frac13N^3+\frac{N^2}2+\frac76N+\frac12\}$ «already divided by 2».
- Verificaciones: N=1 → 5; N=2 → 15; «0,2 / 1,1 need a correction factor» (la marca del problema detectado).
- **Las relaciones (encajadas):**
  - $\Omega^{BE}_{even}=\Omega^{BE}_{odd}+\frac12(N+1)(N+1)$ (la diferencia diagonal n_1=n_2=N/2);
  - $\Omega^{MB}=\Omega^{BE}_{even}-\frac12(N+1)^2-\frac{N^2}2$.
- (La pág. 8 abre con «Question: does the Ω^MB for even and odd satisfy the BE distribution» — el autoexamen del profesor sobre su propia fórmula.)

### C.6. El truco generador Ω→Q (pág. 9) — la joya técnica
- «How to go from a microcanonical distribution Ω(E)≡Ω(N) to the canonical partition function»: Q(V,T)=∑_NΩ(N)e^{-Nβε} con λ=βε;
- **El operador de derivada sobre la serie geométrica:**
  $$\sum_{N=0}^\infty N^ne^{-\lambda N}=\left(-\frac\partial{\partial\lambda}\right)^n\sum_{N=0}^\infty e^{-\lambda N}=\left(-\frac\partial{\partial\lambda}\right)^n\frac1{1-e^{-\lambda}}$$
  (con x=e^{-λ}, x^N=e^{-λN} — el MISMO truco de «derivar respecto a p» registrado en 14p, ahora elevado a operador);
- Aplicado: $Q^{BE}_{even}=(\frac13(-∂_\lambda)^3+\frac32(-∂_\lambda)^2+\frac{13}6(-∂_\lambda)+1)\frac1{1-e^{-\lambda}}$ — la Q canónica COMPLETA desde la Ω polinómica en dos líneas.

### C.7. El problema 2 «Another illustration» (págs. 11–13)
- El enunciado (con el estilo de hoja de problemas de libro — ver D): sistema de partículas indistinguibles con estados i (ε_i, degenerados para espín no nulo) y números de ocupación {n_i}:
  - **(a)** el gran canónico para P, ⟨N⟩, U con ε_i=|p⃗_i|²/2m en d=3;
  - **(b)** la probabilidad P_i(n_i,T,μ) y la fluctuación cuadrática media (Δn_i)²=⟨(n_i−⟨n_i⟩)²⟩;
  - **(c)** ⟨n(ε)⟩ y su evaluación a T=0;
  - **(d)** «How, if at all, can we recover from this model the thermodynamics of particles obeying the BE, FD and MB statistics?».
- **La respuesta (a) iniciada:** E=∑n_iε_i, N=∑n_i;
  $$\Xi(V,T,\mu)=\sum_{\{n_i\}}e^{-\beta E_{\{n_i\}}}e^{\mu N}=\prod_{i=1}^\infty\sum_{n_i=0}^Me^{-\beta n_i(\varepsilon_i-\mu)}$$
  con q_i=e^{-β(ε_i−μ)}; «Let us notice that in general M is finite»:
  $$\sum_{n_i=0}^Mq_i^{n_i}=\frac1{1-q_i}-\frac{q_i^{M+1}}{1-q_i}=\frac{1-q_i^{M+1}}{1-q_i}$$
  (con la división larga de la pág. 13 como prueba); luego:
  $$\ln\Xi(V,T,\mu)\cong g_s\int_0^\infty d\varepsilon\,g(\varepsilon)\ln\left(\frac{1-q(\varepsilon)^{M+1}}{1-q(\varepsilon)}\right)$$
  con las definiciones: g_s=(2s+1) espín, g(ε) «the energy density. This is known as the "density of states"… calculated by determining how many states are between ε and ε+dε».
- **Las págs. 14–15 en blanco:** las respuestas (b)–(d) NO están escritas en estas páginas (el problema queda abierto — sin invención, se registra el corte).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** 18 (simetrías/tablas), 19 (2 partículas × 4 niveles — aquí con degeneración 2n+1), 14/14p (las sumas y el truco de derivar), 13pp (Γ no aparece — las sumas son directas).
- **Qué habilita:** la 22 (el conteo de modos con el octante: la misma Ω hecha geometría), la 25/26 (el problema 2 ES la hoja de ruta de las notas 25–26: ⟨n(ε)⟩, DOS, fluctuaciones) — la nota funciona como PUENTE de lo discrete (18/19) a lo continuo (22+).
- **El cruce con la MQ del usuario:** el singlete/triplete de la pág. 5 es literal Griffiths §4.4.4 (el helio/electrones del usuario) — aquí usado como pieza de conteo.
- **El estilo «Another illustration»:** el enunciado (a)–(d) con «Take the single particle energies…» tiene formato de HOJA DE PROBLEMAS de libro — candidato natural: las hojas de **David Tong** (citado por el profesor en la Nota 26 como «David Tong 2012») — sin confirmar en el original; se registra la hipótesis como «sin verificar».
- **El truco (−∂_λ)^n:** anticipa el ∂_λ ln Ξ de la Nota 25 (la derivada como extractor de conteos) — misma idea técnica en dos notas consecutivas.

## E. Metodología del profesor (aportes de ESTA nota)

- **La clase de ejercicios como nota:** el 26-4 (una semana después de la 19) el curso hace PROBLEMAS — el ritmo teoría/ejercicios alternado (nuevo en el registro: la 21 es la primera nota de problemas del curso recibido).
- **La verificación numérica obsesiva:** Ω(N=1)=3, Ω(N=2)=14 verificadas a mano CON las tablas de degeneración (1×5, 3×3) — el patrón «verificación fila a fila» elevado: cada fórmula se prueba en un caso pequeño.
- **El autoexamen:** «Question: does the Ω^MB for even and odd satisfy the BE distribution» — el profesor se pregunta en el pizarrón; «0,2 / 1,1 need a correction factor» — detecta y anota el problema SIN resolverlo en la página (la honestidad del corte).
- **El conteo función por función:** el despliegue de las 9+5 funciones de N=2 (pág. 5) — el conteo tocable del patrón 18.
- **Las cajas de relaciones:** Ω_even=Ω_odd+½(N+1)² y Ω^MB=Ω^BE−… encajadas — las RELACIONES entre estadísticas como resultados memorables (no solo las fórmulas absolutas).
- **El truco nombrado como técnica:** el (−∂_λ)^n presentado como «cómo pasar de microcanónica a canónica» — la maquinaria matemática como tema explícito.
- **Grafías conservadas:** «Energg», «Usrug» (using), «Their are», «evm» (even), «w.f.» — firma de puño.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el conteo exacto de estados para 2 partículas con espectro degenerado (2n+1) para las tres estadísticas, el papel del espín (4 estados), y el puente operacional de Ω(N) a Q(T) — más el problema-marco de los números de ocupación con fluctuaciones.

**Lagunas didácticas del material (para la web):**
1. **El problema 1 es IDEAL para la web:** completamente autónomo, verificable a mano, con tres estadísticas y espín — candidato a ficha de ejercicio integral (con el despliegue interactivo de las 14 funciones de N=2).
2. **La degeneración (2n+1) sin motivar:** el espectro nε con degeneración 2n+1 es el oscilador armónico 3D — la web debe NOMBRAR el sistema («¿de qué física es este espectro?») — el cruce con la MQ del usuario (el oscilador 3D de Griffiths §4.2).
3. **El corte del problema 2:** las partes (b)–(d) sin respuesta en el original — la web NO debe completarlas como si fueran del profesor; pueden desarrollarse en Fase 2 como complemento claramente marcado (son EL ejercicio integrador del bloque 25–26).
4. **La hipótesis Tong:** verificar la fuente del problema 2 antes de atribuirla (si se confirma, citar como material de referencia — el patrón McQuarrie/Greiner/Reif se extendería).
5. **La relación Ω_MB=Ω_BE−…:** la diferencia entre estadísticas COMO correcciones de conteo — pieza conceptual fina (el MB como BE con descontadas las diagonales y el 1/2).

**Ejercicios representativos a preparar (desde el material):**
1. El problema 1 completo guiado: verificar Ω^BE_odd/even con N=1,2 (las tablas 3/14) y derivar los polinomios.
2. El despliegue de las 14 funciones simétricas de N=2 (el 5+9) — interactivo.
3. El singlete/triplete: construir las 4 combinaciones de espín y verificar el conteo 4Ω^BE.
4. La relación Ω_even−Ω_odd=½(N+1)² (¿por qué exactamente la diagonal?).
5. El truco generador: aplicar (−∂_λ)^n a 1/(1−e^{-λ}) y reconstruir Q^BE.
6. El problema 2(a): la serie con M finito y el paso a ln Ξ integral (con la división larga como ejercicio de álgebra).

**Conceptos que requerirán desarrollo progresivo:** las respuestas (b)–(d) del problema 2 (fluctuaciones ⟨(Δn_i)²⟩=… y ⟨n(ε)⟩ a T=0 — material que las notas 25–26 desarrollan), y la identificación de la fuente del problema 2.

## Anexo — Erratas y deslices de transcripción

1. **Pág. 1:** la Ψ antisimétrica «(  −  )» — el paréntesis vacío ES del original (el espacio a completar del profesor); no es errata de transcripción.
2. **Pág. 1:** «m_1 can take any one of the 1, 2, ~2n_1+1 values» — el rango m_1∈{1,…,2n_1+1}; «E_{m_1}=n_1ε» mezcla índices (ε_{n_1}=n_1ε) — trazo.
3. **Pág. 2:** «Energg» = Energy; «(N-1)/2» como etiqueta — el subíndice del lugar de la suma.
4. **Pág. 3:** «Usrug» = Using; «∑_{n=0}^{(N-1)/2}1=(N−1)/2+1» con la nota de conteo de términos (correcta); el resultado ⅓N³+N²+7/6N+½ ✓ (verificado con N=1: 18/6=3 ✓).
5. **Pág. 4:** «Their are N/2 terms»; Ω^BE_even=⅓N³+3/2N²+13/6N+1 → N=2: 42/3=14 ✓ con la verificación 5+9 ✓.
6. **Pág. 5:** el despliegue (0,2)/(1,1) transcrito con estructuras garbled (las llaves 3×3 y el «up to 9 total») — el conteo 5+9=14 es el confiable; las ψ repetidas (ψ_{1,2}ψ_{1,2} dos veces) son trazo.
7. **Pág. 6:** «Ω^{MB}=1/2!(2s+1)²∑…» — el 1/2! escrito como prefactor (el «already divided by 2» de pág. 7 lo explicita); «Q(V,T)=∑_EΩ(E)e^{-βE}» con el exponente de la última línea «e^{-βE}» por e^{-βNε} (trazo; la pág. 9 lo corrige a e^{-Nβε}).
8. **Pág. 7:** el garble final «Ω=−Ω_even^BE+N²/2+N/6» con el sketch tachado de curvas Ω^MB/BE/FD — tachón del original; la relación limpia está encajada en pág. 8.
9. **Pág. 8:** Ω^BE_even transcrita expandida «⅓N³+N²+½N²+7/6N+N+½+½» — la forma reagrupada de la resta (el resultado encajado Ω_even=Ω_odd+½(N+1)² es el confiable; verificar: ⅓N³+N²+7/6N+½+½N²+N+½ = ⅓N³+3/2N²+13/6N+1 ✓ consistente).
10. **Pág. 8:** Ω^MB(N=1)=5 transcrito con el garble de fracciones (2/3+1+7/3+1=15/3=5 ✓); «n_2=1 (crossed out)… m_1=1 m_2=5» — trazos del original.
11. **Pág. 9:** «Q^BE_{evm}» = even; «∑N' e^{-λN}» = ∑N¹; «∑N^0 e^{-λN}» ✓.
12. **Pág. 12:** «Ξ=∑e^{-βE}e^{μN}» — el e^{+μN} transcrito (la forma estándar del curso usa e^{βμN}=e^{μ/kT·N} — verificado por la línea siguiente que funde a e^{-β∑n_i(ε_i−μ)} ✓ consistente).
13. **Pág. 13:** la división larga transcrita garbled (los q^{M+1} repetidos) — la identidad (1−q^{M+1})/(1−q) es la confiable; «ln ∑_i = ∑_i (1−q_i^{M+1})/(1−q_i)» — el ln de la pág. siguiente lo limpia a ln((1−q^{M+1})/(1−q)).
14. **Págs. 10, 14, 15 en blanco** — cortes de la fuente original (la respuesta (b)–(d) no incluida).
