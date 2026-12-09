# Transcripción VLM — Bose-Einstein Condensation Study Problems (Lote Final)
**Origen:** PDF · 8 páginas · MD5: 4a138e877337438f1fc886bacd74cd4d · Archivo: `Bose-Einstein Condensation Stydy Problems.pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [bec-study · page-01]

Yachay Tech University
Statistical Physics ECFN 1008 II SEM 2026
Bose Einstein Condensation Study Problems

Prof. Eduardo Ludena

November 2026

# 1 Notation (Tong's conventions)

$z = e^{\beta\mu}$, $\lambda = \sqrt{2\pi\hbar^2/mk_B T}$, and

$$g_n(z) = \sum_{k=1}^{\infty} \frac{z^k}{k^n} = \frac{1}{\Gamma(n)} \int_0^{\infty} \frac{x^{n-1}, dx}{z^{-1}e^x - 1}, \qquad z, \frac{dg_n}{dz} = g_{n-1}(z).$$

Useful values: $\zeta(3/2) = 2.612$, $\zeta(5/2) = 1.341$, $\zeta(2) = \pi^2/6 = 1.645$, $\zeta(3) = 1.202$, $\zeta(4) = \pi^4/90 = 1.082$.

# 2 Problem 1 — Equation of state and the virial expansion

Consider an ideal gas of spinless bosons of mass $m$ in a box of volume $V$. (a) Starting from the grand partition function, show that (ignoring the ground state)

$$\frac{N}{V} = \frac{g_{3/2}(z)}{\lambda^3}, \qquad \frac{P}{k_B T} = \frac{g_{5/2}(z)}{\lambda^3}, \qquad U = 32PV.$$

(b) At high temperature ($n\lambda^3 \ll 1$), find the first quantum correction to the ideal-gas law and the second virial coefficient. Interpret the sign.

## 2.1 Solution

(a) $\ln \mathcal{Z} = -\sum_{\mathbf{k}} \ln(1 - ze^{-\beta\epsilon_{\mathbf{k}}})$. Replacing the sum by $\frac{V}{(2\pi)^3} \int d^3k$ and integrating by parts gives

$$\ln \mathcal{Z} = \frac{V}{\lambda^3} g_{5/2}(z), \qquad PV = k_B T \ln \mathcal{Z}.$$

1

--- 
### [bec-study · page-02]

Then $N = z\,\partial_z \ln \mathcal{Z} = V g_{3/2}(z)/\lambda^3$. Since $\lambda^{-3} \propto \beta^{-3/2}$, $U = -\partial_\beta \ln \mathcal{Z}\big|z = \tfrac{3}{2}k_BT$, $\tfrac{V}{\lambda^3} g_{5/2}(z) = \tfrac{3}{2}PV$.

(b) To second order in $z$: $n\lambda^3 = z + z^2/2^{3/2}$, so $z = n\lambda^3 - (n\lambda^3)^2/2^{3/2} + \ldots$ Substituting into $P\lambda^3/k_BT = z + z^2/2^{5/2}$:

$$\frac{P}{nk_BT} = 1 - \frac{n\lambda^3}{2^{5/2}} + \ldots, \qquad B_2 = -\frac{\lambda^3}{2^{5/2}}.$$

The pressure is reduced below the classical value. Bose statistics acts like an effective attraction (bosons bunch together), the opposite of the Fermi case, where $B_2 = +\lambda^3/2^{5/2}$.

## 3 Problem 2 — Critical temperature and condensate fraction

(a) Explain why $\mu \le 0$, and show that $N/V = g_{3/2}(z)/\lambda^3$ cannot be satisfied below a temperature $T_c$. Find $T_c$. (b) Show that below $T_c$ the fraction of particles in the ground state is $N_0/N = 1 - (T/T_c)^{3/2}$. (c) Estimate $T_c$ for liquid helium-4, with density $\rho = 145\ \mathrm{kg.m}^{-3}$, and compare with the -point, 2.17 K.

### 3.1 Solution.

(a) The occupation $1/(z^{-1}e^{\beta\varepsilon} - 1)$ must be positive for every level, including $\varepsilon_0 = 0$, so $z < 1$, i.e. $\mu < 0$. The function $g_{3/2}(z)$ increases monotonically and is bounded: $g_{3/2}(1) = \zeta(3/2)$. As $T$ falls, $n\lambda^3$ grows. When $n\lambda^3 = \zeta(3/2)$ the excited states are saturated, which defines

$$k_B T_c = \frac{2\pi\hbar^2}{m}\left(\frac{n}{\zeta(3/2)}\right)^{2/3}.$$

Equivalently, $\lambda(T_c) = (\zeta(3/2)/n)^{1/3} \approx 1.38\, n^{-1/3}$: the thermal wavelength becomes comparable to the interparticle spacing.

(b) For $T < T_c$, $z \to 1$ and the excited states hold $N_{\mathrm{ex}} = V\zeta(3/2)/\lambda^3 = N(T/T_c)^{3/2}$. The rest must sit in the ground state:

$$\frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^{3/2}.$$

(c) $n = \rho/m_{\mathrm{He}} = 145/(6.65 \times 10^{-27}) = 2.18 \times 10^{28}\ \mathrm{m}^{-3}$. Then

$$T_c = \frac{2\pi\hbar^2}{mk_B}\left(\frac{n}{2.612}\right)^{2/3} = (7.61 \times 10^{-19}\ \mathrm{m^2K})(4.12 \times 10^{18}\ \mathrm{m}^{-2}) \approx 3.1\ \mathrm{K}.$$

This is surprisingly close to $T_\lambda = 2.17$ K. The difference comes from strong interactions in the liquid, which the ideal-gas model ignores.

<div align="center">2</div>

--- 
### [bec-study · page-03]

# 4 Problem 3 — Thermodynamics below $T_c$

For $T < T_c$, compute $P$, $U$, $C_V$ and $S$. Show that the pressure is independent of volume, and find the entropy per excited particle.

## 4.1 Solution.

With $z = 1$, only the excited particles contribute to $P$ and $U$:

$$P = \frac{k_B T}{\lambda^3}\zeta(5/2) \propto T^{5/2},$$

which is independent of $V$ (or $n$). The isothermal compressibility is therefore infinite: the condensate has no pressure and soaks up any extra particles.

$$U = \frac{3}{2}PV = \frac{3}{2}\frac{\zeta(5/2)}{\zeta(3/2)}Nk_B T\left(\frac{T}{T_c}\right)^{3/2}, \qquad C_V = \frac{15}{4}\frac{\zeta(5/2)}{\zeta(3/2)}Nk_B\left(\frac{T}{T_c}\right)^{3/2}.$$

At $T_c$, $C_V = 1.925\, Nk_B$, which exceeds the classical value $\frac{3}{2}Nk_B$. Entropy, using $\mu = 0$ and $PV = \frac{2}{3}U$: $S = (U + PV)/T = \frac{5}{3}U/T = \frac{5}{2}k_B V\zeta(5/2)/\lambda^3$. Dividing by $N_{\rm ex} = V\zeta(3/2)/\lambda^3$ gives

$$\frac{S}{N_{\rm ex}} = \frac{5}{2}\frac{\zeta(5/2)}{\zeta(3/2)}k_B \approx 1.28\, k_B.$$

The condensate carries zero entropy, and $S \to 0$ as $T \to 0$, consistent with the third law.

# 5 Problem 4 — Heat capacity above $T_c$: continuous, with a cusp

(a) Show that for $T > T_c$

$$\frac{C_V}{Nk_B} = \frac{15}{4}\frac{g_{5/2}(z)}{g_{3/2}(z)} - \frac{9}{4}\frac{g_{3/2}(z)}{g_{1/2}(z)}.$$

(b) Show that $C_V$ is continuous at $T_c$, and find the leading high-temperature correction. (c) Using $g_{3/2}(e^{-\alpha}) \approx \zeta(3/2) - 2\sqrt{\pi\alpha}$ for small $\alpha$, show that $dC_V/dT$ jumps at $T_c$ by $\frac{27}{16\tau}\zeta(3/2)^2\, Nk_B/T_c \approx 3.66\, Nk_B/T_c$.

## 5.1 Solution.

(a) $U = \frac{3}{2}k_B T\frac{V}{\lambda^3}g_{5/2}(z) \propto T^{5/2}g_{5/2}(z)$. At fixed $N, V$, the relation $g_{3/2}(z) \propto T^{-3/2}$ gives $\frac{1}{2}\frac{dz}{dT} = -\frac{3}{2T}\frac{g_{3/2}}{g_{1/2}}$. Then

$$\frac{dU}{dT} = \frac{3}{2}k_B\frac{V}{\lambda^3}\left[\frac{5}{2}g_{5/2} - \frac{3}{2}\frac{g_{3/2}^2}{g_{1/2}}\right].$$

3

--- 
### [bec-study · page-04]

Dividing by $Nk_B = k_B V g_{3/2}/\lambda^3$ gives the result.

(b) As $z \to 1$, $g_{1/2}(z) \to \infty$, so the second term vanishes and $C_V \to \frac{15}{4}\zeta(5/2)/\zeta(3/2), Nk_B$, matching Problem 3. At high $T$, from Problem 1, $U = \frac{3}{2}Nk_B T(1 - n\lambda^3/2^{5/2})$ with $\lambda^3 \propto T^{-3/2}$, so

$$C_V = \frac{3}{2}Nk_B\left(1 + \frac{n\lambda^3}{2^{7/2}}\right).$$

$C_V$ approaches $\frac{3}{2}Nk_B$ from above, giving the characteristic cusp (-like) shape.

(c) Let $t = \bar{T}/T_c$ and $\alpha = -\ln z$. The number equation $\zeta(3/2) - 2\sqrt{\pi\alpha} = \zeta(3/2)t^{-3/2}$ gives

$$\alpha \approx \frac{9\zeta(3/2)^2}{16\pi}(t-1)^2.$$

Using $g_{5/2}(e^{-\alpha}) \approx \zeta(5/2) - \zeta(3/2)\alpha$ and $V/\lambda^3 = Nt^{3/2}/\zeta(3/2)$:

$$U_> = \frac{3}{2}Nk_B T_c\, t^{5/2}\left[\frac{\zeta(5/2)}{\zeta(3/2)} - \alpha\right],$$

while $U_<$ is the same expression without $\alpha$. So $U_> - U_< \approx -\frac{3}{2}Nk_B T_c\frac{9\zeta^2}{16\pi}(t-1)^2$. Differentiating twice with respect to $T$:

$$\left(\frac{dC_V}{dT}\right)T_c^- - \left(\frac{dC_V}{dT}\right)T_c^+ = \frac{27}{16\pi}\zeta(3/2)^2\frac{Nk_B}{T_c} \approx 3.66\,\frac{Nk_B}{T_c}.$$

# 6 Problem 5 — BEC as a phase transition in the $P$–$v$ plane

(a) Sketch the isotherms of the ideal Bose gas in the $P$–$v$ plane ($v = V/N$). Show that the transition line satisfies $P_v v^{5/3} = const$.

(b) Treating the condensate as a "phase" with $v = 0$ and $s = 0$, find the latent heat per particle and verify the Clausius–Clapeyron equation.

## 6.1 Solution.

(a) For $v > v_c(T) = \lambda^3/\zeta(3/2)$, $P = k_B T g_{5/2}(z)/\lambda^3$ decreases with $v$. For $v < v_c$, $P = k_B T\zeta(5/2)/\lambda^3$ is flat, like a liquid–vapour coexistence region. On the boundary, using $k_B T = 2\pi\hbar^2/m\lambda^2$:

$$P = \frac{2\pi\hbar^2}{m}\frac{\zeta(5/2)}{\lambda^5}, \quad \lambda^5 = (\zeta(3/2)v_c)^{5/3} \;\Rightarrow\; P\,v_c^{5/3} = \frac{2\pi\hbar^2}{m}\frac{\zeta(5/2)}{\zeta(3/2)^{5/3}}.$$

(b) The gas phase on the transition line has $s = \frac{5}{2}k_B\zeta(5/2)/\zeta(3/2)$ (Problem 3), so

$$L = T\Delta s = \frac{5}{2}\frac{\zeta(5/2)}{\zeta(3/2)}k_B T.$$

4

--- 
### [bec-study · page-05]

Check: $\frac{dP}{dT} = \frac{5}{2}\frac{P}{T} = \frac{5}{2}\frac{k_B\zeta(5/2)}{\lambda^3}$, and

$$\frac{L}{T\Delta v} = \frac{\frac{5}{2}k_B\zeta(5/2)/\zeta(3/2)}{\lambda^3/\zeta(3/2)} = \frac{5}{2}\frac{k_B\zeta(5/2)}{\lambda^3}.$$

They agree, so in this plane BEC looks like a first-order transition. (In the $C_V$–$T$ picture at fixed density it looked continuous; both descriptions are standard.)

# 7 Problem 6 — Why single out only the ground state?

Below $T_c$, take a cubic box of side $L$ with periodic boundary conditions. (a) Show that $\mu \approx -k_BT/N_0$.

(b) Estimate the occupation $n_1$ of the first excited level, and show that $n_1/N \to 0$ in the thermodynamic limit, even though $N_0/N$ stays finite.

## 7.1 Solution.

(a) $N_0 = 1/(z^{-1} - 1)$ gives $z = N_0/(N_0+1)$, so $\beta\mu = \ln z \approx -1/N_0$, i.e. $\mu \approx -k_BT/N_0$.

(b) $\varepsilon_1 = \frac{\hbar^2}{2m}\left(\frac{2\pi}{L}\right)^2$. Since $|\mu| \sim k_BT/N \ll \varepsilon_1$ and $\beta\varepsilon_1 \ll 1$,

$$n_1 \approx \frac{k_BT}{\varepsilon_1} = \frac{L^2}{\pi\lambda^2}.$$

Near $T_c$: $\lambda^3 \sim V/N$, so $L^2/\lambda^2 \sim N^{2/3}$ and $n_1/N \sim N^{-1/3}/\pi \to 0$. Only the ground state acquires a macroscopic occupation. This is why it can be split off from the integral, which correctly counts all the other states with $\mu = 0$.

# 8 Problem 7 — Occupation-number fluctuations

(a) For a single bosonic mode in the grand canonical ensemble, show that $\langle(\Delta n)^2\rangle = \langle n\rangle(1+\langle n\rangle)$. Compare with fermions and classical particles.

(b) What does this imply for the condensate below $T_c$? Comment on the physical validity.

## 8.1 Solution.

(a) With $x = e^{-\beta(\varepsilon-\mu)}$, $\mathcal{Z}_1 = \sum_n x^n = 1/(1-x)$ and $P(n) = (1-x)x^n$. Then

$$\langle n\rangle = x\partial_x \ln \mathcal{Z}_1 = \frac{x}{1-x}, \qquad \langle(\Delta n)^2\rangle = (x\partial_x)^2 \ln \mathcal{Z}_1 = \frac{x}{(1-x)^2} = \langle n\rangle(1+\langle n\rangle).$$

Fermions give $\langle n\rangle(1-\langle n\rangle)$, and classical (Poisson) particles give $\langle n\rangle$. The extra $\langle n\rangle^2$ term is the "wave" contribution (bunching), as in Einstein's analysis of black-body fluctuations.

5

--- 
### [bec-study · page-06]

(b) For the condensate, $\Delta N_0 \approx N_0 \sim N$: the distribution of $N_0$ is exponential. The grand canonical ensemble therefore predicts that the total particle number fluctuates by $O(N)$ below $T_c$. This is unphysical for an isolated gas (the "grand canonical catastrophe"). In the canonical or microcanonical ensemble the condensate fluctuations are much smaller (sub-extensive). Mean values such as $N_0/N$ and $C_V$ agree between ensembles, but fluctuations of $N_0$ do not.

# 9 Problem 8 — No BEC in two dimensions (exact result)

(a) For a free Bose gas in 2D with area $A$, show that $n = N/A = -\ln(1-z)/\lambda^2$. Solve for $\mu(T)$ and show there is no BEC at any $T > 0$.

(b) Generalise: in $d$ dimensions, for which $d$ does BEC occur?

(c) Now confine the 2D gas in an isotropic harmonic trap of frequency $\omega$. Show that BEC does occur, and find $T_c$.

## 9.1 Solution.

(a) The density of states per area is $m/2\pi\hbar^2 = 1/(\lambda^2 k_B T)$, constant in energy. Hence

$$n = \frac{1}{\lambda^2}\int_0^\infty \frac{dx}{z^{-1}e^x - 1} = \frac{g_1(z)}{\lambda^2} = -\frac{\ln(1-z)}{\lambda^2}.$$

Then $z = 1 - e^{-n\lambda^2}$ and $\mu = k_B T \ln(1 - e^{-n\lambda^2}) < 0$ for every $T > 0$. Because $g_1(z)$ diverges as $z \to 1$, the excited states can always accommodate all the particles, so there is no saturation and no condensate.

(b) In $d$ dimensions, $n\lambda^d = g_{d/2}(z)$, and $g_{d/2}(1) = \zeta(d/2)$ is finite only for $d > 2$. BEC occurs for $d \geq 3$.

(c) In the trap, $g(\varepsilon) = \varepsilon/(\hbar\omega)^2$. The maximum number in excited states is $N_{\rm ex} = (k_B T/\hbar\omega)^2\zeta(2)$, which is finite. Hence

$$k_B T_c = \hbar\omega\sqrt{\frac{N}{\zeta(2)}} = \frac{\hbar\omega\sqrt{6N}}{\pi}.$$

What matters is how fast the density of states grows at low energy, not the dimension alone.

# 10 Problem 9 — BEC in a harmonic trap (cold atoms)

A gas of $N$ bosons is held in a 3D harmonic trap with mean frequency $\bar{\omega} = (\omega_x\omega_y\omega_z)^{1/3}$.

(a) Show that $g(\varepsilon) = \varepsilon^2/2(\hbar\bar{\omega})^3$. Find $T_c$ and $N_0/N$. (b) Evaluate $T_c$ for $N = 10^6$ Rb atoms with $\bar{\omega} = 2\pi \times 100$ Hz. (c) Find $C$ below $T_c$, and show that, unlike in a box, $C$ is discontinuous at $T_c$.

6

--- 
### [bec-study · page-07]

# 10.1 Solution.

(a) The number of states with energy below $\varepsilon$ is $\varepsilon^3/(6\hbar^3\omega_x\omega_y\omega_z)$ (the volume of a corner of an ellipsoid); differentiating gives $g(\varepsilon)$. Then

$$N_{\rm ex} = \int_0^\infty \frac{g(\varepsilon), d\varepsilon}{e^{\beta\varepsilon}-1} = \zeta(3)\left(\frac{k_B T}{\hbar\bar{\omega}}\right)^3,$$

so

$$k_B T_c = \hbar\bar{\omega}\left(\frac{N}{\zeta(3)}\right)^{1/3}, \qquad \frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^3.$$

(b) $\hbar\bar{\omega}/k_B = 4.80$ nK and $(10^6/1.202)^{1/3} = 94.0$, so $T_c \approx 450$ nK, the typical scale of the 1995 experiments.

(c) Below $T_c$: $U = 3\zeta(4)(k_B T)^4/(\hbar\bar{\omega})^3 = 3\frac{\zeta(4)}{\zeta(3)}Nk_B T(T/T_c)^3$, so

$$C = 12\frac{\zeta(4)}{\zeta(3)}Nk_B\left(\frac{T}{T_c}\right)^3, \qquad C(T_c^-) = 10.8, Nk_B.$$

Above $T_c$, by the same method as Problem 4 (with $N \propto T^3 g_3(z)$ and $U \propto T^4 g_4(z)$):

$$\frac{C}{Nk_B} = 12\frac{g_4}{g_3} - 9\frac{g_3}{g_2}\, z \rightarrow 1\ 10.8 - 6.58 = 4.23.$$

Since $g_2(1) = \zeta(2)$ is finite, the second term does not vanish, and $C$ jumps by $9\zeta(3)/\zeta(2), Nk_B \approx 6.6, Nk_B$. At high $T$, $C \rightarrow 3Nk_B$.

# 11 Problem 10 — The photon gas as a Bose gas with $\mu = 0$

(a) Explain why $\mu = 0$ for photons, and why there is no Bose–Einstein condensation of black-body photons. (b) Using $g(\omega) = V\omega^2/\pi^2 c^3$ (two polarisations), find $U/V$, $P$, the number density $n$, and the mean energy per photon. (c) Evaluate $n$ for the cosmic microwave background, with $T = 2.725$ K.

# 11.1 Solution.

(a) Photon number is not conserved: photons are absorbed and emitted by the walls. Equilibrium therefore minimises $F$ with respect to $N$, giving $\mu = \partial F/\partial N = 0$. With no fixed $N$, there is no constraint for the excited states to saturate, so there is no condensate.

(b) With $x = \beta\hbar\omega$:

$$\frac{U}{V} = \frac{\hbar}{\pi^2 c^3}\left(\frac{k_B T}{\hbar}\right)^4 \Gamma(4)\zeta(4) = \frac{\pi^2 k_B^4 T^4}{15\hbar^3 c^3}, \qquad P = \frac{U}{3V}.$$

$$n = \frac{1}{\pi^2 c^3}\left(\frac{k_B T}{\hbar}\right)^3 \Gamma(3)\zeta(3) = \frac{2\zeta(3)}{\pi^2}\left(\frac{k_B T}{\hbar c}\right)^3, \qquad \frac{U}{N} = \frac{\pi^4}{30\zeta(3)}k_B T \approx 2.70, k_B T.$$

7

--- 
### [bec-study · page-08]

$P = U/3V$ follows from $\varepsilon = \hbar c k$, the ultrarelativistic analogue of $U = \frac{3}{2}PV$. The entropy is $S = \frac{4}{3}U/T \propto VT^3$, so adiabatic expansion keeps $VT^3$ constant.

(c) $k_B T/\hbar c = 1190\ \text{m}^{-1}$, so $n = 0.2436 \times (1190)^3 \approx 4.1 \times 10^8\ \text{m}^{-3} \approx 410$ photons per cm³.

[page number: 8]
