# NOTA 26 — The Ideal Fermi Gas (El gas de Fermi ideal)

**Lote de recepción:** 2 · **Archivo origen:** `26 The Ideal Fermi Gas.pdf` (11 págs.) · **Fecha de clase:** 7-5-2025 · **Analizada:** 2026-12-09
**Estado:** completa (con una duplicación interna de contenido en págs. 6–7) · **Transcripción VLM:** `transcripts/TRANS-L2-N26.md`

## A. Identificación

- Número original de Nota: **26**. Margen de la pág. 1: «7-5-2025», ②⑥ circulado y «B» circulado.
- Título: **The Ideal Fermi Gas**.
- Temas que contiene: el modelo (fermiones no interactuantes no relativistas en caja cúbica) y su espectro; la densidad de estados del gas de Fermi 3D (derivación propia + tres fuentes externas: Utermöhle, McQuarrie 1976, David Tong 2012); el gas degenerado a T=0 (n_FD escalón, ε_F, k_F, «Fermi sea/sphere/surface», T_F, Ē = 3/5·Nε_F); y el gas a baja temperatura (dN/dT = 0 por paridad del kernel cosh², y el arranque de C_V ∝ g(ε_F)T que la Nota 27 completa).
- Marcas de página internas del profesor (circuladas): ⑨ en pág. 2, (11) en pág. 4, «(93)» en pág. 5 (probable (12)), ⑬ en pág. 7, (14)–(17) en págs. 8–11 — la paginación propia del profesor continúa de nota en nota (la 25 termina hacia su pág. 7; la 26 arranca hacia la 8–9 interna).
- **Duplicación interna:** las págs. 6 y 7 del PDF contienen el MISMO pasaje (el límite T→0 de n_FD, el escalón, μ(T=0)=ε_F y la explicación del llenado) casi palabra por palabra — el profesor lo re-escribió (copia de trabajo + copia limpia marcada ⑬).

## B. Objetivo pedagógico

- Punto de partida: la maquinaria de la Nota 25 (Ξ_FD, n̄_{k_FD}, g(ε), las integrales de n̄ y u) — aplicada ahora a un sistema físico concreto: los electrones de conducción de un metal modelados como gas ideal de fermiones.
- Conocimiento previo que utiliza: la ecuación de Schrödinger y la partícula en caja (QM — la re-deriva aquí); la degeneración de espín g_s = 2S+1; el conteo de estados (13p: esferas en el espacio de cuánticos/momentos; 13pp: Γ(3/2), Γ(5/2)); el formalismo gran canónico (17/18/23/25).
- Qué quiere construir: (i) el espectro ε(k) = ħ²k²/2m con k = (2π/L)(n_x,n_y,n_z); (ii) la densidad de estados g(ε) ∝ ε^{1/2} del gas de Fermi 3D con espín; (iii) el límite T→0: n_FD → escalón, definición física de ε_F (llenado por Pauli «until we run out of Fermions»), k_F, mar de Fermi; (iv) el conteo N = ∫₀^{ε_F} g(ε)dε ⇒ ε_F en función de N/V; (v) T_F y Ē = (3/5)Nε_F; (vi) a baja T: por qué N̄ no cambia con T (paridad) y el arranque de C_V.
- Resultados al que llega (recuadrados): $g(\varepsilon)=\frac{m^{3/2}2^{1/2}}{\pi^2\hbar^3}\varepsilon^{1/2}$ (pág. 3), $\bar N=4\pi\left(\frac{2m}{h^2}\right)^{3/2}V\int_0\varepsilon^{1/2}\frac{d\varepsilon}{e^{\beta(\varepsilon-\mu)}+1}$ (pág. 4), $\varepsilon_F=\frac{\hbar^2}{2m}\left(\frac{6\pi^2}{g_s}\frac NV\right)^{2/3}$ (pág. 8). La nota TERMINA en $C_V\cong T\,g(E_F)$ — la proporcionalidad sin las constantes; la Nota 27 la completa.

## C. Reconstrucción del contenido académico

### C.1. El modelo y el espectro de la caja (pág. 1)
- «Consider a quantum ideal gas made up of non-interacting and non-relativistic Fermions trapped in a three-dimensional box with volume $V=L^3$» (con dibujo de la caja y ejes).
- La ec. de Schrödinger por partícula (la transcripción arrastra signos; ver erratas): $-\frac{\hbar^2}{2m}\nabla^2\Psi+V(x,y,z)\Psi=E\Psi$ con $V=0$ dentro de la caja y $\infty$ fuera.
- Separabilidad $\Psi=\varphi(x)\varphi(y)\varphi(z)$; la cuantización se escribe **$k_x=\frac{2\pi}{L}n_x$** ⇒
  $$\varepsilon_x=\frac{(k_x\hbar)^2}{2m}=\frac{4\pi^2\hbar^2}{2m}n_x^2\qquad\Rightarrow\qquad E_n=\frac{4\pi^2\hbar^2}{2m}\left(n_x^2+n_y^2+n_z^2\right)$$
  (⚠ convención de condiciones de frontera periódicas k=2πn/L — NO la de nodos de la Nota 13p (k=πn/L, E=h²n²/8ma²); ver §D y erratas: el conteo por unidad de volumen coincide en el límite, pero las dos convenciones coexisten en el curso.)
- En variables continuas (pág. 2): $\varepsilon(k)=\frac{\hbar^2k^2}{2m}$.

### C.2. La derivación de g(ε) para el gas de Fermi 3D (págs. 2–3)
- Punto de partida (de la Nota 25): $g(\varepsilon)=\frac{1}{V_3}\sum_k\delta(\varepsilon-\varepsilon_k)$.
- **Degeneración de espín:** «The Fermions of a FD gas hav [sic] a spin deigmeracy $g_s=2S+1$. For $s=\frac12$: $g_s=2$» ⇒ el paso de sumas
  $$\sum_i\;\rightarrow\;g_s\sum_{k_i}=2\sum_{k_i}\qquad\qquad\sum_{k_i}\;\rightarrow\;V_3\int\frac{d^3k_i}{(2\pi)^3}=\frac{V}{(2\pi)^3}\int d^3k_i$$
  (sumas sobre estados de una partícula → suma sobre momentos con peso de espín; el volumen de celda de k-espacio es (2π/L)³ por dirección).
- Sustitución: $g(\varepsilon)=2\int\delta(\varepsilon-\varepsilon_i)\frac{d^3k_i}{(2\pi)^3}$; en esféricas (la línea del original llega garbled — el elemento $k^2dk\,d\Omega$ y el 4π angular; ver erratas) queda (recuadrado):
  $$g(\varepsilon)=\frac{2(4\pi)}{(2\pi)^3}\int\delta(\varepsilon-\varepsilon_k)\,k\,k^2\,dk$$
- El cambio de variable con ε(k): $\varepsilon=\frac{\hbar^2k^2}{2m}$ ⇒ $d\varepsilon=\frac{\hbar^2}{2m}2k\,dk$; $k=\frac{\sqrt{2m\varepsilon}}{\hbar}$, $dk=\frac{2m}{\hbar^2\,2k}d\varepsilon$ — el profesor marca con llaves (underbraces) los factores $\frac{1}{k}$ y $k^2$ de la sustitución.
- Resultado (págs. 2–3, la pág. 2 termina en un «=» colgante que la 3 recoge):
  $$\boxed{g(\varepsilon)=\frac{(m)^{3/2}\,2^{1/2}}{\pi^2\,\hbar^3}\,(\varepsilon)^{1/2}}$$

### C.3. La fuente externa: fórmula d-dimensional de Utermöhle (pág. 3)
- «In the article (class notes) "Density of States" prepared by F. Utermöhle (Feb 13, 2018) a general formula is given for d-dimensional space for the ideal Fermi gas»:
  $$g(\varepsilon)=\frac{m^{d/2}}{2^{d/2-1}\,\pi^{d/2}\,\hbar^d\,\Gamma\!\left(\frac d2\right)}\,\varepsilon^{(d-2)/2}\,\Theta(\varepsilon)$$
- Para d=3, usando la identidad de Γ en medios enteros $\Gamma\!\left(\frac k2\right)=\frac{\sqrt\pi\,(k-2)!!}{2^{(k-1)/2}}$ ⇒ $\Gamma(3/2)=\frac{\sqrt\pi}{2}$, se recupera
  $$\boxed{g(\varepsilon)=\frac{m^{3/2}\,2^{1/2}}{\pi^2\,\hbar^3}\,\varepsilon^{1/2}\,\Theta(\varepsilon)}$$
  — «coincide con la derivación propia»: la generaliza y la confirma.
- $\Theta(\varepsilon)$ = función escalón (0 para ε<0; 1 para 0≤ε<∞) «to demote [sic — denote] that the energy values start from ε = 0».

### C.4. Ensayo con constantes y el conteo de N̄ en forma h (pág. 4)
- La pág. 4 es un ENSAYO con tachones y garbles (ver erratas): re-agrupa la fórmula de g y re-escribe el conteo:
  $$\frac{\bar N}{V}=\int_{-\infty}^{\infty}n_{FD}(\varepsilon)\,g(\varepsilon)\,d\varepsilon$$
  convirtiendo ħ → h (=2πħ) en las constantes, hasta
  $$\boxed{\bar N=4\pi\left(\frac{2m}{h^2}\right)^{3/2}V\int_0\varepsilon^{1/2}\left(\frac{1}{e^{\beta(\varepsilon-\mu)}+1}\right)d\varepsilon}$$
  (Verificación de consistencia nuestra: $4\pi\left(\frac{2m}{h^2}\right)^{3/2}=\frac{\sqrt2\,m^{3/2}}{\pi^2\hbar^3}$ — coincide con el g(ε) de C.2; la cadena es correcta aunque los intermedios de esta página estén sucios.)

### C.5. Las tres escrituras equivalentes de g(ε) (pág. 5)
- **Con cita explícita «McQuarrie 1976»:** $g(\epsilon)=4\pi\left(\frac{2m}{h^2}\right)^{3/2}\epsilon^{1/2}$.
- Reescrita: $g(\epsilon)=\frac{4\pi}{8\pi^3}\left(\frac{2m}{\hbar^2}\right)^{3/2}\epsilon^{1/2}=\frac{1}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\epsilon^{1/2}$.
- **Con cita al margen «David Tong 2012»:** $g(\epsilon)=\frac{g_s}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\epsilon^{1/2}$.
- Las tres son la misma función (con g_s=2) — el profesor muestra la equivalencia entre SU derivación y las dos formas bibliográficas.

### C.6. El gas degenerado: el límite T→0 (págs. 5–7)
- Nueva sección: **«Degenerate Fermi gas and the Fermi Surface»**. La distribución $\eta_{FD}(\epsilon)=\frac{1}{e^{\beta(\epsilon-\mu)}+1}=\frac{1}{e^{(\epsilon-\mu)/kT}+1}$.
- Análisis del límite: para ε<μ, con $-x=\epsilon-\mu<0$: $e^{-x/kT}\to0$ cuando $T\to0$ ⇒ $\eta_{FD}\to1$. Para ε>μ: $e^{(\epsilon-\mu)/kT}$ se hace muy grande ⇒ $\eta_{FD}\to0$. Resultado:
  $$n_{FD}(\epsilon)=\begin{cases}1&\epsilon<\mu\\0&\epsilon>\mu\end{cases}$$
  con la gráfica del escalón (dibujo).
- **(Doble subrayado:)** «When $T=0$, $\mu(T=0)=\epsilon_F$».
- **La explicación física (verbal, pág. 6/7):** «In a system made up of Fermions, when $T=0$, each Fermion occupies the lowest available energy state. By "available" it is meant that no two Fermions can occupy the same state. Thus Fermions fill the states with successively higher energies **until we run out of Fermions**. The energy of the last filled state is called the **Fermi energy** and is denoted by $\epsilon_F$. It is the value of the chemical potential at $T=0$».

### C.7. Números característicos, k_F y el mar de Fermi (pág. 8)
- «Each substance has a characteristic chemical potential. So, each substance has a characteristic Fermi energy. The characteristic values range from $5\,eV$ to $10\,eV$ (for metals). Cu $\epsilon_F=7\,eV$, Ag, Au $\epsilon_F\approx5$ [tachado: 5] $eV$» — el 5 aparece TACHADO en el original: el profesor corrigió el valor y el dígito final no es legible en la transcripción (**sin verificar**; el valor estándar para Ag/Au es ≈5.5 eV).
- «Notice that the Fermions which occupy the levels are not localized in physical space. But because they occupy a state with a given momentum, they are localized in momentum space» — la imagen espacial correcta es en k-espacio.
- **Momentum de Fermi:** $\hbar k_F=\sqrt{2m\,\epsilon_F}$; «All states with wavevector $|\vec k|\le k_F$ form the "Fermi sea" or the "Fermi sphere". The states that have $|\vec k_F|=k_F$ lie on the **Fermi surface**».
- El conteo a T=0 (n_F=1): $N=\int_0^{\epsilon_F}g(\epsilon)d\epsilon=\frac{g_sV}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int_0^{\epsilon_F}\epsilon^{1/2}d\epsilon=g_s\frac{V}{6\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\epsilon_F^{3/2}$ ⇒
  $$\boxed{\ \epsilon_F=\frac{\hbar^2}{2m}\left(\frac{6\pi^2}{g_s}\,\frac NV\right)^{2/3}\ }$$

### C.8. Temperatura de Fermi y energía media a T=0 (pág. 9)
- «The Fermi temperature for systems of non-interacting Fermions like the electrons in a metal represents the energy level at which the average thermal energy of the electrons becomes comparable to their kinetic energy at absolute zero (Fermi energy). It is the energy of the Fermi level divided by $k_B$»: $T_F=\frac{\varepsilon_F}{k_B}$.
- Energía media total: $\bar E=\int_0^{\varepsilon_F}d\varepsilon\,\varepsilon\,g(\varepsilon)=c\int_0^{\varepsilon_F}d\varepsilon\,\varepsilon^{3/2}=\frac35N\varepsilon_F$ — **la energía del gas degenerado**.

### C.9. El gas a baja temperatura: dN/dT y el kernel cosh² (págs. 9–10)
- Nueva sección «The Fermi Gas at low temperatures», con gráfica de $n_F(\varepsilon)$ redondeada cerca de ε_F (anotado $T\ll T_F$): «The distribution $n_F(\varepsilon)$ differs from $n_F(\varepsilon=\varepsilon_F)$ at $T=0K$ only in a small range around $\varepsilon_F$».
- «The chemical potential μ is independent of T. It follows that $\left.d\mu/dT\right|_{T=0}=0$» (afirmación a primer orden — la Nota 27 la refina con la expansión de f_{3/2}).
- «We want to calculate dN/dt» (sic — dN/dT). Con N fijo:
  $$N=\int_0^{\infty}d\varepsilon\;g(\varepsilon)\frac{1}{e^{\beta(\varepsilon-\mu)}+1}\qquad\frac{dN}{dT}=\int d\varepsilon\;g(\varepsilon)\frac{d}{dT}\left(\frac{1}{e^{\beta(\varepsilon-\mu)}+1}\right)$$
- **La aproximación clave:** «In a first approximation $g(\varepsilon)\simeq g(\varepsilon_F)$. This may be justified in that for $k_BT\ll\varepsilon_F$ the Fermi-Dirac distribution changes only in the vicinity of $\varepsilon_F$».
- Con $e^{\beta(\varepsilon-\varepsilon_F)}=e^{a/T}$, $a=(\varepsilon-\varepsilon_F)/k$: «The differentiation can be carried out using **Mathematica**»:
  $$\frac{d}{dT}\left[\frac{1}{e^{a/T}+1}\right]=\left(\frac a{T^2}\right)\frac{e^{a/T}}{(1+e^{a/T})^2}=\left(\frac a{T^2}\right)\frac{1}{2\cosh(a/T)+2}=\left(\frac a{T^2}\right)\frac{1}{2\left(\cosh(a/T)+1\right)}$$
  y con la identidad $2\cosh^2\!\left(\frac{a}{2T}\right)=\cosh\left(\frac aT\right)+1$:
  $$=\left(\frac a{T^2}\right)\frac{1}{4\cosh^2\!\left(\frac{a}{2T}\right)}$$
  — **el kernel en cosh²** que domina el resto del desarrollo.

### C.10. N̄ constante y el arranque de C_V (pág. 11)
- $$\frac{dN}{dT}\propto g(E_F)\int_0^\infty dE\;\frac{(E-E_F)}{k_BT^2}\;\frac{1}{4\cosh^2\left(\beta(E-E_F)/2\right)}$$
  «This integral vanishes because $(E-E_F)$ is odd around $E_F$ while the cosh() function is even. So, this means that to a very good approximation, the total average of particles $\bar N$ does not change with the temperature.» — **el argumento de paridad**.
- «The change of the average energy with temperature is the heat capacity.»:
  $$C_V=\left(\frac{\partial\mathcal E}{\partial T}\right)_{N,V}=\int_0^\infty dE\;[E\,g(E)]\;\frac{\partial}{\partial T}\left(\frac{1}{e^{\beta(E-E_F)}+1}\right)$$
- Aproximación: Taylor de $E\,g(E)$ alrededor de $E_F$: $E\,g(E)=E_Fg(E_F)+\tfrac32g(E_F)(E-E_F)$ (justificado: $g\propto E^{1/2}$ ⇒ $Eg\propto E^{3/2}$ ⇒ $(Eg)'=\tfrac32E^{1/2}g$).
- Cambio de variable $X=\frac{(E-E_F)}{kT}$ ⇒
  $$C_V\cong\frac32\,g(E_F)\,T\int dx\;\frac{x^2}{4\cosh^2\left(\frac x2\right)}\qquad\Rightarrow\qquad C_V\cong T\,g(E_F)$$
  — **la nota termina aquí**: la linealidad en T queda establecida, pero la integral NO se evalúa y las constantes (k_B², el prefactor exacto) NO se escriben. La Nota 27 págs. 1–3 retoma exactamente este punto y las págs. 7–12 lo cierran con rigor.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 25 (la nota inmediata anterior, un día antes: g(ε) con la convención 1/V_d, la n_FD(ε) continua, y las integrales n̄ = ∫n_FD g dε y u = ∫ε n_FD g dε de su pág. 7 — que aquí se evalúan); Notas 17/18/23 (Ξ_FD y n̄_{k_FD}); 13p (el conteo de estados como geometría de esferas — el paso Σ_k → V∫d³k/(2π)³ es la versión moderna del octante de n-cuánticos); 13pp (los Γ(3/2), Γ(5/2), Γ(d/2) y la escalera de medios enteros que la fórmula de Utermöhle usa); QM del usuario (partícula en caja — aquí re-derivada como prerrequisito interno).
- **Habilita:**
  - → **Nota 27 (The Heat Capacity of Metals):** la 27 abre citando literalmente las relaciones de esta nota («This was done by using the relations:» — el integral de C_V, el Taylor de εg(ε), el g(ε) = m^{3/2}√2/π²ħ³ ε^{1/2}); todo el bloque electrónico de la 27 (págs. 1–3 y 7–13) se apoya en ε_F, T_F, g(ε_F), (3/5)Nε_F y el kernel cosh² de aquí.
  - → la afirmación «μ independiente de T» de aquí se convierte en el problema cuya solución rigurosa (μ(T) ≈ ε_F[1−π²/12(kT/ε_F)²]) trae la expansión de f_{3/2}(z) de la Nota 27.
- **Duplicaciones/continuaciones:**
  - **Interna:** págs. 6–7 (pasaje del escalón T=0 escrito dos veces — ver §A).
  - La derivación de g(ε) es la APLICACIÓN fermiónica del aparato DOS de la Nota 25 (que a su vez formalizaba lo esbozado en 21 pág. 13 y 22 págs. 6–7 para fotones) — cadena 21/22 → 25 → 26.
  - El espectro de la caja de la pág. 1 SOLAPA con el de la Nota 13p pág. 1 (misma caja) pero con convención de contorno distinta (2πn/L vs πn/L) — no es contradicción física, sino convención; el conteo de estados por unidad de volumen coincide.
- **Citas externas de la nota (las más numerosas del curso hasta ahora):** F. Utermöhle, «Density of States» (class notes, Feb 13, 2018) · McQuarrie 1976 · David Tong 2012 · Mathematica. Junto con la 18a (McQuarrie ch. 17), confirman al McQuarrie como referencia del curso.

## E. Metodología del profesor (aportes de ESTA nota)

- **El modelo físico primero:** caja dibujada con ejes y V=L³ antes de cualquier fórmula — la física antes que el formalismo.
- **Verificación bibliográfica cruzada:** deriva g(ε) él mismo y luego la contrasta con TRES fuentes (Utermöhle, McQuarrie, Tong) mostrando la equivalencia de escrituras — primera nota del curso que cita un artículo/notas externas con fecha de preparación.
- **El CAS como herramienta:** «The differentiation can be carried out using Mathematica» — el profesor externaliza el álgebra rutinaria (una derivada) y reserva el análisis (paridad, aproximaciones) para la pizarra.
- **Anclas numéricas:** ε_F entre 5 y 10 eV; Cu 7 eV; Ag, Au ≈5 eV (con el valor corregido/tachado — sin verificar) — los órdenes de magnitud del bloque de metales (misma firma que 10²⁸ en 13p).
- **Vocabulario introducido con nombre propio:** Fermi energy, Fermi momentum (k_F), «Fermi sea», «Fermi sphere», Fermi surface, Fermi temperature — la nota ES la entrega del léxico del gas degenerado.
- **Explicación verbal de la física:** el párrafo del llenado («until we run out of Fermions») — la ancla verbal que traduce el escalón matemático.
- **Llaves (underbraces) en las sustituciones:** los factores 1/k y k² del cambio de variable quedan rotulados — marca los pasos intermedios para el estudiante.
- **El argumento de paridad** (impar × par ⇒ integral nula) — técnica reutilizada en la Nota 27; aquí se enuncia con su razón.
- **Cortes honestos:** la nota termina en la proporcionalidad C_V ∝ T·g(E_F) sin evaluar la integral — no se inventa el cierre (la 27 lo trae).
- **Grafías del original:** «deigmeracy», «singlo», «Hance», «continuans», «demote», «dypends»-tipo (en 19) — se conservan documentadas; el material didáctico usará grafía estándar.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el modelo de electrones de conducción como gas ideal de fermiones: su densidad de estados, el límite degenerado T→0 (escalón, ε_F, k_F, mar de Fermi) y las primeras propiedades térmicas (Ē = 3/5 Nε_F; C_V lineal en T).

**Lagunas didácticas detectadas:**
1. **La convención de contorno:** la pág. 1 declara la caja con V=∞ (nodos) pero cuantiza con k=2πn/L (periódicas) — la web debe explicar ambas convenciones (nodos: k=πn/L, n≥1; periódicas: k=2πn/L, n∈ℤ) y por qué el CONTEO de estados por unidad de volumen coincide (es lo único que g(ε) usa). Enfrentar explícitamente con el espectro de la Nota 13p (mismo objeto, otra convención).
2. **El paso esférico de la pág. 2:** la línea garbled (d(k k² cosφ)dφ) — reconstruir limpio: $\int d^3k\to\int_0^\infty k^2dk\int d\Omega = 4\pi\int k^2dk$, y la manipulación del delta $\delta(\varepsilon-\varepsilon(k))\to\delta(k-k(\varepsilon))$ con el jacobiano $d\varepsilon/dk = \hbar^2k/m$ — ES el paso conceptualmente nuevo (delta compuesta con cambio de variable) y en la nota queda implícito.
3. **La pág. 4 (ensayo sucio):** sustituirla en la web por la cadena limpia g(ε) → N̄ = 4π(2m/h²)^{3/2}V∫… con h=2πħ hecha explícita paso a paso (los intermedios «4·e''» y el factor 8/3 del original NO son reproducibles — son trabajo visible con tachones).
4. **«μ independiente de T» (pág. 9):** precisar que es válido a primer orden; la Nota 27 corrige (μ(T) = ε_F[1−π²/12(kT/ε_F)²+…]) — la web debe secuenciar la afirmación como aproximación y su refinamiento posterior como una unidad.
5. **T_F sin números:** el profesor define T_F pero no la evalúa — añadir los órdenes de magnitud (T_F ~ 10⁴–10⁵ K ⇒ a temperatura ambiente T≪T_F ⇒ gas degenerado) para dar contenido físico a «degenerate».
6. **dN/dt vs dN/dT:** el original mezcla t/T — unificar (es la derivada respecto a la temperatura).
7. **El cierre «C_V ≅ T g(E_F)»:** faltan k_B² y la evaluación de la integral — presentar las notas 26 y 27 como UNA unidad didáctica: aproximación (26) → exacta (27).
8. **La duplicación 6–7:** en la web usar solo la copia limpia (pág. 7, con el dibujo del escalón).
9. **El Mathematica:** reproducir a mano la derivada (regla de la cadena + álgebra de cosh) — es un ejercicio perfecto de la técnica del profesor.

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Calcular ε_F y T_F para el Cu (un electrón de conducción por átomo; ρ = 8.96 g/cm³, M = 63.5 g/mol) → verificar los ~7 eV del profesor y obtener T_F ≈ 8×10⁴ K.
2. Usando la fórmula d-dimensional de Utermöhle: derivar g(ε) para d=1 (∝ ε^{−1/2}) y d=2 (∝ cte) — generalización inmediata con los Γ de 13pp.
3. Completar el conteo N = ∫₀^{ε_F} g dε paso a paso y despejar ε_F; verificar que con g_s=2 se recupera ε_F = ħ²/2m·(3π²N/V)^{2/3}.
4. Verificar ħk_F = √(2mε_F) y calcular k_F y la longitud de onda de Fermi λ_F = 2π/k_F para el Cu (comparar con el espaciado atómico ~2 Å — por qué el gas es cuántico).
5. Reproducir a mano la derivada «de Mathematica»: d/dT[1/(e^{a/T}+1)] = (a/T²)·1/(4cosh²(a/2T)) y el argumento de paridad de dN/dT.
6. Graficar n_FD(ε) para T = 0, 0.01T_F, 0.1T_F y visualizar que solo cambia cerca de ε_F (la justificación de g≈g(ε_F)).

**Conceptos que requerán desarrollo progresivo:** densidad de estados en k-espacio (celda (2π/L)³), delta de Dirac con cambio de variable, régimen degenerado (T≪T_F), las tres formas de g(ε) y su equivalencia, kernel cosh² como «derivada térmica» del escalón de Fermi.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **Signos de la ec. de Schrödinger (pág. 1):** la transcripción escribe $+\frac{\hbar^2}{2m}(\partial_x^2+\cdots)\Psi+V\Psi=E\Psi$ y en la separación «$+\frac{\hbar^2}{2m}\frac{\partial^2\varphi}{\partial x^2}=E_x\varphi(x)=-\frac{\hbar^2k_x^2}{2m}\varphi(x)$» — el signo estándar del operador cinético es $-\hbar^2/2m\,\partial^2$; la cadena de signos como está transcrita es inconsistente (el VLM o el original resbalaron); la física del espectro no cambia.
2. **«$\frac{2\pi n\,\epsilon_x}{\hbar^2}=k_x^2$» (pág. 1):** línea garbled (¿$E_x=\frac{\hbar^2k_x^2}{2m}$ reescrita?); sin verificar — no afecta la cadena E_n final, que sí es consistente.
3. **Grafías de la pág. 2:** «continuans» (continuous), «hav a spin deigmeracy» (have a spin degeneracy), «singlo» (single, ×2), «Hance» (Hence), «wrìte» (rewrite), «d-dimentionial» (pág. 3), «demote» (denote), «Fermion fill» (pág. 7) — del original; conservadas en citas.
4. **La línea esférica garbled (pág. 2):** «$\int\delta(\varepsilon-\varepsilon_i)\,d\underline{k_i\,k_i^2\,\cos\phi}\,d\varphi$» — leer el elemento esférico $k^2dk\,\text{sen}\theta\,d\theta\,d\varphi$ (la integral angular da 4π); el subrayado del margen «(2π)³» marca el factor que luego se divide.
5. **El «=» colgante (pág. 2):** la derivación se corta en «=» y la pág. 3 la retoma ya evaluada — continuidad transcrita correctamente.
6. **El «ε̇» de las cajas (págs. 2–3):** $\delta(\varepsilon-\dot\varepsilon)$ — probablemente $\delta(\varepsilon-\varepsilon_k)$; sin verificar el símbolo exacto.
7. **La pág. 4 ensayo:** «$4\cdot e''$», el factor $\frac{8}{3}$ de $g(\varepsilon)=(\frac83)\frac{m^{3/2}\sqrt2}{\pi^2\hbar^3}\varepsilon^{1/2}$ y otros intermedios NO cuadran con el g(ε) recuadrado de la pág. 3 (factor 8/3 espurio) — es trabajo a medio tachar; el resultado final de la página (N̄ boxed) SÍ es consistente con el g correcto.
8. **«$\eta_{FD}$» vs «$n_{FD}$» (pág. 5):** el original mezcla η y n para la distribución — unificar como n_FD.
9. **«$e^{\epsilon/\mu k T}$» (pág. 6):** exponente garbled (leer $e^{(\epsilon-\mu)/kT}$); la copia limpia de la pág. 7 lo escribe bien ($e^{\epsilon/kT}$ dentro del límite ε>μ).
10. **«Cu $\epsilon_F^= 7\,eV$» (pág. 8):** leer $\epsilon_F=7\,eV$; «Ag, Au $\epsilon_F\approx5$ [tachado] eV» — el 5 tachado sugiere la corrección hacia 5.5 eV (valor estándar) — **sin verificar** el dígito final contra el original.
11. **«dN/dt» (págs. 9–10):** leer dN/dT (temperatura) — el original mezcla t y T.
12. **«average energy energy» (pág. 9):** palabra duplicada del original.
13. **«$e^{\frac{(\varepsilon-\varepsilon_F)}{k}}+$» (pág. 10):** el «+» final está tachado; $a=(\varepsilon-\varepsilon_F)/k_B$.
14. **Marcas de página internas:** «(93)» en pág. 5 — probablemente (12); la secuencia circundada del profesor (9, 11, 12, 13, 14, 15, 16, 17) es continua si se lee así.
15. **La págs. 6–7 duplicadas:** mismo pasaje transcrito dos veces (el PDF tiene 11 páginas y ambas existen físicamente) — re-escritura del profesor; no es error del VLM.
