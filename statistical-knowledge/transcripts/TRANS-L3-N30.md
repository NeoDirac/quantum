# Transcripción VLM — Nota 30 — Bose Gas and Bose Einstein Condensation (Lote 3)
**Origen:** PDF escaneado · 9 páginas · MD5: d9161d92d367b464e9ff0ed3bf00f213 · Archivo: `30 Bose Gas and Bose Einstein Condensation.pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [n30 · page-01]

[circled "1" at top right]

## The Bose Gas and Bose–Einstein Condensation

The particle density $\frac{N}{V}$ for a Bose gas is given by

$$\frac{N}{V} = \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int d\,\varepsilon\ \frac{\varepsilon^{1/2}}{z^{-1}e^{\beta\varepsilon}-1}$$

$$= \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int d\,\varepsilon\ \frac{z\ e^{-\beta\varepsilon}\ \varepsilon^{1/2}}{1 - z\ e^{-\beta\varepsilon}}$$

$$= \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\frac{z}{\beta^{3/2}}\int_0^\infty dx\ x^{1/2}e^{-x}\left(1 + z e^{-x} + \ldots\right)$$

Here $z = e^{\beta\mu}$  $\beta = 1/k_B T$  and  $x = \beta\varepsilon$

Further changing the variables from $x$ to $u^2$, $x = u^2$ the integral can be handled

$$\frac{N}{V} = \frac{z}{\lambda^3}\left(1 + \frac{z}{2\sqrt{2}} + \ldots\right)$$

where $\lambda$ is the thermal wavelength

$$\lambda = \sqrt{\frac{2\pi\ \hbar^2}{m\ k_B\ T}} \qquad k_B \equiv \text{Boltzman's constant}$$

From the definition of $\frac{N}{V}$ we can invert the equation and express $z$ in terms of $\frac{N}{V}$. Making approximations

--- 
### [n30 · page-02]

[circled "2" at top right]

band on the fact that $z << 1$,

$$\lambda^3 \frac{N}{V} << 1 \ , \ \text{we can write}$$

$$z = \lambda^3 \frac{N}{V}\left(1 - \frac{1}{2\sqrt{2}} \lambda^3 \frac{N}{V} + \cdots \right)$$

with this explicit expression for $z$, we can write the energy density $\frac{\varepsilon}{V}$ as

$$\frac{\varepsilon}{V} = \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2} \int_0^\infty d\,\varepsilon\ \frac{\varepsilon^{3/2}}{z^{-1} e^{\beta\varepsilon} - 1}$$

$$= \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2} \frac{z}{\beta^{3/2}} \int_0^\infty dx\ x^{3/2} e^{-x}\left(1 + z e^{-x} + \cdots\right)$$

$$= \frac{3}{2\lambda^3\beta}\ z\ \left(1 + \frac{z}{4\sqrt{2}} + \cdots \right)$$

Replacing $z$ we obtain

$$\varepsilon = \frac{3}{2}\frac{N}{\beta}\left(1 - \frac{1}{2\sqrt{2}}\lambda^3\frac{N}{V} + \cdots\right)\left(1 + \frac{1}{4\sqrt{2}}\lambda^3\frac{N}{V} + \cdots\right)$$

Similarly we obtain for the pressure of the Bose gas

$$PV = N k_B T\left(1 - \frac{\lambda^3}{4\sqrt{2}}\frac{N}{V} + \cdots\right)$$

This represents a classical ideal gas plus the virial coefficient. The effect at high temperature is to reduce the pressure.

--- 
### [n30 · page-03]

[circled "3" at top right]

# The Bose gas at Low Temparatures

The parameter $z = e^{\beta\mu}$ appears in the partition function. The low temperature limit is attained for $z \to 1$. This means that $\beta\mu \to 0$

$z = e^{\mu/kT}$ . At low temparatures $e^{\mu/kT}$ tends to grow. The limit of 1 is attained because $z < 0$

In order to examine the behavior of a Bose gas at low temperatures it is necessary to examine the general integral

$$g_n(z) = \frac{1}{\Gamma(n)} \int_0^{\infty} dx\ \frac{x^{n-1}}{z^{-1}e^x - 1}$$

This integral, for example, appears in the expression for the number density

$$\frac{N}{V} = \frac{1}{4\pi^2} \left(\frac{2m k_B T}{\hbar^2}\right)^{3/2} \int_0^{\infty} dx\ \frac{x^{1/2}}{z^{-1}e^x - 1}$$

$$= \frac{1}{\lambda^3}\ g_{3/2}(z)$$

$g_n(z)$ is called polylogarithth. Although these functions use the letter g , they have nothing in common with the density of states.

--- 
### [n30 · page-04]

[circled "4" at top right]

Rewriting thse functions as:

$$g_n(z) = \frac{1}{\Gamma(n)} \int dx \ \frac{z \, x^{n-1} e^{-x}}{1 - z e^{-x}}$$

Expanding $\frac{1}{1 - z e^{-x}} = \sum_{m=0}^{\infty} z^m e^{-mx}$

$$g_n(z) = \frac{1}{\Gamma(n)} \int dx \ [crossed out: x] \ x^{n-1} e^{-x} \sum_{m=0}^{\infty} z^m e^{-mx}$$

$$= \frac{1}{\Gamma(n)} \sum_{m=0} \int dx \ \ z^{m+1} e^{-(m+1)x}$$

$$= \frac{1}{\Gamma(n)} \sum_{m=1}^{\infty} \int dx \ z^m \, e^{-mx} \, x^{n-1}$$

$$= \frac{1}{\Gamma(n)} \sum_{m=1}^{\infty} z^m \int dx \ e^{-mx} \, x^{n-1}$$

Introducing the variable $U = mx \quad dU = m \, dx$

$$dx = \frac{dU}{m} \qquad x = \frac{U}{m}$$

$$g_n(z) = \frac{1}{\Gamma(n)} \sum_{m=1}^{\infty} \frac{z^m}{m^{n-1}} \int dU \, \frac{1}{m} \ U^{n-1} e^{-U}$$

$$= \frac{1}{\Gamma(n)} \sum_{m=1}^{\infty} \frac{z^m}{m^n} \int dU \, U^{n-1} e^{-U}$$

[underbrace/curly brace under $\int dU \, U^{n-1} e^{-U}$ pointing to:] $\Gamma(n)$ by definition

$$g_n(z) = \sum_{m=1}^{\infty} \frac{z^m}{m^n}$$

--- 
### [n30 · page-05]

[circled "3" at top right]

At $z = 1$

$$g_m^{(1)} = \xi(m)$$  This is the Riemann Zeta function

$$g_{3/2}^{(1)} = \xi(3/2) = 2.612$$

Since $\frac{N}{V} = \frac{1}{\lambda^3} \, g_{3/2}^{(z)}$

Remember that $z \in (0,1)$ and cannot take values greater than 1. $z \Rightarrow 1$ was the low temperature limit.

When we decrease the temperature keeping $\frac{N}{V}$ fixed $z$ and $g_{3/2}(z)$ increase, when $z = 1$ the temperature of the system reaches $T = T_c$ curve T. From $\frac{N}{V} = \frac{1}{\lambda^3} \, g_{3/2}(z)$ by cutting $z = 1$. Since $\lambda = \frac{1}{\sqrt{2\pi\hbar^2/mk_B T}}$

$$\frac{N}{V} = \frac{1}{(2\pi\hbar^2)^{3/2}} \left(m k_B T\right)^{3/2} 2.612 \quad \text{here} \quad T = T_c$$

$$\left[\left(\frac{N}{V}\right)\frac{1}{\xi(3/2)}\right]^{2/3} = \frac{m k_B T_c}{2\pi\hbar^2}$$

$$T_c = \frac{2\pi\hbar^2}{k_B \, m}\left(\left(\frac{N}{V}\right)\frac{1}{\xi(3/2)}\right)^{2/3} \Rightarrow \left[\left(\frac{N}{V}\right)\frac{1}{\xi(3/2)}\right] \sim \frac{1}{T_c}^{3/2}$$

Since $z \Rightarrow 1$ and $T \rightarrow T_c$ the question

--- 
### [n30 · page-06]

[circled "6" at top right corner]

remains whuther we can lower the temperature
below $T_c$ ?

The answer is yes. Actually $T_c$ is a tempe
rature whrn there is a phase transition and the
heat capacity of a BE condeusate changes it
slope. We will show that

[drawing of a graph: axes labeled $c_v$ (vertical) and $T$ (horizontal); horizontal dashed line at level $\frac{3}{2}Nk_B$; curve rising from origin $0$ to a sharp peak at $T_c$, then decreasing toward the dashed line as $T$ increases]

What happens in the region below $T_c$ ?

The Bose–Einstein distribution

$$n_{BE} = \frac{1}{z^{-1}\, e^{\beta\,\varepsilon} - 1}$$

Let assume that when $T \to 0$   $\varepsilon \to 0$

Hence at $\varepsilon = 0$

$$n_{BE}(0) = \frac{1}{z^{-1}e^{0} - 1} = \frac{1}{z^{-1} - 1} = \frac{z}{1-z}$$

There must be a correction to the particle
density when $T \to 0$

$$N = \frac{V}{\lambda^3}\, g_{3/2}(z) + \frac{z}{1-z}$$

--- 
### [n30 · page-07]

[circled "7" at top right]

The question os then, how many Bosons can be found when $\epsilon \rightarrow 0$ and $T \rightarrow 0$?

$N$ most remain a finite number and $Z$ cannot reach 1. Instead for fixed and large $N$

$$Z = 1 - \frac{1}{N}$$

This means that the colder it is, the more particles are going to be present at the level in which $\epsilon \rightarrow 0$.

Hence, we may conclude that there is the possibility that a finite but large value of $N$ can be found near $T \rightarrow 0$.

This concentration of Bosons at the lowest energy level will form a condensate. This is the Bose-Einstein Condensate.

The fraction of particles which are found

$N^{(0)}_{BE}$ in the ground state is

$$\frac{N^{(0)}_{BE}}{N} = 1 - \frac{V}{N} \frac{1}{\lambda^3} \xi(3/2) = 1 - \left(\frac{T}{Tc}\right)^{3/2}$$

when $T = Tc$ the fraction is zero

--- 
### [n30 · page-08]

[circled "8" at top right]

This means that below $T_c$ , $T < T_c$ the population of Bosons in the ground state increases.

Experimental confirmation of BE Condensation

The Bose-Einstein condensate of weakly interacting atoms (Bosons) was created in 1995

Rubidium    [crossed out: Sodium]   Lithium

Eric Cornell , Carl Wieman

Wolfgang Ketterle

Nobel Prize in Physics 2001

---

I am annexing E. Cornell's Nobel Lecture published in 2002

--- 
### [n30 · page-09]

$$g_{1/2}(z) = \frac{z}{\Gamma(1/2)} \int dx \, \frac{x^{-1/2}}{(1-z) + x}$$

$$= \frac{z}{\Gamma(1/2)} \int dx \, \frac{x^{-1/2}}{(1-z)\left(1 + \frac{x}{(1-z)}\right)}$$

$$U = \sqrt{\frac{x}{1-z}} \qquad dU = \frac{1}{2} \frac{1}{(1-z)}$$

$$dx = 2(1-z) \, U \, dU$$

$$g_{1/2}(z) = \frac{z}{\Gamma(1/2)} \int \mathcal{2}(1\text{-}z) \;\cancel{U} \, dU \;\; \frac{1}{(1-z)^{1/2}} \cancel{\frac{1}{U}} \; \cancel{\frac{1}{(1-z)}} \frac{1}{(1+U^2)}$$

[crossed out: "$2(1-z)$" and "$U$" parts within the integrand]

$$= \frac{2z}{(1-z)^{1/2}\;\cancel{\Gamma(1/2)}} \; \cancel{\frac{1}{\Gamma(1/2)}} \int dU \; \left( \frac{1}{1+U^2} \right)$$

[circled cancellation of $\Gamma(1/2)$]
