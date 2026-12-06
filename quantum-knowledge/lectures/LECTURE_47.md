# LECTURE 47 — Solid State: bandas del delta-comb, las tres distribuciones, cuerpo negro (Planck) y REVIEW DEL EXAMEN (fecha, temas, tareas)

**Grupo de recepción:** 2 · **Archivo origen:** `20261203_144856_meeting_record.pdf` (7 págs., 3-dic) · **Fecha de clase:** 2026-12-03 (14:48) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-18-L47.md`

## A. Identificación
- Número original de Lecture: **47** ("Lecture 47: Solid State Physics").
- Capítulo/tema: cierre del delta-comb — **ecuación de bandas** $\cos(KL)=\cos(kL)-\frac{m\alpha}{\hbar^2k}\sin(kL)=\cos z-\beta\,\mathrm{sinc}(z)$; las **tres distribuciones estadísticas** (pantalla del libro, Ec. [5.102]: Maxwell-Boltzmann/Fermi-Dirac/Bose-Einstein); **cuerpo negro** (fotones bosones, densidad de estados $d_k$, espectro de Planck); y la **review del examen** (pág. 7 — ver §F).
- Griffiths relacionado: **§5.3.2 (cierre) + §5.4 Quantum Statistical Mechanics** (1.ª ed., pp. 204–217; la Ec. [5.102] y el cuerpo negro son del libro). La pág. 3 es captura de pantalla del libro (p. 228 del PDF/djvu, "Griffiths - Introduction to Quantum Mechanics.djvu" — el mismo archivo que el usuario tiene).

## B. Objetivo pedagógico
- Punto de partida: el setup del delta-comb de L46 — hay que empalmar en las deltas.
- Conocimiento previo: condiciones de salto de la función de onda en deltas (cap. 2); Bloch de L46; las distribuciones del libro (pantalla).
- Qué quiere demostrar: (i) que el empalme produce una condición de consistencia — la ecuación de bandas — cuya gráfica $f(z)$ separa lo permitido de lo prohibido; (ii) que la estadística de partículas (fotones = bosones) + densidad de estados = el espectro de Planck: el cap. 5 llegando a física real.
- Resultado al que llega: $\cos(KL)=\cos(z)-\beta\,\mathrm{sinc}(z)$ con $\beta=\frac{m\alpha L}{\hbar^2}$; las tres $n(\epsilon)$; $\rho(\omega)$ de Planck (recuadro amarillo).
- Propósito: cerrar el cap. 5 en la frontera del curso y entregar la guía del examen.

## C. Reconstrucción del desarrollo de la clase
1. **Comb potencial (pág. 1):** $V(x)=-\alpha\sum_{j=0}^{\infty}\delta(x-jL)$; TISE → $\psi=A\cos(kx)+B\sin(kx)$, $k=\sqrt{2mE}/\hbar$; Bloch $\psi(x+L)=\psi(x)e^{iKL}$.
2. **Empalme en $x=0$ (pág. 1, continuado):** continuidad: $\psi(0)=A=e^{-iKL}[A\cos(kL)+B\sin(kL)]$ → $B=\frac{Ae^{iKL}-A\cos(kL)}{\sin(kL)}$ (*). TISE integrada en $(0,0^+)$: $\psi''=-k^2\psi-\frac{2m\alpha}{\hbar^2}\delta(x)\psi$ → **el kink**: $\frac{d\psi}{dx}\Big|_{0^+}-\frac{d\psi}{dx}\Big|_{0^-}=-\frac{2m\alpha}{\hbar^2}\psi(0)$ ("The kink in the wavefunction @ x=0 is ψ(0)=A").
3. **El ensamblaje (pág. 1, cierre):** $\frac{d\psi}{dx}|_{0^+}=kB$; $\frac{d\psi}{dx}|_{0^-}$ desde el trozo de la celda anterior (con $e^{-iKL}$...); sustituyendo (*) y simplificando (los términos con $\sin^2$, $\cos^2$ y los $e^{\pm iKL}$ combinados) → $\frac{e^{iKL}+e^{-iKL}}2=2\cos(kL)-\frac{2m\alpha}{\hbar^2k}\sin(kL)$ → **$\boxed{\cos(KL)=\cos(kL)-\frac{m\alpha}{\hbar^2k}\sin(kL)}$** — y con $z=kL$: $\cos(KL)=\cos(z)-\beta\,\mathrm{sinc}(z)$ con $\beta=\frac{m\alpha L}{\hbar^2}$ (el profesor escribe la forma con sinc — "$\frac{\sin z}z$" empaquetada).
4. **La gráfica (pág. 2):** $f(z)=\cos(z)-\beta\,\mathrm{sinc}(z)$ para $\beta=1$ — oscila con envolvente amortiguada; los intervalos donde $|f(z)|\le1$ (dado que el lado izquierdo $\cos(KL)\in[-1,1]$) son las **bandas permitidas** y los huecos las prohibidas [la transcripción registra la gráfica; la lectura de bandas es la conclusión estándar de §5.3.2].
5. **[Pantalla del libro] (pág. 3):** captura (Dec 3, 2:09 PM, zoom 233%) de la p. 228 del libro (.djvu) — las tres distribuciones: $n(\epsilon)=\begin{cases}e^{-(\epsilon-\mu)/k_BT}&\text{MAXWELL-BOLTZMANN}\\ \frac1{e^{(\epsilon-\mu)/k_BT}+1}&\text{FERMI-DIRAC}\\ \frac1{e^{(\epsilon-\mu)/k_BT}-1}&\text{BOSE-EINSTEIN}\end{cases}$ [Ec. 5.102] — con anotaciones manuscritas: "**Fermi Energy**"→μ, "occupation"→n(ε), "fermions", "bosons", "**distinguishable particles**"; tres mini-gráficas al margen (decaimiento exponencial / escalón suavizado / divergencia en μ). "The Fermi-Dirac distribution has a particularly simple behavior as $T\to0$" (arranque de la discusión del libro).
6. **# Blackbody Radiation (pág. 4):** el cuerpo negro "**adsorbs** [absorbs] all radiation" (dos esferas: heat → high temp → emisión $\hbar\omega$); pregunta: densidad de fotones emitidos @ ω a temperatura alta (~1000s °C).
7. **Los 4 hechos del fotón (pág. 5):** (1) $E=\hbar\omega=h\nu$; (2) $k=\frac{2\pi}\lambda=\frac\omega c$ (anotaciones: wavelength/angular frequency/speed of light); (3) **el spin del fotón s=1, m=±1**; (4) **el número de fotones NO se conserva** — al subir T sube la densidad de fotones (⇒ μ=0 para fotones — el contexto del denominador de Bose-Einstein).
8. **# Photons are Bosons (pág. 6):** $N_\omega=\frac{d_k}{e^{\hbar\omega/k_BT}-1}$ (Bose-Einstein, con la nota morada "degeneracy"→$d_k$); **densidad de estados**: $d_k=\frac18\frac{4\pi k^2dk}{(\pi^3/V)}=\frac{V}{2\pi^2}k^2dk=\frac{V}{2\pi^2}\frac{\omega^2}{c^3}d\omega$ (con $k=\omega/c$ — el factor ⅛ y los dos espines m=±1); $\frac{N_\omega}V=\rho(\omega)d\omega=\frac1{2\pi^2}\frac{\omega^2}{c^3}\frac{d\omega}{e^{\hbar\omega/k_BT}-1}$ → **$\boxed{\rho(\omega)=\frac1{2\pi^2}\left(\frac\omega c\right)^2\frac1{e^{\hbar\omega/k_BT}-1}}$ "Planck's Blackbody Spectrum"** (recuadro amarillo) — gráfica de campana con las regiones $\omega^3$ (bajas ω) y $\sim\frac1{e^{\hbar\omega/k_BT}}$ (altas ω) etiquetadas. *(Errata dimensional: el recuadro transcrito $\left(\frac\omega c\right)^3$ no puede ser — de la línea anterior, la forma correcta es $\rho(\omega)=\frac{\omega^2}{2\pi^2c^3}\frac1{e^{\hbar\omega/k_BT}-1}$ con el $d\omega$ aparte; la gráfica $\omega^3$ de bajas frecuencias refiere a $\rho(\omega)\cdot\hbar\omega$ o al régimen. Registrado como garble de transcripción.)*
9. **# Exam Review (pág. 7 — CRÍTICA):**
   - **Examen: lunes 7 de diciembre, 5–7 pm** (extendible hasta las 8 pm).
   - **Temas: capítulos 4 + 5 de Griffiths.**
   - **Assignment 6 due @ end of exam: problemas 5.27, 5.29, 5.30 de Griffiths.**
   - **Examen: tres preguntas — 1. Quantum Mechanics in 3D — Simple Model · 2. " — H atom · 3. Identical Particles (Distinguishable, Bosons, Fermions).**

## D. Comparación con Griffiths
- Cap./sección: §5.3.2 (el delta-comb con la ecuación de bandas es EXACTAMENTE el desarrollo del libro, con la Ec. de bandas del libro equivalente a $\cos(kL)=\cos(KL)\cdot$... — el libro 1.ª ed. la escribe $\cos(KL)=\cos(kL)+\frac{\beta}{z}\sin(kL)$-equivalente) + §5.4 (Ec. [5.102] y el cuerpo negro = §5.4.1 "Example" del libro, con la densidad de estados de fotones y Planck).
- **Coincidencias:** el cuerpo negro con fotones s=1, m=±1, no-conservación de N, $d_k$ y Planck — es el desarrollo del libro (1.ª ed. pp. 208–212); las tres distribuciones son la Ec. 5.102 del libro proyectada.
- **Diferencias:**
  1. El profesor comprime la densidad de estados ($d_k$ con el factor ⅛) y escribe la banda con **sinc(z)** — notación más compacta que el libro.
  2. La clase de 3-dic incluye la **review del examen** — metadato administrativo no del libro.
  3. La pantalla (p. 228, .djvu) confirma que el profesor usa digitalmente el MISMO archivo que el usuario tiene en `upload/`.
- Confianza: **alta** (correspondencia literal con §5.3.2/§5.4).

## E. Metodología del profesor (aportes de ESTA clase)
- **El empalme por condiciones de frontera** (continuidad + kink con la delta integrada) — reaplicación de la técnica del cap. 2 (pozo/potencial delta) al nuevo problema del peine: transferencia de método [patrón consolidado].
- **La pantalla del libro como fuente de fórmulas** (p. 228) con anotaciones manuscritas superpuestas ("Fermi Energy"→μ) — integración libro↔pizarrón [mismo patrón que L44 con p. 201].
- **Hechos numerados (1)–(4) del fotón** — listas numeradas de propiedades antes del cálculo (estructura de pizarrón).
- **El examen se anuncia EN CLASE y se transcribe al pizarrón** — la clase final de repaso cierra el semestre con la guía del examen (pág. 7).

## F. Importancia para el examen
- **LA PÁGINA MÁS IMPORTANTE DEL GRUPO 2: la review del examen (pág. 7).** Datos confirmados:
  1. **Examen: lunes 2026-12-07, 5:00–7:00 pm** (extendible a 8:00 pm) — es MAÑANA respecto de la fecha de análisis (2026-12-06).
  2. **Temas: capítulos 4 + 5 COMPLETOS.**
  3. **Assignment 6 = problemas 5.27, 5.29, 5.30, entregada AL FINAL del examen.** (Enunciados identificados en el libro 1.ª ed. pp. 217–218: **5.27** = densidad de energía del cuerpo negro en $d\lambda$, ley de desplazamiento de Wien $\lambda_{max}T=2.9\times10^{-3}\,\mathrm{mK}$, ecuación trascendente $(5-x)=5e^{-x}$; **5.29** = conteo de estados de 3 partículas en 3 estados de 1 partícula $\psi_a,\psi_b,\psi_c$: distinguibles/bosones/fermiones; **5.30** = energía de Fermi de electrones en un pozo infinito 2D con densidad $\sigma$ de electrones por unidad de área.)
  4. **Las tres preguntas del examen: (1) MQ 3D — modelo simple · (2) átomo de H · (3) partículas idénticas (distinguibles, bosones, fermiones).**
- **P3 — DIRECTA:** la pregunta 3 ES el bloque L41–L44; **la tarea 5.29** es la síntesis exacta de L42/L43 (27/10/1 — distinguibles: $3^3=27$; bosones: $\binom{3+3-1}3=10$; fermiones: $\binom33=1$ — las herramientas de conteo están en las clases; el número exacto el usuario lo verifica).
- **P1/P2 — DIRECTA:** pregunta 1 = L27/L28/L34/L36; pregunta 2 = L27–L30.
- **La clase en sí (bandas, distribuciones, Planck) — complementaria/útil para 5.27:** 5.27 necesita $\rho(\omega)$ de Planck (construido AQUÍ en pág. 6) + cambio de variable a $\lambda$.
- ⚠ Erratas de transcripción marcadas: "(ω/c)³" dimensional (ver §C.8); "adsorbs"=absorbs; "scaterring"; $e^{iKL}/e^{-iKL}$ alternancias en el kink; "l/Ja(x)" = $\psi_a(x)$. Ninguna afecta el análisis.

## G. Nota de sincronización (añadida por relevancia)
El examen es al día siguiente de la última clase grabada (3-dic → 7-dic) — el Grupo 2 contiene las ÚLTIMAS clases antes del examen. Prioridad de estudio confirmada por el propio profesor en la review: caps. 4+5, con las tres preguntas fijadas.
