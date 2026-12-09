# NOTA 18 — Maxwell-Boltzmann, Bose-Einstein and Fermi-Dirac Statistics (Las tres estadísticas)

**Lote de recepción:** 1 · **Archivo origen:** `18 Maxwell-Boltzmann, Bose-Einstein and Fermi-Dirac Statistics.pdf` (9 págs.) · **Fecha de clase:** 9-4-2025 · **Analizada:** 2026-12-09
**Estado:** completa (con erratas de transcripción marcadas) · **Transcripción VLM:** `transcripts/TRANS-L1-N18.md`

## A. Identificación

- Número original de Nota: **18**. Cabecera: «Statistical Physics — 9-4-2025».
- Título: **Boltzmann, Fermi-Dirac and Bose-Einstein Statistics** (el título del archivo: «Maxwell-Boltzmann, Bose-Einstein and Fermi-Dirac Statistics»).
- Temas que contiene: el punto de partida cuántico (simetría/antisimetría de Ψ, fermiones/bosones); el conteo enumerable 2 partículas × 3 niveles para las tres estadísticas (tablas); la factorización de Q para sistemas de partículas independientes (H suma de un cuerpo, Q=q_aq_bq_c, la descomposición trans/rot/vib/elec de q); la restricción fermiónica sobre las sumas; el peso estadístico g{n_k} para MB/BE/FD; y las funciones de partición gran canónicas de las tres estadísticas con la serie geométrica.
- **Es el cierre conceptual del bloque:** usa TODO lo anterior (Q de 16/18a, Ξ de 17, conteo de 14) para construir las distribuciones cuánticas — el análogo estadístico de lo que el curso de MQ cubría en Griffiths §5.4 (ec. 5.102).

## B. Objetivo pedagógico

- Punto de partida: para aplicar el canónico hay que conocer {E_j(N,V)} — se obtienen de la ecuación de Schrödinger… que en general es insoluble para N cuerpos (no separable). La salida: simetrías de Ψ + conteo de ocupaciones.
- Conocimiento previo: Nota 16 (P_j canónico), 17 (Ξ gran canónico), 18a (McQuarrie 17: factorización de Q, indistinguibilidad — el profesor la dio como material de lectura: 18a es la fuente impresa del bloque), 14 (multinomial).
- Qué quiere construir: (i) las tablas 2×3 de las tres estadísticas — la física de bosones/fermiones hecha conteo; (ii) la descomposición de Q en particiones moleculares; (iii) el formalismo unificado por pesos g{n_k}: la Ξ gran canónica como suma sobre ocupaciones; (iv) la evaluación explícita de Ξ^BE (serie geométrica) y Ξ^FD (0/1).
- Resultado al que llega: $\Xi^{BE}=\prod_k(1-e^{-\beta(\varepsilon_k-\mu)})^{-1}$ y $\Xi^{FD}=\prod_k(1+e^{-\beta(\varepsilon_k-\mu)})$ (con la Ξ^MB en construcción al cierre) — las tres funciones de partición gran canónicas de las estadísticas.
- Propósito: unificar la distinción bosón/fermión (QM) con el aparato de ensembles (ME) — el puente inter-asignaturas por excelencia.

## C. Reconstrucción del contenido académico

### C.1. El punto de partida cuántico (pág. 1)
- Para aplicar el canónico se necesita {E_j(N,V)} — de ĤΨ_n=E_nΨ_n. «In general, except for very simple systems it is impossible to solve the Schrödinger equation. The Hamiltonian for many-body systems are not separable».
- Ψ(r⃗_1,s_1,…,r⃗_N,s_N) — posiciones y espines.
- **Fermiones:** Ψ antisimétrica bajo intercambio de partículas idénticas: $\Psi(\ldots\vec r_1s_1,\vec r_2s_2\ldots)=-\Psi(\ldots\vec r_2s_2,\vec r_1s_1\ldots)$.
- **Bosones:** Ψ simétrica.
- «At sufficiently high temperatures, however, both distribution laws for Fermi-Dirac and Bose-Einstein reduce to a simpler one» — el anuncio de la reducción MB (límite clásico).
- N.B.: este contenido SOLAPA conceptualmente con la MQ del usuario (Griffiths §5.1) — aquí se registra como prerrequisito citado por el profesor, sin desarrollarlo.

### C.2. Las tablas 2 partículas × 3 niveles (págs. 2–3)
- **Maxwell-Boltzmann (pág. 2):** «The particles are distinguishable and more than one can be in any level» — A y B (distinguibles):
  - {AB|0|0}, {0|AB|0}, {0|0|AB} (2 en un nivel)
  - {A|B|0}, {B|A|0}, {A|0|B}, {B|0|A}, {0|A|B}, {0|B|A} (1+1)
  - **9 microestados** = 3² (cada partícula elige nivel independientemente).
- **Bose-Einstein (pág. 3):** «The particles are indistinguishable and more than one can be in an energy level» — A y A:
  - {AA|0|0}, {0|AA|0}, {0|0|AA}, {A|A|0}, {A|0|A}, {0|A|A}
  - **6 microestados** = C(3+2−1, 2) (combinación con repetición).
- **Fermi-Dirac (pág. 3):** «The particles are indistinguishable. Only ONE particle can occupy an energy level»:
  - {A|A|0}, {A|0|A}, {0|A|A}
  - **3 microestados** = C(3,2) (combinación sin repetición).
- El contraste 9/6/3 ES el contenido de las tablas (misma estructura que el problema 5.29 de Griffiths que el usuario ya trabajó en MQ — aquí como conteo general).

### C.3. La factorización de Q (págs. 4–5)
- Si Ĥ de muchos cuerpos es suma de un cuerpo: $\hat H=\sum_i\hat h(\vec r_i)$, entonces ĤΨ_n=E_nΨ_n con producto de autofunciones: Ψ_u=φ_1(φ… y $h(\vec r_i)\phi_m(\vec r_i)=\varepsilon_m\phi_m$.
- La caja lateral: $U_{N_j}=n_jU_j$ (energías de ocupación), $\mu_N=\vec w\,n_j$ (grafía — ver erratas).
- La descomposición por grados de libertad: $\hat H=H^a_{\text{trans}}+H^b_{\text{rot}}+H^c_{\text{vibr}}+H^d_{\text{elec}}$ ⇒ $E_j=E_j^a+E_j^b+E_j^c+\cdots$ ⇒
  $$Q=\sum_je^{-E_j/kT}=\sum e^{-(E_j^a+E_j^b+\cdots)/kT}=q_a\,q_b\,q_c$$
  (la factorización de McQuarrie §17-6 hecha por el profesor).
- «If the particles are distinguishable then Q(N,V,T) reduces to products of q(V,T)»:
  $$Q(N,V,T)=\left[q(V,T)\right]^N\quad(\text{distinguibles, subrayado})$$
  — «The N-body problem reduces to the solution of a 1-body problem».
- **La factorización molecular (pág. 5):**
  $$q_{\text{molecule}}=q_{\text{translation}}\,q_{\text{rotation}}\,q_{\text{vibration}}\,q_{\text{electron}}$$
  con $E_j\equiv E_{i,j,k,\ell}=\varepsilon_i+\varepsilon_j+\varepsilon_k+\varepsilon_\ell$:
  $$Q=\sum_i\sum_j\sum_k\sum_\ell e^{-(\varepsilon_i+\varepsilon_j+\varepsilon_k+\cdots)/kT}$$
  (la ec. (4) — queda en construcción al corte de página; continúa en pág. 6).

### C.4. La restricción fermiónica y el 1/N! (pág. 6)
- «The antisymmetry requirement, for example, sets restriction on the summation: No two identical Fermions can occupy the same state. Hence if in Eq.(4) two or more indices are the same, they cannot be included in the summation. This means that the indices i,j,k,l… are NOT independent of one another.»
- Para indistinguibles: si todas tienen $\varepsilon_j$ menos una con $\varepsilon_i$: $\varepsilon_i+\varepsilon_j+\varepsilon_j+\varepsilon_j$ es LO MISMO que $\varepsilon_j+\varepsilon_i+\varepsilon_j+\varepsilon_j$ (reordenar no da nada nuevo) ⇒ «there are N! ways in which undistinguishable particles can occupy the N st. energy levels» ⇒
  $$Q(N,v,T)=\frac{q^N}{N!}$$
- «This works for a system of identical, undistinguishable particles satisfying the condition that **the number of levels is much greater than N**» — el criterio clásico (mismo contenido que la desigualdad (17.40) de McQuarrie en 18a).

### C.5. Los pesos estadísticos g{n_k} (pág. 7)
- «Statistical weight for a set of occupation numbers {n_1…n_k}»:
  - **Maxwell-Boltzmann:** $g^{MB}\{n_k\}=\frac1{n_1!\,n_2!\cdots}$
  - **Bosones:** $g^B\{n_k\}=1$ «All states can be occupied»
  - **Fermiones:** $g^{FD}\{n_k\}=1$ si cada $n_k$ es 0 o 1; $0$ en otro caso («A state can be occupied or not occupied»)
- **El formalismo unificado (pág. 7, ambas subrayadas):**
  - Canónico: $\varphi(N,v,T)=\sum_{\{n_k\}}g(n_k)\,e^{-\beta\sum_{k=1}n_k\varepsilon_k}$
  - Gran canónico: $\Xi(N,T,\mu)=\sum_{\{n_k\}}g\{n_k\}\,e^{-\beta\sum_kn_k(\varepsilon_k-\mu)}$

### C.6. Las probabilidades (pág. 8)
  $$P\{n_k\}=\frac1Q\,g\{n_k\}\,e^{-\beta\sum n_k\varepsilon_k}\quad(\text{canónico})\qquad P\{n_k\}=\frac1\Xi\,g\{n_k\}\,e^{-\beta\sum n_k(\varepsilon_k-\mu)}$$

### C.7. La Ξ^BE con la serie geométrica (pág. 8)
- Para Bose-Einstein (n_k puede ser 0,1,2,…):
  $$\Xi^{BE}=\sum_{n_1,n_2,\ldots=0}^\infty\left(e^{-\beta(\varepsilon_1-\mu)}\right)^{n_1}\left(e^{-\beta(\varepsilon_2-\mu)}\right)^{n_2}\cdots=\prod_{k=1}^\infty\sum_{n_k=0}^\infty\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
- Con la serie geométrica (caja lateral «expand: 1/(1−x)=Σx^j»):
  $$\Xi^{BE}(V,T,\mu)=\prod_{k=1}^\infty\left(1-e^{-\beta(\varepsilon_k-\mu)}\right)^{-1}$$
  (⚠ la transcripción omite el −μ dentro del exponente del producto final — ver erratas; la forma con (ε_k−μ) es la que la primera línea establece).

### C.8. La Ξ^FD (pág. 9)
- Para Fermi-Dirac (n_k∈{0,1}):
  $$\Xi^{FD}=\prod_{k=1}^\infty\sum_{n_k=0}^1\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}=\prod_{k=1}^\infty\left[1+e^{-\beta(\varepsilon_k-\mu)}\right]$$

### C.9. La Ξ^MB en construcción (pág. 9 — cierre de la nota)
- Para Maxwell-Boltzmann (con el factor 1/n_k! del peso):
  $$\Xi^{MB}=\sum_{n_1,n_2,\ldots=0}\frac1{n_1!\,n_2!\cdots}\left[e^{-\beta(\varepsilon_1-\mu)}\right]^{n_1}\cdots=\prod_{k=1}^\infty\sum_{n_k=0}\frac1{n_k!}\left[e^{-\beta(\varepsilon_k-\mu)}\right]^{n_k}$$
  — la suma ∑(1/n!)e^{-nβ(ε−μ)} = e^{e^{-β(ε−μ)}} (no se alcanza a escribir — la nota termina en la línea del producto).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** QM del usuario (simetría/antisimetría — citada como punto de partida, no re-derivada); Notas 16/17 (Q y Ξ); 14 (multinomial 1/n!); **18a/McQuarrie 17-6/17-7 (la factorización y el 1/N! — el profesor dicta 18 casi en paralelo al capítulo 17 del McQuarrie, que entrega como material)**.
- **Habilita:** → las distribuciones de ocupación ⟨n_k⟩ = e^{−β(ε_k−μ)}±… (no llegan en este lote — pendientes de notas futuras o del McQuarrie cuando el profesor las desarrolle); → el puente directo con el contenido de Griffiths §5.4 (ec. 5.102) que el usuario ya domina de MQ.
- **Solapamiento estructural con 18a:** las págs. 4–6 de la Nota 18 son el equivalente manuscrito de McQuarrie §17-6/§17-7 (factorización, fermiones/bosones, N!, criterio de validez) — duplicación PRODUCTIVA: el apunte del profesor confirma qué partes del capítulo 17 son contenido del curso.
- La tabla 2×3 (pág. 2–3) es el conteo general del problema «5.29-style» (3 partículas 3 estados distinguibles/bosones/fermiones) en versión minimal — el mismo patrón.

## E. Metodología del profesor (aportes de ESTA nota)

- **Tablas de conteo como contenido central:** la secuencia MB→BE→FD (págs. 2–3) con las tablas 3 niveles explícitas — el contraste 9/6/3 ES la lección (misma didáctica de la tabla 4×2 de la Nota 14).
- **El material de apoyo se integra:** dicta 18 al lado del McQuarrie 17 (18a) — la nota manuscrita ES su comentario de clase del capítulo.
- **El formalismo unificado como síntesis:** la pg. 7 (g{n_k} + las dos funciones de partición en paralelo) reduce las tres estadísticas a UNA fórmula con distinto peso g — la gran idea organizadora del cierre del bloque.
- **Cajas laterales:** «expand 1/(1−x)=Σx^j» — la herramienta matemática se anota al margen cuando se usa.
- **Grafías del profesor:** «undistinguishable» (sistemático), «Ensenblo» (heredado de 17), «$\mu_N=\vec w\,n_j$» (grafía dudosa — ver erratas).
- **Cortes de página honestos:** la Ξ^MB queda a medio escribir — la nota termina donde terminó la clase (no se inventa el cierre).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** las tres estadísticas cuánticas desde el conteo: qué cambia cuando las partículas son distinguibles (MB), idénticas sin restricción (BE) o idénticas con Pauli (FD); y cómo todo se empaqueta en las funciones de partición con pesos g{n_k}.

**Lagunas didácticas detectadas:**
1. **El salto tablas→fórmulas:** las tablas 2×3 muestran el CONTEO pero las fórmulas Ξ llegan sin conexión visible con las tablas — la web debe tender el puente (contar las configuraciones g para {n_k} generaliza 9/6/3).
2. **El peso g^MB=1/n! «extraño»:** el peso MB no es 1 — es 1/∏n_k! — por el modo de contar por ocupaciones; la web debe explicar el cambio de base de conteo (microestados etiquetados → configuraciones {n_k}).
3. **La factorización Q=q_aq_bq_c:** el paso «la suma de productos de exponenciales = producto de sumas» merece demostración explícita (con 2×2 como caso mínimo verificable a mano).
4. **La condición «número de niveles ≫ N»:** criterio del límite clásico — la web debe conectarlo con la desigualdad 17.40 de McQuarrie (18a) y con la tabla 17.1 (He líquido, electrones en metales — los contraejemplos).
5. **Las ⟨n_k⟩ no llegan:** la nota NO saca las distribuciones de ocupación promedio (n(ε)=1/(e^{β(ε−μ)}∓1)) — la web NO debe anticiparlas como contenido del profesor; cuando lleguen (o vía McQuarrie cap. que el profesor asigne) se integrarán.
6. **La serie geométrica:** el paso central de Ξ^BE — un ejercicio interactivo natural (sumar la serie gráficamente).
7. **La notación ∑{n_k}:** la suma sobre TODAS las secuencias de ocupación es el objeto abstracto más difícil de la nota — visualizarla como «iterar sobre todas las listas (n_1,n_2,…) compatibles».

**Ejercicios representativos a preparar:**
1. Las tres tablas 2×3 como ejercicio interactivo (completar las celdas y contar 9/6/3; luego generalizar a 3 partículas × 3 niveles = el «5.29»).
2. Verificar la factorización: escribir Q para 2 partículas distinguibles × 2 niveles y comprobar Q=q_aq_b a mano.
3. Demostrar que el peso MB por ocupaciones es 1/∏n_k! (contar etiquetas por configuración).
4. Evaluar Ξ^BE y Ξ^FD para un sistema de 2 niveles (explotando la serie geométrica) y comparar con la tabla del apartado 1.
5. Límite clásico: mostrar que para ε−μ ≫ kT las tres dan la misma ⟨n⟩ ∝ e^{−β(ε−μ)} (cuando las distribuciones existan como contenido).

**Conceptos que requerarán desarrollo progresivo:** las distribuciones de ocupación (pendiente — no anticipar), la conexión con Griffiths §5.4 del usuario (cruce inter-asignaturas explotable en la plataforma), el régimen de degeneración cuántica (tabla 17.1 de McQuarrie).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **$\Xi^{BE}$ final (pág. 8):** la transcripción escribe $\prod(1-e^{-\beta(\varepsilon_k)})^{-1}$ SIN el −μ — la primera línea de la misma página establece $e^{-\beta(\varepsilon_k-\mu)}$; la forma con μ es la consistente (y la única que respeta el límite clásico); marcar para verificación visual del original.
2. **«$\mu_N=\vec w\,n_j$» (pág. 4):** grafía garbled de la caja lateral — probablemente $\mu_N\propto n_j$ o $\mu\cdot N$; sin efecto en el desarrollo.
3. **Pág. 1:** «$\{E_n^=\!U\}$» — garbled; el sentido es {E_n} con E=U (energía media).
4. **Pág. 4:** la numeración de página salta (transcribe 4, luego «3» en pág. 5, «6» en pág. 6, «5» en pág. 7) — las marcas circulares del original no son correlativas; sin impacto.
5. **«N st. energy levels» (pág. 6):** «N st.» = «N-th» abreviado del original.
6. **Pág. 5:** la ec. (4) queda cortada por el final de página y sigue en la 6 — continuidad transcrita correctamente.
7. **Pág. 8:** «Grand Canonical part. function» — abreviatura del original, conservada.
8. **Grafía «undistinguishable»** (pág. 6) — del original; en material didáctico usar «indistinguishable».
