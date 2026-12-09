# NOTA 22 — Blackbody Radiation (Radiación de cuerpo negro)

**Lote de recepción:** 2 · **Archivo origen:** `22 Blackbody Radiation.pdf` (10 págs.) · **Analizada:** 2026-12-09
**Estado:** completa (pág. 10 en blanco) · **Transcripción VLM:** `transcripts/TRANS-L2-N22.md`

## A. Identificación

- Número original de Nota: **22** (la pág. 1 lleva en el margen superior derecho «B/BR» con un círculo ① y la marca «(52)» — numeración del cuaderno del profesor; no una fecha).
- Título: **Blackbody Radiation**, precedido en la primera línea por **«An Ideal Gas of Photons»** (el encabezado de la nota anuncia ya la tesis: la radiación de cuerpo negro ES un gas ideal de fotones).
- Temas que contiene: la cavidad de cuerpo negro y el gas ideal de fotones; ondas estacionarias y cuantización del vector de onda ($k_n=n\pi/L$); el conteo de estados para una partícula masiva en caja (repaso de la Nota 13p) y su traslación a fotones; la densidad de estados de fotones $g(\varepsilon)$ y $g(\omega)$; la función de partición canónica del gas de fotones (producto de series geométricas); su evaluación con la función zeta de Riemann; la energía interna $U\propto T^4$; y la distribución espectral de Planck $\rho(\omega,T)$.
- **No aparece fecha de clase en las marcas de página** (a diferencia de 19: 30-4-2025, 21: 26-4-2025 y 25: 6-5-2025 en el mismo lote; por numeración, la 22 se sitúa en la ventana de finales de abril a principios de mayo de 2025 — estimación contextual, no fecha verificada).

## B. Objetivo pedagógico

- Punto de partida: un material (pieza de metal) con una cavidad de volumen $V$ calentado a temperatura $T$; los átomos de la pared emiten y absorben radiación constantemente → «blackbody cavity». La radiación dentro es onda electromagnética, que la teoría cuántica trata como fotones: partículas **sin masa**, de espín $\hbar$ (espín 1), **bosones** → forman «an ideal Bose-Einstein gas».
- El ingrediente que decide TODO el tratamiento (subrayado «However», pág. 1): en la cavidad **el número de fotones no se conserva** → no hay un $N$ fijo. Por eso el gas de fotones se trata en el ensemble canónico sin multiplicador químico (la suma sobre ocupaciones NO está restringida por $\sum_k n_k=N$).
- Conocimiento previo que utiliza: el conteo de estados de la caja 3D con el octante de la esfera de números cuánticos (Nota 13p — que re-deriva aquí casi literalmente, págs. 4–5); el espectro de la partícula en pozo infinito; $Q$ canónico (Nota 16); la serie geométrica de la $\Xi^{BE}$ (Nota 18 pág. 8, aquí en versión canónica sin $\mu$).
- Resultado al que llega: $$g(\varepsilon)\,d\varepsilon=\frac{V\varepsilon^2d\varepsilon}{\pi^2\hbar^3c^3}\quad(\text{con 2 polarizaciones}),\qquad \ln Q=\frac{\pi^2V(kT)^3}{45(\hbar c)^3},\qquad U=\frac{\pi^2V(kT)^4}{15(\hbar c)^3}$$ y, en la variable $\omega$, la distribución de Planck recuadrada $\rho(\omega,T)=\frac{\hbar}{\pi^2c^3}\frac{\omega^3}{e^{\beta\hbar\omega}-1}$ — «Planck's blackbody radiation distribution» (pág. 9).
- Propósito de los procedimientos matemáticos: transformar la suma $\sum_k$ sobre modos en integral con la densidad de estados, evaluarla expandiendo $\ln(1-e^{-\beta\epsilon})$ término a término y cerrar con $\zeta(4)=\pi^4/90$ — el primer uso de la función zeta en el curso.

## C. Reconstrucción del contenido académico

### C.1. La cavidad de cuerpo negro y el gas ideal de fotones (pág. 1)
- Cavidad de volumen $V$ en un metal a temperatura $T$; los átomos de la pared emiten y absorben radiación constantemente → **blackbody cavity** (subrayado); la radiación interna se llama «blackbody radiation».
- La radiación son ondas electromagnéticas; «the quantum mechanical theory of electromagnetic radiation regards the electromagnetic wave as composed of photons».
- **Fotón:** «a massless particle of spin angular momentum $\hbar$ (a spin of 1)». Los fotones son bosones y «form an ideal Bose-Einstein gas».
- **However** (subrayado): «In a blackbody cavity the number of photons is not conserved. So we do not have a fixed $N$ denoting the number of photons».

### C.2. Onda electromagnética, vector de onda y cuantos del fotón (pág. 2)
- «An electro-wave (the electric part of an electromagnetic wave)»: $E(x,t)=\sin\left[\frac{2\pi}{\lambda}(x-ct)\right]$; se propaga en $x$ con la velocidad $c$ de la luz; $\lambda$ = longitud de onda; $\frac c\lambda=\nu$ es la frecuencia; $\lambda\nu=c$.
- Forma estándar: $E(x,t)=\sin(kx-\omega t)$ con
  $$k=\frac{2\pi}{\lambda}\ (\text{recuadrado, wave vector}),\qquad \omega=\frac{2\pi}{\lambda}c=2\pi\nu,\qquad \omega=kc\ (\text{recuadrado})$$
- **Energía del fotón:** $\varepsilon=h\nu=\frac{h\omega}{2\pi}=\hbar\omega=\hbar ck$.
- **Momento del fotón:** $P=\frac h\lambda=\hbar k$.

### C.3. Ondas estacionarias y la condición de contorno (págs. 2–3)
- La radiación de cuerpo negro en equilibrio «is formed by standing waves»:
  $$\phi(x,t)=\sin(kx-\omega t)+\sin(kx+\omega t)=2\sin kx\,\cos\omega t$$
  «It does not move either backward or forward and vanishes at the points where $\sin kx=0$ for all values of $t$. These points are the **nodes** and occur when $kx=n\pi$» (dibujo: seno con eje marcado $\pi$ y $2\pi$).
- Nota marginal del profesor: «Actually $k\equiv k_n$ so far, each n term as a sea wave [ilegible]».
- Cuantización (pág. 3): $$k_n=\frac{n\pi}{L},\qquad n=1,2,\dots$$ «$L$ is the dimension of the cavity. The wave is fixed at the end points 0 and $L$». Reescritura en forma compleja (con erratas de transcripción — ver anexo): $E(x,t)=e^{ikx}(e^{-i\omega t}+e^{i\omega t})=2e^{ikx}\cos\omega t$.
- En tres dimensiones: $\vec E(\vec r,t)=\vec\sigma\,e^{i(\vec k\cdot\vec r-\omega t)}$, $|\vec k|=2\pi/\lambda$, $\vec\sigma\cdot\vec k=0$ ($\vec\sigma$ = vector de polarización) → $\vec E$ es una **onda transversal**; forma estacionaria $\vec E(\vec r,t)=2\vec\sigma\,e^{i\vec k\cdot\vec r}\cos\omega t$.
- Cuantización 3D: $$\vec k=\frac{\pi}{L}\vec n,\qquad \vec n=n_x\hat x+n_y\hat y+n_z\hat z,\qquad k^2=\frac{\pi^2}{L^2}\left(n_x^2+n_y^2+n_z^2\right)$$

### C.4. Calentamiento: el conteo para una partícula MASIVA (pág. 4) — reprise de la Nota 13p
- «To go further, we consider the quantum mechanical energy of a particle in three dimensional well with infinite potential walls»:
  $$\varepsilon_{n_xn_yn_z}=\frac{h^2}{8mL^2}\left(n_x^2+n_y^2+n_z^2\right),\qquad M=\frac{8mL^2}{h^2}\,\varepsilon=n_x^2+n_y^2+n_z^2$$
- «The degeneracy of the energy is given by the number of ways in which $M$ can be written as the sum of three square integers (0, 2, 3 ---)» — con la grilla de ejes $n_y,n_x$ y los cuadrantes de la circunferencia dibujados (misma figura que 13p pág. 2).
- $R^2=n_x^2+n_y^2+n_z^2$, $R\sim\frac{2L}{h}\sqrt{2m\varepsilon}$; en un **octante** de esfera:
  $$\Phi(\varepsilon)=\frac18\frac{4\pi R^3}{3}=\frac{\pi}{6}\left(\frac{8mL^2}{h^2}\varepsilon\right)^{3/2},\qquad \frac{d\Phi}{d\varepsilon}=\frac{\pi}{4}\left(\frac{8mL^2}{h^2}\right)\varepsilon^{1/2}$$
- **[en rojo]** $g(\varepsilon,\Delta\varepsilon)=\frac{d\Phi(\varepsilon)}{d\varepsilon}\,\Delta\varepsilon$ — «The number of states between $\varepsilon$ and $\varepsilon+\Delta\varepsilon$» (la banda de 13p; aquí el profesor ya escribe la letra $g$).

### C.5. ¿Cuán grande es esa degeneración? El ancla 10²⁸ (pág. 5)
- Datos: $\varepsilon=\frac32kT$, $T=300\,^\circ$K, $m=10^{-22}$ g, $L=10$ cm, $\Delta\varepsilon=0.01\,\varepsilon$ (banda del 1%) →
  $$g(\varepsilon,\Delta\varepsilon)\approx10^{28}$$
  — **exactamente el número ancla de la Nota 13p pág. 3–4, con los mismos datos** (el profesor re-deriva su propio cálculo como calentamiento).

### C.6. El conteo para el FOTÓN (págs. 5–6)
- «Let us now consider the same situation but for a photon instead of a particle in a cubic box». Energía del fotón en la cavidad: $\varepsilon=\hbar c\,|\vec k|=\hbar ck$.
- Con las ondas estacionarias de la pág. 3 (margen: «see p(3) standing waves»): $\frac{k^2L^2}{\pi^2}=n_x^2+n_y^2+n_z^2=M$; el problema es «to find all the values of $M$ that can be obtained from the sum of the squares of $n_x,n_y,n_z$».
- Esfera de radio $R=\frac{kL}{\pi}$; los estados con ese $k$ que caben en $\frac18$ del volumen:
  $$\Phi(k)=\frac18\frac43\pi R^3=\frac{\pi}{6}\left(\frac{kL}{\pi}\right)^3=\frac{L^3k^3}{6\pi^2}=\frac{Vk^3}{6\pi^2}\qquad\Rightarrow\qquad g(k)\,dk=\frac{d\Phi}{dk}dk=\frac{Vk^2\,dk}{2\pi^2}$$
- **Cambio a energía** (pág. 6): $k^2=\frac{\varepsilon^2}{\hbar^2c^2}$, $dk=\frac{d\varepsilon}{\hbar c}$:
  $$g(\varepsilon)\,d\varepsilon=\frac{V\varepsilon^2\,d\varepsilon}{2\pi^2\hbar^3c^3}$$
- «In the case of the photon, it can have also a spin degeneracy (polarization) with 2 values» → **[en rojo] la densidad de estados de fotones:**
  $$g(\varepsilon)\,d\varepsilon=\frac{V\varepsilon^2\,d\varepsilon}{\pi^2\hbar^3c^3}$$

### C.7. La función de partición del gas de fotones (págs. 6–7)
- «How to use the density of states for photons». Energía total en números de ocupación:
  $$E[\{n_k\}]=\sum_k E_k\,n_k,\qquad n_k=0,1,2,\dots$$
- «Since photons are Bosons, the partition function is» $\Phi(V,T)=\sum_{\{n_k\}}e^{-\beta E[\{n_k\}]}=\sum_{\{n_k\}}e^{-\beta\sum_k\varepsilon_kn_k}$.
- La clave (pág. 6, última línea → pág. 7): «Since the number of photons is not conserved, we do not have a [suma restringida a N] but actually»
  $$Q(V,T)=\prod_k\left(\sum_{n_k=0}^{\infty}e^{-\beta\epsilon_kn_k}\right)\quad\Rightarrow\quad Q(V,T)=\prod_k\frac{1}{1-e^{-\beta\epsilon_k}}$$
  — la $\Xi^{BE}$ de la Nota 18 **con $\mu=0$** (el producto de series geométricas).
- «Taking the logarithmetic» (sic): $\ln Q(V,T)=-\sum_k\ln\left(1-e^{-\beta\epsilon_k}\right)$; «We transform the sum to an integral» (con tachón sobre «sum»):
  $$\ln Q(V,T)=-\int g(\epsilon)\ln\left(1-e^{-\beta\epsilon}\right)d\epsilon=-\frac{V}{\pi^2c^3\hbar^3}\int_0^\infty\epsilon^2\ln\left(1-e^{-\beta\epsilon}\right)d\epsilon$$

### C.8. Evaluación término a término: ζ(4), ln Q y U (págs. 7–8)
- Expansión con $x=e^{-\beta\epsilon}$: $\ln(1-x)=-x-\frac{x^2}{2}-\frac{x^3}{3}-\cdots=-\sum_{n=1}^{\infty}\frac{x^n}{n}$ ⇒
  $$\ln Q(V,T)=\frac{V}{\pi^2c^3\hbar^3}\sum_{n=1}^{\infty}\frac1n\int_0^\infty\epsilon^2\,e^{-n\beta\epsilon}\,d\epsilon$$
- «Integrating term by term» (pág. 8): $\int_0^\infty\epsilon^2e^{-n\beta\epsilon}d\epsilon=\frac{2}{(n\beta)^3}$ ⇒
  $$\ln Q=\frac{V}{\pi^2\hbar^3c^3}\frac{2}{\beta^3}\sum_{n=1}^{\infty}\frac{1}{n^4}=\frac{2V}{\pi^2(c\hbar\beta)^3}\,\xi(4)$$
  «Where $\xi(4)$ is the **Riemann Zeta function** and represents the summation and $\xi(4)=\frac{\pi^4}{90}$» ⇒
  $$\ln Q=\frac{\pi^2V(kT)^3}{45(c\hbar)^3}$$
- **Energía interna:** $U=kT^2\left(\frac{\partial\ln Q}{\partial T}\right)_V$ ⇒ (recuadrado)
  $$\boxed{U=\frac{\pi^2V(kT)^4}{15(\hbar c)^3}}$$

### C.9. El tratamiento en frecuencia angular y la distribución de Planck (págs. 8–9)
- «Treatment based on the [sobre "frequency" escrito "angular"] frequency $w$»: $\omega=2\pi\nu$ ($\nu$ = «linear frequency»); $\varepsilon=h\nu=\hbar\omega$.
- Cambio del índice de la suma: de $\sum_{\varepsilon_k}$ a $\sum_{\omega_k}$; cambio de la densidad de estados:
  $$g(\varepsilon)d\varepsilon=\frac{V\varepsilon^2d\varepsilon}{\pi^2c^3\hbar^3}\;\rightarrow\;g(\omega)d\omega=\frac{V(\hbar\omega)^2\hbar\,d\omega}{\pi^2c^3\hbar^3}=\frac{V\omega^2}{\pi^2c^3}d\omega$$
- (pág. 9) $\ln Q(V,T)=-\int g(\omega)\ln\left(1-e^{-\beta\hbar\omega}\right)d\omega$ (el $\hbar$ en rojo) $=-\frac{V}{\pi^2c^3}\int\omega^2\ln\left(1-e^{-\beta\hbar\omega}\right)d\omega$.
- Derivada respecto a $\beta$: $U=-\left(\frac{\partial\ln Q}{\partial\beta}\right)_V$ (las líneas intermedias tienen los signos garbled — ver anexo) ⇒
  $$\frac{U}{V}=\int_0^\infty\rho(\omega,T)\,d\omega,\qquad \boxed{\rho(\omega,T)=\frac{\hbar}{\pi^2c^3}\,\omega^3\,\frac{1}{e^{\beta\hbar\omega}-1}}$$
  **«Planck's blackbody radiation distribution»** (pág. 9; el resto de la página y la 10 quedan en blanco).

## D. Relaciones con el resto del curso

- **Prerrequisitos (Lote 1):**
  - **Nota 13p** — las págs. 4–5 son una re-derivación casi literal del conteo de la caja 3D (octante, $\Phi(\varepsilon)$, banda $g(\varepsilon,\Delta\varepsilon)$, y el mismo ejemplo numérico → $10^{28}$).
  - **Nota 13** — el patrón «volumen de la esfera en el espacio de números cuánticos» (págs. 10–11 de la 13).
  - **Nota 16** — la función de partición canónica $Q$ y $\sum_j e^{-\beta E_j}$.
  - **Nota 18** — la serie geométrica de $\Xi^{BE}$ (pág. 8 de la 18): aquí reaparece idéntica pero sin $\mu$ (ver §C.7).
  - **Nota 17** — el ensemble gran canónico: el profesor lo tiene disponible pero **prescinde de él** precisamente porque $N$ no se conserva (sin $\mu$) — contraste estructural que la Nota 23 explotará.
- **Prerrequisitos (Lote 2):** la mecánica cuántica del fotón (espín 1, $\varepsilon=\hbar\omega$, $p=\hbar k$) se cita como dato de entrada, no se deriva.
- **Habilita:**
  - → **Nota 23** (pág. 4 de la 23, retro-referencia explícita): «In the calculation of the photon gas we used the canonical ensemble for Bose-Einstein statistics» — el gas de fotones se convierte en el caso μ=0 de la $\Xi^{BE}$.
  - → **Nota 24** (Debye): la primera frase de la 24 mapea sistemáticamente fotón→fonón ($c\to c_s$, 3 polarizaciones) reutilizando TODA la maquinaria de esta nota (densidad de estados, $\ln Q=-\int g\ln(1-e^{-\beta\hbar\omega})d\omega$, $U$, $\rho$).
  - → **Nota 25** — el formalismo general de densidad de estados (DOS) y las sumas→integrales que aquí se usan ad hoc.
  - → **Nota 27** (Heat Capacity of Metals) — la contribución de fonones a $C_V$ de metales es literalmente el modelo de la 22/24 aplicado al sólido.
- **Duplicaciones/continuaciones:** el conteo de 13p (pág. 4–5) es duplicación PRODUCTIVA (calentamiento); la serie geométrica de 18 reaparece en versión canónica — continuidad, no duplicado a limpiar. Las leyes de Wien y Rayleigh-Jeans NO aparecen en la nota (solo Planck); el resultado recuadrado $U$ es la densidad de energía $\propto T^4$ (la ley de Stefan-Boltzmann no se nombra).

## E. Metodología del profesor (aportes de ESTA nota)

- **Patrón «derivar lo conocido y cambiar UN ingrediente»:** primero re-deriva el conteo para una partícula masiva (13p), y solo entonces: «Let us now consider the same situation but for a photon instead of a particle in a cubic box» (pág. 5) — la misma estructura que usará en la 24 (fotón→fonón).
- **Ancla numérica reutilizada:** $g\approx10^{28}$ con los mismos datos de 13p (T=300K, m=10⁻²²g, L=10cm, Δε=1%) — el número-firma del profesor como puente entre notas.
- **Código visual:** tinta roja para la densidad de estados $g(\varepsilon)d\varepsilon$ (pág. 6) y para el $\hbar$ clave de la pág. 9; recuadros para $k=2\pi/\lambda$, $\omega=kc$, $U$ y $\rho(\omega,T)$.
- **Doble tratamiento de un mismo cálculo:** primero en $\varepsilon$ (págs. 4–8) y luego «Treatment based on the angular frequency $\omega$» (págs. 8–9) — muestra que el cambio de variable es libre y la física no cambia.
- **Auto-referencias de página:** margen de la pág. 5: «see p(3) standing waves» — cita sus propias páginas dentro de la nota.
- **Nombrar las herramientas y los resultados:** «Riemann Zeta function», «Planck's blackbody radiation distribution» — los hitos quedan etiquetados.
- **Dibujos como andamio:** onda estacionaria con nodos marcados en $\pi,2\pi$ (pág. 2), grilla con cuadrantes (pág. 4), onda transversal con $\vec\sigma$ y $\vec r$ (pág. 3).
- **Física en palabras antes que símbolos:** la no conservación de fotones se enuncia en texto subrayado («However:…not conserved») y de ahí fluye el tratamiento matemático.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la radiación de cuerpo negro como gas ideal de Bose (fotones): por qué no hay $N$ fijo, cómo se cuentan los modos de la cavidad (ondas estacionarias → octante en el espacio de $\vec k$), la densidad de estados de fotones, la función de partición canónica y la distribución de Planck.

**Lagunas didácticas detectadas (qué habrá que desarrollar en la web):**
1. **Ondas estacionarias y por qué $k_n=n\pi/L$:** el apunte lo da por sabido; conviene visual (nodos fijos en las paredes 0 y L; superposición de dos ondas viajeras).
2. **La coexistencia $k=2\pi/\lambda$ (pág. 2) y $\vec k=\frac\pi L\vec n$ (pág. 3):** onda viajera vs estacionaria; y por qué el conteo se hace en el OCTANTE ($n_x,n_y,n_z>0$) — el mismo matiz de 13p.
3. **Por qué μ=0:** «$N$ no se conserva» implica que no hay multiplicador para $N$; la web debe conectar esto con la $\Xi^{BE}$ de la Nota 18 ($\mu\to0$) y con la frase de la Nota 23 que lo retro-explica.
4. **La integral patrón $\int_0^\infty\epsilon^2e^{-n\beta\epsilon}d\epsilon=2/(n\beta)^3$:** el profesor la aplica sin escribirla — merece paso a paso (integración por partes o derivada respecto a $a$ de $\int e^{-a\epsilon}$).
5. **$\zeta(4)=\pi^4/90$ enunciado sin prueba:** marcar como dato (complemento opcional: la prueba clásica con Fourier de $x^2$).
6. **El paso a $U$ en la pág. 9:** los signos quedan garbled en la transcripción; la web debe dar la derivación limpia: $\frac{d}{d\beta}\ln(1-e^{-\beta\hbar\omega})=\frac{\hbar\omega}{e^{\beta\hbar\omega}-1}$.
7. **Los límites clásicos NO constan:** Rayleigh-Jeans ($\hbar\omega\ll kT$) y Wien ($\hbar\omega\gg kT$) no aparecen en la nota — la web puede desarrollarlos como complemento claramente marcado (con la catástrofe ultravioleta como motivación histórica).
8. **$U\propto T^4$ sin nombre:** el recuadro de $U$ ES la ley de Stefan-Boltzmann para la densidad de energía; la web debe nombrarla y conectarla con la constante $\sigma$.
9. **Notación:** $\Phi$ y $Q$ designan la MISMA función de partición (págs. 6–7), y $\xi$ por $\zeta$ — unificar en la web avisando de la grafía del profesor.

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Reproducir el cálculo ancla del profesor: $g(\varepsilon,\Delta\varepsilon)$ para la partícula masiva con sus datos (T=300K, m=10⁻²²g, L=10cm, Δε=0.01ε) y verificar el $\approx10^{28}$ (enlaza con 13p).
2. Derivar $\Phi(k)=Vk^3/6\pi^2$ y $g(k)dk=Vk^2dk/2\pi^2$ desde la esfera de radio $R=kL/\pi$; luego el cambio $k\to\varepsilon=\hbar ck$ y el factor 2 de polarización.
3. Evaluar $\ln Q$ término a término: con $\int_0^\infty\epsilon^2e^{-a\epsilon}d\epsilon=2/a^3$ y $\sum1/n^4=\pi^4/90$, recuperar $\ln Q=\pi^2V(kT)^3/45(\hbar c)^3$ y $U=\pi^2V(kT)^4/15(\hbar c)^3$.
4. Repetir el cambio $\varepsilon\to\omega$ y obtener $\rho(\omega,T)$; verificar dimensionalmente y comprobar que $U/V=\int\rho\,d\omega$ reproduce el $U$ del ejercicio 3.
5. (Complemento marcado) Transformar $\rho(\omega,T)\to\rho(\lambda,T)$ y localizar el máximo (ley de desplazamiento de Wien); extraer los límites de baja frecuencia (Rayleigh-Jeans) y alta frecuencia.

**Conceptos que requerán desarrollo progresivo:** densidad de estados (el nombre formal «DOS» llega con la Nota 25), el gas de Bose con $\mu=0$, la función zeta como herramienta de sumas, los límites clásicos del cuerpo negro.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **Pág. 1:** «(52)» y «B/BR» — marcas del cuaderno del profesor (¿numeración de página?); no son fecha.
2. **Pág. 2, margen:** «Actually $k\equiv k_n$ so far, each n term as a sea wave [ilegible]» — parcialmente ilegible.
3. **Pág. 3:** $\vec E(x,t)=e^{i(kx+\omega t)}+e^{i(kx+\omega t)}=e^{ckx}(e^{-i\omega t}+e^{i\omega t})=2e^{ckx}\cos\omega t$ — garbled; lo consistente con la pág. 2 es $e^{i(kx-\omega t)}+e^{i(kx+\omega t)}=e^{ikx}(e^{-i\omega t}+e^{i\omega t})=2e^{ikx}\cos\omega t$ (los signos y el «ckx» son lecturas VLM defectuosas).
4. **Pág. 4:** $R=\left(\frac{8mL^2}{h^2}\right)^{1/2}$ sin la $\varepsilon$ — la línea siguiente ($\frac{8mL^2}{h^2}\varepsilon=R^2\to R\sim\frac{2L}{h}\sqrt{2m\varepsilon}$) es la completa; el primer $R$ es escritura incompleta.
5. **Pág. 4:** «(0, 2, 3 ---)» — lista de valores de degeneración sin desarrollar; sin verificar.
6. **Pág. 5:** «$n_x^2+n_x^2+n_z^2$» — debe ser $n_x^2+n_y^2+n_z^2$ (el $n_y$ garbled).
7. **Págs. 6–8:** $\sum_{n_k=0}^{\omega}$, $\int_0^{\omega}$ — el límite superior es $\infty$ (el VLM lee ∞ como ω sistemáticamente).
8. **Pág. 7:** «Taking the logarithmetic» — por «logarithm» (grafía del original o del VLM).
9. **Pág. 7:** la primera línea de la expansión $\ln(1-x)=(1-x)-\frac{(x)^2}{2}+\frac{(-x)^3}{3}-\cdots$ está garbled; la segunda ($-x-\frac{x^2}{2}-\frac{x^3}{3}-\cdots=-\sum\frac{x^n}{n}$) es la correcta; la línea final «$=\sum\frac1n e^{-\beta\epsilon n}$» omite el signo − (es la expansión de $-\ln(1-x)$, que es la que usa el $\ln Q$ positivo).
10. **Pág. 8:** $U=kT^2\frac{\pi^2V}{45(c\hbar)^3}\,3\left(\frac kk T\right)^2k^3$ — expresión intermedia garbled (debe ser $3k(kT)^2$); el recuadro final de $U$ es correcto.
11. **Pág. 8:** «$\varepsilon=h\nu=\hbar\,2\pi\nu\ \frac{2\pi}{2\pi}=\hbar\omega$» — forma tortuera de $\varepsilon=h\nu=\frac{h}{2\pi}(2\pi\nu)=\hbar\omega$; conservada.
12. **Pág. 9:** los signos de $U=-(\partial\ln Q/\partial\beta)_V$ están garbled (líneas con $\{-\}$ y $(-\hbar\omega)$, y el resultado intermedio $U=-\frac{V\hbar}{\pi^2c^3}\int\omega^3\frac{1}{1-e^{-\beta\hbar\omega}}d\omega$ no cuadra en signo/forma con el recuadro final $\rho(\omega,T)=\frac{\hbar}{\pi^2c^3}\frac{\omega^3}{e^{\beta\hbar\omega}-1}$, que es la forma estándar de Planck); marcar para verificación visual del original.
13. **$\xi(4)$ por $\zeta(4)$:** el profesor escribe «$\xi(4)$» — la función de Riemann es $\zeta$; grafía conservada (y nombrada «Riemann Zeta function»).
14. **Marcas de página:** (52), (2), B1/B2 (3), BIBR (Ⓗ), ⑤, (6), ⑦, 8, 9 — no todas correlativas; sin impacto en el contenido.
