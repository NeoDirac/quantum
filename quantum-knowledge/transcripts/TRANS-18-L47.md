# Transcripción VLM — Lecture 47 (rec 09)
**Origen:** 20261203_144856_meeting_record.pdf · 7 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX

--- 
### [rec09 · page-1]

# Lecture 47: Solid State Physics

## Comb Potential

$$V(x) = -\alpha \sum_{j=0}^{\infty} \delta(x - jL)$$

(TISE):

$$\psi(x) = A\cos(kx) + B\sin(kx)$$

where

$$k = \sqrt{2mE}/\hbar$$

## Bloch's Th'm

$$\psi(x+L) = \psi(x)\, e^{iKL}$$

$$\psi(x) = e^{-iKL}\,\psi(x+L)$$

$$\psi(x) = e^{-iKL}\left[A\cos(k(x+L)) + B\sin(k(x+L))\right]$$

$\psi$ is continuous @ $x = 0$:

$$\psi(0) = A = e^{-iKL}\left[A\cos(kL) + B\sin(kL)\right]$$

$$B = \frac{Ae^{iKL} - A\cos(kL)}{\sin(kL)} \quad (*)$$

(TISE) @ $x \to 0$:

$$\psi''(x) = -k^2\,\psi(x) - \frac{2m\alpha}{\hbar^2}\,\delta(x)\,\psi(x)$$

Integrating over $x \in (0, 0^+)$:

$$\frac{d\psi}{dx}\Big|_{0^+} - \frac{d\psi}{dx}\Big|_{0^-} = \frac{-2m\alpha}{\hbar^2}\,\psi(0) \overset{A}{\phantom{X}}$$

*The "kink" in the wavefunction @ $x=0$ is $\psi(0) = A$*

$$\frac{d\psi}{dx}\Big|_{0^+} = \left[-kA\sin(kx) + kB\cos(kx)\right]_{0^+} = kB$$

$$\frac{d\psi}{dx}\Big|_{0^-} = e^{-iKL}\left[-kA\sin(k(x+L)) + kB\cos(k(x+L))\right]_{0^-}$$

$$= e^{iKL}\left[-kA\sin(kL) + kB\cos(kL)\right]$$

$$\frac{d\psi}{dx}\Big|_{0^+} - \frac{d\psi}{dx}\Big|_{0^-} = k\left(B - e^{-iKL}\left(A\sin(kL) + B\cos(kL)\right)\right) = \frac{-2m\alpha}{\hbar^2}\,A$$

From $(*)$:

$$B\sin(kL) = A\left(e^{iKL} - \cos(kL)\right)$$

$$Ak\left[(e^{iKL} - \cos(kL)) + e^{-iKL}\sin^2(kL) - e^{iKL}\cos(kL)\left(e^{iKL} - \cos(kL)\right)\right] = \frac{-2m\alpha\sin(kL)}{\hbar^2}A$$

$$e^{iKL} - \cos(kL) + e^{-iKL}\sin^2(kL) - \cos(kL) + e^{-iKL}\cos^2(kL) = \frac{-2m\alpha\sin(kL)}{\hbar^2 k}$$

$$\frac{e^{iKL} + e^{-iKL}}{2} = 2\cos(kL) - \frac{2m\alpha}{\hbar^2 k}\sin(kL)$$

$$\cos(KL) = \cos(kL) - \frac{m\alpha}{\hbar^2 k}\sin(kL) \qquad \beta = \frac{m\alpha L}{\hbar^2}$$

$$\cos(KL) = \cos(z) - \frac{\beta}{z}\sin(z) \qquad \text{sinc}(z)$$

$$\cos(KL) = \cos(z) - \beta\,\text{sinc}(z)$$
--- 
### [rec09 · page-2]

$$f(z) = \cos(z) - \beta \, \mathrm{sinc}(z)$$

Let $\beta = 1$

[Figura: gráfica de la función $f(z)$ en el plano cartesiano; eje horizontal marcado con $\pi$, $2\pi$, $3\pi$, $4\pi$; la curva comienza en el origen, oscila cruzando el eje cero, con mínimos y máximos alternados a lo largo del eje horizontal (comportamiento tipo oscilación amortiguada/asimétrica alrededor del eje $z$)]
--- 
### [rec09 · page-3]

Dec 3  2:09 PM

*(Captura de pantalla: Griffiths - Introduction to Quantum Mechanics.djvu, página 228 de 408, zoom 233.3%)*

---

and rewrite Equations 5.86, 5.90, and 5.94 as formulas for the *most probable number of particles in a particular (one-particle) state with energy* ϵ (to go from the number of particles with a given energy to the number of particles in a particular *state* with that energy, we simply divide by the degeneracy of the state):

[Figura manuscrita a la izquierda: tres pequeñas gráficas; la primera con un eje vertical con "0" y eje horizontal con "$\mu$" y "$\epsilon$", mostrando una curva que decae (exponencial); la segunda con eje vertical con "$1$" (escalonada) y eje horizontal "$\mu$", "$\epsilon$", mostrando un escalón que decae suavemente (distribución de Fermi-Dirac); la tercera con eje horizontal "$\mu$", "$\epsilon$", mostrando una curva que diverge cerca de $\mu$ (distribución de Bose-Einstein). Anotación manuscrita arriba de la primera gráfica: "0 ⟶ 1/2" [ilegible parcialmente]]

[Figura: recuadro con la ecuación central y las tres distribuciones]

$$n(\epsilon) = \begin{cases} e^{-(\epsilon - \mu)/k_B T}, & \text{MAXWELL-BOLTZMANN} \\[6pt] \dfrac{1}{e^{(\epsilon - \mu)/k_B T} + 1}, & \text{FERMI-DIRAC} \\[6pt] \dfrac{1}{e^{(\epsilon - \mu)/k_B T} - 1}. & \text{BOSE-EINSTEIN} \end{cases} \tag{[5.102]}$$

[Anotaciones manuscritas sobre la ecuación: "Fermi Energy" con una flecha apuntando a "$\mu$" en la primera línea; "occupation" con flecha apuntando a "$n(\epsilon)$"; "fermions" escrito junto a FERMI-DIRAC; "bosons" escrito junto a BOSE-EINSTEIN; en el margen derecho, "distinguishable particles" escrito a mano]

The **Maxwell-Boltzmann distribution** is the classical result for *distinguishable* particles; the **Fermi-Dirac distribution** applies to *identical fermions*, and the **Bose-Einstein distribution** is for *identical bosons*.

The Fermi-Dirac distribution has a particularly simple behavior as $T \rightarrow 0$:
--- 
### [rec09 · page-4]

# Blackbody Radiation

[Figura: dos esferas. La primera, color gris oscuro/azul, con línea discontinua como ecuador, tiene una flecha roja entrante etiquetada "heat" (ondas). Una flecha roja la conecta con la segunda esfera, color amarillo/beige, también con línea discontinua como ecuador, de la cual salen varias flechas onduladas rojas etiquetadas "$\hbar\omega$". Debajo de la segunda esfera hay una etiqueta roja "high temp". Representan un cuerpo negro calentado que emite radiación.]

black body $\Rightarrow$ adsorbs all radiation

What is the density distribution of emitted photons @ frequency $\omega$ from a blackbody @ temperature $T \rightarrow$ high

~1000s °C
--- 
### [rec09 · page-5]

(1) The energy of a photon (quanta of light) is
$$\hbar\omega = h\nu = E$$

(2) the wavenumber
$$k = \frac{2\pi}{\lambda} = \frac{\omega}{c}$$

donde (anotación en morado): $\lambda$ → wavelength; $\omega$ → angular frequency; $c$ → speed of light

(3) the spin of the photon $s = 1$, $m = \pm 1$.

(4) the number of photons is NOT conserved
as the temperature increases the photon density increases
--- 
### [rec09 · page-6]

# Photons are Bosons

$$N_\omega = \frac{d_k}{e^{\hbar\omega/k_B T} - 1} \quad \left. \begin{array}{l} \text{(degeneracy — nota en morado apuntando a } d_k\text{)} \\ \end{array} \right\} \text{ Bose-Einstein Distribution}$$

$$d_k = \frac{1}{8} \frac{4\pi k^2 dk}{(\pi^3/V)} = \frac{V}{2\pi^2} k^2 dk = \frac{V}{2\pi^2} \frac{\omega^2}{c^3} d\omega$$

$$k = \frac{\omega}{c}$$

$$\frac{N_\omega}{V} = \rho(\omega) d\omega = \frac{1}{2\pi^2} \frac{\omega^2}{c^3} \left( \frac{d\omega}{e^{\hbar\omega/k_B T} - 1} \right)$$

$$\int \rho(\omega) d\omega = \quad \boxed{\rho(\omega) = \frac{1}{2\pi^2} \left( \frac{\omega}{c} \right)^3 \frac{1}{e^{\hbar\omega/k_B T} - 1}}$$

(La ecuación anterior está resaltada en amarillo/naranja)

Planck's Blackbody Spectrum

[Figura: gráfica de $\rho(\omega)$ vs $\omega$; curva en forma de campana asimétrica (roja). En la zona de bajas frecuencias está etiquetada como $\omega^3$; en la cola de altas frecuencias está etiquetada como $\sim \frac{1}{e^{\hbar\omega/k_B T}}$. En el eje horizontal se marcan las regiones $\hbar\omega \ll k_B T$ y $\hbar\omega \sim k_B T$, con el eje etiquetado $\omega$.]
--- 
### [rec09 · page-7]

# Exam Review

Exam: Monday Dec. 7$^{th}$ from 5–7 pm
extendable to 8 pm

Topics: Chapters 4 + 5 of Griffiths

Assignment 6 due @ end of exam.
(5.27, 5.29, 5.30 of Griffiths)

Exam: Three Questions
1. Quantum Mechanics in 3D — Simple Model
2. " — H atom
3. Identical Particles (Distinguishable, Bosons, Fermions)
