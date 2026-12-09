# Transcripción VLM — Nota 27 — The Heat Capacity of Metals (Lote 2)
**Origen:** PDF (13 páginas) · MD5: 50f7791ce2c64d046514a86fb4aa164a · Modelo: z-ai vision (CLI) · Transcripción fiel con LaTeX

--- 
### [n27 · page-01]

(27)

# Heat Capacity of Metals

In the statistical mechanics explanation of the heat capacity for metals there are two contributions which one must take into account:

- Contribution of free conduction electrons - Fermions at low temperature
- Contributions from the lattice vibrations (Phonons).

The treatment of free conduction electrons is made by considering an ideal Fermi gas at low temperature. This was done by using the relations:

$$c_V = \left(\frac{\partial \mathcal{E}}{\partial T}\right)_{N,V} = \int d\mathcal{E} \ \mathcal{E} \, g(\mathcal{E}) \, \frac{d}{dT}\left(\frac{1}{e^{\beta(\mathcal{E}-\mathcal{E}_F)}+1}\right)$$

An approximation introduced was to expand the function $\mathcal{E} g(\mathcal{E})$ in a Taylor expansion about $\mathcal{E}_F$.

Since $g(\mathcal{E})$ is proportional to $\mathcal{E}^{1/2}$

$$g(\mathcal{E}) = \frac{m^{3/2}\sqrt{2}}{\pi^2 \ \hbar^3} \ \mathcal{E}^{1/2}$$

we have  $f(\mathcal{E}) = \mathcal{E} \, g(\mathcal{E}) = A \ \mathcal{E}^{3/2}$

--- 
### [n27 · page-02]

②

$$f(\varepsilon) = f(\varepsilon_F) + \frac{f'(\varepsilon_F)}{1!}(\varepsilon - \varepsilon_F) + \frac{f''(\varepsilon_F)}{2!}(\varepsilon - \varepsilon_F)^2 + \ldots$$

$$f(\varepsilon) = \ \varepsilon_F\, g(\varepsilon_F) + \left. \frac{d}{d\varepsilon} A\ \varepsilon^{3/2} \right|_{\varepsilon = \varepsilon_F} (\varepsilon - \varepsilon_F) + \ldots$$

$$= \varepsilon_F\, g(\varepsilon_F) \ + \ A\, \frac{3}{2}\ \varepsilon^{1/2} \Big|_{\varepsilon = \varepsilon_F} (\varepsilon - \varepsilon_F) + \ldots$$

$$\varepsilon\, g(\varepsilon) = \ \varepsilon_F A\ \varepsilon_F^{1/2} \ +\ \frac{3A}{2}\varepsilon_F^{1/2}\ (\varepsilon - \varepsilon_F) + \ldots$$

$$C_V = \int_0^\infty d\varepsilon \ \Big[ \ \varepsilon_F\, g(\varepsilon_F) + \frac{3}{2}\, g(\varepsilon_F)(\varepsilon - \varepsilon_F) \Big]$$

$$\frac{d}{dT}\ \Big[ \frac{1}{e^{\beta(\varepsilon - \varepsilon_F)} + 1} \ \Big]$$

Let $x = \beta\ (\varepsilon - \varepsilon_F)$    $dx = \beta\ d\,(\varepsilon - \varepsilon_F) = \beta\, d\varepsilon$

$d\varepsilon = \frac{dx}{\beta}$    $\beta(\varepsilon - \varepsilon_F) = x \ \Leftrightarrow\ (\varepsilon - \varepsilon_F) = \frac{x}{\beta}$

$$C_V = \int \frac{dx}{\beta}\ \Big[ \ \varepsilon_F\, g(\varepsilon_F) + \frac{3}{2}\, g(\varepsilon_F)\ \frac{x}{\beta} \ \Big]\ \frac{a}{T^2}\ \frac{1}{4}\ \frac{1}{\cosh\ (\frac{a}{2}\ \frac{1}{T})}$$

$$a = \frac{\varepsilon - \varepsilon_F}{k} \qquad x = \frac{\varepsilon - \varepsilon_F}{k\, T} \qquad x\, T = a$$

$$C_V = \int \frac{dx}{1/k\, T}\ \Big[ \ \varepsilon_F\, g(\varepsilon_F) + \frac{3}{2}\, g(\varepsilon_F)\ \frac{x}{1/k\, T} \ \Big]\ \frac{xT}{T^2}\ \frac{1}{4}\ \frac{1}{\cosh\ (\frac{xT}{2}\ \frac{1}{T})}$$

$$C_V = \int dx\ (kT)\ \Big[ \ \varepsilon_F\, g(\varepsilon_F) + \frac{3}{2}\, g(\varepsilon_F)\ x\ kT \ \Big]\ \frac{x}{T}\ \frac{1}{4}\ \frac{1}{\cosh^2 (\frac{x}{2})}$$

--- 
### [n27 · page-03]

$$C_v = \int dx \; k T \left( \varepsilon_F \, g(\varepsilon_F) + \tfrac{3}{2} \, g(\varepsilon_F) \right) \times kT \times \tfrac{1}{4} \; \frac{1}{\cosh^2\left(\frac{x}{2}\right)}$$

$$\approx \frac{3}{2} \; g(\varepsilon_F) \; T \int dx \; \frac{x^2}{4 \cosh^2\left(\frac{x}{2}\right)}$$

$$\boxed{C_v \approx g(\varepsilon_F) \, T}$$

At low temperatures the contribution to the heat capacity of a metal is due to the electrons (Fermions) which satisfy a Fermi-Dirac distribution. A way to explain this linearity is:

only electrons which have a distance equal to $kT$ of the Fermi energy $E_F$ contribute

The number of particles is given by the Fermi density of status times the energy range

$$n = g(\varepsilon_F) \; kT$$

The total energy is the product of the energy

$\varepsilon = kT$ [tachado: aprox] times the number of particles in the proximity of $\varepsilon_F$

$$\varepsilon \cdot n = (kT) \, g(\varepsilon_F) \, (kT) = g(\varepsilon_F) \, (kT)^2$$

$$C_v = \frac{\partial(\varepsilon \cdot n)}{\partial T} = 2 k_B^2 \, g(\varepsilon_F) \, T$$

--- 
### [n27 · page-04]

[encabezado en círculo: (9)]

Lattice vibration contributions

The lattice vibrations and their contribution to the specific heat of metals can be treated using the following approximations

- The Einstein model

It assumes that all atoms in a solid vibrate at a single frequency. The partition function for a harmonic oscillator with energy levels

$$\epsilon_n = \left(n+\tfrac{1}{2}\right)\hbar\omega$$

$$\text{i's} \quad \phi(T) = e^{-\beta\frac{\hbar}{2}\omega}\ \frac{1}{1-\bar{e}^{-\beta\,\hbar\omega}}$$

[nota: la "e" del denominador aparece tachada/subrayada como $\bar{e}$] This is in 1 dimention. The partition function for N particles in 3-dimensions is

$$Q = \left[\left(q(T)\right)^3\right]^N$$

$$Q = \left(\frac{e^{-\beta\frac{\hbar}{2}\omega}}{1-\bar{e}^{-\beta\,\hbar\omega}}\right)^{3N}$$

[nota: la "e" del denominador aparece tachada/subrayada como $\bar{e}$]

The energy is $U = -\left(\dfrac{\partial \ln Q}{\partial \beta}\right)_{N,V}$

--- 
### [n27 · page-05]

$$U = \frac{3N\,\hbar\omega}{2} + \frac{3N\,\hbar\omega\, e^{-\beta\,\hbar\omega}}{1 - e^{-\beta\,\hbar\omega}}$$

$$C_V = \left(\frac{\partial U}{\partial T}\right)_{N,V} = \frac{1}{kT^2}\left(\frac{\partial U}{\partial \beta}\right)_{N,V}$$

[tachado: $z = \frac{\hbar\omega}{kT^2}$]

$$C_V = 3R\left(\frac{\hbar\omega}{kT}\right)^2 \left\{ \frac{\left(e^{-\hbar\omega/2kT}\right)}{\left(1 - e^{-\hbar\omega/2kT}\right)^2} \right.$$ — actually as written: $\left\{ \frac{e^{-\hbar\omega/2T}}{\left(1 - e^{-\hbar\omega/2T}\right)^2} \right\}$

[dibujo: gráfica de $C_V$ vs $T$, eje y marcado $3R$]

high $T$ -> $C_V \Rightarrow 3R$

[tachado: palabra ilegible] egion

low $T$

$T$

The Debye Model

The Debye model assumes that **phonons** vibrate with frequencies up to a maximum one that appears due to the fact that the vibrations are limited by the finite distance when the lattice particles can approach each other. The highest frequency is $\omega_D$.

--- 
### [n27 · page-06]

[margen superior derecho: (6) en círculo]

The energy in the Debye model was the integral over all allowed frequencies. The energy is

$$U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{N,V}$$

$$\ln Q_{(v,T)} = -\int_0^{\omega_D} g(\omega)\, \ln\left(1 - e^{-\beta \hbar \omega}\right)$$

$$U = \frac{3V\,\hbar}{2\pi^2 c_s^3}\, \int_0^{\omega_D} d\omega\, \frac{\omega^3}{e^{\beta \hbar \omega} - 1}$$

$$C_V = \left(\frac{\partial U}{\partial T}\right)_V \cong \frac{2\pi^2\, V\, k_B^4}{5\, \hbar^3 c_s^3}\, T^3 \qquad \text{when } T \ll T_D$$

At high T the heat capacity of the crystal attains the value

$$C_V \approx 3R \qquad \text{( Dulong - Petit )}$$

---

In conclusion

$$C_V = \gamma\, T + \alpha\, T^3 \qquad \text{at } T \ll T_D$$

$\gamma$ -> electron contribution
$\alpha$ -> phonon contribution

[margen bajo $\gamma$ y $\alpha$: flechas y anotaciones apuntando a "electron contribution" y "phonon contribution"]

--- 
### [n27 · page-07]

A more accurate evaluation of the integrals

$$\frac{N}{V} = \frac{g_s}{4\pi^2} \left(\frac{2\,m}{\hbar^2}\right)^{3/2} \int\limits_0^{\infty} d\,\varepsilon\ \frac{\varepsilon^{1/2}}{e^{\beta(\varepsilon-\mu)} + 1}$$

$$\frac{U}{V} = \frac{g_s}{4\pi^2} \left(\frac{2\,m}{\hbar^2}\right)^{3/2} \int\limits_0^{\infty} d\,\varepsilon\ \frac{\varepsilon^{3/2}}{e^{\beta(\varepsilon-\mu)} + 1}$$

Letting $e^{\beta(\varepsilon-\mu)} = e^{-\beta\mu}\,e^{\beta\mu} = z^{-1}\,e^{\beta\mu}$

$z = e^{\beta\mu}$

$\lambda = \sqrt{\frac{2\pi\,\hbar^2}{m\,kT}}$

$$\frac{N}{V} = g_s\ \frac{1}{\lambda^3} \int\limits_0^{\infty} d\,\varepsilon\ \frac{\varepsilon^{1/2}}{\left(z^{-1}\,e^{\beta\varepsilon} + 1\right)} \equiv \boxed{g_s\ \frac{1}{\lambda^3}\ f_{3/2}(z)}$$

$$\frac{U}{V} = \frac{g_s}{4\pi^2} \left(\frac{2\,m}{\hbar^2}\right)^{3/2} \int d\,\varepsilon\ \frac{\varepsilon^{3/2}}{z^{-1}\,e^{\beta\varepsilon} + 1} \equiv \boxed{g_s\ \frac{1}{\lambda^3}\ \frac{3}{2}\,kT\ f_{5/2}(z)}$$

A general definition of the integral is

$$f_n(z) = \frac{1}{\Gamma(n)} \int\limits_0^{\infty} dx\ \frac{x^{n-1}}{z^{-1}\,e^x + 1}$$

$x = \beta\,\varepsilon$  $\beta = 1/kT$

Expansion of $f_n(z)$

Consider

$$\Gamma(n)\,f_n(z) = \int\limits_0^{\beta\mu} dx\ \frac{x^{n-1}}{z^{-1}\,e^x + 1} + \int\limits_{\beta\mu}^{\infty} dx\ \frac{x^{n-1}}{z^{-1}\,e^x + 1}$$

--- 
### [n27 · page-08]

(8)

$$\frac{x^{n-1}}{2^{-1}e^{x}+1} = x^{n-1}\left(1 - \frac{1}{1+2e^{-x}}\right)$$

$$= x^{n-1}\left(\frac{(1+2e^{-x}) - 1}{1+2e^{-x}}\right)$$

$$= x^{n-1}\frac{2e^{-x}}{1+2e^{-x}} = \frac{x^{n-1}}{2^{-1}e^{x}\left(1+2e^{-x}\right)}$$

$$= \frac{x^{n-1}}{2^{-1}e^{x}+1}$$

---

$\Gamma(n)\;\int_m^{3\mu} dx \; x^{n-1} \;\rightarrow \int_0^{3\mu} dx \; \frac{x^{n-1}}{1+2e^{-x}} \;+\int_{3\mu}^{\infty} dx\; \frac{x^{n-1}}{2^{-1}e^{x}+1}$

$$= \left.\frac{1}{n}\, x^{n}\right]_0^{3\mu} - \int_0^{3\mu} dx\;\frac{x^{n-1}}{1+2e^{-x}} \;+\int dx\;\frac{x^{n-1}}{2^{-1}e^{x}+1}$$

But $\left.\frac{1}{n}x^{n}\right]_0^{3\mu} = \frac{1}{n}(3\mu)^{n}$   but $z = e^{\beta\mu}$

$\ln z = \beta\mu$

$$\frac{1}{n}(3\mu)^{n} = \frac{1}{n}(\ln z)^{n}$$

Introduce $n_1 = \beta\mu - x$   $dn_1 = -dx$

$x = \beta\mu - n_1$

$$\int_0^{3\mu} dx\;\frac{x^{n-1}}{1+2e^{-x}} = -\int_0^{3\mu} dn_1\;\frac{(\beta\mu - n_1)^{n-1}}{1+2e^{-(\beta\mu-n_1)}} = \int_0^{3\mu}\frac{dn_1\;(\beta\mu - n_1)^{n-1}}{1+e^{n_1}}$$

$$\int_{\beta\mu}^{\infty} dx\;\frac{x^{n-1}}{2^{-1}e^{x}+1} = \int_0^{\infty} dn_2\;\frac{(\beta\mu + n_2)^{n-1}}{1+e^{n_2}}$$

$n_2 = -\beta\mu + x$   $dn_2 = dx$   $x = n_2 + \beta\mu$

If x starts at $\beta\mu$, then $n_2$ starts from zero

--- 
### [n27 · page-09]

(margen: circled ⑨)

We use the approximation:

$\beta\mu \gg 1$ allows us to change the integration limit $\beta\mu \to \infty$

Then we can add both integrals

$$P(n) \; f_n(z) = \frac{(ln\,z)^n}{n} + \int_0^{\infty} d\eta\; \frac{\left[(\beta\mu+\eta)^2 - (\beta\mu-\eta)^2\right]}{1+e^{\eta}}$$

Expanding

$$(\beta\mu+\eta)^{n-1} - (\beta\mu-\eta)^{n-1} = (\beta\mu)^{n-1}\left[(1+\frac{\eta}{\beta\mu})^{n-1} - (1-\frac{\eta}{\beta\mu})^{n-1}\right]$$

$$= (\beta\mu)^{n-1}\left[1+(n-1)\frac{\eta}{\beta\mu}+\cdots \;-\; 1+(n-1)\frac{\eta}{\beta\mu}+\cdots\right]$$

[tachado: $= 2(n-1)\beta\mu^{n-2}$]

$$= (\beta\mu)^{n-1}\left[2(n-1)\frac{\eta}{\beta\mu} \;+\cdots\right]$$

[en rojo subrayado debajo] $$= 2\,(n+1)\,\eta\,(\beta\mu)^{n-2} + \cdots$$

$$P(n)\; f_n(z) = \frac{(ln\,z)^n}{n} + 2\,(n-1)\,(ln\,z)^{n-2}\int_0^{\infty} d\eta\; \frac{\eta}{e^{\eta}+1}$$

The integral

$$\int_0^{\infty} d\eta\; \frac{\eta}{e^{\eta}+1} \;=\; \int_0^{\infty} d\eta\; \frac{\eta\, e^{-\eta}}{1+e^{-\eta}} \;=\; \int d\eta\; \eta \sum_{m=1}^{\infty} e^{-\eta m}\,(-1)^{m+1}$$

$$\frac{x}{1+x} \;\Rightarrow\; \frac{x}{-1}\,^{-x}\frac{1+x}{\;\;}\;\; x-x^2+x^3-x^4 \;\cdots$$

$$\int_0^{\infty} d\eta\; \frac{\eta}{e^{\eta}+1} \;=\; \sum_{m=1}^{\infty} (-1)^{m+1}\; \int d\eta\; \eta\, e^{-\eta\,m}$$

--- 
### [n27 · page-10]

(10)

changing variables

$u = m\,x \qquad du = m\,dx \qquad x = \frac{u}{m}$

$$\int_0^\infty dx\; \frac{x}{e^x+1} = \sum_{m=1}^\infty \frac{(-1)^{m+1}}{m^2} \int_0^\infty du\; u\, e^{-u}$$
[llave bajo la integral] 1

$$\int_0^\infty dx\; \frac{x}{e^x+1} = \sum_{m=1}^\infty \frac{(-1)^{m+1}}{m^2} = 1 - \frac{1}{2^2} + \frac{1}{3^2} - \frac{1}{4^2} + \cdots$$

$$= \left(1 + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \cdots\right) - 2\left(\frac{1}{2^2} + \frac{1}{4^2} + \frac{1}{6^2} + \cdots\right)$$

$$= \left(1 - \frac{2}{2^2}\right)\left(1 + \frac{1}{2^2} + \frac{1}{3^2} + \cdots\right)$$

Proof  [en color]  $1\left(1+\frac{1}{2^2}\frac{1}{3^2}\cdots\right) - \frac{2}{2^2}\left(\phantom{a}\right)$

$$= \left(\phantom{a}\right) - 2\left(\frac{1}{2^2}\ \frac{1}{4^2} + \frac{1}{6^2} + \cdots\right)$$

$$\left(1 + \frac{1}{2^2} + \frac{1}{3^2} + \cdots\right) = \sum_{m=1}^\infty \frac{1}{m^2} = \wp(2) = \frac{\pi^2}{6}$$

$$\int dx\, x\, \frac{1}{e^x+1} = \frac{1}{2}\ \frac{\pi^2}{6}$$

$$P(n)\quad f_n(2) = \frac{(\ln z)^n}{n} + 2\,(n-1)\,(\ln z)^{n-2}\ \ \frac{1}{2}\ \frac{\pi^2}{6}$$

$$= \frac{1}{n}\left\{(\ln z)^n + n\,(n-1)\,(\ln z)^{n-2}\ \frac{\pi^2}{6}\right\}$$

$$f_n^{(x)} = \frac{(\ln z)^n}{n\ \Gamma(n)}\left\{1 + n\,(n-1)\ \frac{\pi^2}{6}\, \frac{1}{(\ln z)^2} + \cdots\right\}$$

--- 
### [n27 · page-11]

[margen superior derecho, encerrado en círculo: M]

$$f_n(z) = \frac{(\ln z)^n}{\Gamma(n+1)} \left( 1 + \frac{\pi^2}{6} \frac{n(n-1)}{(\ln z)^2} + \cdots \right)$$

Thus, we have that in the Low Temperature
Limit $\beta \mu \gg 1 \Rightarrow \mu \gg k T$
(when $\epsilon = \mu$ we have $\epsilon = \epsilon_F$ ; so for $T \ll T_F$)

$$\boxed{\frac{N}{V} = g_s \, \frac{1}{\lambda^3} \, f_{3/2}(z)}$$

$$\frac{N}{V} = g_s \, \frac{1}{\lambda^3} \, \frac{(\ln z)^{3/2}}{\Gamma\left(\frac{3}{2}+1\right)} \left( 1 + \frac{\pi^2}{6} \frac{\frac{3}{2}\left(\frac{3}{2}-1\right)}{(\ln z)^2} + \cdots \right)$$

$$z = e^{\mu/kT} \qquad \ln z = \frac{\mu}{kT} \qquad \Gamma\left(\frac{5}{2}\right) = \frac{3}{4}\sqrt{\pi}$$

$$\frac{N}{V} = \frac{g_s}{6\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} \left(\frac{\mu}{kT}\right)^{3/2} \frac{4}{3\sqrt{\pi}} \left( 1 + \frac{\pi^2}{6} \, \frac{3}{4} \frac{(kT)^2}{(\mu)^2} + \cdots \right)$$

$$\boxed{\frac{N}{V} = \frac{g_s}{6\pi^2} \, \frac{(2m\mu)^{3/2}}{\hbar^3} \left( 1 + \frac{\pi^2}{8} \left(\frac{kT}{\mu}\right)^2 + \cdots \right)}$$

For $\lambda = \left( \frac{2\pi \, \hbar^2}{m \, kT} \right)^{1/2}$

$$\lambda^3 = \left( \frac{2\pi \, \hbar^2}{mkT} \right)^{3/2} \qquad \frac{1}{\lambda^3} = \left( \frac{m \, kT}{2\pi \, \hbar^2} \right)^{3/2}$$

--- 
### [n27 · page-12]

[encabezado: ⑫]

Similarly, the energy, co rrected for a
better discription at low temperatures is:

$$\frac{\Theta}{V} = \frac{g_s}{4\pi^2}\frac{(2m)^{3/2}}{\hbar^3}\int_0^\infty d\epsilon \, \frac{\epsilon^{3/2}}{z^{-1}e^{\epsilon/kT}+1}$$

introducing $\lambda = \sqrt{\frac{2\pi\hbar^2}{m\,kT}}$

$$\lambda^3 = \left(\frac{2\pi\hbar^2}{m\,kT}\right)^{3/2} \Rightarrow \frac{1}{\lambda^3} = \left(\frac{m\,kT}{2\pi\hbar^2}\right)^{3/2}$$

$$\frac{\Theta}{V} = \frac{3}{2}\frac{g_s(kT)}{\lambda^3}\, f_{5/2}(z)$$

Substituting $f_{5/2}(z)$

$$\frac{\Theta}{V} = g_s\, \frac{1}{10\pi^2\hbar^3}(2m)^{3/2}\,\mu^{5/2}\left(1+\frac{5\pi^2}{8}\left(\frac{kT}{\mu}\right)^2+\cdots\right)$$

But actually what we want is

$$\frac{\Theta}{N} = \frac{\dfrac{\Theta}{V}}{\dfrac{N}{V}}$$

$$\boxed{\frac{\Theta}{N} = \frac{3}{5}\,\epsilon_F\left(1+\frac{5\pi^2}{12}\left(\frac{kT}{\epsilon_F}\right)^2+\cdots\right)}$$

$$C_v = \left(\frac{\partial U}{\partial T}\right)_{N,V} = N k\, \frac{\pi^2}{2}\,\frac{T}{T_F}$$

where

$$\boxed{T_F = \frac{\epsilon_F}{k}}$$

--- 
### [n27 · page-13]

Previously we had found that

$$U = \int_0^{\varepsilon_F} d\varepsilon \; \varepsilon\, g(\varepsilon) = \frac{3}{5} N \varepsilon_F$$

Similarly

$$PV = \frac{2}{5} N \varepsilon_F$$

The equation of state of a <u>deguerato</u>

<u>Fermi gas</u>

When the corrections are made (which are valid for low temperature cases) we obtain

$$U = \frac{3}{5} N \varepsilon_F + \varepsilon_F \frac{\pi^2}{4} \left( \frac{k T}{\varepsilon_F} \right)^2 + \cdots$$

[espacio en blanco]

--- 
