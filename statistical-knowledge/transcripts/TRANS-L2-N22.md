# Transcripción VLM — Nota 22 — Blackbody Radiation (Lote 2)
**Origen:** PDF escaneado · 10 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n22 · page-01]

[Top right corner, underlined twice: "B/BR" with a circled mark "(1)"]

(Circled: 32)

**An Ideal Gas of Photons**
(underlined)

**Blackbody Radiation**
(underlined)

If in a material (piece of metal)
we make a cavity of volume V and
heat the metal to temperature T,
then the atoms in the wall of the
cavity constantly emit and absorb
radiation. This is a blackbody cavity (underlined).
The radiation within the cavity is
called "blackbody radiation".

The blackbody radiation is made up of
electromagnetic waves. But the quantum
mechanical theory of electromagnetic
radiation regards the electromagnetic
wave as composed of photons.

A photon is a massless particle (underlined)
of spin angular momentum $\hbar$
(a spin of 1).

Photons are Bosons and form an
ideal Bose–Einstein gas.

However (underlined): In a blackbody cavity the
number of photons is not conserved.

So we do not have a fixed N denoting
the number of photons

--- 
### [n22 · page-02]

Nota 22 — Blackbody Radiation

(top-right circled number: ②)

Bl.B.R

An electro-wave (the electric part of an electromagnetic wave) is given by

$$E(x,t) = \sin\left[\frac{2\pi}{\lambda}(x-ct)\right]$$

The position variable $x$ denotes that it moves in the $x$ direction with the velocity $c$ of light where $\lambda$ = wave length. $\frac{c}{\lambda} = \nu$ is the frequency

$$\lambda\nu = c$$

$$E(x,t) = \sin(kx-\omega t)$$

[boxed] $k = \frac{2\pi}{\lambda}$ [/boxed] is the wave vector

$$\omega = \frac{2\pi}{\lambda}c = 2\pi\nu$$

[boxed] $v = kc$ [/boxed]

The energy of a photon is

$$\varepsilon = h\nu = \frac{h\,\omega}{2\pi} = \hbar\,\omega = \hbar ck$$

The momentum of a photon is

$$P = \frac{h}{\lambda} = \hbar\,k$$

We consider that the blackbody radiation is at equilibrium and that it is formed by <u>standing waves</u>

$$\phi(x,t) = \sin(kx-\omega t) + \sin(kx+\omega t)$$
$$= 2\sin kx \cos\omega t$$

} Actually
} $k \equiv k_m$
} So far, only
} in terms as of now [ilegible small annotation]

It does not move either backward or forward and vanishes at the points where $\sin kx = 0$ for all values of $t$. These points are the nodes and occur when $kx = n\pi$

[diagram: small hand-drawn sine wave with horizontal axis, peaks labeled $\pi$ and $2\pi$]

--- 
### [n22 · page-03]

# Nota 22 — Blackbody Radiation

*(page number in circle, top right: ③; "B.B.R" underlined at top right)*

The wave vector $\vec{k}$ is then given by

$$\vec{k}_{\vec{n}} = \frac{n\,\pi}{L} \qquad L \text{ is the dimension of the cavity}$$

$$n = 1, 2, \ldots$$

The wave is fixed at the end points $0$ and $L$

[Diagram: left — a square cavity (hatched/shaded border) with a circle inside labeled $L$ spanning it horizontally with arrows at the ends; right — a circle on a horizontal axis (a wave line) with a point marked at the left end of the axis and an arrow labeled $\vec{k}$ at the right end]

$$\vec{E}(x,t) = e^{i(kx+\omega t)} + e^{i(kx+\omega t)} = e^{ikx}\left(e^{-i\omega t} + e^{i\omega t}\right)$$
$$= 2\,e^{ikx}\cos\omega t$$

---

In three dimensions

$$E(\vec{r},t) = \vec{\sigma}\, e^{i(\vec{k}\cdot\vec{r} - \omega t)}$$

$$|k| = \frac{2\pi}{\lambda} \qquad \vec{\sigma}\cdot\vec{k} = 0 \qquad \vec{\sigma} \text{ is the polarization vector}$$

$\vec{E}$ represents a transverse wave

[Diagram: axes labeled $\vec{E}$ (vertical, with $\vec{\sigma}$ also at the vertical axis) and $\vec{k}$ (horizontal); a sinusoidal wave curve drawn along the horizontal axis, with an arrow at the end of the horizontal axis]

The direction of $\vec{E}$ is in the direction of $\vec{\sigma}$

$$\vec{E}(\vec{r},t) = 2\,\vec{\sigma}\, e^{i\vec{k}\cdot\vec{r}}\cos\omega t \quad \Big\{ \begin{gathered} \text{st} \\ \phantom{x} \end{gathered}$$

*[Note: the professor wrote $e^{i\vec{k}\cdot\vec{r}}$ with the exponent rendered as $\vec{k}\cdot\vec{r}$; a curly brace on the right with something like "st" written beside it, and a vertical line below the brace]*

In three dimensions

$$\vec{k} = \frac{\pi}{L}\,\vec{n} \qquad \vec{n} = n_x\,\hat{\imath} + n_y\,\hat{\jmath} + n_z\,\hat{k}$$

$$\vec{k}\cdot\vec{k} = \frac{\pi^2}{L^2}\,\vec{n}\cdot\vec{n} = \frac{\pi^2}{L^2}\left(n_x^2 + n_y^2 + n_z^2\right) = k^2$$

--- 
### [n22 · page-04]

# BIBR (underlined, top right) (4) (circled, top right corner)

To go further, we consider the quantum mechanical energy of a particle in three dimensional well with infinite potential walls

$$\varepsilon_{n_x, n_y, n_z} = \frac{h^2}{8mL^2}\left(n_x^2 + n_y^2 + n_z^2\right)$$

or

$$M = \frac{8mL^2}{h^2}\,\varepsilon_{n_x n_y n_z} = n_x^2 + n_y^2 + n_z^2$$

The degeneracy of the energy is given by the number of ways in which M can be written as the sum of three square integers (0, 2, 3 … )

[Diagram: hand-drawn 2-D grid of lattice points in the first quadrant, with axes labeled $n_y$ (vertical) and $n_x$ (horizontal), and a quarter-circle arc drawn through the grid]

$$R^2 = n_x^2 + n_y^2$$

Example in 2-D

But for 3-D also $R^2 = n_x^2 + n_y^2 + n_z^2$

$$R = \left(\frac{8mL^2}{h^2}\right)^{1/2}$$

$$\frac{8mL^2}{h^2}\,\varepsilon = R^2 \quad\rightarrow\quad R = \frac{2L}{h}\sqrt{2m\varepsilon}$$

In an octave of a sphere the volume is

$$\Phi(\varepsilon) = \frac{1}{8}\left(\frac{4\pi R^3}{3}\right) = \frac{1}{6}\left(\frac{4\pi}{3}\right)\left(\frac{2L}{h}(2m\varepsilon)^{1/2}\right)^3$$

$$\Phi(\varepsilon) = \frac{\pi}{6}\left(\frac{8mL^2\varepsilon}{h^2}\right)^{3/2}$$

$$\frac{d\Phi(\varepsilon)}{d\varepsilon} = \frac{\pi}{4}\left(\frac{8mL^2}{h^2}\right)\varepsilon^{1/2} \qquad d\Phi(\varepsilon, d\varepsilon) \text{ [circled/crossed annotation] }$$

The number of states between $\varepsilon$ and $\varepsilon + d\varepsilon$

$$g(\varepsilon, \Delta\varepsilon) = \frac{d\Phi(\varepsilon)}{d\varepsilon}\,\Delta\varepsilon \qquad \text{[the "g" is marked in red]}$$

--- 
### [n22 · page-05]

Top right corner: B/B2 (underlined), circled ⑤

How large is this degeneracy ?

$$\varepsilon = \frac{3}{2}\,k\,T \qquad T = 300\,^{\circ}K$$

$$m = 10^{-22}\,g \qquad L = 10\ cm$$

$$\Delta\,\varepsilon = 0.01\ \varepsilon$$

$g(\varepsilon, \Delta\varepsilon) \simeq 10^{28}$  [the letter $g$ is marked in red]

---

Let us now consider the same situation but for a photon instead of a particle in a cubic box.

The energy of a photon in a cavity is

$$\varepsilon = \hbar c\,|\vec{k}| = \hbar\,c\,k$$

Now  [word "Now" underlined, with an ink smudge to its left]

$$\frac{k^2\,L^2}{\pi^2} = n_x^2 + n_y^2 + n_z^2 = M \quad \begin{cases} \text{see p(3)} \\ \text{standing} \\ \text{waves} \end{cases}$$

The problem is to find all the values of $M$ that can be obtained from the squares of $n_x; n_y; n_z$

[Crossed out: "Ø(k) ∈ ∀" — struck through in blue]

For this we construct a sphere with radius $R$ such that

$$\frac{k^2\,L^2}{\pi^2} = n_x^2 + n_x^2 + n_z^2 = R^2 \ \Rightarrow\ R = \frac{k\,L}{\pi}$$

The states with this $k$ that fit in $\frac{1}{8}$ of the volume of the sphere is

$$\Phi(k) = \frac{1}{8}\,\frac{4}{3}\,\pi\,R^3 = \frac{\pi}{6}\left(\frac{k\,L}{\pi}\right)^3 = \frac{L^3\,k^3}{6\,\pi^2} = \frac{V\ k^3}{6\pi^2}$$

Then  $g(k)\,dk = \dfrac{d\,\Phi(k)}{dk}\,dk = \dfrac{V\ k^2\,dk}{2\pi^2}$  [the letter $g$ is marked in red]

--- 
### [n22 · page-06]

# Nota 22 — Blackbody Radiation (page 6)

[Circled page number "6" in top right corner, blue]

Changing to energy $\varepsilon = \hbar c k$

$$k^2 = \frac{\varepsilon^2}{\hbar^2 c^2} \qquad d\varepsilon = \hbar c\, dk \Rightarrow dk = \frac{d\varepsilon}{\hbar c}$$

$$g(\varepsilon)d\varepsilon = \frac{V\,\varepsilon^2}{2\pi^2 \hbar^2 c^2}\frac{d\varepsilon}{\hbar c} = \frac{V\,\varepsilon^2 d\varepsilon}{2\pi^2 \hbar^3 c^3}$$

[The letter "g" in $g(\varepsilon)$ is marked in red]

In the case of the photon, it can have also a spin degeneracy (polarization) with 2 values. So the density of states for photons is

$$g(\varepsilon)d\varepsilon = \frac{V\,\varepsilon^2 d\varepsilon}{\pi^2 \hbar^3 c^3}$$

[The letter "g" in $g(\varepsilon)$ is marked in red]

---

# How to use the density of states for photons
[underlined]

The total energy of the photon system

$$E[\{n_k\}] = \sum_k E_k\, n_k$$

where the number of photons with energy $\varepsilon_k = \hbar c k$ is $n_k = 0, 1, 2 \dots$

Since photons are Bosons, the partition function is

$$\Phi(V,T) = \sum_{\{n_k\}} e^{-\beta E[\{n_k\}]} = \sum_{\{n_k\}} e^{-\beta \sum_k \varepsilon_k n_k}$$

Since the number of photons is not conserved, we do not have a $\sum^M_{\{n_k\}}$ but actually

--- 
### [n22 · page-07]

[Page number "7" circled in the top right corner]

$$Q(V,T) = \prod_k \left( \sum_{n_k=0}^{\infty} e^{-(\beta \varepsilon_k n_k)} \right)$$

Because of this, the partition function is

$$Q(V,T) = \prod_k \frac{1}{1 - e^{-\beta \varepsilon_k}}$$

Taking the logarithm

$$\ln Q(V,T) = -\sum_k \ln\left(1 - e^{-\beta \varepsilon_k}\right)$$

We transform the $\sum_k$ [the summation symbol is crossed out] to an integral

$$\ln Q(V,T) = -\int g(\varepsilon) \, \ln\left(1 - e^{-\beta \varepsilon}\right) d\varepsilon$$

[g(ε) written over a crossed-out word] where $g(\varepsilon)$ is the density of states

$$\ln Q(V,T) = -\frac{V}{\pi^2 c^3 \hbar^3} \int_0^{\infty} \varepsilon^2 \, \ln\left(1 - e^{-\beta \varepsilon}\right) d\varepsilon$$

This integral can be done by expanding the $\ln(1 - e^{-\beta\varepsilon})$ and integrating term by term

Let $x = e^{-\beta\varepsilon}$ . Then the Taylor expansion is

$$\ln(1-x) = (-x) - \frac{(-x)^2}{2} + \frac{(-x)^3}{3} - \frac{(-x)^4}{4} + \cdots$$

$$= -x - \frac{x^2}{2} - \frac{x^3}{3} - \frac{x^4}{4} + \cdots$$

$$= -\sum_{n=1}^{\infty} \frac{x^n}{n} = \sum_{n=1}^{\infty} \frac{1}{n} \, e^{-\beta \varepsilon n}$$

$$\ln Q(V,T) = \frac{V}{\pi^2 c^3 \hbar^3} \sum_{n=1}^{\infty} \frac{1}{n} \int_0^{\infty} \varepsilon^2 \, e^{-n\beta\varepsilon} \, d\varepsilon$$

--- 
### [n22 · page-08]

[Page number "8" circled in top right corner]

# Integrating term by term

$$\ln Q = \frac{V}{\pi^2 \hbar^3 c^3}\, \frac{2}{\beta^3} \sum_{n=1}^{\infty} \frac{1}{n^4}$$

$$= \frac{2\,V}{\pi^2 (c\,\hbar\,\beta)^3}\ \xi(4)$$

where $\xi(4)$ is the Riemann zeta function and represents the summation and

$$\xi(4) = \frac{\pi^4}{90}$$

$$\ln Q = \frac{\pi^2 V\ (kT)^3}{45\ (c\hbar)^3}$$

The internal energy

$$U = k\,T^2 \left(\frac{\partial \ln Q}{\partial T}\right)_V = k\,T^2\, \frac{\pi^2 V}{45\,(c\hbar)^3}\, 3\,(kT)^2\, k$$

[Boxed equation:]

$$U = \frac{\pi^2 V\,(kT)^4}{15\,(\hbar c)^3}$$

Treatment based on the [underlined: "angular" above "frequency", two-line underline] $\omega$.

The angular friquency $\omega = 2\pi\,v$    $v = \text{linear friquency}$

The energy of a photon is $\varepsilon = h\nu = \hbar\, 2\pi\nu = \hbar\,\omega$

$$\ln Q\ (v, T) = - \sum_{\varepsilon_k} \ln\left(1 - e^{-\beta\varepsilon_k}\right)$$

The index k in the summation is changed to $\varepsilon_k$

$$= - \sum_{\omega_k} \ln\left(1 - e^{-\beta\,\hbar\,\omega_k}\right)$$

and here it runs over $\omega_k$

$$g(\varepsilon)\, d\varepsilon = \frac{V\,\varepsilon^2\, d\varepsilon}{\pi^2 c^3 \hbar^3} \quad \longrightarrow \quad g(\omega)\, d\omega = \frac{V\,(\hbar\omega)^2\ \hbar\, d\omega}{\pi^2 c^3\ \hbar^3} = \frac{V\,\omega^2}{\pi^2 c^3}\, d\omega$$

--- 
### [n22 · page-09]

*(Top right: circled "9" page number annotation)*

From $\;\ln Q\;(V,T) = -\int g(\epsilon)\,\ln\left(1-e^{-\beta\epsilon}\right)d\epsilon$

we go to $\;\ln Q\;(V,T) = -\int g(\omega)\,\ln\left(1-e^{-\beta\hbar\omega}\right)\;\;d\omega$
*(red mark/crossed-out symbol before $d\omega$)*

$\ln Q \; = \; -\,\frac{V}{\pi^2 c^3}$ *(red crossed-out scribble)* $\int \omega^2 \ln\left(1-e^{-\beta\hbar\omega}\right)d\omega$

$U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_V = -\left\{-\;\frac{V}{\pi^2 c^3}\;\Big|\;\omega^2\left(-\hbar\omega\right)\;\frac{1}{1-e^{-\beta\hbar\omega}}\right.\quad\text{(red)}\quad\left. d\omega\right\}$

$$U = -\frac{V\,\hbar}{\pi^2 c^3}\;\int_0^\infty \omega^3\;\frac{1}{1-e^{-\beta\hbar\omega}}\;d\omega$$

$$\frac{U}{V} = \int_0^\infty \rho(\omega,\,T)\;d\omega$$
*(crossed-out scribble over integral prefactor)*

$$\boxed{\;\rho\,(\omega,T)\;=\;\frac{\hbar}{\pi^2 c^3}\;\omega^3\;\frac{1}{e^{\beta\hbar\omega}-1}\;}$$
*(crossed-out symbol before $e^{\beta\hbar\omega}$)*

Planck's blackbody radiation distribution

--- 
### [n22 · page-10]

*[The page appears blank; no text, equations, or diagrams are visible. Only faint scanning artifacts and stray marks are present.]*
