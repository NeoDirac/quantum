# Transcripción VLM — Nota 31 — Heat Capacity and Phase Transition BEC (Lote 3)
**Origen:** PDF escaneado · 8 páginas · MD5: 96d507f513ecacdfa39b68ae6790426b · Archivo: `31 Heat Capacity and Phase Transtion BEC.pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [n31 · page-01]

[circled "1" at top right, with a scribbled mark next to it]

**<u>Heat Capacity and Phase Transition</u>**
**<u>in a Bose Gas below $T_c$</u>**

In terms of the integrals $g_n(z)$ the energy

$$\frac{E}{V} = \frac{3}{2} \frac{k_{13}\, T}{\lambda^3}\; g_{5/2}(z)$$

The heat capacity is

$$\frac{C_V}{V} = \frac{1}{V}\left(\frac{d\, E}{dT}\right)_{N,V}$$

Remember that $\lambda$ is the thermal wave length

$$\lambda = \left(\frac{2\pi \hbar^2}{m\, k_B\, T}\right)^{1/2}$$

$$\frac{1}{\lambda^3} = \left(\frac{m\, k_B\, T}{2\pi \hbar^2}\right)^{3/2} = \left(\frac{m\, k_B}{2\pi \hbar^2}\right)^{3/2}\, T^{3/2}$$

$$\frac{E}{V} = \frac{3}{2}\, \frac{k_B \left(m k_B\right)^{3/2}}{\left(2\pi \hbar^2\right)^{3/2}}\, T^{5/2}\; g_{5/2}(z)$$

$$\frac{C_V}{V} = \frac{15}{4}\, \frac{k_B}{\lambda^3}\; g_{5/2}(z) + \frac{3}{2}\, \frac{k_B\, T}{\lambda^3}\; \frac{d\, g_{5/2}(z)}{dz}\, \frac{dz}{dT}$$

The first term contributes both for

$T < T_c$  and  $T > T_c$

The second term remains fairly constant because $z = 1 - \frac{1}{N}$

and does not depend on $T$; hence it does

--- 
### [n31 · page-02]

[circled "2" at top right]

not contribute.

The second term then, only contributes
when $T > T_c$ .
However, both the first and second terms
have an interesting behavior when
$T \rightarrow T_c$ , either from the right of from
the left.

When $T < T_c$ only the first term contributes.
Let w mite $C_V/V$ expliat$^\ast$ly [crossed out: "t" in "explicitly"]

$$\frac{C_V}{V} = \frac{15}{4}\, k_B \left( \frac{m\, k_B\, T}{2\pi\, \hbar^2} \right)^{3/2} g_{5/2}(z)$$

When $z = 1$

$$\frac{C_V}{V} = \frac{15}{4}\, k_B \left( \frac{m\, k_B}{2\pi\, \hbar^2} \right)^{3/2} T^{3/2} \xi(5/2)$$

[graph: axes labeled $C_V/V$ (vertical) and $T$ (horizontal); curve rising from origin up to a peak at $T_c$ then dropping vertically; arrow pointing to peak labeled $\alpha T_c^{3/2}$; above graph: $\frac{C_V}{V} \approx \alpha\, T^{3/2}$ ; to the right: "Behavior for $T < T_c$"]

It starts from $0$ ; when $T = 0$ , $T^{3/2} = 0$ .
It gons up to $\alpha\, T_c^{3/2}$

--- 
### [n31 · page-03]

[circled "3" at top right]

For $T > T_c$ . In this case $z < 1$ .

Remamber $z \in (0,1)$ At high temperatures, $z \to 0$ . At low temperatutis $z \to 1$ .

If $z < 1$ $\quad g_{5/2}(z) < g_{5/2}(1)$

Also $\dfrac{dz}{dT} < 0$ [crossed out: $dz$ / $dT$] $z = e^{\beta u} = e^{u/k_B T}$

$\dfrac{dz}{dT} = \dfrac{u}{k_B} \; e^{u/k_B T}$ $\quad \dfrac{d}{dT}\left(\dfrac{1}{T}\right) = \dfrac{u}{k_B} \; e^{u/k_B T} \left(-\dfrac{1}{T^2}\right)$

$\dfrac{dz}{dT} = -\dfrac{u}{k_B} \; \dfrac{1}{T^2} \; e^{u/k_B T}$

In order to compute the second term of $\dfrac{c_V}{V}$ , namely

$$\frac{3}{2} \; \frac{k_B \; T}{\lambda^3} \; \frac{d\, g_{5/2}(z)}{dz} \; \frac{dz}{dT}$$

We need to know $\dfrac{d\, g_{5/2}(z)}{dz}$

From $g_{_M}(z) = \sum_{m=1}^{\infty} \dfrac{z^{\, m}}{m^n}$

We have $\dfrac{d\, g_{_M}(z)}{dz} = \sum_{m=1}^{\infty} \dfrac{m\, z^{\, m-1}}{m^n}$

--- 
### [n31 · page-04]

[circled "4" at top right]

$$= \sum_{m=1}^{\infty} \frac{z^{m-1}}{m^{n-1}} = \frac{1}{z} \sum_{m=1}^{\infty} \frac{z^m}{m^{n-1}} = \frac{1}{2}\ g_{n-1}(z)$$

$$\frac{d\, g_{5/2}^{(z)}}{dz} = \frac{1}{z}\ g_{3/2}^{(z)}$$

As $T \to T_c$  $z \to 1$  and  $g_{3/2}^{(1)} = \xi(3/2)$

So, as $T \to T_c$  $\dfrac{d\, g_{5/2}^{(z)}}{dz} \to \xi(3/2)$ (constant)

For values of $T > T_c$ we found out that

$$\frac{N}{V} = \frac{1}{4\pi^2} \left(\frac{2m k_B T}{\hbar^2}\right)^{3/2} \int dx\, \frac{x^{1/2}}{z^{-1} e^x - 1}$$

$$= \frac{1}{\lambda^3}\ g_{3/2}^{(z)}$$

So, $g_{3/2}^{(z)} = \frac{N}{V}\ \lambda^3$  $\qquad T > T_c$

We know that when $T = T_c$  $g_{3/2}^{(z)} \to \xi(3/2)$

In order to study the behavior of

$g_{3/2}^{(z)}$ as $T$ approaches $T_c$, we examine

$$\frac{d\, g_{3/2}^{(z)}}{dz} = \frac{1}{z}\ g_{1/2}^{(z)}$$

[crossed out mark under "g" before $g_{1/2}^{(z)}$]

where  $g_{1/2}^{(z)} = \frac{1}{\Gamma(1/2)} \int_0^{\infty} dx\, \frac{x^{-1/2}}{z^{-1} e^x - 1}$

$$x = \beta\ \varepsilon$$

--- 
### [n31 · page-05]

[circled "5" at top right]

The function $g_{1/2}(z)$ diverges as $z \rightarrow 1$

$$g_{1/2}(z) = \frac{1}{\Gamma(1/2)} \int_0^{\infty} dx\ \frac{x^{-1/2}}{z^{-1}e^x - 1}$$

$$= \frac{1}{\Gamma(1/2)} \int_0^{\infty} dx\ \frac{x^{-1/2}}{\frac{e^x}{z} - 1} = \frac{1}{\Gamma(1/2)} \int dx\ \frac{x^{-1/2}z}{e^x - z}$$

when $x \rightarrow 0 \quad z \rightarrow 1$ the integral diverges
So, we look at the integral very close to $x = 0$

$$g_{1/2}(z) = \frac{1}{\Gamma(1/2)} \int_0^{\epsilon} dx\ \frac{x^{-1/2}}{z^{-1}(1+x) - 1} \quad + \text{finite}$$

$$e^x = 1 + x + \cdots$$

$$g_{1/2}(z) = \frac{z}{\Gamma(1/2)} \int_0^{\epsilon} dx\ \frac{x^{-1/2}}{(1-z) + x} \quad + \cdots$$

$$= \frac{2z}{\sqrt{1-z}}\ \frac{1}{\Gamma(1/2)} \int_0^{\epsilon} dU\ \frac{1}{1+U^2} \quad + \cdots$$

we have taken $\quad U = \sqrt{\dfrac{x}{(1-z)}}$

$$U^2 = \frac{x}{1-z}$$

$$X = (1-z)\ U^2$$

$$X^{-1/2} = (1-z)^{-1/2}\ (U^2)^{-1/2} \quad \Rightarrow \quad x^{-1/2} = \frac{1}{(1-z)^{1/2}}\ U^{-1}$$

$$U = \frac{1}{\sqrt{1-z}}\ x^{1/2} \qquad dU = \frac{1}{2}\ \frac{1}{\sqrt{1-z}}\ x^{-1/2}\ dx$$

[crossed out: $dx = 2\sqrt{1-z}\ \frac{1}{x^{-1/2}}\ \frac{U^{-1}}{(1-z)^{1/2}}$ — partially struck through]

$$dx = dU\ 2\sqrt{1-z}\ \frac{1}{x^{-1/2}} = dU\ 2\sqrt{1-z}\ \frac{1}{(1-z)^{1/2}}\ U$$

$$dx = 2\ (1-z)\ U\ dU$$

--- 
### [n31 · page-06]

[circled "6" at top right]

As $z \to 1 \quad g_{1/2}(z) \to z(1-z)^{-1/2}$

This information allows us to determine the behavior of $g_{3/2}(z)$ near $T_c$

As $T \to T_c$

$$z \approx 1 - \frac{1}{A^2}\left(\xi(3/2) - \frac{N}{V}\lambda^3\right) \Rightarrow$$

[annotation to the right of the previous equation, pointing at it:] $\left(\xi(3/2)\right)^2\left(1 - \frac{N}{V}\frac{\lambda^3}{\xi(3/2)}\right)^2$

where $g_{3/2}(z) \cong \xi(3/2) + A(1-z)^{1/2} + \cdots$

and we equated $\Bigg|$ $T_c = \frac{2\pi\hbar^2}{k_B m}\left(\left(\frac{N}{V}\right)\frac{1}{\xi(3/2)}\right)^{2/3}$

$g_{3/2}(z) = \left(\frac{N}{V}\right)\lambda^3$

Replacing the values for the definition of $T/T_c$

$$z \cong 1 - \frac{\xi(3/2)^2}{A^2}\left(\left(\frac{T}{T_c}\right)^{3/2} - 1\right)^2$$

$$\approx 1 - B\left(\frac{T - T_c}{T_c}\right)^2$$

This allows us to express the heat capacity as

$$C_v = V\frac{15}{4}k_B\, g_{5/2}(z) - b\left(\frac{T - T_c}{T_c}\right)^2$$

--- 
### [n31 · page-07]

[circled "8" at top right]

Note that the correction for
$$\left(\frac{T-Tc}{T}\right)^2$$ is negative. This gives a
term that tends to a constant value
when $T >> Tc$

[graph: axes labeled $C_V$ (vertical) and $Tc$ (horizontal); a curve rising to a sharp peak at $Tc$ then decaying, crossing a horizontal line that extends to the right]

[arrow pointing to the horizontal line on the graph] tends to a
constant value
$$y \; \frac{3}{2} N k_B$$
$$= \frac{3}{2} R$$

$\frac{1}{2} R$ for each degree
of freedom

Another way of looking at this problem
is
$$z = \left(1 + \frac{1}{n_{BE}^{(0)}}\right)^{-1} = \left(1 + \frac{1}{N} \frac{1}{\left(1-(T/Tc)^{3/2}\right)}\right)^{-1}$$

--- 
### [n31 · page-08]

[circled "B" at top right]

# Superfluid Helium 4

Helium-4 is a Boson

$2e^+$  $2p^+$  $2n$

A similar behavior is observed
in He-4 at low temperatures

[Drawing of a graph: a vertical axis labeled $C_V$ with an upward arrow, a horizontal axis with a rightward arrow; the curve rises steeply to a sharp peak then drops and levels off; below the peak on the horizontal axis is marked "0", and to its right the axis is labeled $T-Tc$]

Phase transition for He-4
There is a close connection between
Bose-Einstein Condensation and superfluids

BEC is not a superfluid

Superfluidity is a consequence of the
arbitrarily weak interactions (repulsive)

In He-4 there are interactions and
the treatment requires techniques of
Stat. Mech which include interactions
