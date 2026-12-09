# NOTA 23 — Bose Einstein Fermi Dirac Statistics (Reencuentro con las Ξ de la Nota 18; el fotón y el fonón como bosones)

**Lote de recepción:** 2 · **Archivo origen:** `23 Bose Einstein Fermi Dirac Statistics.pdf` (5 págs.) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L2-N23.md`

## A. Identificación

- Número original de Nota: **23**. Sin cabecera de fecha visible en la transcripción (marcador «2» circular arriba-izquierda en la pág. 1).
- Título: **Bose–Einstein and Fermi–Dirac Statistics — The Ideal Bose Gas and the Ideal Fermi–Dirac Gas** (subtítulo: el gas ideal de bosones y el gas ideal de fermiones).
- Temas que contiene: (i) la REESCRITURA completa de la función de partición gran canónica Ξ de suma sobre N a suma sobre configuraciones de ocupación {n_k} — el paso clave que la Nota 18 dejó en construcción; (ii) la evaluación explícita de Ξ_FD y Ξ_BE (con la serie geométrica); (iii) la forma unificada $\prod_k(1\pm e^{-\beta(\varepsilon_k-\mu)})^{\pm1}$; (iv) la conexión con DOS aplicaciones ya vistas: el gas de fotones (ensemble CANÓNICO con estadística BE) y el oscilador armónico del modelo de Einstein (q_ho como función de partición BE); (v) el anuncio del «ideal phonons».
- **Rol en la serie:** nota-RECORDATORIO y unificación: recapitula la maquinaria Ξ de las Notas 17/18 y la INTEGRA con las aplicaciones 20 (Einstein) y 22 (cuerpo negro) — prepara el terreno para la Nota 24 (Debye).

## B. Objetivo pedagógico

- Punto de partida: Ξ(V,T,μ)=∑_N e^{βμN}Q(N,V,T) con Q=∑_j e^{-βE_j} (la construcción de la Nota 17).
- Conocimiento previo: Notas 16–17 (Q y Ξ), 18 (los pesos g y las Ξ en construcción), 20 (q_ho del modelo de Einstein), 22 (el gas de fotones — la nota la cita: «In the calculation of the photon gas we used the canonical ensemble»).
- Qué quiere demostrar: que cuando N NO se conserva (ensemble gran canónico), la doble suma ∑_N∑_{n_k} COLAPSA a una suma independiente por nivel: Ξ=∑_{n_1}∑_{n_2}⋯∏_k(e^{-β(ε_k-μ)})^{n_k} — y que con eso, FD (n_k∈{0,1}) y BE (n_k=0..∞) se evalúan en dos líneas.
- Resultado al que llega: $\Xi_{FD}=\prod_k[1+e^{-\beta(\varepsilon_k-\mu)}]$ y $\Xi_{BE}=\prod_k[1-e^{-\beta(\varepsilon_k-\mu)}]^{-1}$ (ambas ENCAJADAS), la forma unificada, y las dos aplicaciones retrospectivas: Q del gas de fotones $\prod_k(1-e^{-\beta\varepsilon_k})^{-1}$ (sin μ) y $q_{h_0}=e^{-\beta\hbar\omega/2}/(1-e^{-\beta\hbar\omega})$ (BE con μ≡0 efectivamente).
- Propósito de los procedimientos: mostrar que la «magia» de las formas cerradas es SOLO álgebra: la restricción N=∑n_k se disuelve al reordenar la suma; la serie geométrica hace el resto.

## C. Reconstrucción del contenido académico

### C.1. La reescritura de Ξ: de ∑_N a ∑_{n_k} (págs. 1–2)
- Punto de partida (pág. 1): $\Xi(V,T,\mu)=\sum_{N=0}^\infty e^{\beta\mu N}Q(N,V,T)$ con $Q(N,V,T)=\sum_j e^{-\beta E_j}$, que «a su vez» se escribe por ocupaciones: $Q(N,V,T)=\sum_{\{n_k\}}e^{-\beta\sum_i\varepsilon_i n_i}$ con la condición $N=\sum_k n_k$ (anotación al margen: el índice ∑_i corregido a ∑_k — el profesor revisa su propia grafía en vivo).
- «In the canonical ensemble N is conserved. But in the grand canonical ensemble, N is not conserved and ranges over the values N = 0, …, ∞» — la razón por la que la doble suma aparecerá.
- Primera expansión explícita (pág. 1): Ξ = e^{βμ·0}Q(0,V,T) + e^{βμ·1}Q(1,V,T) + e^{βμ·2}Q(2,V,T) + ⋯ — el ensemble escrito término a término.
- La reescritura central (pág. 2): $\Xi(V,T,\mu)=\sum_{N=0}^\infty\sum_{\{n_k\}}e^{-\beta\sum_k(\varepsilon_k-\mu)n_k}$ — introducir μ en el exponente (restarlo a cada ε_k).
- El paso «exponencial de suma = producto de exponenciales» (pág. 2), hecho explícito paso a paso:
  $$e^{-\beta\sum_k(\varepsilon_k-\mu)n_k}=e^{-\beta[(\varepsilon_1-\mu)n_1+(\varepsilon_2-\mu)n_2+\cdots]}=\prod_k\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
- «Now, since for each N value, we have that N = ∑_k n_k, it follows that the {n_k} can take any value from n_k = 0 up to a maximum» — la disolución de la restricción: las ocupaciones se independizan:
  $$\Xi(V,T,\mu)=\sum_{n_1=0}^{n_1^{max}}\sum_{n_2=0}^{n_2^{max}}\cdots\prod_k\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

### C.2. La factorización de la suma y las dos estadísticas (pág. 3)
- La suma del producto se convierte en producto de sumas:
  $$\Xi(v,T,\mu)=\prod_k\sum_{n_k=0}^{n_k^{max}}\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
- **Fermi–Dirac (pág. 3):** «the n_k can have values of 0 and 1. Any state can be not occupied or occupied by only one particle»:
  $$\Xi_{FD}=\prod_k\left[(e^{-\beta(\varepsilon_k-\mu)})^0+(e^{-\beta(\varepsilon_k-\mu)})^1\right]\;\Rightarrow\;\boxed{\Xi_{FD}(v,T,\mu)=\prod_k\left[1+e^{-\beta(\varepsilon_k-\mu)}\right]}$$
- **Bose–Einstein (pág. 3):** «n_k can take values 0, 1, 2, … — no restriction on the occupation» (preparada aquí; se evalúa en la pág. 4).

### C.3. La serie geométrica y la forma unificada (pág. 4)
- Con $x=e^{-\beta(\varepsilon_k-\mu)}$: $\sum_{n_k=0}^\infty x^{n_k}=x^0+x^1+x^2+\cdots$ y «But $\sum_{i=0}x^i=\frac1{1-x}$», luego:
  $$\boxed{\Xi_{BE}(v,T,\mu)=\prod_k\frac1{1-e^{-\beta(\varepsilon_k-\mu)}}}$$
- La síntesis unificada (la firma de esta nota):
  $$\Xi_{\substack{FD\\BE}}(v,T,\mu)=\prod_k\left(1\pm e^{-\beta(\varepsilon_k-\mu)}\right)^{\pm1}$$
  (FD: 1+x con exponente +1; BE: 1−x con exponente −1 — la notación compacta que reúne ambas.)

### C.4. La aplicación retrospectiva 1: el gas de fotones (pág. 4)
- «In the calculation of the photon gas we used the canonical ensemble for Bose–Einstein statistics» — φ(v,T)=∏_k(∑_{n_k=0}^∞ e^{-βε_k n_k}) (SIN μ: el número de fotones no se cuenta) ⇒
  $$Q(v,T)=\prod_k\frac1{1-e^{-\beta\varepsilon_k}}\qquad\text{«Bose–Einstein partition function»}$$
  — el vínculo explícito con la Nota 22 (cuerpo negro), donde la ausencia de conservación de N hace innecesario el μ.

### C.5. La aplicación retrospectiva 2: el oscilador de Einstein como BE (pág. 5)
- «Also, in the calculation of the heat capacity of metal crystals (Einstein's model) we have used the Bose–Einstein partition function» — re-deriva q_ho (la MISMA de la Nota 20):
  $$q_{h_0}(T)=\sum_{n=0}^\infty e^{-\beta(n+\frac12)\hbar\omega}=e^{-\beta\frac{\hbar\omega}2}\sum_{n=0}^\infty\left(e^{-\beta\hbar\omega}\right)^n\;\Rightarrow\;\boxed{q_{h_0}=e^{-\beta\frac{\hbar\omega}2}\frac1{1-e^{-\beta\hbar\omega}}}$$
- Cierre de la nota: «This is a partition function of Bose–Einstein statistis. **We treat the vibrations by means of ideal phonons.**» — el anuncio conceptual de la Nota 24 (el fonón como cuasi-partícula bosónica del sonido).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 17 (Ξ definida), Nota 18 (los pesos g y el corte de las Ξ — ESTA nota la completa y la ordena), Nota 20 (q_ho del Einstein), Nota 22 (gas de fotones — se cita literalmente).
- **Qué habilita:** Nota 24 (Debye — el modelo es el gas de fonones construido aquí); Notas 26–27 (el gas ideal de FERMIONES con la misma Ξ_FD).
- **Duplicaciones/continuaciones:** solapamiento fuerte con la Nota 18 (págs. 7–9 del Lote 1): la Ξ_FD/Ξ_BE ya aparecían allí como suma sobre {n_k} con pesos g; AQUÍ el profesor muestra el camino COMPLETO desde ∑_N e^{βμN}Q(N) (la forma de la Nota 17) hasta el producto cerrado — es la RE-derivación recordatorio (patrón ya registrado: «re-derivación comprimida antes de aplicar», como 15 y 17).
- **El contraste μ presente/ausente:** en la Ξ_FD/Ξ_BE de esta nota el μ aparece; en el gas de fotones (canónico) NO — la razón física (N no conservado ⇒ μ=0/irrelevante) se dio en la Nota 22 pág. 1.

## E. Metodología del profesor (aportes de ESTA nota)

- **La nota-recordatorio como género:** después de las aplicaciones (20, 22) el profesor RETORNA al formalismo y lo re-deriva completo antes de la siguiente aplicación (Debye) — mismo patrón que 17 pág. 1 («Let us remember that…»).
- **El paso a paso algebraico explícito:** la exponencial del producto se expande TÉRMINO A TÉRMINO (pág. 2: e^{-β(ε_1-μ)n_1}·e^{-β(ε_2-μ)n_2}·…) — no da el salto compacto; lo muestra desparramado.
- **Resultados encajados:** Ξ_FD, Ξ_BE y q_ho ENCAJADAS (boxed) — el patrón de «recuadros para resultados-memorables» continúa (en Lote 1: S=k ln Ω, Q, P_i…).
- **La unificación con notación compacta:** $\prod_k(1\pm e^{-\beta(\varepsilon_k-\mu)})^{\pm1}$ — estilo «una fórmula para las dos estadísticas» (misma idea que el formalismo unificado de g{n_k} en 18 pág. 7).
- **Conexiones retrospectivas explícitas:** cita el gas de fotones y el modelo de Einstein por nombre al reutilizarlos — el profesor teje el hilo de la serie.
- **Grafías conservadas:** «statistis» (pág. 4: «This is a partition function of Bose-Einstein statistis»), «calaculation» (pág. 5: «in the calaculation of the heat capacity») — la grafía «undistinguishable/undistinguishish» del profesor (registrada en 18 pág. 6 y 19 pág. 4) pertenece a las notas vecinas; aquí no aparece — firma de puño habitual del curso.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** cómo la función de partición gran canónica colapsa a un producto por nivel de energía cuando N no se fija, y por qué las dos estadísticas cuánticas producen las dos fórmulas gemelas (1+x)·(1−x)^{-1} — con las aplicaciones (fotones, fonones/oscilador) que ya el profesor ha puesto sobre la mesa.

**Lagunas didácticas del material (para la web):**
1. **El paso «∑_N ∑_{n_k} → ∑_{n_1}∑_{n_2}⋯»:** el argumento de que la restricción N=∑n_k «se disuelve» merecerá una visualización interactiva (contar en qué suma aparece cada configuración) — es EL paso conceptual de la nota.
2. **La diferencia canónico/gran canónico para el fotón:** por qué el fotón se puede tratar con φ canónica (μ ausente) mientras el gas material exige Ξ — conectar con la pág. 1 de la Nota 22 (N no conservado).
3. **La notación ± unificada:** la web puede mantenerla PERO mostrando primero las dos fórmulas separadas (FD/BE) y solo después la compacta.
4. **El cero de energía e^{-βℏω/2}:** el factor del punto cero de q_ho merece comentario propio (conexión con la MQ: el estado fundamental del oscilador).
5. **El anuncio del fonón:** «ideal phonons» llega aquí sin definición formal — la Nota 24 la desarrolla; la web debe enlazar ambas.

**Ejercicios representativos a preparar (desde el material):**
1. Expandir Ξ para un sistema de 2 niveles con μ fijo y comparar suma directa vs producto (verificación a mano del colapso).
2. Derivar Ξ_FD y Ξ_BE para 3 niveles (repetir el procedimiento de la nota en caso pequeño).
3. Mostrar que el q_ho de Einstein ES la Ξ_BE de un único nivel con ε=ℏω (identificar e^{-βℏω/2} como el peso del punto cero).
4. Del gas de fotones: explicar por qué Q sin μ reproduce la Ξ_BE con μ=0.

**Conceptos que requerán desarrollo progresivo:** las distribuciones ⟨n_k⟩ (1/(e^{β(ε−μ)}∓1)) siguen SIN derivarse en esta nota (solo las Ξ) — la pendiente del Lote 1 continúa; el desarrollo llegará (si llega) con las notas del gas de Fermi (26).

## Anexo — Erratas y deslices de transcripción

1. **Pág. 1:** «Q(N,V,T) = ∑_{n_k} e^{-β∑_i ε_i n_i}» — el subíndice i corregido a k al margen (anotación del propio profesor transcrita); consistente con ∑_k.
2. **Pág. 2 (última línea):** «Ξ = ∑_{N=0}^∞ ∑_{n_k} ∏_k (e^{-β(ε_k-μ)})^{n_k}» — la suma sobre {n_k} aquí aparece como notación intermedia; la versión independiente por niveles llega justo después (n_1, n_2, ⋯).
3. **Pág. 3:** «v,T,μ» en minúscula (v por V) — grafía del original, conservada.
4. **Pág. 5:** «statistis», «calaculation» — grafías del original conservadas.
5. La ε del fotón se escribe sin μ en C.4 (ε_k solos) — correcto para el fotón (μ irrelevante); no es errata.
