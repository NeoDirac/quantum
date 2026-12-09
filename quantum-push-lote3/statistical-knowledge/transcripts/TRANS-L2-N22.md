# Transcripción VLM — Nota 22 — Blackbody Radiation (Lote 2)
**Origen:** PDF (10 páginas) · MD5: 912b4dd073b321a5990a4f664eda1d2b · Modelo: z-ai vision (CLI) · Transcripción fiel con LaTeX

--- 
### [n22 · page-01]

(margen superior derecho: B/BR, círculo ①)

(52)

**An Ideal Gas of Photons**
**Blackbody Radiation**

If in a material (piece of metal) we make a cavity of volume V and heat the metal to temperature T, then the atoms in the wall of the cavity constantly emit and absorb radiation. This is a <u>blackbody cavity</u>. The radiation within the cavity is called "blackbody radiation".

The blackbody radiation is made up of electromagnetic waves. But the quantum mechanical theory of electromagnetic radiation regards the electromagnetic wave as composed of photons.

A photon is a <u>massless particle</u> of spin angular momentum $\hbar$ (a spin of 1).

Photons are Bosons and form an ideal Bose-Einstein gas.

<u>However</u>: In a blackbody cavity the number of photons is not conserved. So we do not have a fixed $N$ denoting the number of photons

--- 
### [n22 · page-02]

(2)

Bl. B. R

An electro-wave (the electric part of an electromagnetic wave) is given by

$$E(x,t) = \sin\left[\frac{2\pi}{\lambda}(x-ct)\right]$$

The position variable $x$ denotes that it moves in the $x$ direction with the velocity $c$ of light where $\lambda$ = wave length. $\frac{c}{\lambda} = \nu$ is the frequency

$$\lambda\nu = c$$

$$E(x,t) = \sin(kx-\omega t)$$

$$\boxed{k = \frac{2\pi}{\lambda}}$$ is the wave vector

$$\omega = \frac{2\pi}{\lambda}c = 2\pi\nu$$

$$\boxed{\omega = kc}$$

The energy of a photon is

$$\varepsilon = h\nu = \frac{h\omega}{2\pi} = \hbar\,\omega = \hbar c k$$

The momentum of a photon is

$$P = \frac{h}{\lambda} = \hbar k$$

We consider that the blackbody radiation is at equilibrium and that it is formed by standing waves

$$\phi(x,t) = \sin(kx-\omega t) + \sin(kx+\omega t)$$
$$= 2\sin kx \cos\omega t$$

[margen: ] Actually $k \equiv k_n$ so far, each n term as a sea wave [ilegible]

It does not move either backward or forward and vanishes at the points where $\sin kx = 0$ for all values of $t$. These points are the nodes and occur when $kx = n\pi$

[dibujo: sine wave curve with axis labeled $\pi$ and $2\pi$]

--- 
### [n22 · page-03]

B1/B2 (3)

The wave vector $\vec{k}$ is then given by
$$k_n = \frac{n\pi}{L}$$
$n = 1,2,\dots$ — $L$ is the dimension of the cavity

The wave is fixed at the end points 0 and L

[dibujo: círculo con L marcado dentro de un rectángulo sombreado] [dibujo: círculo con eje horizontal, flecha, marcado "E"]

$$\vec{E}(x,t) = e^{i(kx+\omega t)} + e^{i(kx+\omega t)} = e^{ckx}(e^{-i\omega t} + e^{i\omega t})$$
$$= 2\, e^{ckx} \cos\omega t$$

---

In three dimensions
$$\vec{E}(\vec{r},t) = \vec{\sigma}\, e^{i(\vec{k}\cdot\vec{r} - \omega t)}$$
$$|\vec{k}| = \frac{2\pi}{\lambda}$$
$$\vec{\sigma}\cdot\vec{k} = 0 \quad \vec{\sigma} \text{ is the polarization vector}$$

$\vec{E}$ represents a transverse wave

[dibujo: onda senoidal, eje $\vec{E}$ vertical y $\vec{r}$ horizontal]

The direction of $\vec{E}$ is in the direction of $\vec{\sigma}$
$$\vec{E}(\vec{r},t) = 2\vec{\sigma}\, e^{i\vec{k}\cdot\vec{r}} \cos\omega t \quad \begin{cases} \\ \text{st} \end{cases}$$

In three dimensions
$$\vec{k} = \frac{\pi}{L}\vec{n} \qquad \vec{n} = n_x\,\hat{x} + n_y\,\hat{y} + n_z\,\hat{z}$$
$$\vec{k}\cdot\vec{k} = \frac{\pi^2}{L^2}\vec{n}\cdot\vec{n} = \frac{\pi^2}{L^2}\left(n_x^2 + n_y^2 + n_z^2\right) = k^2$$

--- 
### [n22 · page-04]

BIBR [en color] (Ⓗ)

To go further, we consider the quantum mechanical energy of a particle in three dimensional well with infinite potential walls

$$\varepsilon_{n_x,n_y,n_z} = \frac{h^2}{8mL^2}\left(n_x^2 + n_y^2 + n_z^2\right)$$

or

$$M = \frac{8mL^2}{h^2}\varepsilon_{n_x n_y n_z} = n_x^2 + n_y^2 + n_z^2$$

The degeneracy of the energy is given by the number of ways in which M can be written as the sum of three square integers (0, 2, 3 ---)

[dibujo: grilla con ejes $n_y$ y $n_x$, cuadrantes de una circunferencia sobre la cuadrícula]

$$R^2 = n_x^2 + n_y^2$$

Example in 2-D

But for 3-D also $R^2 = n_x^2 + n_y^2 + n_z^2$

$$R = \left(\frac{8mL^2}{h^2}\right)^{1/2}$$

$$\frac{8mL^2}{h^2}\varepsilon = R^2 \;\rightarrow\; R \sim \frac{2L}{h}\sqrt{2m\varepsilon}$$

In an octave of a sphere the volume is

$$\Phi(\varepsilon) = \frac{1}{8}\left(\frac{4\pi R^3}{3}\right) = \frac{1}{8}\left(\frac{4\pi}{3}\right)\left(\frac{2L}{h}(2m\varepsilon)^{1/2}\right)^3$$

$$\Phi(\varepsilon) = \frac{\pi}{6}\left(\frac{8mL^2}{h^2}\varepsilon\right)^{3/2}$$

$$\frac{d\,\Phi(\varepsilon)}{d\varepsilon} = \frac{\pi}{4}\left(\frac{8mL^2}{h^2}\right)\varepsilon^{1/2} \quad \text{[tachado: dΦ(} \varepsilon \text{)}] \; \text{[margen: ...]}$$

[g en rojo] $g(\varepsilon, \Delta\varepsilon) = \frac{d\,\Phi(\varepsilon)}{d\varepsilon}\,\Delta\varepsilon$

[en rojo: Δ] The number of states between $\varepsilon$ and $\varepsilon + \Delta\varepsilon$

--- 
### [n22 · page-05]

B1B2 ⑤

How large is this degeneracy?

$$\varepsilon = \frac{3}{2} \, kT \qquad T = 300\,^{\circ}K$$

$$m = 10^{-22} g \quad L = 10 \, cm$$

$$\Delta \varepsilon = 0.01 \, \varepsilon$$

$$g(\varepsilon, \Delta \varepsilon) \approx 10^{28}$$

Let us now consider the same situation but for a photon instead of a particle in a cubic box.

The energy of a photon in a cavity is

$$\varepsilon = \hbar c \, |\vec{k}| = \hbar c \, k$$

Now $$\frac{k^2 L^2}{\pi^2} = n_x^2 + n_y^2 + n_z^2 = M$$ [margen: see p(3) standing waves]

The problem is to find all the values of M that can be obtained from the sum of the squares of $n_x, n_y, n_z$.

[tachado: Φ(k)] For this we construct a sphere with radius R such that

$$\frac{k^2 L^2}{\pi^2} = n_x^2 + n_x^2 + n_z^2 = R^2 \;\Rightarrow\; R = \frac{k L}{\pi}$$

The states with this k that fit in $\frac{1}{8}$ of the volume of the sphere is

$$\Phi(k) = \frac{1}{8} \, \frac{4}{3} \pi R^3 = \frac{\pi}{6} \left(\frac{k L}{\pi}\right)^3 = \frac{L^3 k^3}{6\pi^2} = \frac{V \, k^3}{6\pi^2}$$

Then $$g(k)\, dk = \frac{d\,\Phi(k)}{dk}\, dk = \frac{V k^2 \, dk}{2\pi^2}$$

--- 
### [n22 · page-06]

# Transcripción de la página

(6) [encabezado, arriba a la derecha]

changing to energy $\varepsilon = \hbar c k$

$$k^2 = \frac{\varepsilon^2}{\hbar^2 c^2} \qquad d\varepsilon = \hbar c\, dk \Rightarrow dk = \frac{d\varepsilon}{\hbar c}$$

[en rojo] g[/en rojo]$(\varepsilon)\, d\varepsilon = \frac{V\,\varepsilon^2}{2\pi^2 \hbar^2 c^2}\frac{d\varepsilon}{\hbar c} = \frac{V\,\varepsilon^2 d\varepsilon}{2\pi^2 \hbar^3 c^3}$

In the case of the photon, it can have also a spin degeneracy (polarization) with 2 values. So the density of states for photons is

[en rojo] g[/en rojo]$(\varepsilon)\, d\varepsilon = \frac{V\,\varepsilon^2 d\varepsilon}{\pi^2 \hbar^3 c^3}$

---

How to use the density of states for photons

The total energy of the photon system

$$E[\{n_k\}] = \sum_k E_k\, n_k$$

where the number of photons with energy $\varepsilon_k = \hbar c k$ is $n_k = 0, 1, 2 \dots$

Since photons are Bosons, the partition function is

$$\Phi(V,T) = \sum_{\{n_k\}} e^{-\beta E[\{n_k\}]} = \sum_{\{n_k\}} e^{-\beta \sum_k \varepsilon_k n_k}$$

Since the number of photons is not conserved, we do not have a $\sum^M_{\{n_k\}}$ but actually

--- 
### [n22 · page-07]

[margen: circled ⑦]

$$Q(V,T) = \prod_k \left( \sum_{n_k=0}^{\omega} e^{-(\beta \epsilon_k \, n_k)} \right)$$

Because of this, the partition function is

$$Q(V,T) = \prod_k \frac{1}{1-e^{-\beta \epsilon_k}}$$

Taking the logarithmetic

$$\ln Q(V,T) = -\sum_k \ln(1-e^{-\beta \epsilon_k})$$

We transform the [tachado: sum] to an integral

$$\ln Q(V,T) = -\int g(\epsilon)\, \ln(1-\bar{e}^{-\beta \epsilon})\, d\epsilon$$

where $g(\epsilon)$ is the density of states

$$\ln Q(V,T) = -\frac{V}{\pi^2 c^3 \hbar^3} \int_0^{\omega} \epsilon^2 \ln(1-\bar{e}^{-\beta \epsilon})\, d\epsilon$$

This integral can be done by expanding the $\ln(1-\bar{e}^{-\beta \epsilon})$ and integrating term by term. Let $x = \bar{e}^{-\beta \epsilon}$. Then the Taylor expansion is

$$\ln(1-x) = (1-x) - \frac{(x)^2}{2} + \frac{(-x)^3}{3} - \frac{(-x)^4}{4} + \cdots$$

$$= -x - \frac{x^2}{2} - \frac{x^3}{3} - \frac{x^4}{4} + \cdots$$

$$= -\sum_{n=1}^{\omega} \frac{x^n}{n} = \sum_{n=1}^{\omega} \frac{1}{n}\, \bar{e}^{-\beta \epsilon n}$$

$$\ln Q(V,T) = \frac{V}{\pi^2 c^3 \hbar^3} \sum_{n=1}^{\omega} \frac{1}{n} \int_0^{\omega} \epsilon^2\, \bar{e}^{-n\beta \epsilon}\, d\epsilon$$

--- 
### [n22 · page-08]

[encabezado: 8]

Integrating term by term

$$\ln Q = \frac{V}{\pi^2 \hbar^3 c^3}\ \frac{2}{\beta^3} \sum_{n=1}^{\infty} \frac{1}{n^4}$$

$$= \frac{2V}{\pi^2 (c\hbar\beta)^3}\ \xi(4)$$

Where $\xi(4)$ is the Riemann Zeta function
and represents the summation and

$$\xi(4) = \frac{\pi^4}{90}$$

$$\ln Q = \frac{\pi^2 V \left(kT\right)^3}{45 \left(c\hbar\right)^3}$$

The internal energy

$$U = k\ T^2 \left(\frac{\partial \ln Q}{\partial T}\right)_V = k\ T^2\ \frac{\pi^2 V}{45 (c\hbar)^3}\ 3 \left(\frac{k}{k} T\right)^2 k^3$$

$$\boxed{U = \frac{\pi^2 V \left(k\ T\right)^4}{15 \left(\hbar c\right)^3}}$$

Treatment based on the [sobre "frequency" escrito "angular"] frequency $w$.
The angular frequency $\omega = 2\pi\ \nu \qquad \nu =$ linear frequency
The energy of a photon is $\varepsilon = h\nu = \hbar\ 2\pi\nu \ \frac{2\pi}{2\pi} = \hbar\omega$

$$\ln Q\ (\nu, T) = - \sum_{\varepsilon_k} \ln\left(1 - e^{-\beta \varepsilon_k}\right)$$

The index $k$ in the summation is changed to $\varepsilon_k$

$$= - \sum_{\omega_k} \ln\left(1 - e^{-\beta \hbar \omega_k}\right)$$

and here it runs over $\omega_k$

$$g(\varepsilon)\, d\varepsilon = \frac{V \varepsilon^2\, d\varepsilon}{\pi^2 c^3 \hbar^3} \quad \rightarrow \quad g(\omega)\, d\omega = \frac{V (\hbar\omega)^2\ \hbar\, d\omega}{\pi^2 c^3 \hbar^3} = \frac{V\omega^2}{\pi^2 c^3}\, d\omega$$

--- 
### [n22 · page-09]

9 [margen: 9 circulado]

From $\ln Q(V,T) = -\int g(\epsilon)\,\ln(1-e^{-\beta\epsilon})\,d\epsilon$

we go to $\ln Q(V,T) = -\int g(\omega)\,\ln(1-e^{-\beta\hbar\omega})$ [en rojo: $\hbar$] $d\omega$

$\ln Q = -\frac{V\ \text{[tachado]}}{\pi^2 c^3}\int \omega^2 \ln(1-e^{-\beta\hbar\omega})\,d\omega$

$U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_V = -\left\{-\frac{V\ \text{[tachado]}}{\pi^2 c^3}\int \omega^2(-\hbar\omega)\ \frac{1}{1-e^{-\beta\hbar\omega}}\ [en\ rojo]\ d\omega\right\}$

$$U = -\frac{V\hbar}{\pi^2 c^3}\int_0^{\infty} \omega^3\,\frac{1}{1-e^{-\beta\hbar\omega}}\ d\omega$$

$$\frac{U}{V} = \text{[tachado]} \int_0^{\infty} \rho(\omega, T)\ d\omega$$

$$\boxed{\rho(\omega,T) = \frac{\hbar}{\pi^2 c^3}\ \omega^3\ \frac{1}{e^{\beta\hbar\omega}-1}}$$

Planck's blackbody radiation distribution

[resto de la página: espacio en blanco]

--- 
### [n22 · page-10]

[espacio en blanco] [dibujo: margen izquierdo del papel cuadriculado; sin texto ni escritura visible]

--- 
