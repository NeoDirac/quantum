# Transcripción VLM — Nota 21 — Quantum Statistics Problems (Lote 2)
**Origen:** PDF escaneado · 15 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n21 · page-01]

# Nota 21 — Quantum Statistics Problems

**Page 1 of 15**

(21) [circled] **Statistical Physics** [underlined] — 26-4-2025 (1) [circled]

**Problems on Quantum Statistics** [underlined]

**1.-** Consider 2 non-interacting identical particles satisfying $\hat{H}\,\Psi^{(1,2)}_m = E_m\,\Psi^{(1,2)}_m$

We can have $M$ energy levels which form a set $\{E_n\}_{n=1}^{M}$. For each $n$ level, we have a two-particle wavefunction which can be symmetric or antisymmetric

$$\Psi^{sym}_{n}(1,2) \equiv \Psi_{n_1,n_2}(sym;\,1,2) = \frac{1}{\sqrt{2}}\left(\psi_{n_1,m_1}(1)\,\psi_{n_2,m_2}(2) + \psi_{n_2,m_2}(1)\,\psi_{n_1,m_1}(2)\right)$$

$$\Psi^{antisym}_{n}(1,2) \equiv \Psi_{n_1,n_2}(antisym;\,1,2) = \frac{1}{\sqrt{2}}\left(\quad\quad\quad - \quad\quad\right)$$

[Note: the antisymmetric wavefunction's terms inside the parentheses are blank/incomplete in the original]

The energy of each particle is
$$E_{m_1} = n_1\,\epsilon \quad\quad \text{But for every energy level } E_n\text{, there are } (2\,n_1+1)$$
$$\text{degenerate states. So } m_1 \text{ can take any one of the } 1, 2, \sim 2n_1+1 \text{ values}$$

Since the particles are non-interacting
$$E_m = \epsilon_{m_1} + \epsilon_{m_2} = n_1\,\epsilon + n_2\,\epsilon$$

The total energy of the system is $E = N\epsilon$
So we need to consider pairs of quantum numbers of the form $n_1 = n$, $n_2 = N-n$

$$E_m = n_1\,\epsilon + n_2\,\epsilon = n\,\epsilon + (N-n)\,\epsilon = N\epsilon$$

--- 
### [n21 · page-02]

② (circled page number, top right)

So the total energy of the system
is $E_n = n\,\epsilon + (N-n)\,\epsilon$  where  $n = 0, 1, 2 \cdots N$

So, we can have $N$ energy levels satisfying this condition $E_0, E_1, \cdots E_N$ , each one with a degeneracy  $m = 1, \cdots (2n+1)$

So for  $n = 0$   $m = 1$
$n = 1$   $m = 1, 2, 3$
$n = 2$   $m = 1, 2, 3, 4, 5$
etc

Two cases
$N$ is odd    $n_1 = n$   $n_2 = N - n$
$n = 0, 1, \cdots \frac{(N-1)}{2}$

$N$ is even   $n_1 = n$   $n_2 = N - n$
$n = 0, 1, \cdots \frac{N}{2}$

[horizontal dividing line]

For symmetric states ( <u>Bosons</u> ) if
$n_1 \neq n_2$  there are  $(2n_1+1)(2n_2+1)$
different  $\Psi^{\text{sym}}_{n_1 n_2}(1,2)$  states

So the total number of different
states with  $\underset{(N-1)/2}{\text{Energg}}$  $E_n = N\epsilon$  is

$$\Omega^{\text{BE}}_{\text{odd}}(E) = \sum_{n=0}^{(N-1)/2} (2n+1)\,\bigl(2(N-n)+1\bigr)$$

$$= \sum_{n=0}^{(N-1)/2} \bigl( 4n(N-n) + 2n + 2(N-n) + 1 \bigr)$$

--- 
### [n21 · page-03]

[Page number "3" circled in top-right corner]

$$\Omega^{\,BE}_{odd}(E) = \sum_{n=0}^{(N-1)/2} \left\{ \, 4\,nN - 4n^2 + 2n + 2N - 2n + 1 \,\right\}$$

$$= \sum_{n=0}^{(N-1)/2} \left\{ \, 4\,nN - 4n^2 + (2N+1) \,\right\}$$

$$= 4N \sum_{n=0}^{(N-1)/2} n \;-\; 4\sum_{n=0}^{(N-1)/2} n^2 \;+\; (2N+1)\sum_{n=0}^{(N-1)/2} 1$$

From the summation formulas

$$\sum_{n=0}^{(N-1)/2} n \;=\; \frac{1}{2}\left(\frac{N-1}{2}\right)\left(\frac{N-1}{2}+1\right) = \frac{1}{8}\,(N-1)(N+1)$$

$$\sum_{n=0}^{(N-1)/2} n^2 = \frac{1}{6}\left(\frac{N-1}{2}\right)\left(\frac{N-1}{2}+1\right)\left(2\left(\frac{N-1}{2}\right)+1\right)$$

$$= \frac{1}{24}\,(N-1)\,(N+1)\,N$$

$$\sum_{n=0}^{(N-1)/2} 1 \;=\; \frac{(N-1)}{2} + 1 \quad \left\{ \begin{array}{l} \text{There are } (N-1)/2 \text{ terms}\\ \text{counting from } n=1.\\ \text{We add another one for } n=0 \end{array} \right.$$

Usrug these formulas to calculate $\Omega^{BE}_{odd}(E)$ we get

$$\Omega^{BE}_{odd}(E) = \frac{1}{3}\,N^3 + N^2 + \frac{7}{6}\,N + \frac{1}{2}$$

Example $N = 1$ $\quad \Omega^{BE}_{1}(E) = \frac{1}{3} + 1 + \frac{7}{6} + \frac{1}{2}$

[Left margin annotation, underlined: "three degenerate states" ... "for $n_2=1$ when $n_1=0$"]

$$= \frac{2}{6} + \frac{6}{6} + \frac{7}{6} + \frac{3}{6} = \frac{18}{6} = 3$$

[Small table:]

|  | 1 | 2 | 3 |
|---|---|---|---|
|  | $\varepsilon$ | $0$ | $0$ |
|  | $0$ | $\varepsilon$ | $0$ |
|  | $0$ | $0$ | $\varepsilon$ |

$E = N\varepsilon$ when $N=1$

$\Rightarrow E = \varepsilon$ $\quad n_1 = 0$

$n_2 = N - n_1 = 1 - 0 = 1$

For $n_2 = 1$ there are 3 states

--- 
### [n21 · page-04]

[Top right corner: circled page number "4"]

For $n$ even

$$\Omega^{BE}_{even}(E) = \sum_{n=0}^{N/2} \left[\, (2n+1)\left(2(N-n)+1\right) \,\right]$$

$$= 4N \sum_{n=0}^{N/2} n \;-\; 4 \sum_{n=0}^{N/2} n^2 \;+\; (2N+1) \sum_{n=0}^{N/2}$$

Using $\displaystyle\sum_{n=0}^{N/2} n = \frac{1}{2}\left(\frac{N}{2}\right)\left[\left(\frac{N}{2}\right)+1\right] = \frac{N^2}{8} + \frac{N}{4}$

$$\sum_{n=0}^{N/2} n^2 = \frac{1}{6}\left(\frac{N}{2}\right)\left[\left(\frac{N}{2}\right)+1\right]\left[2\left(\frac{N}{2}\right)+1\right]$$

$$= \frac{1}{24}\, N \;(N+2)(N+1) = \frac{N^3}{24} + \frac{N^2}{8} + \frac{N}{12}$$

$$\sum_{n=0}^{N/2} = \left(\frac{N}{2}+1\right) \qquad \left\{ \begin{array}{l} \text{Their are $N/2$ terms from} \\ \text{1 to $N/2$. We add one} \\ \text{more for $n=0$} \end{array} \right.$$

$$\Omega^{BE}_{even}(E) = 4N\left(\frac{N^2}{8} + \frac{N}{4}\right) - 4\left(\frac{N^3}{24} + \frac{N^2}{8} + \frac{N}{12}\right)$$

$$+ (2N+1)\left(\frac{N}{2}+1\right)$$

$$= \frac{1}{3}N^3 + \frac{3}{2}N^2 + \frac{13}{6}N + 1$$

Example : $N = 2$  $\quad n = 0 \;\left\{\begin{array}{l} n_1 = 0\,,\; n_2 = 2 \end{array}\right\}$

$\phantom{\text{Example : } N=2} \quad n = 1 \;\left\{\begin{array}{l} n_1 = 1\,,\; n_2 = 1 \end{array}\right\}$

$\dfrac{N}{2} = 1$

$$\Omega^{BE}_{even}(E) = \frac{1}{3}(2)^3 + \frac{3}{2}(2)^2 + \frac{13}{6}(2) + 1$$

$$= \frac{8}{3} + 6 + \frac{13}{3} + 1 \;=\; \frac{8 + 18 + 13 + 3}{3} = \frac{42}{3} = 14$$

Degeneracy  $\quad n_1 = 0 \quad g_{n_1} = 1 \qquad n_2 = 2 \quad g_{n_2} = 5$

Total degeneracy per state $n=0$: $1 \times 5 = 5 = g_{n_1}\,g_{n_2}$

$n_1 = 1 \quad g_{n_1} = 3 \qquad n_2 = 1 \quad g_{n_2} = 3$

Total $= 5 + 9 = 14$  $\quad$ Total deg. per state $n=1$: $\;3 \times 3 = 9 = g_{n_1}\,g_{n_2}$

--- 
### [n21 · page-05]

*Page marked "⑤" in top right corner (circle)*

The available symmetric wave functions for Bosons are (for $N=2$)

$$\begin{array}{cccc} n_1 & m_1 & n_2 & m_2 \\ 0 & 0 & 2 & \begin{cases} \text{[vertical text: up to 9 total]} \end{cases} \end{array} \;\; \begin{cases} \psi_{0,0}^{(1)}\,\psi_{2,1}^{(2)} + \psi_{2,1}^{(1)}\,\psi_{0,1}^{(2)} \\ \psi_{0,1}^{(1)}\,\psi_{2,1,2}^{(2)} \;+ \\ \psi_{0,1}^{(1)}\,\psi_{2,1,3}^{(2)} \\ \psi_{0,1}^{(1)}\,\psi_{2,1,4}^{(2)} \\ \psi_{0,1}^{(1)}\,\psi_{2,1,5}^{(2)} \end{cases}$$

$\begin{array}{cccc} n_1 & m_1 & n_2 & m_2 \\ 1 & \begin{cases} 1 \\ \tfrac{1}{2} \\ \tfrac{1}{3} \end{cases} & 1 & \begin{cases} \tfrac{1}{2} \\ \tfrac{1}{3} \end{cases} \end{array}$

*[Brace labeled "9" enclosing three groups, each labeled "3":]*

$$\begin{cases} 3\begin{cases} \psi_{1,1}^{(1)}\,\psi_{1,1}^{(2)} + \\ \psi_{1,1}^{(1)}\,\psi_{1,2}^{(2)} + \\ \psi_{1,1}^{(1)}\,\psi_{1,3}^{(2)} + \end{cases} \\ 3\begin{cases} \psi_{1,2}^{(1)}\,\psi_{1,2}^{(2)} + \\ \psi_{1,2}^{(1)}\,\psi_{1,2}^{(2)} + \\ \psi_{1,2}^{(1)}\,\psi_{1,3}^{(2)} + \end{cases} \\ 3\begin{cases} \psi_{1,3}^{(1)}\,\psi_{1,1}^{(2)} + \\ \psi_{1,3}^{(1)}\,\psi_{1,2}^{(2)} + \\ \psi_{1,3}^{(1)}\,\psi_{1,3}^{(2)} + \end{cases} \end{cases}$$

---

For Fermions we have a spin $\tfrac{1}{2}$ wave function

(3) $\Psi_m^{\text{ant}}(1,2) = \tfrac{1}{\sqrt{2}}\left(\psi_{n_1 m_1}^{(1)}\,\psi_{n_2 m_2}^{(2)} - \psi_{n_2 m_2}^{(1)}\,\psi_{n_1 m_1}^{(2)}\right)\;\begin{cases} \alpha(1)\,\alpha(2) \\ \tfrac{1}{2}\left[\alpha(1)\beta(2)+\beta(1)\alpha(2)\right] \\ \beta(1)\,\beta(2) \end{cases}$

These w.f. are anti-symmetric because they are the product of an anti-symmetric space function times a symmetric spin function. These w.f. form a <u>Triplet</u>

The anti-symmetric Singlet w.f

(1) $\Psi_m^{\text{ant}}(1,2) = \tfrac{1}{\sqrt{2}}\left(\psi_{n_1 m_1}^{(1)}\,\psi_{n_2 m_2}^{(2)} + \psi_{n_2 m_2}^{(1)}\,\psi_{n_1 m_1}^{(2)}\right)$

$$\times \tfrac{1}{\sqrt{2}}\left(\alpha(1)\,\beta(2) - \beta(1)\,\alpha(2)\right)$$

*[Horizontal divider lines appear above "For Fermions" and mid-page]*

--- 
### [n21 · page-06]

For Fermions we also differentiate between $N$ even and $N$ odd. But in each case, there are 4 possibilities due to spin. So

$$\Omega^{\mathrm{FD}}_{\mathrm{odd}}(E) = 4\, \Omega^{\mathrm{BE}}_{\mathrm{odd}}(E)$$
$$\Omega^{\mathrm{FD}}_{\mathrm{even}}(E) = 4\, \Omega^{\mathrm{BE}}_{\mathrm{even}}(E)$$

[Right-side annotation, separated by vertical line:] The degeneracy for $s = 1/2$ is
$$g_s = (2s+1) = \left(2\tfrac{1}{2}+1\right) = 2$$
The total spin degeneracy is $(2s+1)(2s+1) = (2s+1)^2$

---

The canonical partition function

$$Q(V,T) = \sum_E \Omega(E)\ e^{-\beta E}$$

However because $\Omega(E)$ can be rewritten as a function of $N$

$$Q(V,T) = \sum_{N=0}^{\infty} \Omega(N)\ e^{-\beta N E}$$

Since the summation runs over even and odd $N$

$$Q(V,T) = \sum_{\substack{N=0 \\ \mathrm{even}}}^{\infty} \Omega_{\mathrm{even}}(N)\, e^{-\beta N E} \ +\ \sum_{\substack{N=1 \\ \mathrm{odd}}}^{\infty} \Omega_{\mathrm{odd}}(N)\, e^{-\beta N E}$$

Hence

$$Q(V,T) = \sum_{N=0}^{\infty} \Omega_{\mathrm{even,odd}}(N)\ e^{-\beta E}$$

[Note: a stray mark/overwritten character appears in the exponent between $\beta$ and $E$]

---

For distinguishable particles (MB distribution) we have

$$\Omega^{\mathrm{MB}} = \frac{1}{2!}(2s+1)^2 \sum_{n=0}^{N} (2n+1)\left(2(N-n)+1\right)$$

[Page number "6" circled in top right corner]

--- 
### [n21 · page-07]

$$\Omega^{MB} = \frac{(2S+1)^2}{2} \sum_{m=0}^{N} \left[ 4mN - 4m^2 + (2N+1) \right]$$

$$= 4N \sum_{n=0}^{N} n - 4\sum_{n=0}^{N} n^2 + (2N+1)\sum_{n=0}^{N}$$

$$\sum_{m=0}^{N} m = \frac{1}{2}\, N(N+1) = \tfrac{N^2}{2} + \tfrac{1}{2} N$$

$$\sum_{m=0}^{N} m^2 = \frac{1}{6}\, N(N+1)(2N+1) = \frac{1}{6}(N^2+N)(2N+1)$$

$$= \frac{1}{3}N^3 + \frac{1}{2}N^2 + \frac{1}{6}N$$

$$\sum_{m=0}^{N} = N+1 \quad \begin{cases} 1 \to N \text{ are } N \\ 0 \text{ gives an extra term} \end{cases}$$

$$\Omega = \frac{(2S+1)^2}{2}$$

$$4N\sum_{n=0}^{N} n = 4N\left(\frac{N^2}{2} + \frac{1}{2}N\right) = 2N^3 + N^2$$

$$-4\sum_{n=0}^{N} n^2 = -4\left(\tfrac{1}{3}N^3 + \tfrac{1}{2}N^2 + \tfrac{1}{6}N\right) = -\tfrac{4}{3}N^3 - 2N^2 - \tfrac{2}{3}N$$

$$(2N+1)\sum = (2N+1)(N+1) = 2N^2 + 3N + 1$$

$$\Omega^{MB} = \frac{(2S+1)^2}{2} \left\{ 2N^3 + N^2 - \tfrac{4}{3}N^3 - 2N^2 - \tfrac{2}{3}N + 2N^2 + 3N + 1 \right\}$$

$$= \left(\frac{1}{2}\right)^2 \left\{ \tfrac{2}{3}N^3 + N^2 + \tfrac{7}{3}N + 1 \right\}$$

$$\Omega^{MB} = (2S+1)^2 \left\{ \tfrac{1}{3}N^3 + \frac{N^2}{2} + \tfrac{7}{6}N + \frac{1}{2} \right\} \quad \text{already divided by 2.}$$

[crossed-out sketch: rough oscillating curves labeled $\Omega^{MB}$, $\Omega^{BE}$, $\Omega^{FD}$; below the strikethrough:]
$$\Omega = -\Omega_{even}^{BE} + \frac{N^2}{2} + \frac{1}{6}N$$

--- 
### [n21 · page-08]

**[Page 8 — handwritten in blue ink, page number circled top-right: ⑧]**

Question: does the $\Omega^{\text{MB}}$ for even and odd satisfy the BE distribution

$$\Omega^{\text{MB}} = \tfrac{2}{3}N^{3} + N^{2} + \tfrac{7}{3}N + 1$$

$N=1 \qquad n_{1}=0 \quad n_{2}=\mathbf{1} \ (\text{crossed out}) \qquad m_{1}=1 \quad m_{2}=5$

$$\Omega^{\text{MB}} = \tfrac{2}{3}\,1 + 1 + \tfrac{7}{3}\,1 + 1 = \frac{2+3+7+7}{3} = \frac{15}{3} = 5$$

$$N=2$$

$$\Omega^{\text{MB}} = \tfrac{2}{3}(8) + 4 + \tfrac{14}{3} + 1 = \frac{16+14\ (\text{crossed out, "14" written over})}{3}\ + 14+3 \; = \frac{45}{3} = 15$$

$$\begin{matrix} 0 & 2 \\ 1 & 1 \end{matrix} \Big\} \; \text{need a correction factor}$$

---

**[horizontal dividing line]**

$$\Omega_{\text{odd}}^{\text{BE}} = \tfrac{1}{3}N^{3} + N^{2} + \tfrac{7}{6}N + \tfrac{1}{2}$$

$$\Omega_{\text{even}}^{\text{BE}} = \tfrac{1}{3}N^{3} + N^{2} + \tfrac{1}{2}N^{2} + \tfrac{7}{6}N + N + \tfrac{1}{2} + \tfrac{1}{2}$$

$$\text{even} = \text{odd} + \tfrac{1}{2}N^{2} + N + \tfrac{1}{2} = \tfrac{1}{2}\left(N^{2} + 2N + 1\right)$$

$$= \tfrac{1}{2}(N+1)(N+1)$$

$$= \tfrac{1}{2}\left(N^{2} + 2N + 1\right)$$

**[boxed:]**

$$\Omega_{\text{even}}^{\text{BE}} = \Omega_{\text{odd}}^{\text{BE}} + \tfrac{1}{2}(N+1)(N+1)$$

---

The MB has $\frac{1}{2}$

$$\Omega^{\text{MB}} = \tfrac{1}{3}N^{3} + \tfrac{N^{2}}{2} + \tfrac{7}{2}N + \tfrac{1}{2}$$

$$\Omega^{\text{MB}} = \Omega_{\text{odd}}^{\text{BE}} - \frac{N^{2}}{2}$$

**[boxed:]**

$$\Omega^{\text{MB}} = \Omega_{\text{even}}^{\text{BE}}\ (\text{"odd" crossed out}) - \tfrac{1}{2}(N+1)^{2} - \frac{N^{2}}{2}$$

--- 
### [n21 · page-09]

How to go from a microcanonical
distribution $\Omega(E) \equiv \Omega(N)$ to the
canonical partition function.

Since we have $\Omega(N)$ which is an explicit
function of $N$, we have

$$Q(V,T) = \sum_{N=0}^{\infty} \Omega(N)\, e^{-N\beta\epsilon}$$

Let $\beta\epsilon = \lambda$

The summations

$$\sum_{N=0}^{\infty} N^n e^{-\lambda N} = \left(-\frac{\partial}{\partial\lambda}\right)^n \sum_{N=0}^{\infty} e^{-\lambda N}$$

But letting $x = e^{-\lambda}$ and $x^N = (e^{-\lambda})^N = e^{-\lambda N}$

$$\sum_{N=0}^{\infty} e^{-\lambda N} = \sum_{N=0}^{\infty} x^N = \frac{1}{1-x}$$

$$\sum_{N=}^{\infty} N^n e^{-\lambda N} = \left(-\frac{\partial}{\partial\lambda}\right)^n \frac{1}{1-e^{-\lambda}}$$

$$Q^{\text{BE}}_{\text{evm}}(V,T) = \sum_{N=0}^{\infty} \Omega^{\text{BE}}_{\text{evm}}(N)\, e^{-N\beta\epsilon}$$

$$= \sum_{N=0}^{\infty} \left(\frac{1}{3}N^3 + \frac{3}{2}N^2 + \frac{13}{6}N + 1\right) e^{-N\beta\epsilon}$$

$$Q^{\text{BE}}_{\text{evm}}(V,T) = \left(\frac{1}{3}\sum_{N=0}^{\infty} N^3 e^{-\lambda N} + \frac{3}{2}\sum_{N=0}^{\infty} N^2 e^{-\lambda N} + \frac{13}{6}\sum N' e^{-\lambda N} + \sum N^0 e^{-\lambda N}\right)$$

$$= \frac{1}{3}\left(-\frac{\partial}{\partial\lambda}\right)^3 \frac{1}{(1-e^{-\lambda})} + \frac{3}{2}\left(-\frac{\partial}{\partial\lambda}\right)^2 \frac{1}{(1-e^{-\lambda})} + \frac{13}{6}\left(-\frac{\partial}{\partial\lambda}\right)^1 \frac{1}{(1-e^{-\lambda})} + 1\left(-\frac{\partial}{\partial\lambda}\right)^0 \frac{1}{1-e^{-\lambda}}$$

--- 
### [n21 · page-10]

[Top right corner: handwritten annotation in blue ink: "(10)" — circled]

[Rest of the page is blank, with faint scan artifacts/marks: a faint horizontal line near the top, small scattered dots, and a faint horizontal band along the bottom edge of the scan]

--- 
### [n21 · page-11]

[Page 11 — handwritten in blue ink]

**Another illustration** *(underlined)*  [circled mark: 11]

$\mathscr{L}$ = Consider a system of indistinguishable particles
whose states can be specified in the following way:

(i) There are single particle states, labelled by the
index $i$, with energy $\varepsilon_i$ which are degenerate for
particles with non-zero spin

(ii) Each ~~set of a~~ multiparticle state corresponds
to a set of occupation numbers $\{n_i\}$ where
$n_i$ counts the number of particles occupying
the i-th-single particle state and $n_i$ has values
from $0$ to $N$. Each distinct set of occupation
numbers corresponds to a distinct state

(a) Use the grand canonical ensemble to find the
expression for the pressure $P$, the average
number $\langle N \rangle$ of particles and the internal
energy $U = \langle E \rangle$. Take the single particle
energies to be $\varepsilon_i = \frac{|\vec{p}_i|^2}{2m}$ and the space to
be $d \equiv 3$ dimensional

(b) Obtain the probability $P_i(n_i, T, \mu)$ of
finding $n_i$ particles in the $i$th-state with
temperature $T$. Compute the mean-square
fluctuation $(\Delta n_i)^2 = \langle (n_i - \langle n_i \rangle)^2 \rangle$ in
terms of the $T$

(c) Obtain the average occupation number
$\langle n(\varepsilon) \rangle$ of an energy level of an energy
level of energy $\varepsilon$ and evaluate at a zero T

--- 
### [n21 · page-12]

# Nota 21 — Quantum Statistics Problems

(12)

(d) How, if at all, can we recover from this model
the thermodynamics of particles obeying the
Bose-Einstein, Fermi-Dirac and Maxwell-
Boltzmann statistics?

---

Answer:

a) Using the occupation number representation,
~~the energy~~ of a multiparticle state is
$$E = \sum_i n_i \, \varepsilon_i \equiv E_{\{n_i\}}$$

and the number of particles
$$N = \sum_i n_i$$

The grand canonical partition function
is
$$\Xi(V,T,\mu) = \sum_{\{n_i\}} e^{-\beta E_{\{n_i\}}} e^{\mu N}$$

$$= \sum_{\{n_i\}} e^{-\beta \sum_i n_i \varepsilon_i} \, e^{\mu \sum_i n_i}$$

$$= \sum_{\{n_i\}} e^{-\beta \sum_i n_i(\varepsilon_i - \mu)}$$

$$\Xi(V,T,\mu) = \prod_{i=1}^{\infty} \sum_{n_i=0}^{M} e^{-\beta \, n_i(\varepsilon_i - \mu)}$$

Let us notice that in general M is finite
Let $q_i = e^{-\beta (\varepsilon_i - \mu)}$ ;  $q_i^{n_i} = e^{-\beta(\varepsilon_i - \mu)n_i}$

$$\sum_{n_i=0}^{\infty} q_i^{n_i} = \frac{1}{1-q_i}$$

$$\sum_{n_i=0}^{\infty} q_i^{n_i} = \sum_{n_i=0}^{\infty} q_i^{n_i} - \sum_{n_i=M+1}^{\infty} q_i^{n_i} + [illegible \text{ crossed out}] = \frac{1}{1-q_i} - \frac{q_i^{M+1}}{1-q_i}$$

[Blue handwriting throughout; the word "the energy" at start of answer a) is crossed out; a strike-through mark appears near the end of the last equation; page number (12) circled at top right]

--- 
### [n21 · page-13]

[Page number "13" circled, top right corner]

The proof is simply obtained by dividing

$$\frac{q_i^{M+1} - q_i^{M+1}}{0 \quad + q_i^{M+2}} \; \Big| \; \frac{1 - q_i}{q^{M+M} + q^{M+2} + \;\cdot\;} \quad \Rightarrow \quad \frac{q_i^{M+1}}{1 - q_i} = \sum_{n_i=M+1}^{\infty} q_i^{n_i}$$

---

Taking $\ln \sum_i = \sum_i \frac{(1 - q_i^{M+1})}{(1 - q_i)}$

This summation can be approximated by the integral (when the energy levels are closely distributed) [small annotation in blue, to the right: "distributed"]

$$\ln \Xi(V, \tau, \mu) \cong g_s \int_0^{\infty} d\varepsilon \; g(\varepsilon) \ln \left( \frac{1 - q(\varepsilon)^{M+1}}{1 - q(\varepsilon)} \right)$$

Definitions:

$g_s = (2s+1)$ is the spin degeneracy of the particle

$g(\varepsilon)$ is the energy density. This is known as the "density of states"

The density of states $g(\varepsilon)$ can be calculated by determining how many states are between $\varepsilon$ and $\varepsilon + d\varepsilon$

--- 
### [n21 · page-14]

[The page appears to be blank — no legible text, titles, equations, or annotations are visible.]

---

--- 
### [n21 · page-15]

[The page is entirely blank. No titles, text, equations, tables, diagrams, annotations, or marks are present — only faint scan artifacts and small specks, all [ilegible]. A faint horizontal strip of marks runs along the very bottom edge of the page, content [ilegible].]
