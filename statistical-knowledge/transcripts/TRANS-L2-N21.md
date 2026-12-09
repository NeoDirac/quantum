# Transcripción VLM — Nota 21 — Quantum Statistics Problems (Lote 2)
**Origen:** PDF (15 páginas) · MD5: 2f5e6dee0712d2e90e39598de59a7957 · Modelo: z-ai vision (CLI) · Transcripción fiel con LaTeX

--- 
### [n21 · page-01]

(21) Statistical Physics [tachado: st] 26-4-2025 (1)

Problems on Quantum Statistics

1.- Consider 2 non-interacting identical particles satisfying $\hat{H}\,\Psi_m(1,2) = E_m\,\Psi_m(1,2)$

We can have $M$ energy levels which form a set $\{E_n\}_{n=1}^{M}$. For each $n$ level, we have a two-particle wavefunction which can be symmetric or antisymmetric

$$\Psi_n^{sym}(1\!\!2) = \Psi_{n_1,n_2}^{(sym;\,1,2)} = \frac{1}{\sqrt{2}}\left(\psi_{n_1,m_1}^{(1)}\,\psi_{n_2,m_2}^{(2)} + \psi_{n_2,m_2}^{(1)}\,\psi_{n_1,m_1}^{(2)}\right)$$

$$\Psi_n^{antisym}(1\!\!2) = \Psi_{n_1,n_2}^{(antisym;\,1,2)} = \frac{1}{\sqrt{2}}\left(\ \qquad\qquad - \qquad\qquad\right)$$

The energy of each particle is

$$E_{n_1} = n_1\epsilon \qquad \text{But for every energy level } E_n, \text{ there are } (2\,n_1+1)$$

degenerate states. So $n_1$ can take any one of the $1, 2, \cdots 2n_1+1$ values

Since the particles are non-interacting

$$E_n = \epsilon_{n_1} + \epsilon_{n_2} = n_1\epsilon + n_2\epsilon$$

The total energy of the system is $E = N\epsilon$

So we need to consider pairs of quantum numbers of the form $n_1 = n$  $n_2 = N-n$

$$E_n = n_1\epsilon + n_2\epsilon = n\epsilon + (N-n)\epsilon = N\epsilon$$

--- 
### [n21 · page-02]

②

So the total energy of the system
is $E_n = n\,\varepsilon + (N-n)\,\varepsilon$ where $n = 0, 1, 2 \cdots N$

So, we can have $N$ energy levels satisfying
this condition $E_0, E_1, \cdots E_N$, each one with
a degeneracy $m = 1, \cdots (2n+1)$

So for $n = 0$ $m = 1$
$n = 1$ $m = 1, 2, 3$
$n = 2$ $m = 1, 2, 3, 4, 5$
etc

Two cases
$N$ is odd $\quad n_1 = n \quad n_2 = N - n$
$n = 0, 1, \cdots \frac{(N-1)}{2}$

$N$ is even $\quad n_1 = n \quad n_2 = N - n$
$n = 0, 1, \cdots \frac{N}{2}$

---

For symmetric status (Bosons) if
$m_1 \neq m_2$ there are $(2m_1+1)(2m_2+1)$
different $\Psi^{\text{sym}}_{m_1 m_2}(1,2)$ states

So the total number of different
states with Energy (N-1)/2 $E_n = N\,\varepsilon$ is

$$\Omega^{\text{BE}}_{\text{odd}}(E) = \sum_{n=0}^{(N-1)/2} (2n+1)\,(2(N-n)+1)$$

$$= \sum_{n=0}^{(N-1)/2} \left( 4n(N-n) + 2n + 2(N-n) + 1 \right)$$

--- 
### [n21 · page-03]

[margen: circled 3]

$$\Omega^{BE}_{odd}(E) = \sum_{n=0}^{(N-1)/2} \left\{ 4nN - 4n^2 + 2n + 2N - 2n + 1 \right\}$$

$$= \sum_{n=0}^{(N-1)/2} \left\{ 4nN - 4n^2 + (2N+1) \right\}$$

$$= 4N \sum_{n=0}^{(N-1)/2} n - 4 \sum_{n=0}^{(N-1)/2} n^2 + (2N+1) \sum_{n=0}^{(N-1)/2}$$

From the summation formulas

$$\sum_{n=0}^{(N-1)/2} n = \frac{1}{2} \left(\frac{N-1}{2}\right)\left(\frac{N-1}{2}+1\right) = \frac{1}{8} (N-1)(N+1)$$

$$\sum_{n=0}^{(N-1)/2} n^2 = \frac{1}{6} \left(\frac{N-1}{2}\right)\left(\frac{N-1}{2}+1\right)\left(2\left(\frac{N-1}{2}\right)+1\right)$$

$$= \frac{1}{24} (N-1)(N+1) N$$

$$\sum_{n=0}^{(N-1)/2} = \frac{(N-1)}{2} + 1 \quad \begin{cases} \text{There are } (N-1)/2 \text{ terms} \\ \text{counting from } n=1. \\ \text{We add another one for } n=0 \end{cases}$$

Using these formulas to calculate $\Omega^{BE}_{odd}(E)$ we get

$$\Omega^{BE}_{odd}(E) = \frac{1}{3} N^3 + N^2 + \frac{7}{6} N + \frac{1}{2}$$

Example  $N=1$  $\quad \Omega^{BE}_{1}(E) = \frac{1}{3} + 1 + \frac{7}{6} + \frac{1}{2}$

[margen: three degenerate states for $n_2=1$ when $n_1=0$]

| | 1 | 2 | 3 |
|---|---|---|---|
| | $\epsilon$ | $0$ | $0$ |
| | $0$ | $\epsilon$ | $0$ |
| | $0$ | $0$ | $\epsilon$ |

$$= \frac{2}{6} + \frac{6}{6} + \frac{7}{6} + \frac{3}{6} = \frac{18}{6} = 3$$

$E = N\epsilon$ when $N=1$

$\Rightarrow E = \epsilon$  $n_1 = 0$

$n_2 = N - n_1 = 1 - 0 = 1$

For $n_2=1$ there are 3 states

--- 
### [n21 · page-04]

[esquina superior derecha: dibujo pequeño / caligrafía ilegible, posiblemente "9"]

For $n$ even

$$\Omega^{BE}_{even}(E) = \sum_{n=0}^{N/2} \left[ (2n+1)\left(2(N-n)+1\right) \right]$$

$$= 4N \sum_{n=0}^{N/2} n \; - \; 4 \sum_{n=0}^{N/2} n^2 \; + \; (2N+1) \sum_{n=0}^{N/2}$$

Using $$\sum_{n=0}^{N/2} n = \frac{1}{2}\left(\frac{N}{2}\right)\left(\left(\frac{N}{2}\right)+1\right) = \frac{N^2}{8} + \frac{N}{4}$$

$$\sum_{n=0}^{N/2} n^2 = \frac{1}{6}\left(\frac{N}{2}\right)\left[\left(\frac{N}{2}\right)+1\right]\left[2\left(\frac{N}{2}\right)+1\right]$$

$$= \frac{1}{24} \; N \; (N+2)(N+1) = \frac{N^3}{24} + \frac{N^2}{8} + \frac{N}{12}$$

[tachado: N en "N(N+2)" parcialmente tachado]

$$\sum_{n=0}^{N/2} = \left(\frac{N}{2}+1\right) \qquad \left\{ \begin{array}{l} \text{Theri are } N/2 \text{ terans from} \\ 1 \text{ to } N/2. \text{ Wi add one} \\ \text{more for } n=0 \end{array} \right.$$

$$\Omega^{BE}_{even}(E) = 4N\left(\frac{N^2}{8} + \frac{N}{4}\right) - 4\left(\frac{N^3}{24} + \frac{N^2}{8} + \frac{N}{12}\right)$$

$$+ (2N+1)\left(\frac{N}{2}+1\right)$$

$$= \frac{1}{3}N^3 + \frac{3}{2}N^2 + \frac{13}{6}N + 1$$

Example: $N=2$    $n=0$ $\left\{ n_1=0,\; n_2=2 \right\}$
                $n=1$ $\left\{ n_1=1,\; n_2=1 \right\}$

$\frac{N}{2} = 1$

$$\Omega^{BE}_{even}(E) = \frac{1}{3}(2)^3 + \frac{3}{2}(2)^2 + \frac{13}{6}(2) + 1$$

$$= \frac{8}{3} + 6 + \frac{13}{3} + 1 = \frac{8+18+13+3}{3} = \frac{42}{3} = 14$$

Degeneracy    $n_1 = 0$   $g_{n_1} = 1$    $n_2 = 2$   $g_{n_2} = 5$

Total degeneray per state $n=0$ $1 \times 5 = 5 = g_{n_1}g_{n_2}$

$n_1 = 1$   $g_{n_1} = 3$    $n_2 = 1$   $g_{n_2} = 3$

Total $= 5+9=14$    To tal deg. per state $n=1$  $3\times3 = 9 = g_{n_1}g_{n_2}$

--- 
### [n21 · page-05]

The available symmetric wave functions for Bosous are (for $N=2$)

$$\begin{array}{cccc}
n_1 & m_1 & n_2 & m_2 \\
0 & \phi & 2 & \phi
\end{array}
\left\{\begin{array}{c}
\phi \\ 1 \\ 2 \\ 3 \\ 4
\end{array}\right\}\ \xi\ 
\begin{cases}
\left(\psi_{0,0}^{(1)}\ \psi_{2,1}^{(2)} + \psi_{2,1}^{(1)}\psi_{0,1}^{(2)}\right) \\
\psi_{0,1}^{(1)}\ \psi_{2,1,2}^{(2)}\ + \\
\psi_{0,1}^{(1)}\psi_{2,1,3}^{(2)} \\
\\
\psi_{0,1}^{(1)}\ \psi_{2,1,4}^{(2)} \\
\\
\psi_{0,1}^{(1)}\ \psi_{2,1,5}^{(2)}
\end{cases}
$$

$$\begin{array}{cccc}
n_1 & m_1 & n_2 & m_2 \\
1 & \begin{cases} 1 \\ \frac{2}{3} \end{cases} & 1 & \begin{cases} 1 \\ \frac{2}{3} \end{cases}
\end{array}$$

$$9\ \begin{cases}
3\ \begin{cases}
\psi_{1,1}^{(1)}\ \psi_{1,1}^{(2)} + \\
\psi_{1,1}^{(1)}\ \psi_{1,2}^{(2)} + \\
\psi_{1,1}^{(1)}\ \psi_{1,3}^{(2)} +
\end{cases} \\
3\ \begin{cases}
\psi_{1,2}^{(1)}\ \psi_{1,2}^{(2)} + \\
\psi_{1,2}^{(1)}\ \psi_{1,2}^{(2)} + \\
\psi_{1,2}^{(1)}\ \psi_{1,3}^{(2)} +
\end{cases} \\
3\ \begin{cases}
\psi_{1,3}^{(1)}\ \psi_{1,1}^{(2)} + \\
\psi_{1,3}^{(1)}\ \psi_{1,2}^{(2)} + \\
\psi_{1,3}^{(1)}\ \psi_{1,3}^{(2)} +
\end{cases}
\end{cases}$$

For Fermions we have a spin $1/2$ wavefunctin

$$\text{(3)}\ \Psi_{m}^{ant}(1,2) = \frac{1}{\sqrt{2}}\left(\psi_{n_1,m_1}^{(1)}\ \psi_{n_2m_2}^{(2)} - \psi_{n_2m_2}^{(1)}\ \psi_{n_1m_1}^{(2)}\right)\ 
\begin{cases}
\alpha(1)\ \alpha(2) \\
\frac{1}{\sqrt{2}}\left[\alpha(1)\beta(2)+\beta(1)\alpha(2)\right] \\
\beta(1)\ \beta(2)
\end{cases}$$

[margen: tachado parcialmente $\beta(1)\ \beta(2)$]

These w f are antisymmetric because they are the product of an antisymmetric space function times a symmetric spin function. These w f form a $\underline{\text{Triplet}}$

The antisymmetric Singlet w f

$$\text{(1)}\ \Psi_{m}^{ant}(1,2) = \frac{1}{\sqrt{2}}\left(\psi_{n_1,m_1}^{(1)}\ \psi_{n_2m_2}^{(2)} + \psi_{n_2m_2}^{(1)}\ \psi_{n_1m_1}^{(2)}\right)$$

$$\times\ \frac{1}{\sqrt{2}}\left(\ \alpha(1)\ \beta(2) - \beta(1)\ \alpha(2)\ \right)$$

--- 
### [n21 · page-06]

For Fermions we also differentiate between
N even and N odd. But in each case, there
are 4 possibilities due to spin. So

$$\Omega_{odd}^{FD}(E) = 4\ \Omega_{odd}^{BE}(E)$$
$$\Omega_{even}^{FD}(E) = 4\ \Omega_{even}^{BE}(E)$$

[margen: The degeneracy for
$s = 1/2$ is
$$g_s = (2s+1) = (2\tfrac{1}{2}+1) = 2$$
The total spin degeneracy
is $(2s+1)(2\bar{s}+1) = (2s+1)^2$]

---

The canonical partition function

$$Q(V,T) = \sum_E \Omega(E)\ e^{-\beta E}$$

However because $\Omega(E)$ can be rewritten
as a function of $N$

$$Q(V,T) = \sum_{N=0}^{\infty} \Omega(N)\ e^{-\beta N \varepsilon}$$

Since the summation runs over even and odd
N

$$Q(V,T) = \sum_{\substack{N=0 \\ even}}^{\infty} \Omega_{even}(N)\ e^{-\beta N \varepsilon} + \sum_{N=1}^{\infty} \Omega_{odd}(N)\ e^{-\beta N \varepsilon}$$

Hence

$$Q(V,T) = \sum_{N=0}^{\infty} \Omega_{even,\,odd}(N)\ e^{-\beta N \varepsilon}$$

---

For distinguishable particles (MB distribution)
we have

$$\Omega^{MB} = \frac{1}{2!}(2s+1)^2 \sum_{n=0}^{N} (2n+1)\,(2(N-n)+1)$$

--- 
### [n21 · page-07]

$$\Omega^{MB} = \frac{(2S+1)^2}{2} \sum_{m=0}^{N} \left[ 4mN - 4m^2 + (2N+1) \right]$$

$$= 4N \sum_{n=0}^{N} n - 4\sum_{n=0}^{N} n^2 + (2N+1)\sum_{n=0}^{N}$$

$$\sum_{m=0}^{N} m = \frac{1}{2}\, N(N+1) = \frac{N^2}{2} + \frac{1}{2}N$$

$$\sum_{m=0}^{N} n^2 = \frac{1}{6}\, N(N+1)(2N+1) = \frac{1}{6}(N^2+N)(2N+1)$$

$$= \frac{1}{3}N^3 + \frac{1}{2}N^2 + \frac{1}{6}N$$

$$\sum_{m=0}^{N} = N+1 \quad \begin{cases} 1 \to N \text{ are } N \\ 0 \text{ gives an extra term} \end{cases}$$

$$\Omega = \frac{(2S+1)^2}{2}$$

$$4N\sum_{n=0}^{N} n = 4N\left(\frac{N^2}{2} + \frac{1}{2}N\right) = 2N^3 + N^2$$

$$-4\sum_{n=0}^{N} n^2 = -4\left(\frac{1}{3}N^3 + \frac{1}{2}N^2 + \frac{1}{6}N\right) = -\frac{4}{3}N^3 - 2N^2 - \frac{2}{3}N$$

$$(2N+1)\mathcal{Z} = (2N+1)(N+1) = 2N^2 + 3N + 1$$

$$\Omega^{MB} = \frac{(2S+1)^2}{2} \left\{ 2N^3 + N^2 - \frac{4}{3}N^3 - 2N^2 - \frac{2}{3}N + 2N^2 + 3N + 1 \right\}$$

$$= \left(\frac{\ \ }{2}\right)^2 \left\{ \frac{2}{3}N^3 + N^2 + \frac{7}{3}N + 1 \right\}$$

$$\Omega^{MB} = (2S+1)^2 \left\{ \frac{1}{3}N^3 + \frac{N^2}{2} + \frac{7}{6}N + \frac{1}{2} \right\} \quad \text{already divided by 2.}$$

[tachado: $\Omega^{MB} = \left(\frac{\ \ }{2}\right)^{\circ BE}$ ... [ilegible] ... $\frac{N^3}{2}$] [dibujo: curva ondulada]

$$\Omega^{FD} = \left(\frac{\ \ }{2}\right)^{DE} + \frac{N^2}{2} + \frac{1}{6}N$$

--- 
### [n21 · page-08]

Question: does the $\Omega^{MB}$ for even and odd satisfy the BE distribution

$$\Omega^{MB} = \frac{2}{3}N^3 + N^2 + \frac{7}{3}N + 1$$

$N=1$ $\qquad$ $\hat{n}_1=0$ $n_2=3$ [tachado: 2] $\qquad$ $m_1=1$ $m_2=5$

$$\Omega^{MB} = \frac{2}{3}\,1 + 1 + \frac{7}{3}\,1 + 1 = \frac{2+3+7+7}{3} = \frac{15}{3} = 5$$

$$\Omega^{MB} = \frac{2}{3}(8) + 4 + \frac{14}{3} + 1 = \frac{16+12+14+7}{3} = \frac{45}{3} = 15$$

$$\begin{array}{cc} 0 & 2 \\ 1 & 1 \end{array}\bigg\} \text{ need a correction factor}$$

---

$$\Omega^{BE}_{odd} = \frac{1}{3}N^3 + N^2 + \frac{7}{6}N + 1/2$$

$$\Omega^{BE}_{even} = \frac{1}{3}N^3 + N^2 + \frac{1}{2}N^2 + \frac{7}{6}N + N + \frac{1}{2} + \frac{1}{2}$$

$$even = odd + \frac{1}{2}N^2 + N + \frac{1}{2} = \frac{1}{2}(N^2 + 2N + 1)$$

[margen: $= \frac{1}{2}(N+1)(N+1)$ [tachado: $N+1$]]
[margen: $= \frac{1}{2}(N^2 + 2N + 1)$]

$$\boxed{\Omega^{BE}_{even} = \Omega^{BE}_{odd} + \frac{1}{2}(N+1)(N+1)}$$

The MB has $\frac{1}{2}$

$$\Omega^{MB} = \frac{1}{3}N^3 + \frac{N^2}{2} + \frac{7}{3}N + \frac{1}{2}$$

$$\Omega^{MB} = \Omega^{BE}_{odd} - \frac{N^2}{2}$$

$$\boxed{\Omega^{MB} = \Omega^{BE}_{even} - \frac{1}{2}(N+1)^2 - \frac{N^2}{2}}$$

--- 
### [n21 · page-09]

How to go from a microcanonical distribution $\Omega(E) \equiv \Omega(N)$ to the Canonical partition function.

Since we have $\Omega(N)$ which is an explicit function of $N$, we have

$$Q(V,T) = \sum_{N=0}^{\infty} \Omega(N)\, e^{-N\beta\epsilon}$$

Let $\beta\epsilon = \lambda$

The summations

$$\sum_{N=0}^{\infty} N^n e^{-\lambda N} = \left(-\frac{\partial}{\partial \lambda}\right)^n \sum_{N=0}^{\infty} e^{-\lambda N}$$

But letting $x = e^{-\lambda}$ and $x^N = (e^{-\lambda})^N = e^{-\lambda N}$

$$\sum_{N=0}^{\infty} e^{-\lambda N} = \sum_{N=0}^{\infty} x^n = \frac{1}{1-x}$$

$$\sum_{N=}^{\infty} N^n e^{-\lambda N} = \left(-\frac{\partial}{\partial \lambda}\right)^n \frac{1}{1-e^{-\lambda}}$$

$$Q^{BE}_{(V,T)} = \sum_{N=0}^{\infty} \Omega^{BE}_{(N)}\, e^{-N\beta\epsilon}$$

$$= \sum_{N=0}^{\infty} \left(\frac{1}{3}N^3 + \frac{3}{2}N^2 + \frac{13}{6}N + 1\right) e^{-N\beta\epsilon}$$

$$Q^{BE}_{(V,T)} = \left(\frac{1}{3}\sum_{N=0}^{\infty} N^3 e^{-\lambda N} + \frac{3}{2}\sum_{N=0}^{\infty} N^2 e^{-\lambda N} + \frac{13}{6}\sum N' e^{-\lambda N} + \sum N^0 e^{-\lambda N}\right)$$

$$= \frac{1}{3}\left(-\frac{\partial}{\partial \lambda}\right)^3 \frac{1}{1-e^{-\lambda}} + \frac{3}{2}\left(-\frac{\partial}{\partial \lambda}\right)^2 \frac{1}{(1-e^{-\lambda})} + \frac{13}{6}\left(\frac{\partial}{\partial \lambda}\right)^1 \frac{1}{(1-e^{-\lambda})} + 1\left(-\frac{\partial}{\partial \lambda}\right)^0 \frac{1}{1-e^{-\lambda}}$$

--- 
### [n21 · page-10]

[margen: (11) en tinta azul, esquina superior derecha]

[espacio en blanco — el resto de la página está vacío]

--- 
### [n21 · page-11]

[margen: Another illustration] (11)

[margen: 2 ->] Consider a system of indistinguishable particles whose states can be specified in the following way:

(i) There are single particle states, labelled by the index $i$, with energy $\varepsilon_i$ which are degenerate for particles with non-zero spin

(ii) Each [tachado: set of a] multiparticle state corresponds to a set of occupation numbers $\{n_i\}$ where $n_i$ counts the number of particles occupying the $i$th-single particle state and $n_i$ has values from $0$ to $N$. Each distinct set of occupation numbers corresponds to a distinct state

(a) Use the grand canonical ensemble to find the expression for the pressure $P$, the average number $\langle N \rangle$ of particles and the internal energy $U = \langle E \rangle$. Take the single particle energies to be
$$\varepsilon_i = \frac{|\vec{p_i}|^2}{2m}$$
and the space to be $d \geq 3$ dimensional

(b) Obtain the probability $P_i(n_i, T, \mu)$ of finding $n_i$ particles in the $i$th-state with temperature $T$. Compute the mean-square fluctuation
$$(\Delta n_i)^2 = \langle (n_i - \langle n_i \rangle)^2 \rangle$$
in terms of the $T$

(c) Obtain the average occupation number $\langle n(\varepsilon) \rangle$ of an energy level of an energy level of energy $\varepsilon$ and evaluate at a zero $T$

--- 
### [n21 · page-12]

(12)

(d) How, if at all, can we recover from this model
the thermodynamics of particles obeying the
Bose-Einstein, Fermi-Dirac and Maxwell-
Boltzmann statistics ?

---

Answer:

a) Using the occupation number representation,
[tachado: the energy] of a multiparticle state is

$$E = \sum_i n_i \, \varepsilon_i \equiv E_{\{n_i\}}$$

and the number of particles

$$N = \sum_i n_i$$

The grand canonical partition function is

$$\Xi(V, T, \mu) = \sum_{\{n_i\}} e^{-\beta E_{\{n_i\}}} e^{\mu N}$$

$$= \sum_{\{n_i\}} e^{-\beta \sum_i n_i \varepsilon_i} \, e^{\mu \sum_i n_i}$$

$$= \sum_{\{n_i\}} e^{-\beta \sum_i n_i (\varepsilon_i - \mu)}$$

$$\Xi(V, T, \mu) = \prod_{i=1}^{\infty} \sum_{n_i=0}^{M} e^{-\beta \, n_i (\varepsilon_i - \mu)}$$

Let us notice that in general M is infinite

Let $q_i = e^{-\beta \, [tachado: \text{[ilegible]}] (\varepsilon_i - \mu)}$ ; $q_i^{\,n_i} = e^{-\beta (\varepsilon_i - \mu) n_i}$

$$\sum_{n_i=0}^{\infty} q_i^{\,n_i} = \frac{1}{1 - q_i}$$

$$\sum_{n_i=0}^{M} q_i^{\,n_i} = \sum_{n_i=0}^{\infty} q_i^{\,n_i} - \sum_{n_i=M+1}^{\infty} q_i^{\,n_i} \, \text{[tachado: \text{[ilegible]}]} = \frac{1}{1-q_i} - \frac{q_i^{M+1}}{1-q_i}$$

--- 
### [n21 · page-13]

[margen: ⑫]

The proof is simply obtained by dividing

$$\frac{q_i^{M+1}}{-q_i^{M+1}} \big| \frac{1-q_i}{q^{MM}+q^{M+2}+\ldots} \qquad \Rightarrow \qquad \frac{q_i^{M+1}}{1-q_i} = \sum_{m_i=M+1}^{\infty} q^{m_i}$$

[dibujo: división larga con resto $0 + q_i^{M+2}$]

---

Taking $\ln \Xi = \sum_i \frac{(1-q_i^{M+1})}{(1-q_i)}$

This summation can be approximated by the integral (when the energy levels are closely distributed) [en color, anotación: distributed]

$$\ln \Xi(v,\tau,\mu) \cong g_s \int_0^{\infty} d\,\varepsilon\ g(\varepsilon) \ln \left(\frac{1-q(\varepsilon)^{M+1}}{1-q(\varepsilon)}\right)$$

Definitions:

$g_s = (2s+1)$ is the spin degeneracy of the particle

$g(\varepsilon)$ is the energy density. This is known as the "density of states"

The density of states $g(\varepsilon)$ can be calalatid by determining how many states are between $\varepsilon$ and $\varepsilon + d\varepsilon$

--- 
### [n21 · page-14]

[espacio en blanco] — la página está en blanco, sin texto ni dibujos visibles.

--- 
### [n21 · page-15]

[espacio en blanco — la página no contiene texto ni dibujos visibles]

--- 
