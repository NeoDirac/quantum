# Transcripción VLM — Nota 29 — The Idel Bose Gas Revisited (Lote 3)
**Origen:** PDF escaneado · 5 páginas · MD5: 13e090eecebd753d086a46ce6f8be693 · Archivo: `29 The Idel Bose Gas Revisited.pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [n29 · page-01]

[circled "29" at top left]
[handwritten "15-5-2025" with circled "11" at top right]

# The Ideal Bose Gas Revisited
[title underlined]

A non-relativistic gas of non-interacting Bosons where each one of the Bosons (which can be particles or energy modes, like photons or phonons) has an energy

$$\varepsilon = \frac{\hbar^2 k}{2m}$$ [brace to the right of equation]

In this case it is a particle with mass m

In a quantum mechanical discription, the momentum $\vec{k}$ is quantized (and also the energy is quantized). For example for a particle in a box

$$\vec{k} = (k_x, k_y, k_z)$$

and

$$k_x = \frac{2\pi}{L} n_x \quad \text{etc.}$$

$$\vec{k} = \frac{2\pi}{L} \vec{n} \quad \Rightarrow \quad \vec{n} = \frac{L}{2\pi} \vec{k}$$

The summation over all $n_x, n_y, n_z$ values

$$\sum_{n_x n_y n_z} \equiv \sum_{\vec{n}} \approx \int d^3\vec{n} = \frac{V}{(2\pi)^3} \int d^3\vec{k} = \frac{4\pi V}{(2\pi)^3} \int dk\, k^2$$

--- 
### [n29 · page-02]

[circled "2" at top right]

When we rupresent the summation over
mergy stater, since we have

$$\varepsilon = \frac{\hbar^2 k^2}{2m} \quad \Rightarrow \quad d\varepsilon = \frac{2\hbar^2}{2m}\, \overline{k}\ d\overline{k}$$

We have $\quad k\, dk = \ d\varepsilon \ \frac{m}{\hbar}$ $\quad$ and $\ k = \sqrt{\frac{2m\varepsilon}{\hbar^2}}$

$$\frac{4\pi V}{(2\pi)^3} \int dk\ k^2 = \frac{V}{2\pi^2} \int d\varepsilon \ \frac{m}{\hbar^2} \ \sqrt{\frac{2m\varepsilon}{\hbar^2}}$$

$$= \int d\varepsilon \ g(\varepsilon)$$

where the density of stater $g(\varepsilon)$ is

$$g(\varepsilon) = \frac{V}{4\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} \varepsilon^{1/2}$$

The particle distribution for Bosons
is given by

$$n_{BE}^{(\varepsilon)} = \frac{1}{e^{\beta(\varepsilon - \mu)} - 1}$$

The average number of Bosons is

$$\overline{N}_{BE} = \int d\varepsilon \ g(\varepsilon) \ n_B^{(\varepsilon)}$$

calling $\ z = e^{\beta\mu}$ $\quad$ we have $\ z^{-1} = e^{-\beta\mu}$

$$n_{BE}^{(\varepsilon)} = \frac{1}{z^{-1} e^{\beta\varepsilon} - 1}$$

--- 
### [n29 · page-03]

[circled "3" at top right]

Similarly, the average energy for a Bosu gas is

$$U = \int d\varepsilon \ \varepsilon \ g(\varepsilon) \ \frac{1}{z^{-1} e^{\beta \varepsilon} - 1}$$

The pressure exerted by the Bosu gas is

$$pV = -\frac{1}{\beta} \int d\varepsilon \ g(\varepsilon) \ \ln\left(1 - z\, e^{-\beta\varepsilon}\right)$$

Since $g(\varepsilon) \cong \varepsilon^{1/2}$ , integrating by parts we obtain

$$pV = \frac{2}{3} \left[ \int d\varepsilon \ \varepsilon \, g(\varepsilon) \ \frac{1}{z^{-1} e^{\beta\varepsilon} - 1} \right]$$

[underbrace beneath the integral, labeled] $E$

$$pV = \frac{2}{3}\, E \qquad \text{Equation of state}$$
$$\text{for a Boson ideal gas}$$

<u>High Temperature Behavior of an</u>
<u>Ideal Bosu Gas</u>

$$\frac{N}{V} = \frac{1}{4\pi^2} \left( \frac{2m}{\hbar^2} \right)^{3/2} \int_0^{\infty} d\varepsilon \ \varepsilon^{1/2} \ \frac{1}{z^{-1} e^{\beta\varepsilon} - 1}$$

--- 
### [n29 · page-04]

[circled "4" at top right]

$$= \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int d\varepsilon\ \varepsilon^{1/2}\ \frac{z\ e^{-\beta\varepsilon}}{1 + z\ e^{-\beta\varepsilon}}$$

$$= \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\frac{z}{\beta^{3/2}}\ \int_0^\infty dx\ x^{1/2}e^{-x}\left(1 + ze^{-x} + \dots\right)$$

$$\sum_{i=0}^{\infty} x^i = \frac{1}{1-x} \qquad \text{where } X = \beta\varepsilon$$

Further changing to the variable

$$u^2 = x$$

we transform $e^{-x}$ into $e^{-u^2}$ and we can handle the integration and obtain

$$\frac{N}{V} = \frac{1}{\lambda^3}\left(1 + \frac{z}{2\sqrt{2}} + \dots\right)$$

where $\lambda$ is the thermal wave length

$$\lambda = \sqrt{\frac{2\pi\ \hbar^2}{m\ k_B T}}$$

Behavior of $z = e^{\beta\mu} = e^{u/k_B T}$

But $u$ changes with the Temperature.

when $T \to \infty$  $u \to -\infty$ faster than $\beta = \frac{1}{k_B T} \to 0$

So $z/\lambda^3$ tends to a constant

So that $\dfrac{z}{\lambda^3} = z\left(\dfrac{m\ k_B T}{2\pi\ \hbar^2}\right)^{3/2} \Longrightarrow$ constant

So $z \Rightarrow (T)^{-3/2}$

--- 
### [n29 · page-05]

[circled "5" at top right]

The equation of state for a high T Bose gas is

$$\frac{N}{V} = \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int_0^\infty d\varepsilon\ \varepsilon \ \varepsilon^{1/2}\ \frac{1}{z^{-1}e^{\beta\varepsilon}-1}$$

[crossed out: ε ε] [overwritten: ε ε^{1/2}]

$$= \frac{1}{(4\pi^2)}\left(\frac{2m}{\hbar^2}\right)^{3/2}\frac{z}{\beta^{3/2}}\int_0^\infty dx\ \ x^{3/2}e^{-x}(1+ze^{-x}+-)$$

$$= \frac{3z}{2\lambda^3\beta}\left(1+\frac{z}{4\sqrt{2}}+-\right)$$

Now, we want to eliminate z from this expression and express z in terms of $N/V$. From the expression

$$\frac{N}{V} = \frac{1}{\lambda^3}\left(1+\frac{z}{2\sqrt{2}}+\cdots\right)$$

$$\Rightarrow \quad \left(\frac{N}{V}\right)\lambda^3 = 1+\frac{z}{2\sqrt{2}}$$

$$\frac{z}{2\sqrt{2}} = \left(\frac{N}{V}\right)\lambda^3 - 1 = 2\sqrt{2}\left(-1+\left(\frac{N}{V}\right)\lambda^3\right)$$

$$= 2\sqrt{2}\left(\frac{N}{V}\right)\lambda^3\left(-\frac{1}{\left(\frac{N}{V}\right)\lambda^3}+1\right)$$

$$=$$
