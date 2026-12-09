# Transcripción VLM — Nota 13p — Number of States with Less than a given E (Lote 1)
**Origen:** PDF escaneado (RICOH) · 8 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n13p · page-01]

[Circled: $13'$] — **Statistical Physics** — Sept-2025 — [blue circled mark "1" at top right]

**Number of states with less than a given energy** [underlined]

We use the result of quantum mechanics for a particle in a box

$$\hat{H} = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + V(x) \qquad V(x) = \begin{cases} 0 & a < x < a \\ \infty & \text{otherwise} \end{cases}$$

$$\Psi_n = \sqrt{\frac{2}{a}} \, \text{sen}\left(\frac{n\pi}{a}x\right) \qquad E_n = \frac{\hbar^2 n^2}{8ma^2}$$

For a three-dimensional box

$$E_{n_x n_y n_z} = \frac{\hbar^2}{8ma^2}\left(n_x^2 + n_y^2 + n_1^2\right)$$

Now, $n_x \gg n_y, n_z = 1, 2, 3, \dots$

Hence $M = n_x^2 + n_y^2 + n_z^2$ is an integer

There are many combinations possible

| $n_x$ | $n_y$ | $n_z$ | Deg | M |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 3 |
| 1 | 2 | 1 | 0 — [underlined] 4 | |
| | | | 0 — [underlined] 5 | |
| 2 | 1 | 1 | [bracket joining rows 3 with small "3" beside it] 3 | 6 |
| 1 | 1 | 2 | 0 — 7 | |
| 2 | 2 | 1 | [bracket joining rows] 0 — 8 | |
| 2 | 1 | 2 | 3 | 9 |
| 1 | 2 | 2 | | |

--- 
### [n13p · page-02]

The integer $M = \dfrac{8ma^2 E}{\hbar^2}$ is related (②) to the energy

Consider a 3-D space with axes $n_x, n_y, n_z$

$$n_x^2 + n_y^2 + n_z^2 = \frac{8ma^2 E}{\hbar^2} = R^2$$

$$R = \sqrt{\frac{8ma^2 E}{\hbar^2}}$$

However because $n_x, n_y, n_z > 0$ we are restricted to one octant

[Hand-drawn diagram: a 3-D sphere with axes and lattice grid sketched, labeled "3-D"; to the right, a 2-D circle quadrant with a grid of lattice points shaded, labeled "2-D"]

We treat $R$ and $E$ as continuous variables

We want to calculate the number of lattice points between $E$ and $E + \Delta E$

We first calculate the number of lattice points with an energy $\le E$

--- 
### [n13p · page-03]

Let's call $\Phi(E)$ the number of states with ①
an energy $\leq E$

For large $E$ we can equate it with the volume of one octant of the sphere with radius $R$

$$\Phi(E) = \frac{1}{8}\left(\frac{4\pi}{3}R^3\right) = \frac{\pi}{6}\left(\frac{8ma^2 E}{\hbar^2}\right)^{3/2}$$

The number of states between $E$ and $E+\Delta E$
where $\frac{\Delta E}{E} < 1$

Let us take $E = \frac{3}{2}kT$

$T = 300\,K \quad m = 10^{-22}\,g \quad a = 10\,cm$
$\Delta E = 0.01\,E$ (a band of 1% $E$)

$$\omega(E, \Delta E) = \Phi(E+\Delta E) - \Phi(E)$$

$$(E+\Delta E)^{3/2} = \left(E\left(1+\frac{\Delta E}{E}\right)\right)^{3/2} = E^{3/2}\left(1+\frac{\Delta E}{E}\right)^{3/2}$$

$$\approx$$

$(a+b)^n = a^n + n\,a^{n-1}b + \frac{n(n-1)}{2}a^{n-2}b^2 + \cdot$

$a = 1 \quad b = \frac{\Delta E}{E} \quad n = 3/2$

$$(a+b)^n = 1 + \frac{3}{2}\frac{\Delta E}{E} + \cdot$$

$$(E+\Delta E)^{3/2} = E^{3/2}\left(1+\frac{3}{2}\frac{\Delta E}{E}+\cdot\right) = E^{3/2} + \frac{3}{2}E^{1/2}\Delta E + \cdot$$

--- 
### [n13p · page-04]

[Page number "4" circled in top right corner]

$w(E,\Delta E) = \underline{\Phi}(E+\Delta E) - \underline{\Phi}(E) = \frac{3}{2}\,\Delta E\ E^{1/2}\cdot\frac{\pi}{6}\left(\frac{8m\ a^2}{\pi^2}\right)^{3/2}$

$w(E,\Delta E) = \frac{\pi}{4}\left(\frac{8\,m\,a^2}{\pi^2}\right)^{3/2} E^{1/2}\,\Delta E$

$k = 1.38\ 10^{-23}\ m^2\ kg\ s^{-2}\ K^{-1}$

$h = 6.626\times 10^{-34}\ J\ H_2^{-1}$

$\hbar = 1.054\ 10^{-34}\ J\ s$

$w(E,\Delta E) \approx 10^{28}$

---

For a system of $N$ particles ($N \approx 10^{22}$)

$$E = \frac{\pi^2}{8m\ a^2}\sum_{j=1}^{N}\left(n_x^2 + n_y^2 + n_z^2\right) = \frac{\pi^2}{8m\,a^2}\sum_{j=1}^{3N} s_j^2$$

---

The calculation of the microstates below a given energy for the case of $N$ particles

Problem 1-24 McQuarrie Stat. Phys

---

We need to know the volume of an $N$-dimensional sphere in order to derive

$$\underline{\Phi}(E) = \frac{1}{\Gamma(N+1)\,\Gamma\left(\frac{3N}{2}+1\right)}\left(\frac{2\pi\, m\, a^2}{\pi^2}\, E\right)^{\frac{3N}{2}}$$

--- 
### [n13p · page-05]

*[Page number "5" circled in top right corner, in pen]*

This can be determined by the following trick. Consider

$$I = \int_{-\infty}^{+\infty} dx_1 \cdots \int dx_N \; e^{-(x_1^2 + x_2^2 + \cdots x_N^2)}$$

We can show that

$$I = \pi^{N/2}$$

The coordinates $dx_1\, dx_2 \cdots dx_N$ can be transformed into hyperspherical coordinates

$$\int_{\text{angles}} dx_1 \cdots dx_N \rightarrow r^{N-1}\, S_N\, dr$$

$S_N$ is the factor that arises upon integration over the angles

$$\underline{S_2 = \pi} \qquad S_3 = 4\pi \quad \text{(angular integration in 2-D.)}$$

*[In the $S_2$ expression there is a struck-through/crossed-out symbol before $\pi$]*

$S_N$ can be determined by writing

$I$ in hyperspherical coordinates.

$$I = \int_0^{\infty} e^{-r^2}\, r^{N-1}\, S_N\, dr$$

Define

$$V_N = \int_0^a S_N\, r^{N-1}\, dr = \pi^{N/2}\, a^N$$

--- 
### [n13p · page-06]

(6)

Take $x_1$ and $x_2$

$x_1^2 + x_2^2 = r^2$   [note: $x_1^2$ and $x_2^2$ struck through/crossed out]   $x_1 = r\,\mathrm{seu}\,\theta$ (sic)
$y = r\,\cos\theta$

$$\int_0^\infty e^{-x^2}\, \int_0^\infty e^{-y^2}\, dx\, dy$$

[Diagram: small sketch of x-y axes with a small element $dx$ by $dy$ and angle $\theta$ marked]  [Diagram: polar-coordinate sketch showing wedges labeled $r\,d\theta$ and $dr$]  $dx\,dy = r\,dr\,d\theta$

$$= \int_0^\infty \int_0^{2\pi} e^{-r^2}\, r\, dr\, d\theta$$

$$u = r^2 \qquad du = 2r\,dr$$

$$\int_0^\infty \int_0^{2\pi} e^{-u}\ \tfrac{1}{2}\, du\ d\theta = \tfrac{1}{2} \int_0^{2\pi} d\theta \int e^{-u} du$$

$$= \tfrac{1}{2}\, 2\pi\ \left[-e^{-u}\right]_0^\infty = \pi$$

Similarly

$$\iiint e^{-(x^2+y^2+z^2)}\, dx\, dy\, dz = \int_0^\infty e^{-r^2}\, r^2\, dr \int_0^{\pi} d\theta\, \mathrm{su}\,\theta\, (sic) \int_0^{2\pi} d\varphi$$

$$= \pi^{3/2}$$

[illegible small mark at bottom left]

--- 
### [n13p · page-07]

[Page number circled top-right: 7]

For the general case

$$\int_{-\infty}^{\infty} \int e^{-(x_1^2 + \cdots x_N^2)}\, dx_1 \cdots dx_N$$

$$= \int e^{-r^2}\, r^{N-2}\, dr \int d\Omega_{N-1}$$

From the relation

$$\int dx_1 \cdots dx_N \xrightarrow[\text{with}]{\text{w.r.t.}} r^{N-1}\, S_N\, dr$$

We see that

$$\int_{-\infty}^{\infty} \int e^{-(x_1^2 + \cdots x_N^2)}\, dx_1 \cdots dx_N = \int e^{-r^2}\, r^{N-1} \underbrace{\int d\Omega_{N-1}}_{= \,S_N}$$

For example, for $N = 2$

$$I = \int_{-\infty}^{+\infty} e^{-r^2}\, r \int d\Omega\,, \;\Rightarrow \int_0^{\infty} \frac{e^{-u}}{2}\, du \int_0^{2\pi} d\theta$$

[Squiggly underline under the $\int_0^{2\pi} d\theta$ term, with annotation:]
$$S_2 = 2\pi$$

For $N = 3$

$$I = \int e^{-r^2}\, r^2\, dr \underbrace{\int \int \sin\theta\, d\theta\, d\varphi}_{S_3 = 4\pi}$$

For

$$I = \int e^{-r^2}\, r^{N-1} \, S_N \; dr$$

$$= \; S_N \underbrace{\int e^{-r^2}\, r^{N-1}\, dr}_{\frac{1}{2}\,\Gamma\,(N/2)}$$

--- 
### [n13p · page-08]

(8) [page number circled, top right, in blue]

But on the other hand

$$I = \pi^{N/2}$$

$$\Rightarrow \quad S_N \ \tfrac{1}{2} \ \Gamma\!\left(\tfrac{N}{2}\right) = \pi^{N/2}$$

$$S_N = \frac{2\ \pi^{N/2}}{\Gamma(N/2)}$$

From these results we want to calculate the volume

$$V_N = S_N \int_0^a r^{N-1}\, dr \ = \ S_N\, \frac{r^N}{N}\Bigg]_0^a$$

$$V_N = S_N\ \frac{a^N}{N} \ =\ \frac{2\pi^{N/2}}{\Gamma\!\left(\tfrac{N}{2}\right)}\ \frac{a^N}{N} \ =\ \frac{\pi^{N/2}\, a^N}{\Gamma\!\left(\tfrac{N}{2}\right)\, \tfrac{N}{2}}$$
