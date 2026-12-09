# Transcripción VLM — Nota 26 — The Ideal Fermi Gas (Lote 2)
**Origen:** PDF escaneado · 11 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n26 · page-01]

# Nota 26 — The Ideal Fermi Gas

[Top right corner: date "7-5-2025" in blue, and a blue circled letter "B"]

**(26)** * **The Ideal Fermi Gas** [title underlined]

Consider a quantum ideal gas made up of non-interacting and non-relativistic Fermions trapped in a three-dimensional box with volume $V = L^3$ (each side of the box goes from 0 to L

[Diagram: hand-drawn 3D box with axes, labeled L along x, y, and z axes, arrows showing x, y, z directions]

Each Fermion satisfies the Sch. Eq

$$\frac{\hbar^2}{2m}\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\right)\Psi(x,y,z)$$

$$+ V(x,y,z)\,\Psi(x,y,z) = E\,\Psi(x,y,z)$$

Because

$$V(x,y,z)=\begin{cases}0 & 0<x<L,\ 0<y<L,\\ & 0<z<L\\ \infty & \text{otherwise}\end{cases}$$

The Sch. equation is separable and we have
$\Psi(x,y,z)=\varphi(x)\,\varphi(y)\,\varphi(z)$ and each one of these functions satisfies a separate Sch. Eq. For example $\varphi(x)$

$$+\frac{\hbar^2}{2m}\frac{d^2\varphi(x)}{dx^2} = E_x\,\varphi(x) = -\frac{\hbar^2 k_x^2}{2m}\varphi(x)$$

$$k_x = \frac{2\pi}{L}\,n_x\,,\qquad \frac{2\pi n\,\epsilon_x}{\hbar^2} = k_x^2$$

$$\vec{k}=(k_x,k_y,k_z)$$

$$\epsilon_x = \frac{(k_x\,\hbar)^2}{2m}$$

$$\epsilon_x = \frac{\left(\frac{2\pi}{L}\,n_x\,\hbar\right)^2}{2m} = \frac{4\pi^2\,\hbar^2}{2m}\,n_x^2$$

$$\mathcal{E}_n = \epsilon_x+\epsilon_y+\epsilon_z = \frac{4\pi^2\,\hbar^2}{2m}\left(n_x^2+n_y^2+n_z^2\right)$$

--- 
### [n26 · page-02]

# Nota 26 — The Ideal Fermi Gas

**[Page number "9" circled in top right corner]**

In terms of continuous variables

$$\mathcal{E}(k) = \frac{\hbar^2 k^2}{2m}$$

The DOS for a non-relativistic Fermi gas is (in 3-dimensions)

$$g(\epsilon) = \frac{1}{V_3} \sum_{k} \delta(\epsilon - \epsilon_k)$$

The Fermions of a FD gas have a spin degeneracy $q_s = 2s+1$ . For $s = \frac{1}{2}$

$$g_s = \left(2 \times \frac{1}{2} + 1\right) = 2$$

We can rewrite the summation over single particle states as a sum over single particle momenta

$$\sum_i \rightarrow g_s \sum_{k_i} = 2 \sum_{k_i}$$

$$\sum_{k_i} \rightarrow V_3 \int \frac{d^3 k_i}{(2\pi)^3} = \frac{V}{(2\pi)^3} \int d^3 k_i$$

Hence

$$g(\epsilon) = 2 \int \delta(\epsilon - \epsilon_i) \, \frac{d^3 k_i}{(2\pi)^3}$$

$$= 2 \int \delta(\epsilon - \epsilon_i) \, d k_i \, k_i^2 \, d\sin\theta \, d\varphi$$

[Boxed equation, with $\frac{(2\pi)^3}{...}$ written above the box:]

$$\boxed{g(\epsilon) = \frac{2(4\pi)}{(2\pi)^3} \int \delta(\epsilon - \epsilon') \, d k \, k^2}$$

$$\epsilon = \frac{\hbar^2 k^2}{2m} \quad \Rightarrow \quad d\epsilon = \frac{\hbar^2}{2m} 2k \, dk$$

$$k = \frac{\sqrt{2m\epsilon}}{\hbar} \qquad dk = \frac{2m}{\hbar^2 \, 2k} \, d\epsilon$$

$$g(\epsilon) = \frac{1}{\pi^2} \int \delta(\epsilon - \epsilon') \, \frac{m}{\hbar^2} \underbrace{\frac{\hbar}{\sqrt{2m\epsilon}}}_{\frac{1}{k}} \underbrace{\frac{2m\,\epsilon}{\hbar^2}}_{k^2} \, d\epsilon$$

$$=$$

[Underlines appear below the fractions $\frac{\hbar}{\sqrt{2m\epsilon}}$ and $\frac{2m\,\epsilon}{\hbar^2}$ in the last equation, labeled $\frac{1}{k}$ and $k^2$ respectively]

--- 
### [n26 · page-03]

$$g(\varepsilon') = \frac{1}{\pi^2}\ \frac{1}{\hbar^3}\ m^{3/2}\ \sqrt{2} \int \delta(\varepsilon-\varepsilon')\ \varepsilon^{1/2}\, d\varepsilon$$

[boxed]
$$g(\varepsilon') = \frac{(m)^{3/2}\, 2^{1/2}}{\pi^2\ \hbar^3}\quad (\varepsilon')^{1/2}$$
[end box]

In the article (class notes) "Density of states" prepared by F. Otermohle (Feb 13, 2018) a general [word "formula" struck through/corrected] formula is given for $d$-dimentional space for the ideal Fermi gas

$$g(\varepsilon) = \frac{m^{d/2}}{2^{d/2-1}\ \pi^{d/2}\ \hbar^{d}\ \Gamma(\frac{d}{2})}\ \varepsilon^{(d-2)/2}\ \Theta(\varepsilon)$$

For $d = 3$

$$g(\varepsilon) = \frac{m^{3/2}}{2^{3/2-1}\ \pi^{3/2}\ \hbar^{3}\ \Gamma(\frac{3}{2})}\ \varepsilon^{1/2}\ \Theta(\varepsilon)$$

$$\Gamma(\frac{k}{2}) = \frac{\sqrt{\pi}\ (k-2)!!}{2^{(k-1)/2}}$$

For $k = 3$ $\quad \Gamma(\frac{3}{2}) = \frac{\sqrt{\pi}\ (3-2)!!}{2^{(3-1)/2}} = \frac{\sqrt{\pi}\ \ 1!}{2}$

$$g(\varepsilon) = \frac{m^{3/2}}{2\pi^{3/2}\ \hbar^{3}\ \frac{\sqrt{\pi}}{2}}\ \varepsilon^{1/2}\ \Theta(\varepsilon)$$

[boxed]
$$g(\varepsilon) = \frac{m^{3/2}\ 2^{1/2}}{\pi^2\ \hbar^{3}}\ \varepsilon^{1/2}\quad \Theta(\varepsilon)$$
[end box]

$\Theta(\varepsilon)$ is the step function $\quad \Theta(\varepsilon) = \begin{cases} 0 & \text{else } \varepsilon \geq \infty \\ 1 & \text{else } \varepsilon < \infty \end{cases}$ [annotation crossed out above: "co are so" — partially ilegible]

to denote that the energy values start from $\varepsilon = 0$ .

[bottom of page: handwritten page number "10" faintly visible]

--- 
### [n26 · page-04]

$3-d$

$$g(\varepsilon) = \frac{m^{d/2}}{2^{d/2}\,\pi^{d/2}\,\hbar^{d}\,\Gamma\!\left(\frac{d}{2}\right)}\; e^{(1/2)}$$  [circled annotation at top right: "(1/2)"; another small circled mark at top right corner, partially cut off]

$$g(\varepsilon) = \frac{m^{3/2}}{2^{3/2}\,\pi^{3/2}\,\hbar^{3}\,\Gamma(3/2)}\;\varepsilon^{1/2}$$

$$= \left(\frac{m}{2\pi}\right)^{3/2} \frac{1}{\hbar^{3}}\; \frac{4\,\varepsilon''}{\pi^{1/2}} =$$  [struck-through symbol before $\pi^{1/2}$]

$$= \frac{m^{3/2}}{2\cdot 2^{1/2}\,\pi^{3/2}\,\pi^{1/2}}\; \frac{4}{3}\; \varepsilon^{1/2}$$

$$= \frac{2}{\not\pi}\; \frac{m^{3/2}}{2^{1/2}}\; \frac{1}{\pi^{2}}\; \frac{1}{\hbar^{3}}\; \varepsilon^{1/2}$$

$$g(\varepsilon) = \frac{1}{(2\pi)^{3/2}}\; \frac{m^{3/2}}{\pi^{2}\,\hbar^{3}}\; \frac{\sqrt{2}}{}\; \varepsilon^{1/2}$$  [boxed fraction $\frac{1}{(2\pi)^{3/2}}$ in the expression]

$$\frac{\bar{N}}{V} = \int_{-\infty}^{\infty} n_{FD}(\varepsilon)\; g(\varepsilon)\; d\varepsilon$$

$$\bar{N} = \frac{m^{3/2}}{\pi^{2}}\frac{2^{1/2}}{\dfrac{h^{3}}{(2\pi)^{3}}}\; V \int_{-\infty}^{\infty} \varepsilon^{1/2}\; \frac{e^{-\beta(\varepsilon-\mu)}}{1 + e^{-\beta(\varepsilon-\mu)}}\; \Theta(\varepsilon)\; d\varepsilon$$

$$= \frac{8\,\pi^{3}}{\pi^{2}}\; \frac{m^{3/2}\,2^{1/2}}{h^{3}}\; V \int_{0}^{\infty} \varepsilon^{1/2}\;\bigl(\qquad\bigr)\; d\varepsilon$$

$$\geq \frac{2^{3/2}}{\not\pi}\; \frac{R_{\cdot}^{3/2}\, m}{(h^{2})^{3/2}}\; \sqrt{\phantom{x}} \int \varepsilon^{1/2}\;\bigl(\qquad\bigr)\; d\varepsilon$$

$$= 2^{2}\,\pi\; \left(\frac{2\,m}{h^{2}}\right)^{3/2} V \int \varepsilon^{1/2}\;\bigl(\qquad\bigr)\; d\varepsilon$$

Boxed final result:

$$\boxed{\;\bar{N} = 4\,\pi\; \left(\frac{2\,m}{h^{2}}\right)^{3/2} V \int_{0}^{\infty} \varepsilon^{1/2}\; \left(\frac{1}{e^{\beta(\varepsilon-\mu)} + 1}\right) d\varepsilon\;}$$

--- 
### [n26 · page-05]

Another way to write the DOS function
for a Fermi gas is

$$g(\varepsilon) = 4\pi \left(\frac{2m}{h^2}\right)^{3/2} \varepsilon^{1/2} \qquad \text{McQuarrie 1976}$$

$$g(\varepsilon) = \frac{4\pi}{8\pi^3} \left(\frac{2m}{\hbar^2}\right)^{3/2} \varepsilon^{1/2}$$

$$= \frac{1}{2\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} \varepsilon^{1/2}$$

or $\quad g(\varepsilon) = \frac{g_s}{4\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} \varepsilon^{1/2} \qquad \text{David Tong 2012}$

<u>Degenerate Fermi gas and the Fermi
Surface</u>

Consider the Fermi-Dirac distribution

$$\eta_{FD}(\varepsilon) = \frac{1}{e^{\beta(\varepsilon-\mu)}+1} \;\; = \;\; \frac{1}{e^{(\varepsilon-\mu)/kT}+1}$$

Assume $\;\; \varepsilon < \mu \qquad e^{(\varepsilon-\mu)/kT}$

$\varepsilon - \mu < 0$ . Let $-\alpha = \varepsilon - \mu$ , hence $-\alpha < 0$

$e^{(\varepsilon-\mu)/kT} = e^{-\alpha/kT}$

When $T \to 0$ $\; e^{-\alpha/kT} \to 0$

$\frac{\mu}{kT}$ becomes very large

$$\eta_{FD}(\varepsilon) \longrightarrow 1 \quad \text{for} \quad \varepsilon < \mu \quad T \to 0$$

[Top right corner: circled page number "93"]

--- 
### [n26 · page-06]

*[Page 6, handwritten in blue ink, boxed number "13" in top right corner]*

However, when $\epsilon > \mu$ \quad $(\epsilon-\mu) > 0$. This coupled to $T \to 0$ makes $e^{\epsilon/kT}$ very large

$$\frac{1}{e^{\epsilon/kT}+1} \;=\; \frac{1}{\infty} \;=\; 0$$

$$n_{FD}(\epsilon) \;=\; \begin{cases} 1 & \epsilon < \mu \\ 0 & \epsilon > \mu \end{cases}$$

[Diagram: axes plot of $n_{FD}(\epsilon)$ vs $\epsilon$; a step function equal to 1 for $\epsilon < \mu$, dropping vertically to 0 at $\epsilon = \mu$; origin marked 0, x-axis labeled $\epsilon$]

When $T=0$ \quad $\mu(T=0) = \epsilon_F$

The explanation of the behavior of $n_{FD}(\epsilon)$ when $T=0$ is the following.

In a system made up of Fermions, when $T=0$, each Fermion occupies the lowest available energy state. By "available" it is meant that no two Fermions can occupy the same state. Thus Fermions fill the states with successively higher energies until we run out of Fermions. The energy of the last filled state is called the Fermi energy and is denoted by $\epsilon_F$. It is the value of the chemical potential at $T=0$

--- 
### [n26 · page-07]

# Nota 26 — The Ideal Fermi Gas — Page 7

Circled number at top right: (B) [blue]

However, when $\varepsilon > \mu$ \quad $(\varepsilon - \mu) > 0$. This coupled to $T \to 0$ makes $e^{\varepsilon/\mu T}$ very large

$$\frac{1}{e^{\varepsilon/\mu T} + 1} \;=\; \frac{1}{\infty} \;=\; 0$$

$$n_{FD}(\varepsilon) \;=\; \begin{cases} 1 & \varepsilon < \mu \\ 0 & \varepsilon > \mu \end{cases}$$

[Graph: axes with $n_{FD}(\varepsilon)$ vertical and $\varepsilon$ horizontal; a horizontal line at height 1 extending from the origin to $\varepsilon = \mu$, where it drops vertically to 0 along the axis; mark "1" on the vertical axis and "0" at the origin]

When $T = 0$ \quad $\mu(T=0) = \varepsilon_F$

The explanation of the behavior of $n_{FD}(\varepsilon)$ when $T=0$ is the following.

In a system made up of Fermions, when $T=0$, each Fermion occupies the lowest available energy state. By "available" it is meant that no two Fermions can occupy the same state. Thus Fermion fill the states with successively higher energies until we run out of Fermions. The energy of the last filled state is called the Fermi energy and is denoted by $\varepsilon_F$. It is the value of the chemical potential at $T=0$

--- 
### [n26 · page-08]

*(14)* [circled, top right]

$$\mathcal{U}(T=0) = E_F$$

Each substance has a characteristic chemical potential. So, each substance has a characteristic Fermi energy. The characteristic values range from $5\,eV$ to $10\,eV$ (for metals). Cu $E_F = 7\,eV$, Ag, Au $E_F \approx 5\,\text{eV}$ [overwritten, originally "7.0 eV"].

Notice that the Fermions which occupy the levels are not localized in physical space. But because they occupy a state with a given momentum, they are localized in momentum space

The final Fermion has momentum $k_F$ (Fermi momentum)

$$\hbar\, k_F = \sqrt{2m\,E_F} \quad ;$$

All states with wavevector $|\vec{k}| \le k_F$ form the "Fermi sea" or the "Fermi sphere". The states that have $|\vec{k}| = k_F$ lie on the Fermi surface

Since at $T=0$ $\ \ \eta_F(\epsilon) = 1$, we have

$$N = \int_0^{E_F} g(\epsilon)\, d\epsilon = \frac{g_3\, V}{4\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} \int_0^{E_F} d\epsilon\, \epsilon^{1/2}$$

$$= \frac{1}{\frac{3}{2}} \frac{g_3\, V}{4\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} \epsilon^{3/2} \Big]_0^{E_F}$$

$$N = g_3\, \frac{V}{6\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} E_F^{3/2}$$

$$\Rightarrow \quad \boxed{\ \epsilon_F = \frac{\hbar^2}{2m} \left(\frac{6\pi^2}{g_3}\, \frac{N}{V}\right)^{2/3}\ }$$

--- 
### [n26 · page-09]

(15)

The Fermi temperature for systems of non-interacting Fermions like the electrons in a metal represents the energy level at which the average thermal energy of the electrons becomes comparable to their kinetic energy at absolute zero (Fermi energy). It is the energy of the Fermi level divided by $k_B$

$$T_F = \frac{\varepsilon_F}{k_B}$$

The average energy energy of the system

$$\bar{E} = \int_0^{\varepsilon_F} d\varepsilon \; \varepsilon \, g(\varepsilon) = C \int_0^{\varepsilon_F} d\varepsilon \; \varepsilon^{3/2} = \frac{3}{5} N \varepsilon_F$$

The Fermi Gas at low temperatures (underlined)

[Diagram: sketch of $n_F(\varepsilon)$ on the vertical axis vs. $\varepsilon_F$ on the horizontal axis; a curve close to 1 that drops steeply around $\varepsilon_F$; label $T \ll T_F$]

The distribution $n_F(\varepsilon)$ differs from $n_F(\varepsilon = \varepsilon_F)$ at $T=0 K$ only in a small range around $\varepsilon_F$

The chemical potential $\mu$ is independent of $T$ . It follows that $\left.\frac{d\mu}{dT}\right|_{T=0} = 0$

We want to calculate $\frac{dN}{dT}$ . If the average number of

--- 
### [n26 · page-10]

(16)

particles remains fixed

$$N = \int_0^\infty d\varepsilon \; g(\varepsilon) \; \frac{1}{e^{\beta(\varepsilon-\mu)}+1}$$

$$\frac{dN}{dt} = \frac{d}{dt}\,(\;\;) = \int d\varepsilon \; g(\varepsilon) \, \frac{d}{dt}\left(\frac{1}{e^{\beta(\varepsilon-\mu)}+1}\right)$$

In a first approximation $g(\varepsilon) \simeq g(\varepsilon_F)$ ,
This may be justified in that for $k_B T \ll \varepsilon_F$
the Fermi-Dirac distribution changes only in the
vicinity of $\varepsilon_F$

$$\frac{dN}{dT} \simeq g(\varepsilon_F) \int d\varepsilon \; \frac{d}{dT}\left(\frac{1}{e^{\beta(\varepsilon-\varepsilon_F)}+1}\right)$$

Calling $e^{\beta(\varepsilon-\varepsilon_F)} = e^{\frac{(\varepsilon-\varepsilon_F)}{k}} + = e^{a/T}$

The differentiation can be carried out using
Mathematica

$$D\left[\,1/\left(\text{Exp}[a/T]+1\right),\; T\,\right]$$

$$= \left(\frac{a}{T^2}\right) \frac{e^{a/T}}{\left(1+e^{a/T}\right)^2} = \left(\frac{a}{T^2}\right) \frac{e^{a/T}}{\left(1+2e^{a/T}+e^{2a/T}\right)}$$

$$= \left(\frac{a}{T^2}\right) \frac{1}{e^{-a/T}\left(1+2e^{a/T}+e^{2a/T}\right)} = \left(\frac{a}{T^2}\right) \frac{1}{\left(e^{-a/T}+2+e^{a/T}\right)}$$

$$= \frac{a}{T^2} \; \frac{1}{2\cosh(a/T)+2} = \left(\frac{a}{T^2}\right) \frac{1}{2\left(\cosh(a/T)+1\right)}$$

From the identity
$$2\cosh^2\left(\frac{a}{2T}\right) = \cosh\left(\frac{a}{T}\right)+1 \qquad \text{we get}$$

$$= \left(\frac{a}{T^2}\right) \frac{1}{4\cosh\left(\frac{a}{2T}\right)}$$

--- 
### [n26 · page-11]

[Page number circled at top right: 11/12]

So, $\frac{dN}{dT} \approx g(E_F)\int_0^{\infty} dE \ \frac{(E-E_F)}{k_b T^2} \ \frac{1}{4\cosh^2(\beta(E-E_F)/2)}$

This integral vanishes because $(E-E_F)$ is odd around $E_F$ while the $\cosh()$ function is even. So, this means that to a very good approximation, the total average of particles $\bar{N}$ does not change with the temperature.

The change of the average energy with temperature is the heat capacity. When $V$ is constant,

$$\left(\frac{\partial \mathcal{E}}{\partial T}\right)_{\bar{N}V} \equiv C_V = \int_0^{\infty} dE \ [\mathcal{E}\, g(\mathcal{E})] \ \frac{\partial}{\partial T}\left(\frac{1}{e^{\beta(\mathcal{E}-E_F)}+1}\right)$$

We can approximate this integral by Taylor expanding the function $E g(E)$ about $E_F$

$$E g(E) = E_F g(E_F) + \frac{3}{2} g(E_F)(E-E_F)$$

Since $g(E) \approx E^{1/2}$, then $E\, g(E) \approx E\, E^{1/2} = E^{3/2}$

$$\frac{d}{dE} \ E^{3/2} = 3/2 \ E^{1/2}$$

This is the reason why the second term of the Taylor expansion is $\frac{3}{2} g(E_F)$

Changing coordinates

$$X = \frac{(E-E_F)}{kT}$$

$$C_V \approx \frac{3}{2} g(E_F) \ T \ \int dX \ \frac{X^2}{4\cosh^2(\frac{X}{2})}$$

$$C_V \approx T\, g(E_F)$$
