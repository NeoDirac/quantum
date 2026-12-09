# NOTA 21 — Problems on Quantum Statistics (Problemas de estadística cuántica)

**Lote de recepción:** 2 · **Archivo origen:** `21 Quamtun Statistics Problems.pdf` (15 págs.; «Quamtun» — errata del NOMBRE DE ARCHIVO; el título del documento es «Problems on Quantum Statistics») · **Fecha de clase:** 26-4-2025 · **Analizada:** 2026-12-09
**Estado:** completa como cuaderno de problemas (Problema 1 desarrollado; Problema 2 con la respuesta de (a) cortada en ln Ξ — (b), (c), (d) sin desarrollar; págs. 10, 14 y 15 en blanco) · **Transcripción VLM:** `transcripts/TRANS-L2-N21.md`

## A. Identificación

- Número original de Nota: **21**. Cabecera: «(21) Statistical Physics — 26-4-2025 — (1)» (con «st» tachado); marcas circulares de página (②, ③, …).
- Título (pág. 1): **«Problems on Quantum Statistics»**.
- Es un **cuaderno de PROBLEMAS** (no nota expositiva): la resolución manuscrita en vivo de dos problemas.
  - **Problema 1 (págs. 1–9):** conteo explícito de estados para 2 partículas idénticas no interactuantes con espectro $\varepsilon_n=n\varepsilon$ y degeneración $(2n+1)$ — $\Omega^{BE}_{odd}$, $\Omega^{BE}_{even}$ con verificaciones numéricas, la enumeración de las funciones de onda, triplet/singlet con espín, $\Omega^{FD}=4\,\Omega^{BE}$, $\Omega^{MB}$, las relaciones entre las tres y el paso de $\Omega(N)$ a Q con el truco de derivar bajo la suma.
  - **Problema 2 (págs. 11–13), «Another illustration»:** sistema de partículas indistinguibles por números de ocupación $\{n_i\}$ con tope M — el gran canónico, Ξ como producto, ln Ξ como integral con la densidad de estados $g(\varepsilon)$; enunciado en partes (a)–(d), con (a) respondida hasta ln Ξ.
- **Cronología destacada:** la clase de esta nota (26-4-2025) es ANTERIOR a la de la Nota 19 (30-4-2025) — el profesor ejercitó la estadística cuántica antes de la nota expositiva de distribuciones; la numeración no sigue el orden de fechas (se documenta, no se interpreta más).
- Págs. 10, 14 y 15 en blanco (la 10 entre el truco de derivar y el Problema 2 — posible continuación de clase no recibida: sin verificar).

## B. Objetivo pedagógico

- Punto de partida: aplicar TODO el bloque de estadística cuántica (Notas 17, 18, 19) a dos problemas concretos, resolviéndolos a mano.
- Problema 1: un sistema de 2 partículas idénticas con niveles $\varepsilon_n=n\varepsilon$ y degeneración $(2n+1)$: contar $\Omega(E=N\varepsilon)$ para bosones (con N par/impar) y fermiones (con espín), comparar con MB y construir la Q canónica.
- Problema 2: el modelo general de ocupaciones $\{n_i\}$ con tope M por estado — el formalismo gran canónico unificado (Ξ como producto de sumas truncadas, ln Ξ como integral sobre la densidad de estados).
- Qué entrena: el conteo CON degeneración (la generalización de las tablas 9/6/3 de la Nota 18), las funciones de onda simétricas/antisimétricas con espín (triplet/singlet), las fórmulas de sumas de potencias ($\sum n$, $\sum n^2$), el control de paridad para no contar dos veces, el truco de derivar bajo la suma $\left(-\partial/\partial\lambda\right)^n$, la Ξ de ocupaciones con corte M y la densidad de estados.
- Resultados clave: $\Omega^{BE}_{odd}=\frac13N^3+N^2+\frac76N+\frac12$; $\Omega^{BE}_{even}=\frac13N^3+\frac32N^2+\frac{13}6N+1$ (verificados: N=1 → 3, N=2 → 14); $\Omega^{FD}=4\,\Omega^{BE}$; $\Omega^{MB}=(2S+1)^2\{\frac13N^3+\frac12N^2+\frac76N+\frac12\}$; $\Xi=\prod_i\frac{1-q_i^{M+1}}{1-q_i}$; $\ln\Xi\cong g_s\int_0^\infty d\varepsilon\,g(\varepsilon)\ln\frac{1-q(\varepsilon)^{M+1}}{1-q(\varepsilon)}$.
- Propósito: que el estudiante HAGA el conteo real con degeneraciones — el paso de las tablas mínimas de la Nota 18 a la maquinaria general, y del microcanónico Ω(N) al canónico Q.

## C. Reconstrucción del contenido académico

### Problema 1 — Dos partículas idénticas con niveles degenerados (págs. 1–9)

#### C.1. Enunciado (pág. 1)
- «Consider 2 non-interacting identical particles satisfying $\hat H\Psi_m(1,2)=E_m\Psi_m(1,2)$.» Puede haber M niveles $\{E_n\}_{n=1}^M$. Para cada nivel, la función de onda de dos partículas puede ser simétrica o antisimétrica:
  $$\Psi_n^{sym}(1\,2)=\Psi_{n_1,n_2}^{(sym;\,1,2)}=\frac1{\sqrt2}\left(\psi_{n_1,m_1}^{(1)}\psi_{n_2,m_2}^{(2)}+\psi_{n_2,m_2}^{(1)}\psi_{n_1,m_1}^{(2)}\right)$$
  $$\Psi_n^{antisym}(1\,2)=\Psi_{n_1,n_2}^{(antisym;\,1,2)}=\frac1{\sqrt2}\left(\ \qquad-\qquad\ \right)\ \text{(misma estructura con «−»)}$$
- Energía de cada partícula: $E_{n_1}=n_1\varepsilon$; «for every energy level $E_n$ there are $(2n_1+1)$ degenerate states» — el índice degenerado es $m_1=1,\ldots,2n_1+1$ (la transcripción garblea el índice — Anexo).
- Sin interacción: $E_n=\varepsilon_{n_1}+\varepsilon_{n_2}=n_1\varepsilon+n_2\varepsilon$; la energía TOTAL del sistema es $E=N\varepsilon$ ⇒ los pares de números cuánticos $(n_1,n_2)=(n,\,N-n)$ con $E_n=n\varepsilon+(N-n)\varepsilon=N\varepsilon$.

#### C.2. Estructura de niveles y los dos casos de paridad (pág. 2)
- Niveles $E_0,E_1,\ldots,E_N$ (todos con $E=N\varepsilon$), cada uno con degeneración $m=1,\ldots,(2n+1)$: n=0 → m=1; n=1 → m=1,2,3; n=2 → m=1,…,5; etc.
- **Dos casos** (para no contar dos veces cada par $\{n,N-n\}$):
  - N impar: $n_1=n$, $n_2=N-n$, con $n=0,1,\ldots,\frac{N-1}2$ (n₁ ≠ n₂ siempre).
  - N par: $n=0,1,\ldots,\frac N2$ (incluye el caso diagonal $n_1=n_2=N/2$).
- «For symmetric status (Bosons) if $m_1\neq m_2$ there are $(2n_1+1)(2n_2+1)$ different $\Psi^{sym}_{m_1m_2}(1,2)$ states» [con mezcla m/n en la transcripción — Anexo].

#### C.3. Ω^BE para N impar (págs. 2–3)
- $$\Omega^{BE}_{odd}(E)=\sum_{n=0}^{(N-1)/2}(2n+1)\,(2(N-n)+1)=\sum_{n=0}^{(N-1)/2}\left(4n(N-n)+2n+2(N-n)+1\right)$$
- Reagrupación: $\sum\{4nN-4n^2+(2N+1)\}=4N\sum n-4\sum n^2+(2N+1)\sum1$ con las fórmulas de sumas:
  $$\sum_{n=0}^{(N-1)/2}n=\frac18(N-1)(N+1)\qquad\sum_{n=0}^{(N-1)/2}n^2=\frac1{24}(N-1)(N+1)N\qquad\sum_{n=0}^{(N-1)/2}1=\frac{N-1}2+1$$
  («There are $(N-1)/2$ terms counting from $n=1$. We add another one for $n=0$»).
- $$\boxed{\Omega^{BE}_{odd}(E)=\frac13N^3+N^2+\frac76N+\frac12}$$
- **Verificación N=1:** $\frac13+1+\frac76+\frac12=\frac{2+6+7+3}{6}=\frac{18}6=3$ — con la tabla de 3 columnas ($\epsilon,0,0$ / $0,\epsilon,0$ / $0,0,\epsilon$): «three degenerate states for $n_2=1$ when $n_1=0$» — para $E=\epsilon$, $n_1=0$, $n_2=1$ hay 3 estados ✓.

#### C.4. Ω^BE para N par (pág. 4)
- $$\Omega^{BE}_{even}(E)=\sum_{n=0}^{N/2}(2n+1)(2(N-n)+1)=4N\sum_{n=0}^{N/2}n-4\sum_{n=0}^{N/2}n^2+(2N+1)\sum_{n=0}^{N/2}1$$
- Fórmulas: $\sum n=\frac{N^2}8+\frac N4$; $\sum n^2=\frac{N^3}{24}+\frac{N^2}8+\frac N{12}$; $\sum1=\frac N2+1$ («There are $N/2$ terms from 1 to $N/2$. We add one more for $n=0$»).
- $$\boxed{\Omega^{BE}_{even}(E)=\frac13N^3+\frac32N^2+\frac{13}6N+1}$$
- **Verificación N=2:** $\frac83+6+\frac{13}3+1=\frac{8+18+13+3}{3}=\frac{42}3=14$ — desglose: n=0 $\{n_1=0,n_2=2\}$: $g_{n_1}g_{n_2}=1\times5=5$; n=1 $\{n_1=1,n_2=1\}$: $3\times3=9$; total $5+9=14$ ✓.

#### C.5. Enumeración explícita y el espín: triplet y singlet (pág. 5)
- Para N=2, bosones, las funciones simétricas disponibles se enumeran: bloque $(n_1=0,m_1=1)\times(n_2=2,m_2=1..5)$ → 5 funciones $\Psi^{sym}$; bloque $(n_1=1)\times(n_2=1)$ → 9 funciones (enumeradas por bloques de $m_1$: $\psi^{(1)}_{1,m_1}\psi^{(2)}_{1,m_2}$, $m_1,m_2\in\{1,2,3\}$).
- **Fermiones (espín ½):** la función total antisimétrica se construye como producto espacio × espín. Espacio antisimétrico × espín simétrico:
  $$\Psi^{ant}_m(1,2)=\frac1{\sqrt2}\left(\psi^{(1)}_{n_1m_1}\psi^{(2)}_{n_2m_2}-\psi^{(1)}_{n_2m_2}\psi^{(2)}_{n_1m_1}\right)\times\begin{cases}\alpha(1)\alpha(2)\\[2pt]\frac1{\sqrt2}\left[\alpha(1)\beta(2)+\beta(1)\alpha(2)\right]\\[2pt]\beta(1)\beta(2)\end{cases}$$
  «These wf are antisymmetric because they are the product of an antisymmetric space function times a symmetric spin function. These wf form a **Triplet**.»
- **El singlete antisimétrico:** espacio simétrico × espín antisimétrico:
  $$\Psi^{ant}(1,2)=\frac1{\sqrt2}\left(\psi^{(1)}_{n_1m_1}\psi^{(2)}_{n_2m_2}+\psi^{(1)}_{n_2m_2}\psi^{(2)}_{n_1m_1}\right)\times\frac1{\sqrt2}\left(\alpha(1)\beta(2)-\beta(1)\alpha(2)\right)$$
- ⚠ el ×4 que sigue (C.6) cuenta 3 tripletes + 1 singlete por configuración — exacto para $m_1\neq m_2$, no para la diagonal (ver F.3).

#### C.6. Ω^FD y la degeneración de espín (pág. 6)
- «For Fermions we also differentiate between N even and N odd. But in each case, there are 4 possibilities due to spin. So»
  $$\Omega^{FD}_{odd}(E)=4\,\Omega^{BE}_{odd}(E)\qquad\Omega^{FD}_{even}(E)=4\,\Omega^{BE}_{even}(E)$$
- [Margen: «The degeneracy for $s=1/2$ is $g_s=(2s+1)=2$. The total spin degeneracy is $(2s+1)(2\bar s+1)=(2s+1)^2=4$.»]

#### C.7. La Q canónica desde Ω(N) y la Ω^MB (págs. 6–7)
- $$Q(V,T)=\sum_E\Omega(E)\,e^{-\beta E}$$; «However because $\Omega(E)$ can be rewritten as a function of $N$»: $Q(V,T)=\sum_{N=0}^\infty\Omega(N)\,e^{-\beta N\varepsilon}$ — la suma sobre N pares e impares se separa ($\Omega_{even}$, $\Omega_{odd}$).
- **Para partículas distinguibles (distribución MB):**
  $$\Omega^{MB}=\frac1{2!}(2s+1)^2\sum_{n=0}^{N}(2n+1)(2(N-n)+1)=\frac{(2S+1)^2}{2}\sum_{m=0}^{N}\left[4mN-4m^2+(2N+1)\right]$$
- Desarrollo con $\sum_{0}^{N}n=\frac{N^2}2+\frac N2$, $\sum_0^Nn^2=\frac13N^3+\frac12N^2+\frac16N$, $\sum_0^N1=N+1$:
  $$4N\sum n=2N^3+N^2\qquad\text{(⚠ desliz de álgebra — Anexo)}\qquad -4\sum n^2=-\frac43N^3-2N^2-\frac23N\qquad(2N+1)(N+1)=2N^2+3N+1$$
  $$\Omega^{MB}=(2S+1)^2\left\{\frac13N^3+\frac{N^2}2+\frac76N+\frac12\right\}\quad\text{«already divided by 2»}$$

#### C.8. La pregunta de consistencia y las relaciones entre las tres (pág. 8)
- «Question: does the $\Omega^{MB}$ for even and odd satisfy the BE distribution?» — con la suma completa (sin ½ ni espín): $\Omega^{MB}=\frac23N^3+N^2+\frac73N+1$: N=1 → $\frac{2+3+7+3}3=\frac{15}3=5$; N=2 → $\frac{16+12+14+3}3=\frac{45}3=15$ [grafías con desliz numérico en la transcripción — Anexo].
- La tabla $\binom{0\ 2}{1\ 1}$ con la anotación «**need a correction factor**» — los pares $(n_1,n_2)$ de N=2; el caso diagonal (1,1) es el que requiere corrección (ver F.3).
- Relaciones (recuadradas las dos últimas):
  $$\Omega^{BE}_{even}=\Omega^{BE}_{odd}+\frac12(N+1)(N+1)$$
  $$\Omega^{MB}=\Omega^{BE}_{odd}-\frac{N^2}2\qquad\qquad\Omega^{MB}=\Omega^{BE}_{even}-\frac12(N+1)^2-\frac{N^2}2$$

#### C.9. De Ω(N) microcanónica a Q canónica: el truco de derivar (pág. 9)
- «How to go from a microcanonical distribution $\Omega(E)\equiv\Omega(N)$ to the Canonical partition function»: $Q(V,T)=\sum_{N=0}^\infty\Omega(N)e^{-N\beta\epsilon}$.
- Con $\lambda=\beta\epsilon$ y $x=e^{-\lambda}$: $\sum_{N=0}^\infty e^{-\lambda N}=\sum x^n=\frac1{1-x}$, y el truco de derivar (el de la Nota 14p, elevado a potencia n-ésima):
  $$\sum_{N=0}^{\infty}N^n e^{-\lambda N}=\left(-\frac{\partial}{\partial\lambda}\right)^n\frac1{1-e^{-\lambda}}$$
- Aplicado a $\Omega^{BE}_{even}$ (la nota usa el polinomio «even» para todo N — Anexo):
  $$Q^{BE}(V,T)=\sum_{N=0}^{\infty}\left(\frac13N^3+\frac32N^2+\frac{13}6N+1\right)e^{-N\beta\epsilon}$$
  $$=\frac13\left(-\frac{\partial}{\partial\lambda}\right)^3\frac1{1-e^{-\lambda}}+\frac32\left(-\frac{\partial}{\partial\lambda}\right)^2\frac1{1-e^{-\lambda}}+\frac{13}6\left(-\frac{\partial}{\partial\lambda}\right)^1\frac1{1-e^{-\lambda}}+\left(-\frac{\partial}{\partial\lambda}\right)^0\frac1{1-e^{-\lambda}}$$
- **La nota corta aquí:** las derivadas no se evalúan; la pág. 10 está en blanco (hueco documentado — ver F).

### Problema 2 — Partículas indistinguibles por números de ocupación con tope M (págs. 11–13)

#### C.10. Enunciado (págs. 11–12) — «Another illustration»
- Sistema de partículas indistinguibles especificado así: (i) estados de una partícula, etiquetados por i, con energía $\varepsilon_i$, degenerados para partículas de espín no nulo; (ii) cada estado multipartícula ↔ un conjunto de números de ocupación $\{n_i\}$, con $n_i=0,\ldots,N$; cada conjunto distinto = estado distinto.
- **(a)** Con el ensemble gran canónico, hallar la expresión de la presión P, del número medio $\langle N\rangle$ y de la energía interna $U=\langle E\rangle$; con $\varepsilon_i=\frac{|\vec p_i|^2}{2m}$ y espacio de dimensión $d\ge3$.
- **(b)** Obtener la probabilidad $P_i(n_i,T,\mu)$ de hallar $n_i$ partículas en el estado i a temperatura T; calcular la fluctuación cuadrática media $(\Delta n_i)^2=\langle(n_i-\langle n_i\rangle)^2\rangle$ en términos de T.
- **(c)** Obtener la ocupación media $\langle n(\varepsilon)\rangle$ de un nivel de energía ε y evaluar en T=0.
- **(d)** «How, if at all, can we recover from this model the thermodynamics of particles obeying the Bose-Einstein, Fermi-Dirac and Maxwell-Boltzmann statistics?»

#### C.11. Respuesta de (a) desarrollada en el cuaderno (págs. 12–13)
- Representación de números de ocupación: $E=\sum_i n_i\varepsilon_i\equiv E_{\{n_i\}}$ y $N=\sum_i n_i$.
- La función de partición gran canónica:
  $$\Xi(V,T,\mu)=\sum_{\{n_i\}}e^{-\beta E_{\{n_i\}}}e^{\beta\mu N}=\sum_{\{n_i\}}e^{-\beta\sum_i n_i(\varepsilon_i-\mu)}=\prod_{i=1}^{\infty}\ \sum_{n_i=0}^{M}e^{-\beta n_i(\varepsilon_i-\mu)}$$
  «Let us notice that in general M is infinite» — M es el tope de ocupación por estado.
- Con $q_i=e^{-\beta(\varepsilon_i-\mu)}$: $\sum_{n_i=0}^{\infty}q_i^{\,n_i}=\frac1{1-q_i}$, y la **suma truncada**:
  $$\sum_{n_i=0}^{M}q_i^{\,n_i}=\frac1{1-q_i}-\frac{q_i^{M+1}}{1-q_i}$$
  demostrada por el profesor **por división larga** (dibujo, pág. 13): $\frac{q_i^{M+1}}{1-q_i}=\sum_{m_i=M+1}^{\infty}q^{m_i}$.
- Por tanto:
  $$\ln\Xi=\sum_i\ln\frac{1-q_i^{M+1}}{1-q_i}$$
- **Aproximación por integral** «when the energy levels are closely distributed»:
  $$\ln\Xi(V,T,\mu)\cong g_s\int_0^{\infty}d\varepsilon\ g(\varepsilon)\,\ln\left(\frac{1-q(\varepsilon)^{M+1}}{1-q(\varepsilon)}\right)$$
- Definiciones del profesor: $g_s=(2s+1)$ es la degeneración de espín de la partícula; $g(\varepsilon)$ es la «energy density… known as the **"density of states"**» — «can be calculated by determining how many states are between $\varepsilon$ and $\varepsilon+d\varepsilon$».
- **La respuesta se corta aquí:** (b), (c) y (d) quedan sin desarrollar en el cuaderno (págs. 14–15 en blanco).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 18 (las tablas 2×3 — 9/6/3 — que el Problema 1 generaliza con degeneración $(2n+1)$; el formalismo unificado $\Xi=\sum_{\{n_k\}}g\{n_k\}e^{-\beta\sum n_k(\varepsilon_k-\mu)}$ de su pág. 7, que el Problema 2 ES con tope M; la simetría/antisimetría de su pág. 1), Nota 17 (el gran canónico Ξ y sus derivadas — la parte (a) pide exactamente eso), Nota 19 (Q canónica desde Ω; la clase expositiva posterior: 30-4 vs 26-4), Nota 14p (el truco de derivar bajo la suma — aquí $\left(-\partial/\partial\lambda\right)^n$), Nota 13/13p (el espectro y el conteo reticular — herramienta para la $g(\varepsilon)$ de $\varepsilon=p^2/2m$), MQ del usuario (triplet/singlet, espines α/β — cruce inter-asignaturas explícito, Griffiths §5.1).
- **Habilita:** → las **distribuciones de ocupación $\langle n_k\rangle$** (el gran pendiente del Lote 1): el Problema 2(b)(c) las PIDE por primera vez — pero el cuaderno NO las desarrolla (la respuesta se corta en ln Ξ): **siguen pendientes**; → la **densidad de estados $g(\varepsilon)$**, que aparece aquí NOMBRADA y definida por primera vez (resuelve la laguna «NOMBRAR densidad de estados» registrada para la 13p); → el parámetro M como interpolación FD (M=1) ↔ BE (M=∞) — exactamente lo que la parte (d) pide recuperar.
- Duplicaciones/continuaciones: el Problema 1 es la versión CON degeneración de las tablas de la Nota 18 (mismo patrón didáctico: contar antes de formular); la Ξ del Problema 2 es la Ξ unificada de la Nota 18 pág. 7 con el corte M añadido (continuación directa, no duplicación); el «need a correction factor» (pág. 8) retoma el conteo de la tabla MB de la Nota 14/18.

## E. Metodología del profesor (aportes de ESTA nota)

- **La sesión de problemas como género propio:** la nota ES la resolución en vivo — con tachones, dudas anotadas («Question: does the $\Omega^{MB}$… satisfy the BE distribution?») y una autocorrección visible en el flujo.
- **Verificación numérica sistemática con el caso mínimo:** N=1 → 3 y N=2 → 14, con el desglose explícito (5+9) y la tabla de 3 columnas — el patrón «probar la fórmula en el caso más pequeño antes de creérsela».
- **El álgebra completa, no citada:** las fórmulas de $\sum n$ y $\sum n^2$ desplegadas paso a paso con la nota de conteo de términos («There are N/2 terms from 1 to N/2. We add one more for n=0»).
- **La enumeración de las funciones de onda una a una** (pág. 5) — el conteo abstracto hecho lista explícita (5+9 funciones bosónicas del N=2).
- **El control de paridad como técnica de conteo** (pág. 2): dividir N par/impar para no contar dos veces los pares $\{n,N-n\}$ — una técnica de conteo que aparece aquí por primera vez.
- **Definiciones al margen cuando se usan** (degeneración de espín $g_s=2s+1$; densidad de estados).
- **Demostración por división larga** (pág. 13): la suma truncada se prueba con el algoritmo de la división dibujado — la aritmética clásica al servicio del álgebra.
- **El problema enunciado por partes (a)–(d) con respuesta parcial:** el cuaderno desarrolla (a) y DEJA el resto — junto con la pág. 10 en blanco, sugiere continuación en clase posterior (sin verificar).
- **Grafías del profesor conservadas:** «Bosous», «Theri are… terans… Wi add» (pág. 4), «wavefunctin» (pág. 5), «calalatid» (pág. 13), «Quamtun» (nombre del archivo).

## F. Orientación didáctica para la Fase 2 (cuaderno de problemas)

**Qué se estudia:** el conteo real de estados con degeneración para las tres estadísticas; la construcción triplet/singlet; el paso del microcanónico Ω(N) al canónico Q; y el modelo general de ocupaciones con tope M en el gran canónico.

**Versiones web interactivas prioritarias (de ESTA nota):**
1. **El Problema 1 completo (★★★):** elegir N (par/impar) y la estadística (BE/FD/MB); ver los pares $(n,N-n)$, la degeneración $(2n+1)$ de cada nivel, la suma acumulándose hasta Ω, y las verificaciones N=1 (→3) y N=2 (→14) como casos de control. Es EL ejercicio integrador del bloque de estadísticas.
2. **El diagrama triplet/singlet (★★★):** las 4 combinaciones espacio×espín (espacio simétrico × espín antisimétrico = singlete; espacio antisimétrico × espín simétrico = triplet ×3) — conexión directa con la MQ del usuario (Griffiths).
3. **La suma truncada $\sum_{n=0}^M q^n=\frac{1-q^{M+1}}{1-q}$ (★★):** slider de M mostrando la convergencia $M\to\infty$ a $\frac1{1-q}$, con M=1 (FD) y M=∞ (BE) como extremos — prepara la parte (d).
4. **El truco $\left(-\partial/\partial\lambda\right)^n$ sobre $\frac1{1-e^{-\lambda}}$ (★★):** versión interactiva del «truco de derivar» de la 14p — con las derivadas n=0..3 evaluadas (el hueco de la pág. 10) como ejercicio guiado.

**Lagunas didácticas detectadas:**
1. **El Problema 2 queda respondido solo hasta ln Ξ:** (b), (c), (d) enunciados sin desarrollar — la web NO debe presentar su desarrollo como contenido del profesor; puede completarlo como ejercicio guiado claramente marcado «complemento».
2. **La parte (c) — $\langle n(\varepsilon)\rangle$ a T=0 — es exactamente el pendiente $\langle n_k\rangle$ de la Nota 18:** sigue SIN desarrollo del profesor — mantenerlo como pendiente en el registro del curso.
3. **El conteo diagonal (n₁=n₂):** el «×4» de $\Omega^{FD}=4\Omega^{BE}$ y el $g^2$ (9) del bloque (1,1) cuentan configuraciones ORDENADAS $(m_1,m_2)$; para $m_1\neq m_2$ el ×4 = 3 tripletes + 1 singlete es exacto, pero en la diagonal (mismo estado espacial) solo el singlete es posible (×1, no ×4); el propio profesor anota «need a correction factor» (pág. 8) sin desarrollarla — la web debe aclarar el conteo de multisets; pendiente de verificación frente al original.
4. **La paridad N par/impar:** el porqué del corte $(N-1)/2$ vs $N/2$ (no contar dos veces $\{n,N-n\}$; el caso par incluye la diagonal) merece visual.
5. **$\varepsilon_i=|p_i|^2/2m$ con $d\ge3$ (parte a):** la $g(\varepsilon)$ en dimensión d queda implícita — el curso tiene la herramienta (la N-esfera de la 13p); la web puede conectarla sin inventar (la parte matemática es la de la 13p).
6. **El espectro modelo $\varepsilon_n=n\varepsilon$ con degeneración $(2n+1)$:** la nota no dice qué sistema físico lo realiza (¿rotador? ¿momento angular? — el $(2n+1)$ lo sugiere — sin verificar: no especular en la web sin más material).
7. **La serie generatriz:** $\sum_N\Omega(N)x^N$ con Ω polinómica es una función generatriz — el truco de derivar la evalúa; la web puede nombrar el concepto matemático subyacente (no nombrado en la nota).
8. **La pág. 10 en blanco:** las derivadas de la Q^BE quedaron sin evaluar — hueco documentado del cuaderno; posible continuación de clase no recibida.

**Ejercicios representativos a preparar (enunciado + camino):**
1. Reproducir $\Omega^{BE}_{odd/even}$ paso a paso (con las fórmulas de sumas) y verificar N=3 y N=4 contra el conteo directo por enumeración de pares.
2. Derivar las relaciones recuadradas de la pág. 8 ($even=odd+\frac12(N+1)^2$; $MB=even-\frac12(N+1)^2-\frac{N^2}2$) desde los polinomios.
3. Evaluar $\left(-\partial/\partial\lambda\right)^n\frac1{1-e^{-\lambda}}$ para n=0..3 y completar la Q^BE de la pág. 9 (el hueco de la pág. 10).
4. Completar el Problema 2(b) para M=1 y M=∞: $P_i(n_i)$ y $\langle n_i\rangle$; verificar contra las $\Xi^{FD}/\Xi^{BE}$ de la Nota 18 (marcado como complemento).
5. Calcular $g(\varepsilon)$ para $\varepsilon=p^2/2m$ en d dimensiones (con la N-esfera de la 13p) y completar el ln Ξ de la pág. 13 (complemento).

**Conceptos que requerirán desarrollo progresivo:** las distribuciones de ocupación $\langle n\rangle(\varepsilon)$ (el gran pendiente del curso), función generatriz / truco de derivar, densidad de estados en dimensión d, régimen de degeneración cuántica (tabla 17.1 de McQuarrie).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **Pág. 1:** «So $n_1$ can take any one of the $1,2,\cdots 2n_1+1$ values» — garble: el índice degenerado es $m_1$ ($m_1=1,\ldots,2n_1+1$), no $n_1$.
2. **Pág. 2:** «$(2m_1+1)(2m_2+1)$» — mezcla m/n: la degeneración del nivel $n$ es $2n+1$; la fórmula se refiere a los niveles $n_1,n_2$. Ídem «the total number of different states with Energy (N-1)/2 $E_n=N\varepsilon$» — garble: con $E_n=N\varepsilon$ y n hasta $(N-1)/2$.
3. **Pág. 4:** grafías «Theri are… terans… Wi add» («There are… terms… We add»); «Bosous» (pág. 5), «wavefunctin» (pág. 5), «calalatid» (pág. 13) — del original.
4. **Pág. 5:** el bloque de las 9 funciones repite «$\psi^{(1)}_{1,2}\psi^{(2)}_{1,2}$» (segunda fila, segunda entrada) — probablemente $\psi^{(1)}_{1,2}\psi^{(2)}_{1,1}$; la enumeración lista las 9 combinaciones ordenadas $(m_1,m_2)$.
5. **Pág. 7:** «$4N\sum n=4N\left(\frac{N^2}2+\frac12N\right)=2N^3+N^2$» — el álgebra da $2N^3+2N^2$; con el desliz, las verificaciones de la pág. 8 (5 y 15) no reproducen la suma directa (6 y 19). Con el álgebra corregida, además, la versión $/2!$ de $\Omega^{MB}$ sin espín coincide EXACTAMENTE con $\Omega^{BE}_{odd}$ — probablemente la respuesta a la «Question» de la pág. 8, oculta por el desliz. Verificar contra el original.
6. **Pág. 8:** el ejemplo N=1 transcribe «$\frac{2+3+7+7}{3}$» — el resultado $\frac{15}3=5$ requiere $\frac{2+3+7+3}{3}$; ídem «$\hat n_1=0$, $n_2=3$ [tachado: 2], $m_1=1$, $m_2=5$» — línea garbled (para N=1 el par es (0,1) con degeneraciones 1×3).
7. **Pág. 8:** «$\Omega^{MB}=\frac23N^3+N^2+\frac73N+1$» (la suma completa sin ½ ni espín) convive con la versión $/2!$ de la pág. 7 — dos objetos distintos transcritos con el mismo símbolo Ω^MB; unificar al implementar.
8. **Pág. 7:** el fragmento final «$\Omega^{FD}=\left(\frac{\ }{2}\right)^{DE}+\frac{N^2}2+\frac16N$» — garbled/incompleto (tachado en el original).
9. **Pág. 9:** el tercer término transcrito con «+» — la serie es $\left(-\partial/\partial\lambda\right)^n$ en los cuatro términos; ídem la Q^BE de la pág. 9 usa el polinomio «even» para todo N (la pág. 6 había separado even/odd) — simplificación o garble; verificar.
10. **Pág. 12:** «$e^{\mu N}$» — falta β: $e^{\beta\mu N}$ (la línea siguiente escribe $-\beta\sum n_i(\varepsilon_i-\mu)$).
11. **Pág. 13:** «$\ln\Xi=\sum_i\frac{1-q_i^{M+1}}{1-q_i}$» — falta el logaritmo interior: $\sum_i\ln\frac{1-q_i^{M+1}}{1-q_i}$ (la versión integral de la misma página sí lo trae).
12. **Pág. 13:** la división larga de la prueba está garbled («$\frac{q_i^{M+1}}{-q_i^{M+1}}\big|\frac{1-q_i}{\ldots}$»); el resultado $\frac{q^{M+1}}{1-q}=\sum_{m=M+1}^\infty q^m$ es el transcrito.
13. **Nombre del archivo:** «Quamtun Statistics Problems» — errata del NOMBRE DEL ARCHIVO («Quantum»); el título del documento es «Problems on Quantum Statistics».
14. **Pág. 6:** $\Omega^{FD}=4\,\Omega^{BE}$ — el ×4 es exacto para $m_1\neq m_2$ (3 tripletes + 1 singlete) pero sobreconta la diagonal (solo el singlete es posible) — ver F.3; el propio profesor anota «need a correction factor» (pág. 8).
