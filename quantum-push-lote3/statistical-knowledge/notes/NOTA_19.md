# NOTA 19 — Some Further Considerations on Distributions (Otras consideraciones sobre distribuciones)

**Lote de recepción:** 2 · **Archivo origen:** `19 Considerations on Distributions.pdf` (12 págs.) · **Fecha de clase:** 30-4-2025 · **Analizada:** 2026-12-09
**Estado:** completa (con erratas de transcripción marcadas) · **Transcripción VLM:** `transcripts/TRANS-L2-N19.md`

## A. Identificación

- Número original de Nota: **19**. Cabecera: «(19) — 30-4-2025 ①» (margen superior); serie «Statistical Physics» (grafía del original: «Statistrecal Physics»).
- Título manuscrito (pág. 1): **«Some further considerations om distributions»** (sic — «om» por «on», errata del original; el nombre del archivo lo abrevia: «Considerations on Distributions»).
- Temas que contiene: cómo la (in)distinguibilidad decide la forma de la función de partición canónica (factorización $q_aq_bq_c$ vs sumas restringidas); el conteo explícito 2 partículas × 4 niveles para Bose-Einstein (10 estados) y Fermi-Dirac (6 estados); las Q generales de las tres estadísticas y la del gas ideal $Q=q^N/N!$; el cálculo completo de $q_{trans}$ (aproximación suma→integral); $U=\tfrac32NkT$ con el teorema de equipartición; la ecuación de estado $\langle P\rangle=kT\,(\partial\ln Q/\partial V)$ con las aplicaciones $PV=RT$ y van der Waals.
- Rol en el curso: primera nota del Lote 2 — convierte el formalismo de las Notas 16/18/18a en cálculos con resultados termodinámicos verificables (energía interna, ecuaciones de estado).

## B. Objetivo pedagógico

- Punto de partida: el gas ideal (baja densidad, sin interacción entre partículas) como sistema modelo donde TODO se puede calcular de principio a fin: $E_i(N,V)=\varepsilon_1+\varepsilon_2+\cdots+\varepsilon_N$.
- Conocimiento previo que utiliza: Nota 16 (Q canónico y sus conexiones con U, P), Nota 18 (factorización $q_aq_bq_c$, restricción de Pauli sobre las sumas, $Q=q^N/N!$ con el criterio «número de niveles ≫ N»), 18a/McQuarrie §17-6..8 (la factorización y la $q$ molecular — fuente impresa del bloque), Nota 13p (espectro de la caja 3D), 13pp/14p (la integral gaussiana).
- Qué quiere construir: (i) el argumento de por qué la distinguibilidad habilita o rompe la factorización de Q; (ii) el conteo enumerable 2×4 con las estadísticas como criterio de conteo; (iii) la fórmula de trabajo del gas ideal; (iv) la primera $q$ molecular calculada explícitamente ($q_{trans}$); (v) la maquinaria «Q → U, P» que produce $U=\tfrac32RT$, $PV=RT$ y la ecuación de van der Waals.
- Resultado al que llega: $Q(N,V,T)=[q(V,T)]^N/N!$ para el gas ideal; $q_{trans}=(2\pi mkT/h^2)^{3/2}V$; $U=\tfrac32NkT$ (equipartición); $\langle P\rangle=kT(\partial\ln Q/\partial V)_{N,T}$; $PV=RT$; y $P=NkT/(V-Nb)-aN^2/V^2$.
- Propósito: mostrar que el aparato estadístico REPRODUCE la termodinámica conocida — cada fórmula general se valida contra un resultado clásico.

## C. Reconstrucción del contenido académico

### C.1. El sistema modelo: gas ideal y espectro de una partícula (pág. 1)
- «A low-density gas where there is no intraction [sic] between the particles: an ideal gas». El sistema puede tener muchas energías $\{E_i(N,V)\}$; depende de N, el número total de partículas. Sin interacción:
  $$E_i(N,V)=\varepsilon_1+\varepsilon_2+\cdots+\varepsilon_N$$
- Las $\{\varepsilon_i\}$ forman el conjunto de energías disponibles PARA UNA PARTÍCULA. Para un gas monoatómico en un contenedor cúbico $V=a^3$, ignorando los estados electrónicos y considerando solo los traslacionales (tratados por mecánica cuántica):
  $$\varepsilon_{(n_x,n_y,n_z)}=\frac{h^2}{8ma^2}\left(n_x^2+n_y^2+n_z^2\right)$$
  — el mismo espectro de la partícula en caja de la Nota 13p.

### C.2. Etiquetado por partícula y el caso distinguible (pág. 2)
- «Actually, we should label the individual particle energy levels by $\varepsilon_i^a$ where a denotes the particle and i the energy level»:
  $$E_I(N,V)=\varepsilon_i^a(V)+\varepsilon_j^b(V)+\varepsilon_k^c(V)+\cdots\quad(N\text{ términos})$$
- La función de partición canónica y su desarrollo en sumas múltiples:
  $$Q(N,V,T)=\sum_I e^{-\beta E_I}=\sum_i\sum_j\sum_{k\cdots}e^{-\beta(\varepsilon_i^a+\varepsilon_j^b+\varepsilon_k^c+\cdots)}$$
- **Caso 1 — partículas distinguibles** [margen: «being independent»]: se puede sumar sobre cada etiqueta $i,j,k$ independientemente:
  $$Q(N,V,T)=\sum_i e^{-\beta\varepsilon_i^a}\sum_j e^{-\beta\varepsilon_j^b}\sum_k e^{-\beta\varepsilon_k^c}\cdots$$
  «But each sum is a partition function of particle a. When each particle is a distinguishable atom or molecule we call these partition functions» $q_a(V,T)=\sum_i e^{-\beta\varepsilon_i^a}$, etc.
- (pág. 3) $$Q(N,V,T)=q_a(V,T)\,q_b(V,T)\,q_c(V,T)\cdots$$ «So, we can write the total energy as a sum of individual independent terms. **Note: This happens if the particles are independent and distinguishable**» — el matiz doble (independencia Y distinguibilidad) que la Nota 18 dejaba en una sola frase, aquí explícito.

### C.3. El caso indistinguible y las sumas restringidas (pág. 3)
- «Indistinguishable particles (and independent)»: entonces $\sum_I e^{-\beta E_I(N,V)}$ NO puede ser producto de sumas independientes. Ahora $E_I=E_{ijk\ldots}=\varepsilon_i+\varepsilon_j+\varepsilon_k+\cdots$ SIN etiqueta de partícula: «We cannot use a label to identify a given particle because although they are independent, they are indistinguishable».
- Notación del profesor: **sumas con barra superior** — la restricción de indistinguibilidad sobre las sumas:
  $$Q(N,V,T)=\overline{\sum_i}\,\overline{\sum_j}\,\overline{\sum_k}\ e^{-\beta(\varepsilon_i+\varepsilon_j+\varepsilon_k+\cdots)}$$
  «Because the particles are indistinguishable we cannot sum over $i,j,k$ separately».

### C.4. Ejemplo 2 partículas × 4 niveles: Bose-Einstein (pág. 4)
- «Example: 2 non-interacting identical particles», cada una con niveles $\varepsilon_1,\varepsilon_2,\varepsilon_3,\varepsilon_4$:
  $$Q(2,V,T)=\sum_{i=1}^{4}\sum_{j=1}^{4}e^{-\beta(\varepsilon_i+\varepsilon_j)}$$
  «To go further we need to know the statistics of the particles» — la bifurcación conceptual del bloque.
- **Bose-Einstein:** «Each particle can be simultaneously in the same energy level». El profesor dibuja la tabla 4×4 de las 16 combinaciones $\varepsilon_i+\varepsilon_j$:
  - **Circulados** los de la diagonal $(\varepsilon_i+\varepsilon_i)$: «The states (circled) have two identical and undistinguishable particles in the same level» (grafía «undistinguishable» del original).
  - **Encuadrados** los repetidos: «The states [boxed] are repeated states» — los pares $(i,j)$ y $(j,i)$ son el mismo estado físico.
- «For Bosons [grafía «Bc sons»], the summation is over the 10 different states with different energies. $(\varepsilon_i+\varepsilon_i)$ are included» [margen: «Four» — ¿los cuatro términos diagonales? — sin verificar].
- Escritura del profesor:
  $$Q(2,V,T)=\sum_{i=1}^{4}\sum_{j=1}^{4}\frac{e^{-\beta(\varepsilon_i+\varepsilon_j)}}{2!}$$
  ⚠ la forma con $2!$ reparte los 16 términos en 8, no los 10 del conteo exacto enunciado dos líneas antes (ver Anexo y F.1): es la forma del límite clásico (el criterio «niveles ≫ N» de la Nota 18/18a).

### C.5. Fermi-Dirac (pág. 5)
- Fermiones: «independent indistinguishable particle[s] with the occupation restriction that no two particles can occupy the same energy level».
- Los 6 estados que contribuyen: $\varepsilon_1+\varepsilon_2$; $\varepsilon_1+\varepsilon_3$, $\varepsilon_2+\varepsilon_3$; $\varepsilon_1+\varepsilon_4$, $\varepsilon_2+\varepsilon_4$, $\varepsilon_3+\varepsilon_4$ (la transcripción repite $\varepsilon_3+\varepsilon_4$ y omite $\varepsilon_2+\varepsilon_4$ — ver Anexo).
- Dos escrituras equivalentes:
  $$Q(2,V,T)=\sum_{i=1}^{3}\sum_{j>i}^{4}e^{-\beta(\varepsilon_i+\varepsilon_j)}\qquad\text{(exacta: los 6 estados)}$$
  $$Q(2,V,T)=\sum_{i=1}^{4}\sum_{\substack{j=1\\ i\neq j}}^{4}\frac{e^{-\beta(\varepsilon_i+\varepsilon_j)}}{2!}\qquad\text{(equivalente: }12/2!=6\text{)}$$
- Para FD la forma con $2!$ SÍ es exacta (la diagonal está excluida de raíz) — el contraste con el caso BE de la pág. 4.

### C.6. Las Q generales y la función de partición del gas ideal (págs. 5–6)
- **Bose-Einstein (general):**
  $$Q(N,V,T)=\frac{\displaystyle\sum_i\sum_j\cdots\sum_k e^{-\beta(\varepsilon_i+\varepsilon_j+\varepsilon_k+\cdots)}}{N!}\quad\Longrightarrow\quad Q(N,V,T)=\frac{\left[q(V,T)\right]^N}{N!}$$
- **Fermi-Dirac (general):** la misma estructura de sumas con la restricción de índices $i\neq j\neq k\ldots$ — la restricción de Pauli sobre las sumas (mismo contenido que la Nota 18 pág. 6).
- **Distinguibles e independientes:** $Q(N,V,T)=\left[q(V,T)\right]^N$.
- **«Partition Function for Ideal Gases» (pág. 6):** «Ideal gases are independent and undistinguishable atoms (particles) or molecules. Hence the partition function is»
  $$Q(N,V,T)=\frac{\left[q(V,T)\right]^N}{N!}$$
- La descomposición atómica de la energía: $\varepsilon_{atomic}=\varepsilon_{trans}+\varepsilon_{electronic}$ ⇒ $q(V,T)=q_{trans}(V,T)\,q_{elec}(V,T)$ — la parte electrónica queda anunciada y se desarrolla en la Nota 20 (págs. 5–6).

### C.7. El cálculo explícito de q_trans (págs. 7–8)
- Motivación (pág. 7): en mecánica clásica la energía cinética en una caja puede tomar cualquier valor; «But we take, instead, the quantum description of an atom moving in a box» — el espectro de la partícula en caja:
  $$\varepsilon_{n_x,n_y,n_z}=\frac{h^2}{8ma^2}\left(n_x^2+n_y^2+n_z^2\right),\qquad n_x,n_y,n_z=1,2,3,\ldots$$
- La suma triple factoriza porque el exponente es aditivo:
  $$q_{trans}(V,T)=\sum_{n_x=1}^{\infty}\sum_{n_y=1}^{\infty}\sum_{n_z=1}^{\infty}e^{-\frac{\beta h^2}{8ma^2}(n_x^2+n_y^2+n_z^2)}=\left[\sum_{n=1}^{\infty}e^{-\frac{\beta h^2n^2}{8ma^2}}\right]^3$$
- **«Approximation of a summation by an integral»** (pág. 8 — subtítulo explícito de la técnica): con $\alpha=\beta h^2/8ma^2$,
  $$\sum_{n=1}^{\infty}e^{-\alpha n^2}\approxeq\int_0^{\infty}e^{-\alpha n^2}\,dn=\left(\frac{\pi}{4\alpha}\right)^{1/2}$$
  (la integral gaussiana — herramienta de las Notas 13pp/14p).
- El resultado, con $\beta=1/kT$:
  $$q_{trans}\approxeq\left(\frac{\pi}{4\beta h^2/8ma^2}\right)^{3/2}=\left(\frac{2\pi ma^2}{\beta h^2}\right)^{3/2}=\left(\frac{2\pi mkT}{h^2}\right)^{3/2}a^3=\left(\frac{2\pi mkT}{h^2}\right)^{3/2}V\qquad\text{«since }a^3=V\text{»}$$
- Y la del gas: $Q(N,V,T)_{trans}=[q_{trans}]^N/N!$ (la grafía final de la transcripción está garbled — Anexo).

### C.8. U y el teorema de equipartición (pág. 9)
- $$U=\langle E\rangle=\frac{\sum_j E_j\,e^{-\beta E_j}}{Q}=-\left(\frac{\partial\ln Q}{\partial\beta}\right)_{N,V}$$
- Con $Q=\left(\frac{2\pi m}{h^2\beta}\right)^{3N/2}\frac{V^N}{N!}$: $\ln Q=\frac{3N}{2}\ln\left(\frac{2\pi mkT}{h^2}\right)+N\ln V-\ln N!$ y Stirling $\ln N!\approx N\ln N-N$ (usada, no demostrada).
- Solo $\beta$ depende de la temperatura: $\left(\frac{d\ln Q}{d\beta}\right)_{N,V}=-\frac{3N}{2}\frac{d\ln\beta}{d\beta}=-\frac{3N}{2}\frac1\beta=-\frac32NkT$, luego:
  $$U=\frac32NkT=\frac32RT\quad\begin{cases}\text{for 1 mol}\\ \text{of material}\end{cases}$$
- «There were three directions of motion: $x,y,z$. So for each direction, the translational energy is $U_x=U_y=U_z=\frac12RT$. **This is the Equipartition Theorem**».

### C.9. La ecuación de estado desde una función de partición (págs. 10–11)
- La presión media como promedio canónico: $\langle P\rangle=\frac{\sum_i P_i(N,V)\,e^{-\beta E_i(N,V)}}{\sum_i e^{-\beta E_i(N,V)}}$ con la presión microscópica $P_i(N,V)=-\left(\frac{\partial E_i(N,V)}{\partial V}\right)_N$.
- El paso clave: $\left(\frac{\partial Q}{\partial V}\right)_{N,\beta}=-\beta\sum_j\left(\frac{\partial E_j}{\partial V}\right)_Ne^{-\beta E_j(N,V)}$ ⇒ $\frac1\beta\left(\frac{\partial Q}{\partial V}\right)_{N,\beta}=-\sum_j\left(\frac{\partial E_j}{\partial V}\right)_Ne^{-\beta E_j}$, y «It follors [sic] that»:
  $$\langle P\rangle=\frac{kT}{Q(N,V,T)}\left(\frac{\partial Q(N,V,T)}{\partial V}\right)_{N,T}=kT\left(\frac{\partial\ln Q(N,V,T)}{\partial V}\right)_{N,T}$$
- Aplicación al gas ideal (pág. 11): $\ln Q=\frac32N\ln\left(\frac{2\pi mkT}{h^2}\right)+N\ln V-N\ln N-N$ ⇒ $\left(\frac{\partial\ln Q}{\partial V}\right)_{N,T}=\frac NV$ ⇒
  $$P\equiv\langle P\rangle=kT\frac NV=\frac{RT}{V}\ \Rightarrow\ PV=RT\qquad\text{«equation of state for an ideal gas»}$$

### C.10. La ecuación de estado de van der Waals (págs. 11–12)
- «Equation of State for a van der Waals gas — Consider the partition function» (dada, no derivada):
  $$Q(N,V,T)=\frac1{N!}\left(\frac{2\pi mkT}{h^2}\right)^{\frac{3N}{2}}(V-Nb)^N\,e^{\frac{aN^2}{kTV}}$$
  «where $a$ and $b$ are constants».
- $\ln Q=N\ln(V-Nb)+\frac{aN^2}{kT\,V}+\frac{3N}{2}\ln\left(\frac{2\pi kT}{h^2}\right)-\ln N!$ (con desliz de signo en el último término transcrito — Anexo; sin efecto sobre P).
- $\left(\frac{\partial\ln Q}{\partial V}\right)_{N,T}=\frac{N}{V-Nb}-\frac{aN^2}{kT}\frac1{V^2}$ ⇒
  $$P=\frac{NkT}{(V-Nb)}-\frac{aN^2}{V^2}\qquad\text{«The Van-der Waals equation»}$$
- El resto de la pág. 12 queda en blanco: la nota cierra con el resultado.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 16 (Q canónico, las conexiones U y P), Nota 18 (factorización $q_aq_bq_c$ págs. 4–5; restricción de Pauli sobre las sumas pág. 6; $Q=q^N/N!$ con el criterio «niveles ≫ N» pág. 6), 18a/McQuarrie §17-6/17-7 (el $q^N/N!$ y su criterio 17.40) y §17-8 (la $q$ por grados de libertad), Nota 13p (espectro de la caja 3D — reutilizado tal cual en págs. 1 y 7), 13pp/14p (la integral gaussiana).
- **Habilita:**
  - → **Nota 20** (modelo de Einstein): usa exactamente $Q=q^N$ SIN $N!$ porque «the lattice sites are distinguishable» — el caso distinguible de esta nota aplicado a un sólido; y desarrolla la $q_{elec}$ que aquí solo se anuncia (pág. 6).
  - → **Nota 21** (Problems on Quantum Statistics): la misma maquinaria de conteo/funciones de partición, ejercitada. **Ojo cronológico:** la clase de la 21 (26-4-2025) fue ANTERIOR a esta (30-4-2025) — la numeración del profesor no sigue el orden de fechas.
  - → la **Sackur-Tetrode completa**: el $N!$ que faltaba en la S del gas ideal de la Nota 15 entra aquí sistemáticamente en Q — la nota NO calcula S (queda al alcance, sin hacerse).
- **Sobre el pendiente del Lote 1 (⟨n_k⟩):** la Nota 18 dejó sin derivar las distribuciones de ocupación $\langle n_k\rangle$. **La Nota 19 NO las deriva** — trabaja íntegramente a nivel de Q (factorización y $q^N/N!$), sin distribuciones de ocupación. El pendiente se mantiene (la Nota 21 lo plantea como problema 2(b)(c) sin desarrollarlo en el cuaderno).
- Duplicaciones/continuaciones: el ejemplo 2×4 (págs. 4–5) GENERALIZA las tablas 2×3 (9/6/3) de la Nota 18 págs. 2–3 — misma didáctica (contar antes de formular) con más niveles; el criterio $q^N/N!$ de la pág. 6 reusa el de la Nota 18 sin re-derivarse (continuación productiva, no duplicación).

## E. Metodología del profesor (aportes de ESTA nota)

- **El ejemplo-ancla 2×4 con clasificación visual:** las 16 combinaciones dibujadas y clasificadas con CÍRCULOS (doble ocupación: la diagonal) y CAJAS (estados repetidos: $(i,j)$ vs $(j,i)$) — el mismo código visual de las tablas de las Notas 14/18, ahora con la estadística como criterio de conteo.
- **La bifurcación se enuncia antes de bifurcar:** «To go further we need to know the statistics of the particles» (pág. 4).
- **Notación propia: sumas con barra** ($\overline{\sum_i}$, pág. 3) para la restricción de indistinguibilidad — un símbolo ad hoc que marca qué sumas NO se separan.
- **Aclaración al margen:** «being independent» junto a «distinguishable» (pág. 2) — la factorización exige AMBAS condiciones (el matiz que en la Nota 18 quedaba comprimido).
- **Aplicación validadora:** cada resultado general se prueba contra la termodinámica conocida ($U=\frac32RT$, $PV=RT$, van der Waals) — el patrón «recuperar lo conocido» como confirmación del formalismo.
- **La técnica se anuncia con nombre:** «Approximation of a summation by an integral» (pág. 8) — subtítulo explícito antes de usarla.
- **Tachones autocorrectivos** (pág. 7: «translational» corregido encima, «monoatomic»→monatomic en rojo) — piensa en vivo.
- **Grafías del profesor conservadas:** «undistinguishable» (sistemática, heredada de la 18), «Bc sons», «Statistrecal», «om» por «on» — no se corrigen en citas.
- Numeración circular de páginas al margen (①…⑫); el garabato de la pág. 11 como marca personal.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** cómo la (in)distinguibilidad decide la forma de Q; el conteo 2×4 para BE y FD; la Q de trabajo del gas ideal; el cálculo explícito de $q_{trans}$; y las recetas $U=-\partial\ln Q/\partial\beta$, $P=kT\,\partial\ln Q/\partial V$ aplicadas hasta resultados termodinámicos.

**Lagunas didácticas detectadas (qué explicará la web que el apunte da por supuesto):**
1. **La tensión 10 vs $/2!$ (C.4):** el conteo exacto BE son 10 estados, pero la fórmula escrita divide los 16 términos entre $2!$ (→ 8); en FD la $/2!$ sí es exacta ($12\to6$). La web debe convertir este contraste en LA lección del límite clásico (conectar con el criterio «niveles ≫ N» de la Nota 18 y la desigualdad 17.40 de McQuarrie/18a).
2. **Las sumas con barra $\overline{\sum}$:** notación ad hoc — explicitar qué restringen exactamente ($i\le j$ en BE; $i<j$ en FD; $i\neq j$ con $1/2!$ como forma equivalente).
3. **Cuándo vale suma→integral:** la nota la aplica sin cuantificar; la web debe mostrar la escala del espaciamiento ($h^2/8ma^2\ll kT$, con número real para un gas a STP) — puente natural con la banda E→E+ΔE de la 13p.
4. **La integral gaussiana:** $\int_0^\infty e^{-\alpha n^2}dn=(\pi/4\alpha)^{1/2}$ se usa sin derivar — el material existe en el curso (13pp: $\Gamma(1/2)=\sqrt\pi$; 14p) — enlazar.
5. **$\beta\leftrightarrow T$:** la pág. 9 deriva respecto a $\beta$ y la 10 respecto a $T$ sin escribir el cambio de variable — un paso didáctico explícito (incluido el signo $d\beta/dT=-1/kT^2$ que reaparece en la Nota 20).
6. **La Q de van der Waals llega dada:** el origen de $(V-Nb)^N$ (volumen excluido) y de $e^{aN^2/kTV}$ (atracción media) no se discute — complemento a marcar claramente como tal, no contenido de la nota.
7. **La Sackur-Tetrode sigue abierta:** con la Q de la pág. 9 (que YA trae el $N!$ que faltaba en la Nota 15) se podría cerrar la S del gas ideal — la nota no lo hace; la web puede desarrollarlo como continuación natural, marcada como complemento.
8. **⟨n_k⟩ sigue pendiente:** la nota trabaja a nivel de Q — las distribuciones de ocupación que la Nota 18 dejó pendientes NO aparecen aquí (ni en la 20; la 21 las plantea sin desarrollarlas).

**Ejercicios representativos a preparar (enunciado + camino):**
1. El tablero 2×4 interactivo: generar las 16 combinaciones, clasificar (diagonal/repetidos) y contar bajo BE (10), FD (6) y MB; pregunta guía: «¿cuándo coincide la forma $/2!$ con el conteo exacto?» (FD siempre; BE solo si la diagonal pesa poco).
2. Verificar numéricamente $q_{trans}$: comparar $\sum_{n=1}^{20}e^{-\alpha n^2}$ con $(\pi/4\alpha)^{1/2}$ para He y N₂ a STP — cuantifica la laguna 3.
3. Derivar $U=\frac32NkT$ paso a paso desde $\ln Q$ (pág. 9) y verificar la equipartición por dirección ($\frac12RT$ cada una).
4. Deducir $P=kT\,\partial\ln Q/\partial V$ desde el promedio canónico de $P_i=-\partial E_i/\partial V$ (pág. 10), explicitando el paso intermedio que el apunte comprime.
5. Repetir el cálculo de P para la Q de van der Waals (pág. 12) e interpretar $a$ y $b$ (isoterma, significado físico — marcado como complemento).

**Conceptos que requerirán desarrollo progresivo:** límite clásico de las estadísticas, densidad de estados (aparece formalmente en la Nota 21), entropía del gas ideal completa (Sackur-Tetrode), la distinguishabilidad de SITIOS vs partículas (se retoma en la Nota 20 con el cristal).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **Título pág. 1:** «Statistrecal Physics», «Some further considerations om distributions» («om» por «on») — grafías del original; el archivo abrevia «Considerations on Distributions». Ídem «moroatomic» (monoatomic), «ilactronic» (electronic), «triatid» (treated), «intraction», «am ideal gas», «dypends om», «contaiming», «energius» — garbles de VLM/inglés del original.
2. **Pág. 2:** «label … by $\xi\ \varepsilon_i^a$ ?» y el término $\xi_j^b(V)$ — mezcla ε/ξ en el segundo sumando de $E_I$; leer $\varepsilon_j^b$.
3. **Pág. 4:** «For Bc sons» — «For Bosons»; margen «Four» — ¿los 4 términos diagonales? (sin verificar).
4. **Pág. 4:** $Q(2,V,T)=\sum\sum e^{-\beta(\varepsilon_i+\varepsilon_j)}/2!$ con $i,j=1..4$: $16/2!=8\neq10$ — la fórmula NO reproduce los 10 estados BE enunciados dos líneas antes (la diagonal queda a medias); es la forma del límite clásico — marcar para verificación visual del original. En FD (pág. 5) la forma análoga SÍ es exacta ($12/2!=6$).
5. **Pág. 5:** la lista FD transcribe «$\varepsilon_1+\varepsilon_4$, $\varepsilon_3+\varepsilon_4$, $\varepsilon_3+\varepsilon_4$» — el segundo debería ser $\varepsilon_2+\varepsilon_4$ (los 6 estados distintos).
6. **Pág. 5 (BE general):** los límites «$\sum_{i=1}^{N}\sum_{j=1}\cdots\sum_{k=1}^{N}$» — dudosos (¿niveles $1..M$ o $1..\infty$?); ídem pág. 6 (FD): el último término «$\cdots\varepsilon_N$» — índice garbled. Verificar contra el original.
7. **Pág. 8:** la primera línea de la aproximación transcribe «$e^{-\alpha^2\beta h^2/8ma^2}$» — garble de $e^{-n^2\beta h^2/8ma^2}$ (la línea siguiente define bien $\alpha$).
8. **Pág. 8:** $Q(N,V,T)_{trans}=\frac{(2\pi mkT\ \frac{3N}{2})V^N}{h^2/N!}$ — garbled; la forma consistente: $\left(\frac{2\pi mkT}{h^2}\right)^{3N/2}\frac{V^N}{N!}$.
9. **Pág. 9:** $Q=\left(\frac{2\pi m}{h^2\beta}\right)^{3/2}\frac{V^N}{N!}$ — falta el exponente $N$ (debe ser $3N/2$), requerido por la primera igualdad de la misma línea.
10. **Pág. 11:** «$Q=[q(N,T)]^N/N!$» — la dependencia de $q$ es $(V,T)$ (dos líneas después la escribe bien: $q(v,T)=(2\pi mkT/h^2)^{3/2}V$).
11. **Págs. 11–12:** «$-N\ln N-N$» (pág. 11) y «$+N\ln N-N$» (pág. 12) — Stirling da $-\ln N!\approx-N\ln N+N$; desliz de signo sin efecto en $\partial\ln Q/\partial V$; la pág. 12 además omite la $m$ en $\ln(2\pi kT/h^2)$ (también sin efecto en P).
12. **Pág. 10:** «avarage prissure», «It follors» — garbles del original/transcripción; mezcla $v$/$V$ y $\partial$/$d$ — unificar al implementar; «The Van-der Waals equation» — grafía del original conservada.
