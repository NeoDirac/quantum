# Transcripción VLM — Nota 28 — Paramagnetism (Lote 3)
**Origen:** PDF escaneado · 5 páginas · MD5: 228731237c645540b9434444507dd777 · Archivo: `28 Paramagnetism.pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [n28 · page-01]

[circled "28" at top left], [circled "1" at top right corner]

# Paramagnetism
[underlined title]

We describe the behavior of a gas of electrons in the presance of a magneti field $\vec{B}$.
There are two effects:
[underlined]

1- The Lorentz force
$$\vec{F}_L = \vec{v} \times \vec{B}$$

2- The coupling of the electron spin with the magnetic field
$$\varepsilon_{spin} = \mu_B \, B \, m_s$$

$\mu_B$ is the Bohr magneton
$$\mu_B = \frac{|e| \, \hbar}{2mc}$$

---

The electrons can have spins $|1\rangle$ or $|1\downarrow\rangle$ (up or down spins)
The average number of $N_{\uparrow}$ is given by

$$\frac{N_{\uparrow}}{V} = \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2} \int d\,\varepsilon \; \frac{\varepsilon^{1/2}}{e^{\beta(\varepsilon + \mu_B B - \mu)} + 1}$$

$$\frac{N_{\downarrow}}{V} = \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2} \int d\,\varepsilon \; \frac{\varepsilon^{1/2}}{e^{\beta(\varepsilon - \mu_B B - \mu)} + 1}$$

--- 
### [n28 · page-02]

[circled "2" at top right]

An important physical quantity is how the energy changes with respect to the magnetic field. This is called the magnetization

$$M = \frac{\partial U}{\partial B}$$

[boxed equation]
$$M = \mu_B (N_\uparrow - N_\downarrow)$$
[end box]

In terms of the function $f_m(z)$

$$\frac{N_\uparrow}{V} = \frac{1}{\lambda^3} \, f_{3/2}\!\left(z\, e^{+\beta \mu_B B}\right)$$

$$\frac{N_\downarrow}{V} = \frac{1}{\lambda^3} \, f_{3/2}\!\left(z\, e^{-\beta \mu_B B}\right)$$

Since each spin has an energy

$$\varepsilon_{\text{spin}} = \mu_B\, B\, s_{\text{pin}} \quad \begin{cases} \varepsilon_{\uparrow} = \frac{1}{2}\,\mu_B\, B \quad s = +1 \\[2mm] \varepsilon_{\downarrow} = -\frac{1}{2}\,\mu_B\, B \quad s = -1 \end{cases}$$

and occupation numbers $N_\uparrow$ and $N_\downarrow$

$$M = \mu_B (N_\uparrow - N_\downarrow) = \frac{\mu_B\, V}{\lambda^3} \left[ f_{3/2}\!\left(z\, e^{\beta\mu_B B}\right) - f_{3/2}\!\left(z\, e^{-\beta\mu_B B}\right) \right]$$

<u>High T and low B</u> . We can approximate

$$f_{3/2}\!\left(z\, e^{\beta\mu_B B}\right) \approx z\, e^{\beta\mu_B B}$$

$$f_{3/2}\!\left(z\, e^{-\beta\mu_B B}\right) \approx z\, e^{-\beta\mu_B B}$$

--- 
### [n28 · page-03]

[circled "3" at top right]

$$M = \frac{\mu_B \, V}{\lambda^3}\left(2e^{\beta\mu_B B} - 2e^{-\beta\mu_B B}\right)$$

$$= \frac{2\,\mu_B V \, z}{\lambda^3}\,\sinh\left(\beta\mu_B B\right)$$

On the other hand

$$N = N_{\uparrow} + N_{\downarrow} \cong \frac{2Vz}{\lambda^3}\,\cosh\left(\beta\mu_B B\right)$$

$$\frac{M}{N} = \frac{2\mu_B V z}{2Vz}\;\frac{\sinh\left(\beta\mu_B B\right)}{\cosh\left(\beta\mu_B B\right)}$$

$$M = \mu_B N \,\tanh\left(\beta\mu_B B\right)$$

The magnetic susceptibility $\chi$ is

$$\chi = \frac{\partial M}{\partial B}$$

determines how the magnetization changes with the magnetic field

$$\tanh(x) = x - \frac{x^3}{3} + \frac{2x^5}{15} + \ldots$$

[crossed out: M] $\quad M \cong \mu_B N\left(\beta\mu_B B\right)$

$$\frac{\partial M}{\partial B} = \mu_B N\,\beta\mu_B = \frac{N\,\mu_B^2}{kT}$$

[boxed equation] $\chi\,(B=0) = \dfrac{N\,\mu_B^2}{k\,T}$  — Currie's Law after Pierre Currie

--- 
### [n28 · page-04]

# Low T effects [underlined title]

At low temperatures we only need to keep the lowest term in

$$f_n(z) = \frac{(\log z)^n}{\Gamma(n+1)}\left(1 + \frac{\pi^2}{6}\frac{n(n-1)}{(\ln z)^2} + \cdots\right)$$

$$\cong \frac{(\ln z)^n}{\Gamma(n+1)} = \frac{n \ln(e^{\beta u})}{\Gamma(n+1)} = \frac{(\beta u)^n}{\Gamma(n+1)}$$

[crossed out: "(β u)" before the exponent in $\frac{(\beta u)^n}{\Gamma(n+1)}$ — written above: "$n$"]

In the present case we have

$$\frac{N\uparrow}{V} = \frac{1}{\lambda^3} f_{3/2}\left(2\, e^{+\beta\mu_B B}\right) \cong \frac{1}{\lambda^3}\ \frac{2}{2}\ \beta(\mu_B B + u)^{3/2}\ \frac{1}{\Gamma(5/2)}$$

$$\frac{N\downarrow}{V} = \frac{1}{\lambda^3} f_{3/2}\left(2\, e^{-\beta\mu_B B}\right) \cong \frac{1}{\lambda^3}\ \frac{2}{2}\ \beta(u - \mu_B B)^{3/2}\ \frac{1}{\Gamma(5/2)}$$

[crossed out: "B" in $\Gamma(5/2)$ on the second line — corrected to $\Gamma(5/2)$]

We substitute $\mu = \epsilon_F$

$$M = \frac{\mu_B V}{6\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\left[\left(\epsilon_F + \mu_B B\right)^{3/2} - \left(\epsilon_F - \mu_B B\right)^{3/2}\right]$$

$$M \cong \frac{\mu_B^2}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\ \epsilon_F^{1/2}\ B$$

$$M \approx \mu_B^2\ \boxed{g(\epsilon_F)}\ B$$

[circled: "$g(\epsilon_F)$"; arrow pointing from the circle to the text on the right: "distribution of electrons on the Fermi Surface"]

$$\chi = \frac{\partial M}{\partial B} = \mu_B^2\, g(\epsilon_F)$$

The interpretation of this result is

— The magnetic susceptibility is constant

--- 
### [n28 · page-05]

- At low temperatures the electrons are located deep below the Fermi surface
- The Pauli exclusion principle does not allow them to flip their spins
  
  If a spin is flipped $\uparrow \to$ to $\downarrow$ then the electron would be occupying the same level with the same spin

- If the $\chi > 0$ then

- Only those electrons which are in the Fermi surface can save energy by aligning their spins to the magnetic field. Below the Fermi surface all states are occupied and cannot be changed

- This [crossed out: "al"] alignment at the Fermi surface is called paramagnetism (Pauli)
