# Transcripción VLM — Nota 27 — The Heat Capacity of Metals (Lote 2)
**Origen:** PDF escaneado · 13 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n27 · page-01]

[Page number in circle at top right: ①]
[Circle at top left: 27]

# Heat Capacity of Metals
[underlined title]

In the statistical mechanics explanation of the heat capacity for metals there are two contributions which one must take into account:

- Contribution of free conduction electrons – Fermions at low temperature
- Contributions from the lattice vibrations (Phonons).

The treatment of free conduction electrons is made by considering an ideal Fermi gas at low temperature. This was done by using the relations :

$$c_v = \left(\frac{\partial \mathcal{E}}{\partial T}\right)_{N,V} = \int d\mathcal{E} \ \mathcal{E} \, g(\mathcal{E}) \, \frac{d}{dt}\left(\frac{1}{e^{\beta(\mathcal{E}-\mathcal{E}_F)} + 1}\right)$$

An approximation introduced was to expand the function $\mathcal{E} \, g(\mathcal{E})$ in a Taylor expansion about $\mathcal{E}_F$ .

Since $g(\mathcal{E})$ is proportional to $\mathcal{E}^{1/2}$

$$g(\mathcal{E}) = \frac{m^{3/2}\sqrt{2}}{\pi^2 \ \hbar^3} \ \mathcal{E}^{1/2}$$

we have $\quad f(\mathcal{E}) = \mathcal{E} \, g(\mathcal{E}) = A \ \mathcal{E}^{3/2}$

--- 
### [n27 · page-02]

**Nota 27 — The Heat Capacity of Metals**

*Page number: ② (circled, top right)*

$$f(\varepsilon) = f(\varepsilon_F) + \frac{f'(\varepsilon_F)}{1!}(\varepsilon - \varepsilon_F) + \frac{f''(\varepsilon_F)}{2!}(\varepsilon - \varepsilon_F)^2 + \ldots$$

$$f(\varepsilon) = \left. \varepsilon_F \, g(\varepsilon_F) + \frac{d}{d\varepsilon} A \, \varepsilon^{3/2} \right|_{\varepsilon = \varepsilon_F} (\varepsilon - \varepsilon_F) + \ldots$$

$$= \left. \varepsilon_F \, g(\varepsilon_F) + A \, \frac{3}{2} \, \varepsilon^{1/2} \right|_{\varepsilon = \varepsilon_F} (\varepsilon - \varepsilon_F) + \ldots$$

$$\varepsilon \, g(\varepsilon) = \varepsilon_F A \, \varepsilon_F^{1/2} + \frac{3A}{2} \varepsilon_F^{1/2} (\varepsilon - \varepsilon_F) + \ldots$$

$$c_v = \int_0^\infty d\varepsilon \left[ \varepsilon_F \, g(\varepsilon_F) + \frac{3}{2} g(\varepsilon_F)(\varepsilon - \varepsilon_F) \right] \frac{d}{dT}\left[ \frac{1}{e^{\beta(\varepsilon - \varepsilon_F)} + 1} \right]$$

Let $x = \beta (\varepsilon - \varepsilon_F)$  $\quad dx = \beta \, d(\varepsilon - \varepsilon_F) = \beta \, d\varepsilon$

$d\varepsilon = \frac{dx}{\beta}$  $\quad \beta(\varepsilon - \varepsilon_F) = x \;\Rightarrow\; (\varepsilon - \varepsilon_F) = \frac{x}{\beta}$

$$c_v = \int \frac{dx}{\beta} \left[ \varepsilon_F \, g(\varepsilon_F) + \frac{3}{2} g(\varepsilon_F) \, \frac{x}{\beta} \right] \frac{a}{T^2} \, \frac{1}{4} \, \frac{1}{\cosh\left(\frac{a}{2} \frac{1}{T}\right)}$$

$$a = \frac{\varepsilon - \varepsilon_F}{k} \qquad x = \frac{\varepsilon - \varepsilon_F}{kT} \qquad x \, T = a$$

$$c_v = \int \frac{dx}{kT} \left[ \varepsilon_F \, g(\varepsilon_F) + \frac{3}{2} g(\varepsilon_F) \, \frac{x}{kT} \right] \frac{xT}{T^2} \, \frac{1}{4} \, \frac{1}{\cosh\left(\frac{xT}{2}\right)}$$

$$c_v = \int dx \, (kT) \left[ \varepsilon_F \, g(\varepsilon_F) + \frac{3}{2} g(\varepsilon_F) \, x \, kT \right] \frac{x}{T} \, \frac{1}{4} \, \frac{1}{\cosh^2\left(\frac{x}{2}\right)}$$

--- 
### [n27 · page-03]

[Page number in top-right corner: a circled "3"]

$$C_v = \int dx \; k \; \left(\varepsilon_F \, g(\varepsilon_F) + \tfrac{3}{2} \, g(\varepsilon_F) \, x \, kT\right) \times \tfrac{1}{4} \; \frac{1}{\cosh^2\left(\frac{x}{2}\right)}$$

$$\approx \frac{3}{2} \, g(\varepsilon_F) \, T \int dx \; \frac{x^2}{4 \cosh^2\left(\frac{x}{2}\right)}$$

[Boxed equation:]
$$C_v \approx g(\varepsilon_F) \, T$$

At low temperaturas the contribution to the heat capacity of a metal is due to the electrons (Fermions) which satisfy a Fermi-Dirac distribution. A way to explain this linearity is:

only electrons which have a distance equal to $kT$ of the Fermi energy $E_F$ contribute

The number of particles is given by the Fermi density of states times the energy range

$$n = g(\varepsilon_F) \, kT$$

The total energy is the product of the energy $\varepsilon = kT$ [ilegible] times the number of particles in the proximity of $\varepsilon_F$

$$\varepsilon \cdot n = (kT) \, g(\varepsilon_F) (kT) = g(\varepsilon_F) (kT)^2$$

$$C_v = \frac{\partial(\varepsilon \cdot n)}{\partial T} = 2 k_B^2 \, g(\varepsilon_F) \, T$$

--- 
### [n27 · page-04]

④ [top right corner, circled]

# Lattice vibration contributions

The lattice vibrations and their contribution to the specific heat of metals can be treated using the following approximations

- The Einstein model

It assumes that all atoms in a solid vibrate at a single frequency
The partition function for a harmonic oscillator with energy lvls

$$\varepsilon_m = \left(m+\tfrac{1}{2}\right)\hbar\omega$$

is

$$\varphi(T) = e^{-\beta\frac{\hbar}{2}\omega}\,\frac{1}{1-e^{-\beta\,\hbar\omega}}$$

This is in 1 dimention . The partition function for $N$ particles in 3-dimensions is

$$Q = \left[\left(q(T)\right)^3\right]^N$$

$$Q = \left(\frac{e^{-\beta\,\frac{\hbar}{2}\omega}}{1-e^{-\beta\,\hbar\omega}}\right)^{3N}$$

The energy is $U = -\left(\dfrac{\partial \ln Q}{\partial \beta}\right)_{N,V}$

--- 
### [n27 · page-05]

*[Page number "5" circled in top right corner]*

$$U = 3N\frac{\hbar\omega}{2} + \frac{3N\hbar\omega\, e^{-\beta\hbar\omega}}{1 - e^{-\beta\hbar\omega}}$$

$$C_v = \left(\frac{\partial U}{\partial T}\right)_{N,V} = \frac{1}{kT^2}\left(\frac{\partial U}{\partial \beta}\right)_{N,V}$$

$$\left.\frac{\partial U}{\partial \beta}\right\}$$ [a bracket with scribbled/crossed-out calculation beside it, containing $\frac{1}{kT^2}$]

$$C_v = 3R\left(\frac{\hbar\omega}{kT}\right)^2 \ \Bigg\{ \ \frac{\left(e^{-\hbar\omega/4T}\right)}{\left(1 - e^{-\hbar\omega/4T}\right)^2}$$ [large curly brace connecting to the fraction]

*[Graph: axes labeled "3R" (vertical) and "T" (horizontal); a curve rising from the origin and saturating toward the level 3R; a vertical line marks a region; text annotations: "high T → $C_v$ ⇒ 3R" and "low T" with a small arrow; a heavily scribbled-over word (illegible, appears to end in "...ision")]*

**The Debye Model** [underlined]

The Debye model assumes that phonons [underlined] vibrate with frequencies up to a maximum one that appears due to the fact that the vibrations are limited by the finite distance when the lattice particles can approach each other. The highest frequency is $\omega_D$.

--- 
### [n27 · page-06]

# Nota 27 — The Heat Capacity of Metals

(6)  [page number circled at top right]

The energy in the Debye model was the integral over all allowed frequencies. The energy is

$$U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{N,V}$$

$$\ln Q_{(V,T)} = -\int_0^{\omega_D} g(\omega)\, \ln\left(1 - e^{-\beta\,\hbar\omega}\right)$$

$$U = \frac{3V\,\hbar}{2\pi^2\, c_s^3} \int_0^{\omega_D} d\omega\; \frac{\omega^3}{e^{\beta\,\hbar\omega} - 1}$$

$$C_V = \left(\frac{\partial U}{\partial T}\right)_V \cong \frac{2\pi^2\, V\, k_B^4}{5\,\hbar^3\, c_s^3}\; T^3 \qquad \text{when } T \ll T_D$$

At high $T$ the heat capacity of the system attains the value

$$C_V \cong 3R \qquad (\text{Dulong-Petit})$$

---

In conclusion

$$C_V = \gamma\, T + \alpha\, T^3 \qquad \text{at } T \ll T_D$$

[underbrace under $\gamma T$ with annotation:] electron contribution  [underbrace under $\alpha T^3$ with annotation:] phonon contribution

--- 
### [n27 · page-07]

# Nota 27 — The Heat Capacity of Metals

*[Page number "7" circled in top right corner]*

## A more accurate evaluation of the integrals [underlined]

$$\frac{N}{V} = \frac{g_s}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int_0^{\infty} d\varepsilon\ \frac{\varepsilon^{1/2}}{e^{\beta(\varepsilon-\mu)}+1}$$

$$\frac{U}{V} = \frac{g_s}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int_0^{\infty} d\varepsilon\ \frac{\varepsilon^{3/2}}{e^{\beta(\varepsilon-\mu)}+1}$$

Letting

$$e^{\beta(\varepsilon-\mu)} = e^{-\beta\mu}e^{\beta\mu} = z^{-1}e^{\beta\mu}$$

$$z = e^{\beta\mu}$$

$$\lambda = \sqrt{\frac{2\pi\ \hbar^2}{m\ kT}}$$

$$\frac{N}{V} = g_s\ \frac{1}{\lambda^3}\int_0^{\infty} d\varepsilon\ \frac{\varepsilon^{1/2}}{(z^{-1}\ e^{\beta\varepsilon}+1)} \equiv \boxed{g_s\ \frac{1}{\lambda^3}\ f_{3/2}(z)}$$

$$\frac{U}{N} = \frac{g_s}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int d\varepsilon\ \frac{\varepsilon^{3/2}}{z^{-1}\ e^{\beta\varepsilon}+1} \equiv \boxed{g_s\ \frac{1}{\lambda^3}\ \frac{3}{2}\,kT\ f_{5/2}(z)}$$

A general definition of the integral is

$$f_n(z) = \frac{1}{\Gamma(n)}\int_0^{\infty} dx\ \frac{x^{n-1}}{z^{-1}\ e^x+1}$$

$$x = \beta\varepsilon \qquad \beta = 1/kT$$

## Expansion of $f_n(z)$ [underlined]

Consider

$$\Gamma(n)\ f_n(z) = \int_0^{\beta\mu} dx\ \frac{x^{n-1}}{z^{-1}\ e^x+1} + \int_{\beta\mu}^{\infty} dx\ \frac{x^{n-1}}{z^{-1}\ e^x+1}$$

--- 
### [n27 · page-08]

(8) [circled page number, top right]

$$\frac{x^{n-1}}{z^{-1}\,e^{x}+1} \;=\; x^{n-1}\left(1-\frac{1}{1+z\,e^{-x}}\right)$$

$$=\; x^{n-1}\left(\frac{(1+z\,e^{-x})-1}{1+z\,e^{-x}}\right)$$

$$=\; x^{n-1}\,\frac{z\,e^{-x}}{1+z\,e^{-x}} \;=\; \frac{x^{n-1}}{z^{-1}e^{x}\left(1+z\,e^{-x}\right)}$$

$$=\; \frac{x^{n-1}}{z^{-1}e^{x}+1}$$

[horizontal dividing line]

$$\Gamma(n)\; f_{n}(z) \;=\; \int_{0}^{\beta\mu} dx\; x^{n-1} \;\; + \int_{0}^{\beta\mu} dx\; \frac{x^{n-1}}{1+z\,e^{-x}} \;\; + \int_{\beta\mu}^{\infty} dx\; \frac{x^{n-1}}{z^{-1}e^{x}+1}$$

$$=\;\; \frac{1}{n}\; x^{n}\Big]_{0}^{\beta\mu} \;-\; \int_{0}^{\beta\mu} dx\;\; \frac{x^{n-1}}{1+z\,e^{-x}} \;\;+\; \int dx\; \frac{x^{n-1}}{z^{-1}e^{x}+1}$$

But  $\;\frac{1}{n}\,x^{n}\Big]_{0}^{\beta\mu} = \frac{1}{n}\left(\beta\mu\right)^{n}$  but  $z = e^{\beta\mu}$

$$\frac{1}{n}\left(\beta\mu\right)^{n} = \frac{1}{n}\left(\ln z\right)^{n} \qquad\qquad \ln z = \beta\mu$$

Introduce  $\;n_{1} = \beta\mu - x \qquad d\,n_{1} = -d\,x$

$$x = \beta\mu - n_{1}$$

$$\int_{0}^{\beta\mu} dx\; \frac{x^{n-1}}{1+z\,e^{-x}} \;=\; -\int_{0}^{\beta\mu} dn_{1}\; \frac{\left(\beta\mu - n_{1}\right)^{n-1}}{1+z\,e^{-(\beta\mu - n_{1})}} \;=\; \int_{0}^{\beta\mu} dn_{1}\; \frac{\left(\beta\mu - n_{1}\right)^{n-1}}{1+e^{n_{1}}}$$

$$\int_{\beta\mu}^{\infty} dx\; \frac{x^{n-1}}{z^{-1}e^{x}+1} \;=\; \int_{0}^{\infty} d\eta_{2}\; \frac{\left(\beta\mu + n_{2}\right)^{n-1}}{1+e^{\,n_{2}}}$$

$$n_{2} = -\beta\mu + x \qquad d\,n_{2} = d\,x \qquad x = n_{2} + \beta\mu$$

If $x$ starts at $\beta\mu$, then $n_{2}$ starts from zero  [underlined]

--- 
### [n27 · page-09]

# Nota 27 — The Heat Capacity of Metals

**Page 9** [page number circled in top right corner: ⑨]

We use the approximations :

$$\beta \mu \gg 1 \quad \text{allows us to change the}$$

integration limit $\beta\mu \to \infty$

Then we can add both integrals

$$P(n)\; f_n(z) = \frac{(kn_{_B}z)^n}{n} + \int_0^\infty d\eta \; \frac{\left[(\beta\mu+\eta)^{n} - (\beta\mu-\eta)^{n}\right]}{1+e^{\eta}}$$

Expanding

$$(\beta\mu+\eta)^{n-1} - (\beta\mu-\eta)^{n-1} = (\beta\mu)^{n-1}\left[\left(1+\frac{\eta}{\beta\mu}\right)^{n-1} - \left(1-\frac{\eta}{\beta\mu}\right)^{n-1}\right]$$

$$= (\beta\mu)^{n-1}\;\left[\;1+(n{-}1)\,\frac{\eta}{\beta\mu}+\cdots \;-\;1+(n{-}1)\,\frac{\eta}{\beta\mu}+\cdots\;\right]$$

$$= 2\,(n{-}1)\;\beta\mu^{n-2}$$

$$= (\beta\mu)^{n-1}\;\left[\;2(n{-}1)\,\frac{\eta}{\beta\mu}\;\;+\cdots\;\right]$$

$$= \underline{2\;(n{+}1)}\;\eta\;(\beta\mu)^{n-2}\;+\cdots$$

$$P(n)\; f_n(z) = \frac{(kn_{_B}z)^n}{n} \;+\; 2\,(n{-}1)\,(kn_{_B}z)^{n-2} \int_0^\infty d\eta\; \frac{\eta}{e^{\eta}+1}$$

The integral

$$\int_0^\infty d\eta\; \frac{\eta}{e^{\eta}+1} \;=\; \int_0^\infty d\eta\; \frac{\eta\, e^{-\eta}}{1+e^{-\eta}} \;=\; \int d\eta\; \eta \sum_{m=1}^{\infty} e^{-\eta m}\, (-1)^{m+1}$$

$$\frac{x}{1+x} \;\Rightarrow\; \frac{x}{\underline{-x}}{}^{-x^2}\,\frac{1+x}{x{-}x^2{+}x^3{-}x^4}\;\cdots$$

$$\int_0^\infty d\eta\; \frac{\eta}{e^{\eta}+1} \;=\; \sum_{m=1}^{\infty} (-1)^{m+1}\; \int d\eta\; \eta\, e^{-\eta\, m}$$

--- 
### [n27 · page-10]

# Nota 27 — The Heat Capacity of Metals

*(Page 10 of 13. Page number "10" circled in top right corner. All content handwritten in blue ink.)*

## changing variables

$$U = m\, \mathcal{H} \qquad dU = m\, d\mathcal{H} \qquad \mathcal{H} = \frac{U}{m}$$

$$\int_0^\infty d\mathcal{H}\, \frac{\mathcal{H}}{e^{\mathcal{H}}+1} \;=\; \sum_{m=1}^{\infty} \frac{(-1)^{m+1}}{m^2} \underbrace{\int_0^\infty dU\; U\, e^{-U}}_{1}$$

$$\int_0^\infty d\mathcal{H}\, \frac{\mathcal{H}}{e^{\mathcal{H}}+1} \;=\; \sum_{m=1}^{\infty} \frac{(-1)^{m+1}}{m^2} \;=\; 1 - \frac{1}{2^2} + \frac{1}{3^2} - \frac{1}{4^2} + \cdots$$

$$= \left(1 + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \cdots\right) - 2\left(\frac{1}{2^2} + \frac{1}{4^2} + \frac{1}{6^2} + \cdots\right)$$

$$= \left(1 - \frac{2}{2^2}\right)\left(1 + \frac{1}{2^2} + \frac{1}{3^2} + \cdots\right)$$

Proof: $\; 1\left({}^{1+\frac{1}{2^2}\frac{1}{3^2}\frac{1}{4^2}+\cdots}\right) - \frac{2}{2^2}\left(\quad\right)$

$= \left(\quad\right) - 2\left(\;\frac{1}{2^2}\;\frac{1}{4^2} + \frac{1}{6^2} + \cdots\right)$

$$\left(1 + \frac{1}{2^2} + \frac{1}{3^2} + \cdots\right) = \sum_{m=1}^{\infty} \frac{1}{m^2} = \zeta(2) = \frac{\Pi^2}{6}$$

*(Note: the zeta function is written with a curly script "ζ" that resembles "℘"; the $\Pi$ appears as a "B"-like symbol overstruck with a bar.)*

$$\int d\mathcal{H}\, \mathcal{H}\, \frac{1}{e^{\mathcal{H}}+1} \;=\; \frac{1}{2}\, \frac{\Pi^2}{6}$$

$$P_{(n)} \; f_m^{(2)} = \frac{(\ln z)^n}{n} + 2\,(n\!-\!1)\,(\ln z)^{n-2} \quad \frac{1}{2}\;\frac{\Pi^2}{6}$$

$$= \frac{1}{n}\,\left\{ (\ln z)^n + n\,(n\!-\!1)\,(\ln z)^{n-2}\;\frac{\Pi^2}{6} \right\}$$

$$f_m^{(n)} = \frac{(\ln z)^n}{n\;\Gamma_{(n)}}\,\left\{\; 1 \;+\; n\,(n\!-\!1)\,\frac{\Pi^2}{6}\,\frac{1}{(\ln z)^2} \;+\cdots \right\}$$

--- 
### [n27 · page-11]

[Top right corner: handwritten "(11)" circled in blue]

$$f_n(z) = \frac{(\ln z)^n}{\Gamma(n+1)} \left( 1 + \frac{\pi^2}{6} \frac{n(n-1)}{(\ln z)^2} + \cdots \right)$$

Thus, we have that in the Low Temperature limit $\beta\mu \gg 1 \Rightarrow \mu \gg k T$

( when $\epsilon = \mu$ we have $\epsilon = \epsilon_F$ ; so for $T \ll T_F$ )

[Boxed equation:]
$$\frac{N}{V} = g_s \ \frac{1}{\lambda^3} \ f_{3/2}(z)$$

$$\frac{N}{V} = g_s \ \frac{1}{\lambda^3} \ \frac{(\ln z)^{3/2}}{\Gamma\left(\frac{3}{2}+1\right)} \left( 1 + \frac{\pi^2}{6} \ \frac{\frac{3}{2}\left(\frac{3}{2}-1\right)}{(\ln z)^2} + \cdots \right)$$

$$z = e^{\mu/kT} \qquad \ln z = \frac{\mu}{kT} \qquad \Gamma\left(\frac{5}{2}\right) = \frac{3}{4}\sqrt{\pi}$$

$$\frac{N}{V} = \frac{g_s}{6\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} \left(\frac{\mu}{kT}\right)^{3/2} \frac{4}{3\sqrt{\pi}} \left( 1 + \frac{\pi^2}{6} \ \frac{3}{4} \ \frac{(kT)^2}{(\mu)^2} + \cdots \right.$$

[Double-boxed equation:]
$$\frac{N}{V} = \frac{g_s}{6\pi^2} \ \frac{(2m\mu)^{3/2}}{\hbar^3} \qquad \left( 1 + \frac{\pi^2}{8} \ \left(\frac{kT}{\mu}\right)^2 + \cdots \right)$$

For $\lambda = \left(\frac{2\pi \ \hbar^2}{m \ kT}\right)^{1/2}$

$$\lambda^3 = \left(\frac{2\pi \ \hbar^2}{m k T}\right)^{3/2} \qquad \frac{1}{\lambda^3} = \left(\frac{m \ kT}{2\pi \ \hbar^2}\right)^{3/2}$$

--- 
### [n27 · page-12]

*(blue ink, entire page handwritten)* Page number circled at top right: ⑫

Similarly, the energy, corrected for a better description at low temperatures is:

$$\frac{\mathcal{U}}{V} = g_s \, \frac{(2m)^{3/2}}{4\pi^2 \, \hbar^3} \int_0^{\infty} d\varepsilon \, \frac{\varepsilon^{3/2}}{z^{-1} e^{\beta \varepsilon} + 1}$$

introducing $\lambda = \sqrt{\dfrac{2\pi \, \hbar^2}{m \, kT}}$

$$\lambda^3 = \left( \frac{2\pi \, \hbar^2}{m \, kT} \right)^{3/2} \quad \Rightarrow \quad \frac{1}{\lambda^3} = \left( \frac{m \, kT}{2\pi \, \hbar^2} \right)^{3/2}$$

$$\frac{\mathcal{U}}{V} = \frac{3}{2} \, \frac{g_s (kT)}{\lambda^3} \, f_{5/2}(z)$$

Substituting $f_{5/2}(z)$

$$\frac{\mathcal{U}}{V} = g_s \, \frac{1}{10\,\pi^2 \, \hbar^3} (2m)^{3/2} \, \mu^{5/2} \left( 1 + \frac{5\pi^2}{8} \left( \frac{kT}{\mu} \right)^2 + \cdots \right)$$

But actually what we want is

$$\frac{\mathcal{U}}{N} = \frac{\dfrac{\mathcal{U}}{V}}{\dfrac{N}{V}}$$

*(boxed, double underlined)*

$$\boxed{\frac{\mathcal{U}}{N} = \frac{3}{5} \, \varepsilon_F \left( 1 + \frac{5\pi^2}{12} \left( \frac{kT}{\varepsilon_F} \right)^2 + \cdots \right)}$$

$$C_V = \left( \frac{\partial U}{\partial T} \right)_{N,V} = N k \, \frac{\pi^2}{2} \, \frac{T}{T_F}$$

where

*(boxed)* $\boxed{T_F = \dfrac{\varepsilon_F}{k}}$

--- 
### [n27 · page-13]

Previously we had found that

$$U = \int_0^{\varepsilon_F} d\varepsilon \ \varepsilon \, g(\varepsilon) = \frac{3}{5} N \varepsilon_F$$

Similarly

$$PV = \frac{2}{5} N \varepsilon_F$$

The equation of state of a __degenerate__ __Fermi gas__

When the corrections are made (which are valid for low temperature cases) we obtain

$$U = \frac{3}{5} N \varepsilon_F + \varepsilon_F \, \frac{\pi^2}{4} \left(\frac{kT}{\varepsilon_F}\right)^2 + \cdots$$
