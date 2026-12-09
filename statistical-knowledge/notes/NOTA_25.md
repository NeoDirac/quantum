# NOTA 25 — Grand Canonical Partition Function Reminder (Recordatorio de la función de partición gran canónica)

**Lote de recepción:** 2 · **Archivo origen:** `25 Grand Canonical Partition Function Reminder.pdf` (7 págs.) · **Fecha de clase:** 6-5-2025 · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L2-N25.md`

## A. Identificación

- Número original de Nota: **25**. Cabecera manuscrita: «6-5-2025 ①» y «(25) Reminder on the grand canonical partition function» (pág. 1).
- Título: **Reminder on the grand canonical partition function** (el del archivo: «Grand Canonical Partition Function Reminder»).
- Temas que contiene: (i) la re-derivación de la Ξ gran canónica factorizada por números de ocupación, desde su definición con Q(N,V,T); (ii) las funciones de partición Ξ_FD y Ξ_BE (serie geométrica) y la forma unificada con signos ±; (iii) la notación λ = e^{βμ} y la extracción de N̄ como derivada respecto a λ; (iv) **las distribuciones de ocupación promedio** n̄_k de Fermi-Dirac y de Bose-Einstein; (v) la energía media y PV para ambas estadísticas; (vi) sección nueva «Density of States»: el volumen d-dimensional V_d con la función Γ, la definición formal de la densidad de estados g(ε) con deltas de Dirac, el paso suma→integral, y las fórmulas de n̄ y u (número y energía por unidad de volumen) para fermiones.
- **Género «Reminder»:** las págs. 1–2 consolidan (casi literalmente) lo dado en la Nota 23, y a partir de la pág. 3 la nota AÑADE material nuevo (λ, las n̄_k, E, PV y todo el aparato DOS). Es la bisagra de entrada del bloque de gases cuánticos (26–27).

## B. Objetivo pedagógico

- Punto de partida: la definición ya conquistada $\Xi(V,T,\mu)=\sum_{N=0}^{\infty}e^{\beta\mu N}Q(N,V,T)$ con $Q$ escrito como suma sobre ocupaciones $\{n_k\}$ — el resultado final de las Notas 17/18/23.
- Problema motor: ¿cómo se EVALÚA Ξ para fermiones y bosones? (factorizar las sumas); ¿cómo se extraen de ella los observables? (N̄, E, PV); y ¿cómo se convierten las sumas sobre estados discretos en integrales manejables? (la densidad de estados).
- Qué quiere introducir o demostrar: (i) que al soltar la restricción Σ_i n_i = N (N fluctúa en el gran canónico) la suma sobre ocupaciones se FACTORIZA en un producto de sumas independientes por nivel; (ii) que para fermiones (n_k ∈ {0,1}) y bosones (n_k = 0,1,2,…) esas sumas se hacen explícitas (binomio 1+x; serie geométrica); (iii) que derivando ln Ξ respecto a λ = e^{βμ} salen las ocupaciones promedio — LAS DISTRIBUCIONES FD y BE que la Nota 18 dejó pendientes; (iv) que las sumas se reemplazan por integrales mediante $g(\varepsilon)$, con el volumen de la d-esfera como herramienta de conteo.
- Resultados al que llega (recuadrados): $\Xi=\prod_k\sum_{n_k}(e^{-\beta(\varepsilon_k-\mu)})^{n_k}$ (pág. 1); $\Xi_{FD,BE}=\prod_k(1\pm e^{-\beta(\varepsilon_k-\mu)})^{\pm1}$ (pág. 2); $\bar n_{k_{FD}}=\frac{1}{e^{\beta(\varepsilon_k-\mu)}+1}$ y $\bar n_{k_{BE}}=\frac{1}{e^{\beta(\varepsilon_k-\mu)}-1}$ (pág. 4); la definición $g(\varepsilon)=\frac{1}{V_d}\sum_k\delta(\varepsilon-\varepsilon_k)$ (pág. 6) y las integrales de n̄ y u (pág. 7) — el punto de partida literal de la Nota 26.
- Propósito de los procedimientos matemáticos: pasar de la Ξ abstracta (objeto de la Nota 17) a la maquinaria OPERATIVA (distribuciones + densidad de estados) con la que se calculan gases reales.

## C. Reconstrucción del contenido académico

### C.1. De la definición a la suma por ocupaciones (pág. 1)
- La GCPF «can be written as»
  $$\Xi(V,T,\mu)=\sum_{N=0}^{\infty}e^{\beta\mu N}\,Q(N,V,T),\qquad Q(N,V,T)=\sum_j e^{-\beta E_j}=\sum_{\{n_k\}}^{*}e^{-\beta\sum_i\varepsilon_i n_i}$$
  «where the asterisk in the summation means $\sum_i n_i=N$» — la MISMA convención ∑* de la Nota 23 pág. 1.
- Cadena de reescritura: al insertar Q, $e^{\beta\mu N}$ se convierte en $e^{\mu\sum_i n_i}$ (sic — falta el β en esta línea, corregido en la siguiente; ver erratas) ⇒ $e^{-\beta\sum_j(\varepsilon_j-\mu)n_j}$ ⇒ producto de potencias:
  $$\boxed{\Xi(V,T,\mu)=\sum_{n_1=0}\sum_{n_2=0}\cdots\sum_{n_k=0}\prod_k\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}}$$
  «This last equation presnts [sic] the grand canonical partition function in terms of the occupation numbers $n_1,n_2,\ldots n_k$» — **el paso clave es soltar la restricción ∑n_i = N**: en el gran canónico N fluctúa, así que la suma corre libre sobre TODAS las secuencias {n_k}.
- (El movimiento es el de las Notas 18 pág. 7 y 23 págs. 1–2, pero aquí SIN los pesos g{n_k} — con la convención de que la estadística entra después por el rango de n_k.)

### C.2. Factorización y las dos funciones de partición (pág. 2)
- Como las sumas ya son independientes:
  $$\Xi(V,T,\mu)=\prod_k\;\sum_{n_k=0}^{n_k^{max}}\left(e^{-\beta(\epsilon_k-\mu)}\right)^{n_k}\quad(\text{recuadrado})$$
- **Fermiones** («the occupation numbers for Fermion are $n_k=0$, $n_k^{max}=1$»): la suma interna es $x^0+x^1$:
  $$\Xi_{FD}(V,T,\mu)=\prod_k\left(1+e^{-\beta(\epsilon_k-\mu)}\right)\quad(\text{recuadrado})$$
- **Bosones** («$n_k=0,1,2,\dots$ there is no restriction in the occupancy»): serie geométrica:
  $$\Xi_{BE}(V,T,\mu)=\prod_k\sum_{n_k=0}^{\infty}\left(e^{-\beta(\epsilon_k-\mu)}\right)^{n_k}=\prod_k\frac{1}{1-e^{-\beta(\epsilon_k-\mu)}}$$
  «provided that $e^{-\beta(\epsilon_k-\mu)}<1$» — la condición de convergencia explicitada.
- **Forma unificada (recuadrada):** $\Xi_{FD\atop BE}(V,T,\mu)=\prod_k\left(1\pm e^{-\beta(\epsilon_k-\mu)}\right)^{\pm1}$.

### C.3. Características de Ξ: N̄ y la notación λ (pág. 3)
- $\bar N=\sum_k\bar n_k$ y (de la Nota 17) $\bar N=kT\left(\frac{\partial\ln\Xi}{\partial\mu}\right)_{V,T}$.
- **«Calling λ = e^{βμ}»** (sin darle el nombre «fugacidad» en la nota): $\Xi_{FD\atop BE}(V,T,\mu)=\prod_k\left(1\pm\lambda e^{-\beta\epsilon_k}\right)^{\pm1}$ ⇒
  $$\bar N=\lambda\left(\frac{\partial\ln\Xi}{\partial\lambda}\right)_{V,T}$$
  — el truco de derivar respecto a λ (regla de la cadena sobre μ).
- Aplicación a FD: $\ln\Xi_{FD}=\sum_k\ln(1+\lambda e^{-\beta\epsilon_k})$ ⇒ $\frac{\partial}{\partial\lambda}=\sum_k\frac{e^{-\beta\epsilon_k}}{1+\lambda e^{-\beta\epsilon_k}}$ ⇒
  $$\bar N_{FD}=\sum_k\frac{\lambda e^{-\beta\epsilon_k}}{1+\lambda e^{-\beta\epsilon_k}}=\sum_k\frac{e^{-\beta(\epsilon_k-\mu)}}{1+e^{-\beta(\epsilon_k-\mu)}}$$
  (con un bloque tachado al margen — el profesor se corrige en vivo).

### C.4. Las distribuciones de ocupación n̄_k para FD y BE (pág. 4)
- **(Recuadrado, con su enunciado verbal:)** «The quantity
  $$\overline{N}_{k_{FD}}=\frac{e^{-\beta(\varepsilon_k-\mu)}}{1+e^{-\beta(\varepsilon_k-\mu)}}=\frac{1}{e^{\beta(\varepsilon_k-\mu)}+1}$$
  indicates the average occupation number for a Fermi-Dirac distribution for state $\varepsilon_k$» — **la distribución de Fermi-Dirac** (lo que la Nota 18 dejó pendiente como ⟨n_k⟩).
- Para BE: $\ln\Xi_{BE}=\sum_k\ln(1-\lambda e^{-\beta\varepsilon_k})^{-1}=-\sum_k\ln(1-\lambda e^{-\beta\varepsilon_k})$; derivando respecto a λ:
  $$\overline{N}_{BE}=\sum_k\frac{\lambda e^{-\beta\varepsilon_k}}{1-\lambda e^{-\beta\varepsilon_k}}=\sum_k\frac{e^{-\beta(\varepsilon_k-\mu)}}{1-e^{-\beta(\varepsilon_k-\mu)}}\quad\Rightarrow\quad\overline{N}_{k_{BE}}=\frac{1}{e^{\beta(\varepsilon_k-\mu)}-1}$$
  — **la distribución de Bose-Einstein** (la misma función que gobierna los fotones de la Nota 22).

### C.5. Energía media y PV unificados (pág. 5)
- $$E_{FD\atop BE}=\sum_k\;\varepsilon_k\;\frac{e^{-\beta(\varepsilon_k-\mu)}}{1\pm e^{-\beta(\varepsilon_k-\mu)}}$$
- $$(PV)_{FD\atop BE}=\pm kT\sum_k\ln\left(1\pm e^{-\beta(\varepsilon_k-\mu)}\right)$$
  — coherente con el $pV=kT\ln\Xi$ de la Nota 17 (en FD $\ln\Xi=\sum\ln(1+\cdot)$; en BE $\ln\Xi=-\sum\ln(1-\cdot)$).

### C.6. Density of States: el volumen d-dimensional (págs. 5–6)
- Arranque de la sección: «It is very convenient to change the summation for integrals. For example, consider $\bar N_{FD}=\sum_k n_{FD}(\varepsilon_k)$».
- El volumen de la d-esfera se enuncia como dato general:
  $$V_d=\frac{\pi^{d/2}}{\Gamma\left(1+\frac{d}{2}\right)}\,R^d$$
- **Verificación con casos conocidos** (el patrón «casos pequeños primero» del profesor):
  - d=1: $V_1=\frac{\pi^{1/2}R}{\Gamma(3/2)}=\frac{\pi^{1/2}R}{\pi^{1/2}}=2R$ — «This is the diameter of a circle» (sic; la d-esfera en 1D es un segmento de longitud 2R — ver erratas; el resultado 2R usa $\Gamma(3/2)=\sqrt\pi/2$).
  - d=2: $V_2=\frac{\pi R^2}{\Gamma(2)}=\pi R^2$ — «Γ is the value of the circumference of a circle» (frase garbled; el resultado es el área del círculo).
  - d=3: «$P(5/2)=\frac34\pi^{1/2}$» (léase $\Gamma(5/2)=\frac34\sqrt\pi$) ⇒ $V_3=\frac{\pi^{3/2}R^3}{\frac34\pi^{1/2}}=\frac43\pi R^3$ — «The volume of a sphere».
- (Esta $V_d$ ES la fórmula del volumen de la N-esfera de la Nota 13p pág. 8 con d en lugar de N — mismo objeto matemático, ahora convocado como herramienta de conteo de estados.)

### C.7. La definición de g(ε) y el paso suma→integral (págs. 6–7)
- Para una cantidad cualquiera $A=\frac{1}{V_d}\sum_k a(\varepsilon_k)$, al transformarla en integral:
  $$\frac{1}{V_d}\sum_k a(\varepsilon_k)=\int_{-\infty}^{+\infty}a(\varepsilon)\,g(\varepsilon)\,d\varepsilon$$
  «Here the function $g(\varepsilon)$ is called the **density of states DOS**», con la definición formal:
  $$g(\varepsilon)=\frac{1}{V_d}\sum_k\delta(\varepsilon-\varepsilon_k)$$
- Verificación (pág. 7): insertar la definición en la integral devuelve la suma original ⇒ «Hence the definition satisfies the equality».
- **Density of States for Fermions (pág. 7):** convertir la ocupación discreta en función continua $n_{FD}(\varepsilon)=\frac{1}{e^{\beta(\varepsilon-\mu)}+1}$; definiendo $\bar n\equiv\bar N/V_d$:
  $$\bar n=\frac{1}{V_d}\sum_k n_{k_{FD}}(\epsilon_k)=\int_{-\infty}^{+\infty}n_{FD}(\epsilon)\,g(\epsilon)\,d\epsilon\qquad u=\frac{U}{V_d}=\int_{-\infty}^{+\infty}\epsilon\,n_{FD}(\epsilon)\,g(\epsilon)\,d\epsilon$$
  — «This is the average of the total number of particle in a volume $V_d$»; $u$ = energía media por unidad de volumen. **Estas dos integrales son literalmente el punto de partida de la Nota 26.**

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 17 (la Ξ gran canónica, $\bar N=kT\,\partial\ln\Xi/\partial\mu$, $pV=kT\ln\Xi$ — lo aludido por el «Reminder»); Notas 18 (págs. 7–9) y 23 (págs. 1–4): la factorización por ocupaciones y las Ξ_BE/Ξ_FD con la serie geométrica; 13p (la fórmula de $V_d$ = volumen de la N-esfera); 13pp (Γ(3/2), Γ(2), Γ(5/2) — la escalera de medios enteros); 21 (pág. 13: el nombre «density of states» ya introducido en el contexto de problemas) y 22 (págs. 6–7: la DOS de fotones $g(\varepsilon)d\varepsilon=V\varepsilon^2d\varepsilon/\pi^2\hbar^3c^3$).
- **¿Repaso literal de la Nota 17 o nueva notación? NO es repaso literal:** la 17 construye Ξ desde la maximización del ensemble (tres multiplicadores) y llega al desarrollo de Legendre; la 25 parte de la definición terminada y recorre la ruta de ocupaciones (la de 18/23). **Notación nueva de esta nota:** la convención ∑* explícita, $\lambda=e^{\beta\mu}$ (la fugacidad — sin nombre en la nota), $\bar N=\lambda\,\partial\ln\Xi/\partial\lambda$, la forma unificada ± de Ξ, E y PV unificados, y TODO el aparato DOS ($V_d$, $g(\varepsilon)$ con deltas, $\bar n$, $u$).
- **Entrega la pieza pendiente de la Nota 18:** las distribuciones de ocupación promedio ⟨n_k⟩ = 1/(e^{β(ε_k−μ)}±1) — la Nota 18 terminó sin ellas y la orientación didáctica del Lote 1 las marcaba como «pendientes del profesor». Llegan aquí (pág. 4).
- **Duplicaciones:** págs. 1–2 de esta nota ≈ págs. 1–4 de la Nota 23 (re-derivación casi literal — el «Reminder» del título); las Ξ_FD/Ξ_BE también estaban en la Nota 18 págs. 8–9. Duplicación productiva: consolida antes de extender.
- **Habilita:**
  - → **Nota 26 (The Ideal Fermi Gas):** usa tal cual $g(\varepsilon)$ con la convención $1/V_d$, la $n_{FD}(\varepsilon)$ continua y las dos integrales de la pág. 7 (n̄ y u).
  - → **Nota 27:** el $z=e^{\beta\mu}$ de la 27 ES el λ de esta nota (renombrado); las integrales $f_n(z)$ de la 27 generalizan las de aquí.
- Continuidad cronológica: 6-5-2025, un día antes que la Nota 26 (7-5-2025) — arranque del sub-bloque final de gases cuánticos.

## E. Metodología del profesor (aportes de ESTA nota)

- **El género «Reminder» como dispositivo didáctico:** re-deriva comprimido lo ya dado (23) y ENCADENA inmediatamente lo nuevo (λ, n̄_k, DOS) — la consolidación-antes-de-extender que ya usó en la 17 repasando la 16.
- **El truco de derivar respecto a λ:** reformular $\bar N=kT\,\partial\ln\Xi/\partial\mu$ como $\lambda\,\partial\ln\Xi/\partial\lambda$ para que el álgebra de las distribuciones salga en dos líneas — la misma filosofía del «truco de derivar» de la 14p.
- **Casos pequeños antes del caso general:** $V_1=2R$, $V_2=\pi R^2$, $V_3=\frac43\pi R^3$ verifican la fórmula general de $V_d$ antes de usarla (patrón de 13p con N=2,3).
- **Definición formal + verificación inmediata:** la $g(\varepsilon)$ delta se define y se comprueba en el renglón siguiente («Hence the definition satisfies the equality», pág. 7) — nada queda como acto de fe.
- **Condiciones de validez explícitas:** «provided that $e^{-\beta(\epsilon_k-\mu)}<1$» para la serie geométrica.
- **Recuadros para los resultados-objeto:** la Ξ por ocupaciones (pág. 1), la factorización y la forma ± (pág. 2), las dos distribuciones (pág. 4).
- **Tachones visibles** (pág. 3, margen) — piensa en vivo.
- **Notación económica ±:** FD/BE en una sola línea con signos superiores/inferiores — máxima compresión simbólica (habrá que explicitar la convención en Fase 2).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** cómo se evalúa la función de partición gran canónica para fermiones y bosones; cómo de ella brotan las distribuciones de ocupación promedio; y cómo se convierten sumas sobre estados en integrales mediante la densidad de estados.

**Lagunas didácticas detectadas:**
1. **Por qué λ:** la nota introduce λ = e^{βμ} sin nombre ni motivación — la web debe nombrarla (fugacidad/actividad), explicar su lectura física (μ↑ ⇒ λ↑) y conectarla con el $e^{-\gamma N}$ de la Nota 17 (γ = −βμ) y con la z de McQuarrie/Nota 27.
2. **El paso ∑* → suma libre:** soltar la restricción Σn_i = N es EL paso conceptual de la nota (es posible precisamente porque en el gran canónico N fluctúa) — merece explicación dedicada con el ejemplo mínimo de 2 niveles.
3. **La convención ±:** el lector debe saber que «+ arriba = FD, − abajo = BE» — leyenda explícita e interactiva.
4. **V_d sin demostración:** la fórmula llega como dato — conectarla EXPLÍCITAMENTE con la N-esfera de la Nota 13p (misma fórmula, d↔N) para que el estudiante vea que ya la demostró.
5. **Los casos intermedios resbalosos:** $V_1$ con el Γ(3/2)=√π/2 implícito, la frase de «la circunferencia», el «P(5/2)» — la web debe dar la cadena limpia con los valores de Γ de 13pp.
6. **El delta como «peine de estados»:** visualizar $g(\varepsilon)$ como peine de deltas que se vuelve continuo cuando los niveles se apiñan — puente natural con el límite continuo de 13p.
7. **Símbolos por unidad de volumen:** distinguir con cuidado n̄ (≡N̄/V_d), n_FD(ε) (función continua) y n̄_k (ocupación de un nivel) — colisión notacional que la web debe resolver con notación coherente.
8. **El origen de u y de (PV):** la pág. 5 los enuncia «Similarly» — la web puede mostrar que E y PV salen de las mismas derivadas de ln Ξ de la 17 (conexión verificable, no contenido nuevo).

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Factorizar Ξ a mano para un sistema de 2 niveles, primero para fermiones y luego para bosones, verificando contra el producto de la pág. 2.
2. Para UN solo nivel k: derivar n̄_k (FD y BE) desde λ∂lnΞ/∂λ — el caso mínimo del método de la pág. 3.
3. Verificar la equivalencia $\bar N=kT\,\partial\ln\Xi/\partial\mu=\lambda\,\partial\ln\Xi/\partial\lambda$ (regla de la cadena) sobre la Ξ_FD de 2 niveles.
4. Comprobar $V_d$ para d=1,2,3 con los valores de Γ de la Nota 13pp, y comprobar que reproduce la fórmula de la N-esfera de la 13p.
5. Convertir una suma a integral con la definición delta para niveles igualmente espaciados (el peine de deltas) — verificación numérica de que ambas formas coinciden.

**Conceptos que requerán desarrollo progresivo:** fugacidad, densidad de estados (formalizada aquí; aplicada en 26–27), forma unificada FD/BE, criterio de la serie geométrica (convergencia ↔ μ < ε_k), paso discreto→continuo.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«presnts» (pág. 1):** por «presents» — grafía del original.
2. **«averge» (pág. 3):** por «average» — grafía del original.
3. **$e^{\mu\sum_i n_i}$ sin β (pág. 1):** la segunda línea de la cadena omite el exponente β; la línea siguiente ($e^{-\beta\sum_j(\varepsilon_j-\mu)n_j}$) lo restablece — desliz corregido en el propio renglón siguiente.
4. **«u» por μ (págs. 4–5):** $\varepsilon_k-u$ en todas las fórmulas de las distribuciones — el manuscrito escribe μ con grafía que el VLM lee como u; leer μ.
5. **«ln ∑_{BE}(v,T,u)» y «λ(∂ ln Ē/∂λ)» (pág. 4):** el símbolo Ξ mal leído (como Σ y como Ē) — leer ln Ξ_BE(V,T,μ) y λ(∂lnΞ/∂λ).
6. **«Γ is the value of the circumference of a circle» (pág. 6):** frase garbled — el contexto es el cálculo $V_2=\pi R^2$ (área del círculo); Γ(2)=1 es la constante usada. La frase como está no tiene sentido; sin verificar qué quiso escribir exactamente.
7. **«P(5/2) = 3/4 π^{1/2}» (pág. 6):** leer Γ(5/2) = (3/4)√π — la Γ manuscrita leída como P.
8. **«Tabo» (pág. 7):** palabra ilegible/garbled (¿«Thus»?) — sin verificar.
9. **«This is the diameter of a circle» (pág. 5):** para d=1 el resultado 2R es la longitud del segmento (1-esfera/bola); la frase «of a circle» es un desliz verbal o de lectura — conservar con nota.
10. **El paso intermedio de $V_1$ (pág. 5):** «π^{1/2}R/π^{1/2} = 2R» omite el factor 2 de Γ(3/2)=√π/2; el resultado 2R es correcto.
11. **u = U/V_d = Σ_k ε_k n_{k_FD}(ε_k) (pág. 7):** falta el 1/V_d en la suma intermedia; la forma integral final es la correcta.
12. **v por V (págs. 3–4):** el original mezcla v/V — unificar como V (igual que en la Nota 17).
