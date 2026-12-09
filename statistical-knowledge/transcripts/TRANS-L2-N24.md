# Transcripción VLM — Nota 24 — The Debye Model for Crystals (Lote 2)
**Origen:** PDF escaneado · 5 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n24 · page-01]

**Nota 24 — The Debye Model for Crystals**

(handwritten page in blue ink; circled "(24)" at top left, circled "①" at top right; title underlined)

In the same way that quantum mechanics turns the electromagnetic waves into discrete entities with a given energy, namely, photons, and so we can describe black body radiation using Bose-Einstein statistics applied to those photons, we can also describe the the sound waves in a solid by introducing discrete entities with a given energy: these are the phonons

$$E = \hbar\,\omega = \hbar\, k\, c_s$$

where $c_s$ is the velocity of sound. For photons we had $E = \hbar\,\omega = \hbar\, k\, c$
where $c$ is the speed of light

The density of states for <u>phonons</u> is the same as that of <u>photons</u> with two exceptions

- We replace $c$ for $c_s$ the speed of sound
- Phonons have three polarization states
  Photons have two

There are two transverse polarizations (perpendicular to the direction of motion) and another

--- 
### [n24 · page-02]

(2)

one in the direction of motion

$$g(\omega)\,d\omega = \frac{V\,\omega^2}{\pi^2 c_s^3}\,d\omega \qquad \text{photons}$$

$$g(\omega)\,d\omega = \frac{3}{2}\,\frac{V\,\omega^2}{\pi^2 c_s^3}\,d\omega \qquad \text{phonons}$$

while hight can have ane arbitrarly high frequency, this is not the case with sound waves

The wave length is given by

$$\lambda = 2\pi\, c_s/\omega$$

There is a minimum wavelength for phonons set by the distance between atoms. Atoms can approach each other only until the equilibrium distance is attained. They cannot get closer (at a given pressure)

The maximum allowed phonon frequency is $\omega_D$ (Debye frequency)

$$\lambda_D^3 = \frac{V}{N} \qquad \text{atomic volume}$$

$$\lambda_D = \left(\frac{V}{N}\right)^{1/3} \quad\Longrightarrow\quad \omega_D \approx \left(\frac{N}{V}\right)^{1/3} c_s$$

The number of single phonon states is

$$\int_0^{\omega_D} g(\omega)\,d\omega = \frac{V\,\omega_D^3}{2\pi^2 c_s^3}$$

--- 
### [n24 · page-03]

(3)

Since there are $N$ phonons with 3 ~~[crossed out: deg]~~ polarizations
so
$$3N = \frac{V\,\omega_D^3}{2\pi\,c_s^3}$$
$$\Rightarrow \omega_D = \left(\frac{6\pi^2 N}{V}\right)^{1/3} c_s$$

The highest temperature
$$T_D \equiv \frac{\hbar\,\omega_D}{k}$$
is defined as the Debye temperature
It is the temperature at which the highest phonon frequency $\omega_D$ starts to become excited

$T_D$ ranges from $100K$ for soft materials
$\rightarrow$ $2000K$ for hard materials such as diamond

Heat Capacity of a solid
[title underlined]

Like photons [boxed annotation: The number of photons is not counted]

Phonons [underlined] {
The number of phonons is not counted

$$Q(V,T) = 1 + e^{-\beta\hbar\omega} + e^{-2\beta\hbar\omega} + e^{-3\beta\hbar\omega} + \cdots$$
$$= \frac{1}{1 - e^{-\beta\hbar\omega}}$$

--- 
### [n24 · page-04]

$$\ln Q \; (v,T) \; = \; - \int_0^{\omega_D} g(\omega)\, \ln\left(1 - e^{-\beta \hbar \omega}\right) d\omega$$

$$U \equiv \langle E\rangle \; = \; \int_0^{\omega_D} d\omega \; \hbar\omega\, g(\omega) \; \frac{1}{\left(e^{\beta\hbar\omega} - 1\right)}$$

$$= \; \frac{3V\,\hbar}{2\pi^2 c_s^3} \int_0^{\omega_D} d\omega \; \underbrace{\frac{\omega^3}{e^{\beta\hbar\omega} - 1}}_{\text{[squiggle underbrace]}} \quad \text{[annotation, illegible: crossed-out mark with "]"}$$

$$\frac{U}{V} \; = \; \int_0^{\omega_D} \rho_D^{D}(\omega, T) \; \hbar\, d\omega$$

$$\rho_D^{D}(\omega, T) \; = \; \frac{3\,\hbar}{2\pi^2 c_s^3}\; \frac{\omega^3}{e^{\beta\hbar\omega} - 1}$$

[Diagram: a graph of $c_V$ vs $T(K)$; horizontal asymptote line labeled $3R$ at top; two S-shaped rising curves — the upper one labeled "$u_{ad}$" / "Aluminium", the lower one labeled "diamond"; $c_V$ on the vertical axis, $T(K)$ on the horizontal axis]

$$c_V = \left(\frac{dE}{dT}\right)_V \; = \; \frac{2\pi^2\, V\, k_B^4}{5\,\hbar^3\, c_s^3} \; T^3 \qquad T \ll T_D$$

$$\int_0^{T_D/T} dx \; \frac{x^3}{e^x - 1} \; = \; \int_0^{T_D/T} dx \, (x^2 + \cdots) \; = \; \frac{1}{3}\left(\frac{T_D}{T}\right)^3$$

[Page number in circle at top right: 9]

--- 
### [n24 · page-05]

[Top right corner: circled "5"]

$$C_V = \frac{V k_B^{\,4}\, T_D^{\,3}}{2\pi\, \hbar^3\, c_s^{\,3}} = 3 N k_B \qquad T \gg T_D$$

The high T behavior conforms to the
Dulong–Petit rule.

The Debye model is an extention of
the Einstein model which takes into
account all the vibrations up to

$\omega_D$ or $(\ T_D\ )$
