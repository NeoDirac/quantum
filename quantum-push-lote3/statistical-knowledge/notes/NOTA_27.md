# NOTA 27 — The Heat Capacity of Metals (La capacidad calorífica de los metales)

**Lote de recepción:** 2 · **Archivo origen:** `27 The Heat Capacity of Metals.pdf` (13 págs.) · **Fecha de clase:** no visible en la transcripción (secuencia tras N25 = 6-5-2025 y N26 = 7-5-2025) · **Analizada:** 2026-12-09
**Estado:** completa (termina con espacio en blanco — corte de clase) · **Transcripción VLM:** `transcripts/TRANS-L2-N27.md`

## A. Identificación

- Número original de Nota: **27**. Cabecera manuscrita: «(27) Heat Capacity of Metals» (pág. 1).
- Título: **Heat Capacity of Metals** (el del archivo añade el artículo: «The Heat Capacity of Metals»).
- Temas que contiene: (i) la contribución electrónica a C_V (completando el cálculo que la Nota 26 dejó en la proporcionalidad) y su lectura heurística; (ii) los recaps comprimidos de los modelos de red — Einstein (Nota 20) y Debye (Nota 24); (iii) la síntesis $C_V=\gamma T+\alpha T^3$; (iv) «A more accurate evaluation of the integrals»: las integrales de Fermi $f_n(z)$ y su expansión en el límite $\beta\mu\gg1$ (en la literatura: expansión de Sommerfeld — sin nombre propio en la nota), con la evaluación de $\int_0^\infty x\,dx/(e^x+1)=\pi^2/12$ vía $\zeta(2)$; (v) el resultado final $C_V=Nk\frac{\pi^2}{2}\frac{T}{T_F}$ y las correcciones de U y PV del gas de Fermi degenerado.
- Marcas internas de página (circuladas): ② pág. 2, «(9)» pág. 4 (probable ④), ⑥ pág. 6, ⑧–⑫ págs. 8–12 («M» en pág. 11 es probable ⑪).
- Es la nota de CIERRE del bloque de metales del Lote 2: integra electrones (26) + fonones (20/24) y refina el término electrónico con la maquinaria exacta.

## B. Objetivo pedagógico

- Punto de partida: el problema físico «la capacidad calorífica de los metales tiene DOS contribuciones» (electrones de conducción — fermiones a baja T; vibraciones de red — fonones) — y el cálculo electrónico dejado a medias en la Nota 26 (pág. 11: $C_V\cong T\,g(E_F)$ sin constantes).
- Conocimiento previo que utiliza: Nota 26 completa (g(ε), ε_F, T_F, el kernel cosh², el Taylor de Eg(E)); Nota 20 (Einstein: q del oscilador, Q^{3N}, U, C_V, Dulong-Petit); Nota 24 (Debye: ω_D, ln Q, U, C_V ∝ T³); Nota 25 (λ/z = e^{βμ}); 13pp (Γ(n), Γ(n+1)=nΓ(n), Γ(5/2)); Nota 22 (la función ζ — allí ζ(4)=π⁴/90 para fotones).
- Qué quiere construir: (i) completar el término electrónico con la evaluación explícita de la integral en cosh²; (ii) explicar la linealidad SIN integrales («solo los electrones a kT de ε_F contribuyen»); (iii) re-unir los términos de red y escribir la ley $\gamma T+\alpha T^3$; (iv) la evaluación rigurosa: las $f_n(z)$, su expansión asintótica, y el C_V electrónico exacto.
- Resultados al que llega (recuadrados): $C_v\approx g(\varepsilon_F)T$ (pág. 3), $N/V=g_s\frac1{\lambda^3}f_{3/2}(z)$ y $U/V=g_s\frac1{\lambda^3}\frac32kT\,f_{5/2}(z)$ (pág. 7), $f_n(z)=\frac{(\ln z)^n}{\Gamma(n+1)}\left(1+\frac{\pi^2}{6}\frac{n(n-1)}{(\ln z)^2}+\cdots\right)$ (pág. 11), $\frac{N}{V}=\frac{g_s}{6\pi^2}\frac{(2m\mu)^{3/2}}{\hbar^3}\left(1+\frac{\pi^2}{8}\left(\frac{kT}{\mu}\right)^2+\cdots\right)$ (pág. 11), $\frac UN=\frac35\epsilon_F\left(1+\frac{5\pi^2}{12}\left(\frac{kT}{\epsilon_F}\right)^2+\cdots\right)$, $C_v=Nk\frac{\pi^2}{2}\frac{T}{T_F}$ y $T_F=\frac{\epsilon_F}{k}$ (pág. 12).
- Propósito: cerrar cuantitativamente el problema experimental clásico (la caída de C_V al enfriar) uniendo las tres piezas del curso: FD (electrones) + Einstein/Debye (red).

## C. Reconstrucción del contenido académico

### C.1. El panorama y el recap electrónico (pág. 1)
- «In the statistical mechanics explanation of the heat capacity for metals there are two contributions which one must take into account: Contribution of free conduction electrons — Fermions at low temperature; Contributions from the lattice vibrations (Phonons).»
- El tratamiento electrónico «was done by using the relations» (citando la Nota 26):
  $$c_V=\left(\frac{\partial\mathcal E}{\partial T}\right)_{N,V}=\int d\mathcal E\;\mathcal E\,g(\mathcal E)\,\frac{d}{dT}\left(\frac{1}{e^{\beta(\mathcal E-\mathcal E_F)}+1}\right)$$
- La aproximación: expandir $\mathcal E\,g(\mathcal E)$ en Taylor alrededor de $\mathcal E_F$; con el $g(\mathcal E)=\frac{m^{3/2}\sqrt2}{\pi^2\hbar^3}\mathcal E^{1/2}$ de la 26: $f(\mathcal E)=\mathcal E\,g(\mathcal E)=A\,\mathcal E^{3/2}$.

### C.2. La evaluación explícita del término electrónico (págs. 2–3)
- El Taylor: $f(\varepsilon)=\varepsilon_Fg(\varepsilon_F)+\frac{3A}{2}\varepsilon_F^{1/2}(\varepsilon-\varepsilon_F)+\cdots$ ⇒
  $$C_V=\int_0^\infty d\varepsilon\left[\varepsilon_Fg(\varepsilon_F)+\tfrac32g(\varepsilon_F)(\varepsilon-\varepsilon_F)\right]\frac{d}{dT}\left[\frac{1}{e^{\beta(\varepsilon-\varepsilon_F)}+1}\right]$$
- El cambio de variable $x=\beta(\varepsilon-\varepsilon_F)$, con $a=(\varepsilon-\varepsilon_F)/k$, $x=(\varepsilon-\varepsilon_F)/kT$, $xT=a$; usando la derivada en cosh² de la Nota 26 (pág. 10):
  $$C_V=\int dx\,(kT)\left[\varepsilon_Fg(\varepsilon_F)+\tfrac32g(\varepsilon_F)\,x\,kT\right]\;\frac{x}{T}\;\frac14\frac{1}{\cosh^2\left(\frac x2\right)}$$
- La reducción (el primer término se anula — paridad, como en la 26; ver erratas por la línea intermedia):
  $$C_v\approx\frac32\,g(\varepsilon_F)\,T\int dx\;\frac{x^2}{4\cosh^2\left(\frac x2\right)}\qquad\Rightarrow\qquad\boxed{C_v\approx g(\varepsilon_F)\,T}$$
- **La lectura heurística (pág. 3):** «A way to explain this linearity is: only electrons which have a distance equal to $kT$ of the Fermi energy $E_F$ contribute. The number of particles is given by the Fermi density of status [sic — states] times the energy range: $n=g(\varepsilon_F)\,kT$. The total energy is the product of the energy $\varepsilon=kT$ times the number of particles in the proximity of $\varepsilon_F$: $\varepsilon\cdot n=g(\varepsilon_F)(kT)^2$» ⇒
  $$C_v=\frac{\partial(\varepsilon\cdot n)}{\partial T}=2k_B^2\,g(\varepsilon_F)\,T$$
  — la linealidad explicada SIN integrales (estimación a nivel de orden de magnitud; la forma exacta llega en §C.8).

### C.3. Recap: el modelo de Einstein (págs. 4–5)
- «Lattice vibration contributions… can be treated using the following approximations — The Einstein model»: todos los átomos vibran a UNA frecuencia; niveles $\epsilon_n=(n+\frac12)\hbar\omega$; la función de partición 1D $\phi(T)=e^{-\beta\frac{\hbar\omega}{2}}\frac{1}{1-e^{-\beta\hbar\omega}}$; para N partículas en 3D:
  $$Q=\left[\left(q(T)\right)^3\right]^N=\left(\frac{e^{-\frac{\beta\hbar\omega}{2}}}{1-e^{-\beta\hbar\omega}}\right)^{3N}\qquad U=-\left(\frac{\partial\ln Q}{\partial\beta}\right)_{N,V}$$
- $$U=\frac{3N\hbar\omega}{2}+\frac{3N\hbar\omega\,e^{-\beta\hbar\omega}}{1-e^{-\beta\hbar\omega}}\qquad C_V=\left(\frac{\partial U}{\partial T}\right)_{N,V}=\frac{1}{kT^2}\left(\frac{\partial U}{\partial\beta}\right)_{N,V}$$
- El C_V de Einstein se escribe en función de R (=Nk): $C_V=3R(\hbar\omega/kT)^2\{\cdots\}$ (la transcripción arrastra exponentes /2 — ver erratas; la forma limpia está en la Nota 20 pág. 4) — con la gráfica de $C_V$ vs T y la asíntota «high T → $C_V\Rightarrow3R$».

### C.4. Recap: el modelo de Debye y la síntesis (págs. 5–6)
- «The Debye model assumes that phonons vibrate with frequencies up to a maximum one that appears due to the fact that the vibrations are limited by the finite distance when the lattice particles can approach each other. The highest frequency is $\omega_D$.»
- $$\ln Q_{(V,T)}=-\int_0^{\omega_D}g(\omega)\ln\left(1-e^{-\beta\hbar\omega}\right)[d\omega]\qquad U=\frac{3V\hbar}{2\pi^2c_s^3}\int_0^{\omega_D}d\omega\,\frac{\omega^3}{e^{\beta\hbar\omega}-1}$$
  $$C_V=\left(\frac{\partial U}{\partial T}\right)_V\cong\frac{2\pi^2Vk_B^4}{5\hbar^3c_s^3}\,T^3\quad(T\ll T_D)\qquad\text{high T: }C_V\approx3R\text{ (Dulong-Petit)}$$
- **La síntesis (pág. 6):**
  $$\boxed{C_V=\gamma\,T+\alpha\,T^3\qquad\text{at }T\ll T_D}$$
  «γ → electron contribution; α → phonon contribution» (con flechas al margen señalando cada coeficiente).

### C.5. La evaluación rigurosa: las integrales de Fermi f_n(z) (pág. 7)
- «A more accurate evaluation of the integrals» — sección nueva:
  $$\frac NV=\frac{g_s}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int_0^\infty d\varepsilon\,\frac{\varepsilon^{1/2}}{e^{\beta(\varepsilon-\mu)}+1}\qquad\frac UV=\frac{g_s}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int_0^\infty d\varepsilon\,\frac{\varepsilon^{3/2}}{e^{\beta(\varepsilon-\mu)}+1}$$
- Con $e^{\beta(\varepsilon-\mu)}=z^{-1}e^{\beta\varepsilon}$, **$z=e^{\beta\mu}$** (el λ de la Nota 25, renombrado) y **$\lambda=\sqrt{\frac{2\pi\hbar^2}{mkT}}$** (la longitud de onda térmica — ⚠ símbolo colisiona con el λ-fugacidad de la 25; ver erratas):
  $$\boxed{\frac NV=g_s\frac1{\lambda^3}f_{3/2}(z)}\qquad\boxed{\frac UV=g_s\frac1{\lambda^3}\frac32\,kT\,f_{5/2}(z)}$$
- **La definición general:**
  $$f_n(z)=\frac1{\Gamma(n)}\int_0^\infty dx\,\frac{x^{n-1}}{z^{-1}e^x+1}\qquad x=\beta\varepsilon$$

### C.6. La expansión de f_n(z) en el límite βμ ≫ 1 (págs. 8–9)
- Se parte la integral en $x=\beta\mu$: $\Gamma(n)f_n(z)=\int_0^{\beta\mu}dx\,\frac{x^{n-1}}{z^{-1}e^x+1}+\int_{\beta\mu}^{\infty}dx\,\frac{x^{n-1}}{z^{-1}e^x+1}$ (⚠ la transcripción escribe «2^{-1}» por z^{-1} y «3μ» por βμ — ver erratas).
- El primer trozo se reescribe con la identidad $\frac{x^{n-1}}{z^{-1}e^x+1}=x^{n-1}\left(1-\frac{1}{1+ze^{-x}}\right)$ ⇒ $\frac{(β\mu)^n}{n}-\int_0^{\beta\mu}dx\frac{x^{n-1}}{1+ze^{-x}}$; con $\frac1n(\beta\mu)^n=\frac1n(\ln z)^n$ ($\ln z=\beta\mu$).
- **Las dos sustituciones simétricas:** $\eta_1=\beta\mu-x$ (en el primer trozo) y $\eta_2=x-\beta\mu$ (en el segundo):
  $$\int_0^{\beta\mu}dx\frac{x^{n-1}}{1+ze^{-x}}=\int_0^{\beta\mu}d\eta_1\frac{(\beta\mu-\eta_1)^{n-1}}{1+e^{\eta_1}}\qquad\int_{\beta\mu}^\infty dx\frac{x^{n-1}}{z^{-1}e^x+1}=\int_0^\infty d\eta_2\frac{(\beta\mu+\eta_2)^{n-1}}{1+e^{\eta_2}}$$
  (en el primer caso $ze^{-(\beta\mu-\eta)}=e^{\eta}$; en el segundo $z^{-1}e^{\beta\mu+\eta}=e^{\eta}$ — ambos quedan con el mismo denominador $1+e^{\eta}$.)
- «βμ ≫ 1 allows us to change the integration limit βμ → ∞. Then we can add both integrals»:
  $$\Gamma(n)\,f_n(z)=\frac{(\ln z)^n}{n}+\int_0^\infty d\eta\,\frac{\left[(\beta\mu+\eta)^{n-1}-(\beta\mu-\eta)^{n-1}\right]}{1+e^\eta}$$
- La expansión del binomio: $(\beta\mu+\eta)^{n-1}-(\beta\mu-\eta)^{n-1}=(\beta\mu)^{n-1}\left[2(n-1)\frac{\eta}{\beta\mu}+\cdots\right]=2(n-1)\,\eta\,(\beta\mu)^{n-2}+\cdots$ ⇒
  $$\Gamma(n)\,f_n(z)=\frac{(\ln z)^n}{n}+2(n-1)(\ln z)^{n-2}\int_0^\infty d\eta\,\frac{\eta}{e^{\eta}+1}$$

### C.7. La integral clave: ζ(2) = π²/6 (págs. 9–10)
- La serie: $\frac{1}{e^\eta+1}=\frac{e^{-\eta}}{1+e^{-\eta}}=e^{-\eta}-e^{-2\eta}+e^{-3\eta}-\cdots$ ⇒
  $$\int_0^\infty d\eta\,\frac{\eta}{e^\eta+1}=\sum_{m=1}^\infty(-1)^{m+1}\int d\eta\,\eta\,e^{-\eta m}$$
- Cambio $u=m\eta$: $\int_0^\infty u\,e^{-u}du=1$ ⇒
  $$\int_0^\infty dx\,\frac{x}{e^x+1}=\sum_{m=1}^\infty\frac{(-1)^{m+1}}{m^2}=1-\frac1{2^2}+\frac1{3^2}-\cdots$$
- **El reagrupamiento (con «Proof» marcado en rojo):** $=\left(1+\frac1{2^2}+\frac1{3^2}+\cdots\right)-2\left(\frac1{2^2}+\frac1{4^2}+\frac1{6^2}+\cdots\right)=\left(1-\frac{2}{2^2}\right)\left(1+\frac1{2^2}+\frac1{3^2}+\cdots\right)$
  $$=\left(1-\tfrac12\right)\zeta(2)=\frac12\cdot\frac{\pi^2}{6}\qquad\text{(la transcripción escribe «}\wp(2)\text{» — leer }\zeta(2)\text{)}$$
  ⇒ $\int_0^\infty dx\;x\,/(e^x+1)=\frac{\pi^2}{12}$.
- Enchufando en §C.6:
  $$f_n(z)=\frac{(\ln z)^n}{n\,\Gamma(n)}\left\{1+n(n-1)\frac{\pi^2}{6}\frac{1}{(\ln z)^2}+\cdots\right\}$$

### C.8. El resultado maestro de la expansión y sus aplicaciones (págs. 11–12)
- **(Recuadrado, con $1/(n\Gamma(n))=1/\Gamma(n+1)$ de la 13pp:)**
  $$\boxed{f_n(z)=\frac{(\ln z)^n}{\Gamma(n+1)}\left(1+\frac{\pi^2}{6}\frac{n(n-1)}{(\ln z)^2}+\cdots\right)}$$
- «Thus, we have that in the Low Temperature Limit $\beta\mu\gg1\Rightarrow\mu\gg kT$ (when $\epsilon=\mu$ we have $\epsilon=\epsilon_F$; so for $T\ll T_F$)».
- **El número de partículas corregido:** con $z=e^{\mu/kT}$, $\ln z=\mu/kT$, $\Gamma(5/2)=\frac34\sqrt\pi$:
  $$\boxed{\frac NV=\frac{g_s}{6\pi^2}\frac{(2m\mu)^{3/2}}{\hbar^3}\left(1+\frac{\pi^2}{8}\left(\frac{kT}{\mu}\right)^2+\cdots\right)}$$
- **La energía corregida (pág. 12):** $\frac UV=g_s\frac{1}{10\pi^2\hbar^3}(2m)^{3/2}\mu^{5/2}\left(1+\frac{5\pi^2}{8}\left(\frac{kT}{\mu}\right)^2+\cdots\right)$; «But actually what we want is $U/N$»:
  $$\boxed{\frac UN=\frac35\,\epsilon_F\left(1+\frac{5\pi^2}{12}\left(\frac{kT}{\epsilon_F}\right)^2+\cdots\right)}$$
  (el paso intermedio μ→ε_F no se muestra en la transcripción — ver erratas; el resultado es consistente con él).
- **La capacidad calorífica electrónica exacta:**
  $$C_v=\left(\frac{\partial U}{\partial T}\right)_{N,V}=Nk\,\frac{\pi^2}{2}\,\frac{T}{T_F}\qquad\text{donde}\qquad\boxed{T_F=\frac{\epsilon_F}{k}}$$
  — la forma exacta de la linealidad: solo 1 de cada ~T_F/T electrones contribuye, cada uno con energía ~kT.

### C.9. La ecuación de estado del gas degenerado (pág. 13)
- «Previously we had found that $U=\int_0^{\varepsilon_F}d\varepsilon\;\varepsilon g(\varepsilon)=\frac35N\varepsilon_F$» (Nota 26 pág. 9). «Similarly $PV=\frac25N\varepsilon_F$.» — «The equation of state of a degenerate [sic «deguerato»] Fermi gas».
- «When the corrections are made (which are valid for low temperature cases) we obtain»:
  $$U=\frac35N\varepsilon_F+\varepsilon_F\frac{\pi^2}{4}\left(\frac{kT}{\varepsilon_F}\right)^2+\cdots$$
  (⚠ falta la N en el segundo término — ver erratas: la forma consistente con §C.8 es $\frac35N\varepsilon_F+N\varepsilon_F\frac{\pi^2}{4}(kT/\varepsilon_F)^2$.)
- La página termina con espacio en blanco — corte natural de la clase.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** **Nota 26** (inmediata predecesora: su pág. 1 abre citando literalmente las relaciones de la 26 — el integral de C_V, el Taylor de εg(ε), el g(ε); su págs. 1–3 COMPLETAN el cálculo que la 26 dejó en $C_V\cong T\,g(E_F)$); **Nota 20** (Einstein — recaps págs. 4–5: mismas q, Q^{3N}, U); **Nota 24** (Debye — recap pág. 6: mismo ln Q, U, C_V ∝ T³); **Nota 25** (z = e^{βμ} es el λ de la 25; las integrales de la pág. 7 generalizan las de su pág. 7); **Nota 13pp** (Γ(n), Γ(n+1) = nΓ(n), Γ(5/2) = (3/4)√π — usadas una y otra vez); **Nota 16/18a** (el U = −(∂lnQ/∂β) canónico de los recaps); **Nota 22** (la función ζ: allí ζ(4) = π⁴/90 para la radiación; aquí ζ(2) = π²/6 — la misma técnica de serie con signo alternado).
- **El contraste Einstein/Debye/electrónico (la razón de ser de la nota):** la nota yuxtapone las TRES leyes de C_V: Einstein (exponencial, falla al ir a T→0 — su gráfica con «low T» señalado), Debye ($\alpha T^3$), Sommerfeld electrónico ($\gamma T$) — y las suma en $C_V=\gamma T+\alpha T^3$, la ecuación experimental de los metales a baja T.
- **Habilita:** es la nota de cierre del Lote 2 recibido; la ecuación de estado $PV=\frac25N\varepsilon_F$ y las correcciones dejan el programa abierto (el material del profesor dirá si sigue — sin verificar).
- **Duplicaciones (productivas):** págs. 4–6 son recap comprimido de 20/24 (mismas fórmulas, sin el detalle de las notas fuente — el patrón «consolidar antes de sintetizar» del profesor); págs. 1–3 retoman y cierran las págs. 9–11 de la Nota 26.
- Cronología: sin fecha visible; por contenido sigue inmediatamente a la 26 (7-5-2025) y abre citándola.

## E. Metodología del profesor (aportes de ESTA nota)

- **Estructura problema → recap → síntesis → refinamiento:** primero el panorama (dos contribuciones), luego los recaps de las notas previas (20, 24, 26), la síntesis cualitativa $\gamma T+\alpha T^3$, y SOLO DESPUÉS la sección «A more accurate evaluation of the integrals» — lo cualitativo antes que lo exacto.
- **La heurística junto a la exacta:** el argumento «only electrons which have a distance equal to kT of the Fermi energy contribute» (pág. 3) da $C_v=2k_B^2g(\varepsilon_F)T$ en tres líneas — y la ruta exacta (§C.8) da $Nk\frac{\pi^2}{2}\frac{T}{T_F}$ — el profesor muestra las dos caras: estimación física y cálculo riguroso.
- **Demostración completa de la herramienta matemática:** la integral $\int x\,dx/(e^x+1)=\pi^2/12$ se demuestra enteramente (serie alternada → reagrupamiento → ζ(2) = π²/6), con la palabra **«Proof» escrita en rojo** — el mismo patrón de las notas-herramienta (13pp, 13p).
- **La técnica de partir la integral en βμ con las dos sustituciones simétricas** ($\eta_1=\beta\mu-x$, $\eta_2=x-\beta\mu$) — técnica nueva en el curso, mostrada con todos los pasos.
- **Citas internas explícitas:** «Previously we had found that…» (pág. 13) — conecta verbalmente con la Nota 26; «This was done by using the relations:» (pág. 1).
- **Recuadros para los resultados-objeto:** C_v ≈ g(ε_F)T, N/V, U/V, f_n(z), U/N, T_F — el código visual de «esto es lo que hay que recordar».
- **Flechas y anotaciones al margen:** γ→electrones, α→fonones — la síntesis queda dibujada.
- **Cortes honestos:** la última página queda con el U corregido y espacio en blanco — la clase terminó ahí; no hay cierre artificial.
- **Grafías del original:** «co rrected», «discription», «deguerato» (degenerate), «Einstrin» (en 24) — conservadas documentadas.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la capacidad calorífica de los metales como suma de la contribución electrónica (gas de Fermi degenerado, lineal en T) y la de la red (Einstein/Debye, $T^3$ a baja T) — y la maquinaria exacta de las integrales de Fermi que cierra el cálculo electrónico.

**Lagunas didácticas detectadas:**
1. **La anulación del primer término del Taylor** (el $\varepsilon_Fg(\varepsilon_F)\int x\,dx/\cosh^2$): en esta nota queda implícita (en la 26 sí se enunció por paridad para dN/dT) — explicitarla con la simetría de la gráfica del kernel.
2. **Las constantes de $C_v\approx g(\varepsilon_F)T$:** la pág. 3 deja la integral sin evaluar y sin k_B²; la forma exacta solo llega en la pág. 12 — la web debe reconstruir el puente: $\int dx\,x^2/(4\cosh^2(x/2))$ y la ruta ζ(2) son la misma evaluación (verificación de consistencia a preparar: ambas dan $Nk\frac{\pi^2}{2}\frac{T}{T_F}$).
3. **El C_V de Einstein con exponentes resbalados** (pág. 5: $\hbar\omega/2T$ en los expositores): usar la forma limpia de la Nota 20 pág. 4: $C_V=3R(\hbar\omega/kT)^2\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}$.
4. **Tabla de notación obligatoria:** λ-fugacidad (N25) vs z = e^{βμ} (aquí) vs λ-onda térmica (aquí); Θ por U; «P(n)» por Γ(n); «℘(2)» por ζ(2); «2^{-1}» por z^{-1}; «3μ» por βμ — colisiones sistemáticas (de manuscrito y de VLM) que la web debe unificar con una tabla de correspondencias y verificación visual del original.
5. **La expansión sin nombre:** lo que la nota hace en págs. 8–11 es la expansión de Sommerfeld — el nombre NO aparece; marcarlo como complemento didáctico (no contenido del profesor).
6. **El paso μ→ε_F de la pág. 12 no está transcrito:** reconstruirlo como ejercicio (de N/V = const se sigue μ ≈ ε_F[1−π²/12(kT/ε_F)²]; al re-expresar U/N aparece el 5π²/12) — conecta con la afirmación dμ/dT|_{T=0}=0 de la Nota 26.
7. **PV = (2/5)Nε_F llega con un «Similarly» sin derivación:** derivarla en la web (desde el (PV)_FD de la Nota 25 pág. 5 con la expansión de g(ε), o vía U/V y la relación de gas degenerado) — marcado como hueco consciente del apunte.
8. **La síntesis experimental:** el profesor escribe $\gamma T+\alpha T^3$ pero no dibuja el test experimental (C_V/T vs T², recta con ordenada γ y pendiente α) — desarrollo natural de Fase 2 (marcado como complemento).
9. **La familia ζ:** conectar la ζ(2) = π²/6 de aquí con la ζ(4) = π⁴/90 de la Nota 22 — el patrón $\int x^{n-1}/(e^x\mp1)dx \leftrightarrow \zeta(n)\,\Gamma(n)$ unifica los bloques de fotones y electrones.

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Reproducción guiada de la expansión de f_n(z) (págs. 8–11): partir la integral, las dos sustituciones η, la aproximación βμ→∞, el binomio — todos los pasos como revelables.
2. Evaluar $\int_0^\infty x\,dx/(e^x+1)=\pi^2/12$ por la serie alternada — la «Proof» del profesor como ejercicio con verificación numérica.
3. Derivar μ(T) desde N/V = constante usando la expansión de f_{3/2} — y verificar que reproduce dμ/dT|_{T=0}=0 (la claim de la Nota 26).
4. Números de metal: para Cu, comparar C_V electrónica ($\gamma T$) y C_V Debye ($\alpha T^3$) a 1, 10 y 300 K; encontrar la temperatura de cruce — la físicamente tangible de la síntesis.
5. Verificar que la U corregida de la pág. 13 (con la N restaurada) coincide con el U/N recuadrado de la pág. 12 — el control de consistencia interno.
6. Derivar PV = (2/5)Nε_F desde el (PV)_FD de la Nota 25 con la expansión de esta nota — cierra el hueco del «Similarly».

**Conceptos que requerirán desarrollo progresivo:** integrales de Fermi f_n(z) y su régimen z≫1 (expansión de Sommerfeld), la dualidad heurística/exacta en C_V, ζ(n) como lenguaje común de fotones/fonones/electrones, la ecuación de estado del gas degenerado, el mapa completo de las tres leyes de C_V (Einstein vs Debye vs Sommerfeld).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«2^{-1}» por «z^{-1}» (págs. 8–10):** sistemático — la z manuscrita leída como 2; toda la manipulación de identidad de la pág. 8 es con z.
2. **«3μ» por «βμ» (págs. 8–9):** la β manuscrita leída como 3 — los límites de integración son 0→βμ y βμ→∞.
3. **«n_1», «n_2» por «η₁», «η₂» (pág. 8):** las etas del original transcritas como n — conviven con los n_k de ocupaciones; cuidado notacional.
4. **«P(n) f_n(z)» por «Γ(n) f_n(z)» (págs. 9–10):** la Γ leída como P; también «f_n(2)» por «f_n(z)» (pág. 10) y «f_n^{(x)}» por «f_n(z)» (pág. 10).
5. **«℘(2)» por «ζ(2)» (pág. 10):** la ζ de Riemann transcrita como ℘ (Weierstrass); el valor π²/6 es el correcto.
6. **«(βμ+η)²−(βμ−η)²» (pág. 9):** leer exponentes (n−1) — es la diferencia general $(β\mu+\eta)^{n-1}-(β\mu-\eta)^{n-1}$ (la línea siguiente ya la escribe bien).
7. **«= 2(n+1)η(βμ)^{n-2}» (pág. 9, en rojo):** leer 2(n−1)η(βμ)^{n−2} — el renglón siguiente usa el exponente correcto; desliz del original o de la lectura.
8. **«Θ» por «U» (pág. 12):** Θ/V y Θ/N son la energía por volumen/por partícula — la U manuscrita leída como Θ.
9. **Falta la N en el segundo término de la U corregida (pág. 13):** «$U=\frac35N\varepsilon_F+\varepsilon_F\frac{\pi^2}{4}(kT/\varepsilon_F)^2$» — la forma consistente con el recuadro de la pág. 12 es $\frac35N\varepsilon_F+N\varepsilon_F\frac{\pi^2}{4}\left(\frac{kT}{\varepsilon_F}\right)^2$ (pues $\frac35N\cdot\frac{5\pi^2}{12}=\frac{N\pi^2}{4}$).
10. **El C_V de Einstein (pág. 5):** transcrito como $3R(\hbar\omega/kT)^2\{e^{-\hbar\omega/2T}/(1-e^{-\hbar\omega/2T})^2\}$ — expositores con /2 y sin k; la forma correcta (y la de la Nota 20 pág. 4) es $3R(\hbar\omega/kT)^2\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}$ — pendiente de verificación visual del original.
11. **«[tachado: z = ħω/kT²]» (pág. 5):** definición tachada del propio profesor (con T² resbalado por T).
12. **«i's φ(T)» (pág. 4) y «1 dimention» (pág. 4):** grafías del original («Its»/«dimension»); la ē con barra de los denominadores es la e del VLM.
13. **ln Q_{(v,T)} sin dω (pág. 6):** la integral de Debye aparece sin el dω — la Nota 24 pág. 4 la trae completa.
14. **La línea intermedia de la pág. 3:** «$\int dx\,kT(\varepsilon_Fg(\varepsilon_F)+\frac32g(\varepsilon_F))\times kT\times\cdots$» omite la x del segundo término (la línea siguiente, con xkT, la restablece) — desliz del original/transcripción.
15. **«e^{\beta(\varepsilon-\mu)} = e^{-\beta\mu}e^{\beta\mu}» (pág. 7):** garbled — leer $e^{\beta(\varepsilon-\mu)}=e^{\beta\varepsilon}e^{-\beta\mu}=z^{-1}e^{\beta\varepsilon}$.
16. **Marcas de página internas:** «(9)» en pág. 4 (probable ④) y «M» en pág. 11 (probable ⑪) — lecturas dudosas de los círculos; la secuencia 2,4,6,8,9,10,11,12 es consistente así.
17. **λ con doble uso (pág. 7):** λ = e^{βμ} (fugacidad, Nota 25) vs λ = √(2πħ²/mkT) (longitud de onda térmica, aquí) — no es errata del profesor sino colisión notacional entre notas; documentada en §F.4.
