# Transcripción VLM — Study Problems 5 (Lote Final)
**Origen:** PDF · 17 páginas · MD5: 1e850e82a367db938cb88e197c531d62 · Archivo: `SP Study Problems 5.pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [study5 · page-01]

# Transcription

=========================================================================

## Yachay Tech University

-------------------------------------------------------------------------

Statistical Physics : ECFN 1008, II SEM 2026

Prof. Eduardo V Ludena

Study Problems Set # 5

=========================================================================

**Microcanonical ensemble (5 problems)**

**Problem 1 – Two-level spin system, microcanonical entropy**

**Problem.** Consider $N$ non-interacting spin $\frac{1}{2}$ particles in a magnetic field $B$. Each spin has energies $\pm\mu B$. In the **microcanonical ensemble**, the total energy is fixed to $E$.

1. Express the number of up-spins $N_{\uparrow}$ in terms of $E$.

2. Compute the number of microstates $\Omega(E)$.

3. Obtain the entropy $S(E)$and show that in the limit $N \gg 1$ it is extensive.

**Solution.**

1. **Energy and up-spins.** Let $s_i = \pm 1$ and energy of spin $i$ be $-\mu B s_i$. Then

$$E = -\mu B \sum_{i=1}^{N} s_i.$$

If $N_{\uparrow}$ spins have s = +1and $N_{\downarrow} = N - N_{\uparrow}$ have s = $-1$,

$$\sum_{i} s_i = N_{\uparrow} - N_{\downarrow} = 2N_{\uparrow} - N.$$

Hence

$$E = -\mu B (2N_{\uparrow} - N) \Rightarrow N_{\uparrow} = \frac{N}{2} - \frac{E}{2\mu B}.$$

2. **Number of microstates.** For fixed $E$, $N_{\uparrow}$is fixed, so

$$\Omega(E) = \binom{N}{N_{\uparrow}} = \binom{N}{\frac{N}{2} - \frac{E}{2\mu B}}.$$

--- 
### [study5 · page-02]

3. **Entropy and extensivity.**

$$S(E) = k_B \ln \Omega(E) = k_B \ln \binom{N}{N_\uparrow}.$$

For large $N$, use Stirling:

$$\ln \binom{N}{N_\uparrow} \approx N \ln N - N_\uparrow \ln N_\uparrow - (N - N_\uparrow) \ln(N - N_\uparrow).$$

Define magnetization per spin $m = (2N_\uparrow - N)/N = -E/(\mu BN)$. Then

$$N_\uparrow = \frac{N(1+m)}{2}, \quad N - N_\uparrow = \frac{N(1-m)}{2}.$$

So

$$S(E) \approx N k_B \left[\ln 2 - \frac{1+m}{2} \ln(1+m) - \frac{1-m}{2} \ln(1-m)\right],$$

which is proportional to $N$: entropy is extensive.

**Problem 2 – Classical particle in a 1D box, microcanonical density of states**

**Problem.** A single classical particle of mass $m$moves in a 1D box of length $L$with Hamiltonian

$$H = \frac{p^2}{2m}.$$

In the microcanonical ensemble at energy $E$, compute the density of states $\Omega(E)$and the entropy $S(E)$. Comment on the dependence on $E$.

**Solution.**

Phase space: coordinate $x \in [0, L]$, momentum $p \in (-, \in\infty)$.

$$\Omega(E) = \frac{1}{h} \int_0^L dx \int_{-\infty}^{\infty} dp \ \delta\left(E - \frac{p^2}{2m}\right).$$

The $x$-integral gives $L$. For the $p$-integral:

$$\int_{-\infty}^{\infty} dp \ \delta\left(E - \frac{p^2}{2m}\right) = \sum_{p=\pm\sqrt{2mE}} \frac{1}{\left|\frac{d}{dp}\left(\frac{p^2}{2m}\right)\right|} = \frac{2m}{\sqrt{2mE}} = \sqrt{\frac{2m}{E}}.$$

[red text] Here goes a detailed explanation of the transformation of the integral into a summation:

--- 
### [study5 · page-03]

We're looking at the integral

$$I(E) = \int_{-\infty}^{\infty} d\,p\ \delta\left(E - \frac{p^2}{2m}\right).$$

The key idea is: the delta function $\delta\big(f(p)\big)$ can be rewritten as a sum over the **zeros** of $f(p)$, with appropriate Jacobian factors.

**1. Identify the zeros of the argument**

Define

$$f(p) = E - \frac{p^2}{2m}.$$

We need the values of $p$ such that $f(p) = 0$:

$$E - \frac{p^2}{2m} = 0 \ \Rightarrow\ \frac{p^2}{2m} = E \ \Rightarrow\ p^2 = 2mE \ \Rightarrow\ p = \pm\sqrt{2mE}.$$

So $f(p)$ has **two simple zeros**:

$$p_1 = +\sqrt{2mE},\ p_2 = -\sqrt{2mE}.$$

**2. Use the general delta-function identity**

For a function $f(p)$ with isolated simple zeros $p_i$, we have

$$\delta\big(f(p)\big) = \sum_i \frac{\delta(p - p_i)}{|f'(p_i)|}.$$

[The following section appears in blue text, apparently pasted from another source:]

[The expression for the composition of the Dirac delta function with a smooth function $\delta(f(x))$ in terms of a summation over its simple zeros $x_i$ (where $f(x_i) = 0$) is given by: [1, 2]

$$\delta(f(x)) = \sum_{i} \frac{\delta(x - x_i)}{\vert{}f'(x_i)\vert{}}$$

**Key Components of the Formula**

- $\delta(f(x))$: The Dirac delta distribution evaluated with a function argument.
- $x_i$: The simple roots or zeros of the function, which satisfy $f(x_i) = 0$.
- $f'(x_i)$: The first derivative of $f(x)$ evaluated at each zero $x_i$.
- $\vert{}f'(x_i)\vert{}$: The absolute value of the derivative, which acts as a scaling factor (Jacobian) to preserve the total weight/integral of the delta peaks when transformed. [1, 2, 3]

[1] https://math.libretexts.org

[2] https://proofwiki.org

--- 
### [study5 · page-04]

[3] [https://www.youtube.com]

Here,

$$f(p) = E - \frac{p^2}{2m} \;\Rightarrow\; f'(p) = -\frac{p}{m}.$$

Evaluate at the zeros:

- At $p_1 = +\sqrt{2mE}$:

$$f'(p_1) = -\frac{\sqrt{2mE}}{m}, \; |f'(p_1)| = \frac{\sqrt{2mE}}{m}.$$

- At $p_2 = -\sqrt{2mE}$:

$$f'(p_2) = -\frac{-\sqrt{2mE}}{m} = \frac{\sqrt{2mE}}{m}, \; |f'(p_2)| = \frac{\sqrt{2mE}}{m}.$$

Thus

$$\delta\left(E - \frac{p^2}{2m}\right) = \frac{\delta\left(p - \sqrt{2mE}\right)}{\sqrt{2mE}/m} + \frac{\delta\left(p + \sqrt{2mE}\right)}{\sqrt{2mE}/m}.$$

This is exactly the **"sum over roots"** representation: the integral over $p$ becomes a sum of contributions from each root.

**3. Perform the integral using the sum of delta functions**

Now plug this into the integral:

$$I(E) = \int_{-\infty}^{\infty} d\,p \;\, \delta\left(E - \frac{p^2}{2m}\right) = \int_{-\infty}^{\infty} d\,p \,\left[\frac{\delta\left(p - \sqrt{2mE}\right)}{\sqrt{2mE}/m} + \frac{\delta\left(p + \sqrt{2mE}\right)}{\sqrt{2mE}/m}\right].$$

Use

$$\int_{-\infty}^{\infty} d\,p \;\, \delta(p - a) = 1$$

for any real $a$. So

$$I(E) = \frac{1}{\sqrt{2mE}/m} + \frac{1}{\sqrt{2mE}/m} = 2 \cdot \frac{m}{\sqrt{2mE}} = \sqrt{\frac{2m}{E}}.$$

So the "transformation into a summation" is precisely the application of the identity

--- 
### [study5 · page-05]

$$\delta\big(f(p)\big) = \sum_i \frac{\delta(p - p_i)}{|\ f'(p_i)\ |},$$

where the sum runs over all roots $p_i$ of $f(p)$.

%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

Thus

$$\Omega(E) = \frac{L}{h}\sqrt{\frac{2m}{E}}.$$

Entropy:

$$S(E) = k_B \ln\Omega\,(E) = k_B\left[\ln L + \frac{1}{2}\ln(2m) - \ln h - \frac{1}{2}\ln E\right].$$

So

$$\frac{\partial S}{\partial E} = -\frac{k_B}{2E},\ T = \left(\frac{\partial S}{\partial E}\right)^{-1} = -\frac{2E}{k_B},$$

which is unphysical (negative temperature) for a single degree of freedom—again illustrating that a proper thermodynamic temperature requires many degrees of freedom.

**Problem 3 – Microcanonical ideal gas: density of states via phase-space volume**

**Problem.** For a 3D classical ideal gas of $N$ particles, derive the microcanonical density of states $\Omega(E)$ by first computing the phase-space volume $\Gamma(E)$ with energy less than $E$, and then differentiating $\Omega(E) = \partial\Gamma/\partial E$.

**Solution.**

Hamiltonian:

$$H = \sum_{i=1}^{N} \frac{p_i^2}{2m}.$$

Phase-space volume:

$$\Gamma(E) = \frac{1}{N!\ h^{3N}}\int\, d^{3N}\,q\; d^{3N}p\ \Theta(E - H).$$

Configuration integral: $V^N$. Momentum space: region $\sum_i p_i^2 \leq 2mE$, a $3N$-dimensional sphere of radius $\sqrt{2mE}$. Volume:

--- 
### [study5 · page-06]

$$\int\, d^{3N}\,p\ \Theta(E-H) = \frac{\pi^{3N/2}}{\Gamma(3N/2+1)}(2mE)^{3N/2}.$$

Thus

$$\Gamma(E) = \frac{V^N}{N!\,h^{3N}}\frac{\pi^{3N/2}}{\Gamma(3N/2+1)}\,(2mE)^{3N/2}.$$

Differentiate:

$$\Omega(E) = \frac{\partial\Gamma}{\partial E} = \frac{V^N}{N!\,h^{3N}}\frac{\pi^{3N/2}}{\Gamma(3N/2+1)}\,\frac{3N}{2}\,(2m)^{3N/2}E^{3N/2-1}.$$

Using $\Gamma(z+1) = z\Gamma(z)$,

$$\frac{3N}{2}\,\frac{1}{\Gamma(3N/2+1)} = \frac{1}{\Gamma(3N/2)},$$

so

$$\Omega(E) = \frac{V^N}{N!\,h^{3N}}\,\frac{(2\pi m E)^{3N/2}}{\Gamma(3N/2)},$$

recovering the standard result.

**Problem 4 – Microcanonical temperature of an Einstein solid**

**Problem.** An Einstein solid consists of $N$ identical quantum oscillators of frequency $\omega$. The total energy is

$$E = \hbar\omega\left(q + \frac{N}{2}\right),$$

where $q$ is the total number of excitation quanta. In the microcanonical ensemble, $q$ is fixed.

1. Show that the number of microstates is

$$\Omega(q,N) = \binom{q+N-1}{q}.$$

2. Compute the entropy $S(q,N)$.

3. Derive the temperature $T$ as a function of $q$ and $N$ in the limit $q,N \gg 1$.

**Solution.**

1. **Counting microstates.** Distributing $q$ indistinguishable quanta among $N$ distinguishable oscillators is a stars-and-bars problem:

--- 
### [study5 · page-07]

$$\Omega(q, N) = \binom{q + N - 1}{q}.$$

2. **Entropy.**

$$S(q, N) = k_B \ln \binom{q + N - 1}{q}.$$

3. **Temperature.** Use Stirling for large $q$, $N$:

$$\ln \binom{q + N}{q} \approx (q + N)\ln(q + N) - q \ln q - N \ln N.$$

Let $u = q/N$. Then

$$S \approx N k_B \left[ (1 + u)\ln(1 + u) - u \ln u \right].$$

Energy:

$$E \approx \hbar\omega q = \hbar\omega N u.$$

So

$$\frac{1}{T} = \left( \frac{\partial S}{\partial E} \right)_{\!\!N} = \frac{1}{\hbar\omega N} \frac{\partial S}{\partial u}.$$

Compute

$$\frac{\partial S}{\partial u} = N k_B \left[ \ln(1 + u) + \frac{1 + u}{1 + u} - \ln u - 1 \right] = N k_B \left[ \ln \frac{1 + u}{u} \right].$$

Hence

$$\frac{1}{T} = \frac{k_B}{\hbar\omega} \ln \frac{1 + u}{u} \;\Rightarrow\; T = \frac{\hbar\omega}{k_B} \left[ \ln \left( 1 + \frac{1}{u} \right) \right]^{-1}.$$

**Problem 5 – Equivalence of microcanonical and canonical for Einstein solid (qualitative + short math)**

**Problem.** For the Einstein solid of Problem 4, show qualitatively (and with a short calculation) that in the limit $N \gg 1$, the microcanonical temperature obtained from $S(E)$ coincides with the canonical result

$$\langle E \rangle = N \frac{\hbar\omega}{2} + N \frac{\hbar\omega}{e^{\beta\hbar\omega} - 1}.$$

**Solution.**

--- 
### [study5 · page-08]

Canonical ensemble gives average excitation quanta per oscillator:

$$\langle n \rangle = \frac{1}{e^{\beta \hbar \omega} - 1}.$$

Thus

$$\langle q \rangle = N \langle n \rangle = \frac{N}{e^{\beta \hbar \omega} - 1}.$$

From Problem 4, microcanonical temperature relates $u = \frac{q}{N}$ to $T$ via

$$\frac{1}{T} = \frac{k_B}{\hbar \omega} \ln \frac{1+u}{u}.$$

Set $u = \langle n \rangle$. Then

$$\ln \frac{1+u}{u} = \ln \left( 1 + \frac{1}{u} \right) = \ln \left( 1 + e^{\beta \hbar \omega} - 1 \right) - \ln \left( e^{\beta \hbar \omega} - 1 \right) = \ln \, e^{\beta \hbar \omega} = \beta \hbar \omega.$$

So

$$\frac{1}{T} = \frac{k_B}{\hbar \omega} \beta \hbar \omega = \frac{1}{T'},$$

showing consistency of microcanonical and canonical temperatures in the thermodynamic limit.

**Canonical ensemble (5 problems)**

**Problem 6 – Classical 3D harmonic oscillator in canonical ensemble**

**Problem.** A classical 3D harmonic oscillator has Hamiltonian

$$H = \sum_{\alpha=x,y,z} \left[ \frac{p_\alpha^2}{2m} + \frac{1}{2} m \omega^2 x_\alpha^2 \right].$$

Using the canonical ensemble at temperature $T$, compute:

1. The partition function $Z$.
2. The average energy $\langle E \rangle$.
3. The heat capacity $C_V$.

**Solution.**

1. **Partition function.** Factorization over coordinates:

$$Z = \frac{1}{h^3} \prod_\alpha \int \, dx_\alpha \, dp_\alpha \, \, e^{-\beta \left( \frac{p_\alpha^2}{2m} + \frac{1}{2} m \omega^2 x_\alpha^2 \right)}.$$

--- 
### [study5 · page-09]

Each dimension:

$$\int_{-\infty}^{\infty} d\,p_{\alpha}\ e^{-\beta p_{\alpha}^2/(2m)} = \sqrt{2\pi m/\beta}, \quad \int_{-\infty}^{\infty} d\,x_{\alpha}\ e^{-\beta m\omega^2 x_{\alpha}^2/2} = \sqrt{2\pi/(\beta m\omega^2)}.$$

Product per dimension:

$$\frac{1}{h} \cdot \frac{2\pi}{\beta\omega}.$$

Thus

$$Z = \left(\frac{2\pi}{\beta\omega h}\right)^3.$$

2. **Average energy.** For each quadratic degree of freedom, equipartition gives $\frac{1}{2}k_BT$. There are 6 quadratic terms (3 coordinates + 3 momenta), so

$$\langle E\rangle = 6\cdot\frac{1}{2}k_BT = 3k_BT.$$

3. **Heat capacity.**

$$C_V = \left(\frac{\partial\langle E\rangle}{\partial T}\right)_V = 3k_B.$$

**Problem 7 – Rigid rotor in canonical ensemble**

**Problem.** Consider a **quantum rigid rotor** (e.g., a diatomic molecule) with energy levels

$$E_J = \frac{\hbar^2}{2I}J(J+1),\ J = 0,1,2,\ ...$$

and degeneracy $g_J = 2J+1$.

1. Write the canonical partition function $Z(T)$.
2. Obtain the high-temperature approximation for $Z(T)$.
3. Find the average energy $\langle E\rangle$ in this high-$T$ limit.

**Solution.**

1. **Partition function.**

$$Z(T) = \sum_{J=0}^{\infty}\left(2J+1\right)\exp\left[-\beta\,\frac{\hbar^2}{2I}J(J+1)\right].$$

--- 
### [study5 · page-10]

2. **High-*T* approximation.** At high $T$, many $J$ are populated; approximate sum by integral:

$$Z \approx \int_0^{\infty} dJ \ (2J+1)\exp\left[-\beta\,\frac{\hbar^2}{2I}J(J+1)\right].$$

For large $J$, $J(J+1) \approx J^2$, and $2J+1 \approx 2J$:

$$Z \approx \int_0^{\infty} 2J e^{-\beta\frac{\hbar^2}{2I}J^2}\, dJ = \frac{I}{\beta\,\hbar^2}.$$

More precisely, one finds

$$Z \approx \frac{T}{\theta_{\text{rot}}}, \quad \theta_{\text{rot}} = \frac{\hbar^2}{2I k_B}.$$

3. **Average energy.**

$$\langle E\rangle = -\frac{\partial}{\partial \beta}\ln Z \approx -\frac{\partial}{\partial \beta}\ln\left(\frac{I}{\beta\,\hbar^2}\right) = \frac{1}{\beta} = k_B T.$$

So the rotor contributes $k_B T$ to the internal energy (two rotational degrees of freedom).

**Problem 8 – Canonical ensemble: Einstein solid (explicit partition function)**

**Problem.** For the Einstein solid of $N$ oscillators with frequency $\omega$, compute in the canonical ensemble:

1. The partition function $Z_N$.
2. The average energy $\langle E\rangle$.
3. The heat capacity $C_V$.

**Solution.**

Single oscillator:

$$E_n = \hbar\omega\left(n+\frac{1}{2}\right), \ n = 0,1,2,\ \dots$$

Partition function:

$$Z_1 = \sum_{n=0}^{\infty} e^{-\beta\hbar\omega(n+1/2)} = e^{-\beta\hbar\omega/2}\sum_{n=0}^{\infty} e^{-\beta\hbar\omega n} = \frac{e^{-\beta\hbar\omega/2}}{1-e^{-\beta\hbar\omega}}.$$

For $N$ independent oscillators:

$$Z_N = Z_1^N.$$

Average energy:

--- 
### [study5 · page-11]

$$\langle E\rangle = -\frac{\partial}{\partial \beta} \ln Z_N = -N \frac{\partial}{\partial \beta} \ln Z_1 = N\left[\frac{\hbar\omega}{2} + \frac{\hbar\omega}{e^{\beta\hbar\omega} - 1}\right].$$

Heat capacity:

$$C_V = \frac{\partial \langle E\rangle}{\partial T} = Nk_B(\beta\hbar\omega)^2 \frac{e^{\beta\hbar\omega}}{(e^{\beta\hbar\omega} - 1)^2}.$$

**Problem 9 – Canonical ensemble: 1D Ising chain without interactions (independent spins)**

**Problem.** Consider $N$ independent spin-$\frac{1}{2}$ particles in a magnetic field $B$, with energies $\pm\mu B$. Using the canonical ensemble:

1. Compute the partition function $Z_N$.
2. Find the magnetization $M$.
3. Show that the susceptibility obeys Curie's law.

**Solution.**

Single spin:

$$Z_1 = e^{-\beta\mu B} + e^{\beta\mu B} = 2\cosh(\beta\mu B).$$

Thus

$$Z_N = Z_1^N.$$

Magnetization:

$$M = N\mu\langle s\rangle, \ s = \pm 1.$$

Average spin:

$$\langle s\rangle = \frac{e^{\beta\mu B} - e^{-\beta\mu B}}{e^{\beta\mu B} + e^{-\beta\mu B}} = \tanh(\beta\mu B).$$

So

$$M = N\mu\tanh(\beta\mu B).$$

Susceptibility:

$$\chi = \left(\frac{\partial M}{\partial B}\right)_T = N\mu^2\beta \ \mathrm{sech}^2(\beta\mu B).$$

High-$T$ (small $\beta\mu B$):

--- 
### [study5 · page-12]

$$\mathrm{sech}^2(\beta\mu B) \approx 1 \Rightarrow \chi \approx \frac{N\mu^2}{k_B T},$$

Curie's law.

**Problem 10 – Canonical fluctuations of particle number in a subsystem**

**Problem.** A large canonical system of $N$ non-interacting particles is partitioned into two subsystems A and B, with volumes $V_A$ and $V_B$ ($V_A + V_B = V$). Particles can move freely between A and B, but the total $N$ is fixed.

1. Show that the probability that subsystem A contains $N_A$ particles is binomial.
2. Compute the mean $\langle N_A \rangle$ and variance $(\Delta N_A)^2$.
3. Show that the relative fluctuation $\frac{\Delta N_A}{\langle N_A \rangle}$ scales as $1/\sqrt{N}$.

**Solution.**

1. **Binomial distribution.** In an ideal gas, each particle is equally likely to be in A or B, with probability $p = V_A/V$. The number of particles in A is binomial:

$$P(N_A) = \binom{N}{N_A} p^{N_A} (1-p)^{N-N_A}.$$

2. **Mean and variance.** For binomial:

$$\langle N_A \rangle = Np = N\frac{V_A}{V}, \ (\Delta N_A)^2 = Np(1-p) = N\frac{V_A}{V}\left(1 - \frac{V_A}{V}\right).$$

3. **Relative fluctuation.**

$$\frac{\Delta N_A}{\langle N_A \rangle} = \frac{\sqrt{Np(1-p)}}{Np} = \sqrt{\frac{1-p}{Np}} \sim \frac{1}{\sqrt{N}},$$

so fluctuations become negligible for macroscopic $N$.

**Grand canonical ensemble (5 problems)**

**Problem 11 – Grand canonical ideal gas: thermodynamic potentials**

**Problem.** For a classical ideal gas in the grand canonical ensemble at $(T, V, \mu)$, the grand partition function is

$$\Xi = \exp\left(e^{\beta\mu}\frac{V}{\lambda^3}\right), \ \lambda = \sqrt{\frac{2\pi\hbar^2}{mk_B T}}.$$

Compute:

1. The grand potential $\Phi_G$.

--- 
### [study5 · page-13]

2. The average particle number $\langle N\rangle$.

3. The entropy $S$.

**Solution.**

1. **Grand potential.**

$$\Phi_G = -k_B T \ln \Xi = -k_B T e^{\beta\mu}\frac{V}{\lambda^3}.$$

2. **Average particle number.**

$$\langle N\rangle = -\left(\frac{\partial \Phi_G}{\partial \mu}\right)_{T,V} = k_B T \frac{\partial}{\partial \mu}\left(e^{\beta\mu}\frac{V}{\lambda^3}\right) = e^{\beta\mu}\frac{V}{\lambda^3}.$$

3. **Entropy.** Use

$$S = -\left(\frac{\partial \Phi_G}{\partial T}\right)_{V,\mu}.$$

Write $\lambda^{-3} = AT^{3/2}$ with $A$ constant. Then

$$\Phi_G = -k_B T e^{\beta\mu} V A T^{3/2} = -k_B V A e^{\beta\mu} T^{5/2}.$$

Differentiate:

$$S = -\frac{\partial \Phi_G}{\partial T} = k_B V A e^{\beta\mu}\left(\frac{5}{2}T^{3/2} + T^{5/2}\frac{\partial}{\partial T}(\beta\mu)\right).$$

Since $\beta = 1/(k_B T)$,

$$\frac{\partial}{\partial T}(\beta\mu) = -\frac{\mu}{k_B T^2}.$$

Thus

$$S = k_B V A e^{\beta\mu}\left[\frac{5}{2}T^{3/2} - \frac{\mu}{k_B}T^{1/2}\right].$$

Using $\langle N\rangle = V A e^{\beta\mu}T^{3/2}$,

$$S = \left(\frac{5}{2}k_B - \frac{\mu}{T}\right)\langle N\rangle,$$

consistent with the Sackur–Tetrode form.

**Problem 12 – Grand canonical ensemble: lattice gas (non-interacting)**

--- 
### [study5 · page-14]

**Problem.** Consider a lattice gas with $M$ sites, each of which can be either empty or occupied by one particle (no interactions). In the grand canonical ensemble at $(T, \mu)$:

1. Compute the grand partition function $\Xi$.
2. Find the average occupation $\langle n \rangle$ per site.
3. Show that the total particle number fluctuations scale as $\sqrt{M}$.

**Solution.**

1. **Grand partition function.** For a single site, allowed states: $n = 0, 1$ with energies 0 (take zero) and chemical potential $\mu$. Grand weight:

$$\Xi_1 = 1 + e^{\beta\mu}.$$

For $M$ independent sites:

$$\Xi = \Xi_1^M = \left(1 + e^{\beta\mu}\right)^M.$$

2. **Average occupation per site.** Probability of occupation:

$$P(n = 1) = \frac{e^{\beta\mu}}{1 + e^{\beta\mu}},$$

so

$$\langle n \rangle = \frac{e^{\beta\mu}}{1 + e^{\beta\mu}}.$$

3. **Fluctuations.** Total particle number:

$$N = \sum_{i=1}^{M} n_i.$$

Each $n_i$ is Bernoulli with mean $\langle n \rangle$ and variance $\langle n \rangle (1 - \langle n \rangle)$. Thus

$$(\Delta N)^2 = M\langle n \rangle(1 - \langle n \rangle),\ \Delta N \sim \sqrt{M}.$$

Relative fluctuation:

$$\frac{\Delta N}{\langle N \rangle} = \frac{\sqrt{M\langle n \rangle(1 - \langle n \rangle)}}{M\langle n \rangle} \sim \frac{1}{\sqrt{M}},$$

vanishing in the thermodynamic limit.

**Problem 13 – Grand canonical ensemble: non-interacting bosons in a 1D box (qualitative)**

--- 
### [study5 · page-15]

**Problem.** Non-interacting bosons in a 1D infinite potential well of length $L$ have single-particle energies

$$\varepsilon_n = \frac{\pi^2 \hbar^2 n^2}{2mL^2},\ n = 1, 2, \dots$$

In the grand canonical ensemble at $(T,\mu)$:

1. Write the grand partition function $\Xi$.
2. Give the expression for the average occupation number $\langle n_n \rangle$.
3. Write the expression for the average total particle number $\langle N \rangle$.

**Solution.**

1. **Grand partition function.** For bosons, each level can have $0,1,2,\dots$ particles. For level $n$:

$$\Xi_n = \sum_{k=0}^{\infty} e^{-\beta(\varepsilon_n - \mu)k} = \frac{1}{1 - e^{-\beta(\varepsilon_n - \mu)}}.$$

Thus

$$\Xi = \prod_{n=1}^{\infty} \Xi_n = \prod_{n=1}^{\infty} \frac{1}{1 - e^{-\beta(\varepsilon_n - \mu)}}.$$

2. **Average occupation.** Bose–Einstein distribution:

$$\langle n_n \rangle = \frac{1}{e^{\beta(\varepsilon_n - \mu)} - 1}.$$

3. **Average total particle number.**

$$\langle N \rangle = \sum_{n=1}^{\infty} \langle n_n \rangle = \sum_{n=1}^{\infty} \frac{1}{e^{\beta(\varepsilon_n - \mu)} - 1}.$$

**Problem 14 – Grand canonical ensemble: Fermi gas in 3D (density of states approach)**

**Problem.** Consider non-interacting spin-$\frac{1}{2}$ fermions in a 3D box of volume $V$. In the grand canonical ensemble at $(T,\mu)$:

1. Write the expression for the average particle number $\langle N \rangle$using the density of states $g(\varepsilon)$.
2. Give $g(\varepsilon)$for free particles in 3D.
3. Write the expression for the average energy $\langle E \rangle$.

**Solution.**

--- 
### [study5 · page-16]

1. **Average particle number**. Fermi–Dirac distribution:

$$f(\varepsilon) = \frac{1}{e^{\beta(\varepsilon-\mu)} + 1}.$$

Then

$$\langle N \rangle = \int_0^\infty g(\varepsilon) f(\varepsilon)\, d\varepsilon.$$

2. **Density of states**. For free particles in 3D with spin-$\frac{1}{2}$ (factor 2 for spin):

$$g(\varepsilon) = \frac{V}{2\pi^2} \left( \frac{2m}{\hbar^2} \right)^{3/2} \sqrt{\varepsilon}.$$

3. **Average energy**.

$$\langle E \rangle = \int_0^\infty \varepsilon\, g(\varepsilon) f(\varepsilon)\, d\varepsilon.$$

At $T = 0$, this yields the standard Fermi energy and ground-state energy; at finite $T$, one uses Sommerfeld expansion.

**Problem 15 – Equivalence of canonical and grand canonical for ideal gas (fluctuations of N)**

**Problem.** For a classical ideal gas, compare the canonical ensemble (fixed $N$) and grand canonical ensemble (fluctuating $N$):

1. Show that in the grand canonical ensemble, the variance of $N$ is

$$(\Delta N)^2 = \langle N \rangle.$$

2. Show that the relative fluctuation $\frac{\Delta N}{\langle N \rangle}$ scales as $1/\sqrt{\langle N \rangle}$.

3. Explain why this implies equivalence of canonical and grand canonical ensembles for macroscopic systems.

**Solution.**

1. **Variance of** $N$. From Problem 6 (previous set), $P(N)$ is Poisson with mean $\overline{N} = \langle N \rangle$. For Poisson:

$$(\Delta N)^2 = \overline{N} = \langle N \rangle.$$

2. **Relative fluctuation.**

$$\frac{\Delta N}{\langle N \rangle} = \frac{\sqrt{\langle N \rangle}}{\langle N \rangle} = \frac{1}{\sqrt{\langle N \rangle}}.$$

--- 
### [study5 · page-17]

3. **Equivalence of ensembles.** For macroscopic systems, $\langle N \rangle \sim 10^{23}$, so $\Delta N / \langle N \rangle \sim 10^{-11}$ or smaller. Thus, although $N$ fluctuates in the grand canonical ensemble, these fluctuations are negligible on thermodynamic scales, and both ensembles predict the same macroscopic properties.

If you'd like, I can turn both the homework and study sets into a single LaTeX file with consistent numbering and environments (e.g., \section*{Microcanonical Ensemble}, \begin{problem}...\end{problem}, \begin{solution}...\end{solution}) ready for your course notes.
