# Transcripción VLM — Nota 18 — Maxwell-Boltzmann, Bose-Einstein and Fermi-Dirac Statistics (Lote 1)
**Origen:** PDF escaneado (RICOH) · 9 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n18 · page-01]

[Handwritten page, blue ink, mostly legible]

**Statistical Physics** (underlined) — 9-4-2025 — ① [circled number at top right]

**Boltzmann, Fermi-Dirac and Bose-Einstein Statistics** (underlined)

In order to apply the results of the Canonical Ensemble, it is necessary to have the set of eigenvalues $\{ E_j(N,V) \}$. These can be obtained from the solution of the Schrödinger equation. $\hat{H}\Psi_n = E_n \Psi_n$  $\{E_n^=\!U\}$

In general, except for very simple systems it is impossible to solve the Schrödinger equation. The Hamiltonian for many-body systems are not separable.

$$\Psi(\vec{r}_1, s_1, \ldots \vec{r}_N, s_N) \qquad \{\vec{r}_i\} \text{ position variables}$$
$$\{s_i\} \text{ spin variables}$$

Fermions: $\Psi$ must be anti symmetric with respect to interchange of particle and spin coordinates (interchange of identical particles)
$$\Psi(\vec{r}_1, s_1, \vec{r}_2, s_2, \ldots) = -\Psi(\vec{r}_2, s_2, \ldots)$$

Bosons: $\Psi$ must be symmetric under the interchange of identical particles

At sufficiently high temperatures, however, both distribution laws for Fermi-Dirac and Bose-Einstein reduce to a simpler one:

--- 
### [n18 · page-02]

Consider two particles and three levels

Maxwell-Boltzmann

The particles are distinguishable and more than one can be in any level
A and B are particles

| 1 | 2 | 3 | levels |
|---|---|---|--------|
| A B | 0 | 0 | |
| 0 | A B | 0 | |
| 0 | 0 | A B | |
| A | B | 0 | |
| B | A | 0 | |
| A | 0 | B | |
| B | 0 | A | |
| 0 | A | B | |
| 0 | B | A | |

--- 
### [n18 · page-03]

**Bose-Einstein** [underlined title]

The particles are indistinguishable and more than one can be in an energy level.

A and A are the indistinguishable particles

| 1 | 2 | 3 |
|---|---|---|
| AA | 0 | 0 |
| 0 | AA | 0 |
| 0 | 0 | AA |
| A | A | 0 |
| A | 0 | A |
| 0 | A | A |

[horizontal line]

**Fermi - Dirac**

The particles are indistinguishable. Only <u>one</u> particle can occupy an energy level. Particles A and A

| 1 | 2 | 3 |
|---|---|---|
| A | A | 0 |
| A | 0 | A |
| 0 | A | A |

--- 
### [n18 · page-04]

# The Boltzmann Distribution (2)

**Boltzmann Distribution** (underlined)

If the Hamiltonian of a many-body system can be written as the sum of one-body Hamiltonians

$$\widehat{H} = \sum_{i=1} \widehat{h}(\vec{r}_i)$$

[Box on the right:]
$$U_{N_j} = n_j \, U_j$$
$$\mu_N = \vec{w} \, n_j$$

$$\widehat{H} \, \Psi_n = E_n \, \Psi_u$$

$$\Psi_u(\vec{r}_1\sigma_1 \cdots \vec{r}_N \sigma_N) = \phi_1(\vec{r}_1\sigma_1) \cdots \phi_n(\vec{r}_N \sigma_N)$$

$$\Rightarrow \; h(\vec{r}_i)\,\phi_m(\vec{r}_i\vec{s}) = \varepsilon_m \, \phi_m(\vec{r}_i s)$$

$$\widehat{H} = H^a_{\text{trans.}} + H^b_{\text{rot.}} + H^c_{\text{vibr.}} + H^d_{\text{elec.}}$$

$$E_j = E_j^a + E_j^b + E_j^c + \cdots$$

$$Q(N, \mathbb{V}, T) = \sum_j e^{-E_j / kT}$$

$$= \sum_j e^{-(E_j^a + E_j^b + \cdots)}$$

$$= \sum_j e^{-E_j^a / kT} \sum_j e^{-E_j^b / kT} \sum_j e^{-E_j^c / kT}$$

$$= q_a \; q_b \; q_c$$

$$q_a^{\phantom{}} = q_a^{\phantom{}}(V, T)$$

[Bottom edge of page shows dark smudges/marks, likely scanning artifacts]

--- 
### [n18 · page-05]

[Page number circled at top right: 3]

If we can write the partition function as $Q = q_a \, q_b \, q_c$

then the $N$-particle Hamiltonian is a sum of independent terms. If the particles are distinguishable then $Q(N,v,T)$ reduces to products of $q(v,T) = \sum_j e^{-\varepsilon_j/kT}$

If the particles are distinguishable

$$Q(N,v,T) = \left[q(v,T)\right]^N \quad \underline{\text{distinguishable}}$$

The $N$-body problem reduces to the solution of a 1-body problem (evaluation of $q(v,T)$)

But in addition

$$q_{\text{molecule}} = q_{\text{translation}} \; q_{\text{rotation}} \; q_{\text{vibration}} \; q_{\text{electron}}$$

[horizontal line drawn under the equation]

When the molecule

If $E_j \equiv E_{i,j,k,\ell} = \varepsilon_i + \varepsilon_j + \varepsilon_k + \varepsilon_\ell$

$$Q(N,v,T) = \sum_i \sum_j \sum_k \sum_\ell \, e^{-(\varepsilon_i + \varepsilon_j + \varepsilon_k + \,\cdot\,)/kT}$$

$$=$$

(4)

--- 
### [n18 · page-06]

[Page number circled at top right: 6]

The antisymmetry requirement, for example
sets restriction on the summation

No two identical Fermions can occupy
the same state. Hence if in Eq.(4)
two or more indices are the same, they
cannot be included in the summation
This means that the indices i, j, k, l ...
are not independent ~~[struck out word]~~ of one another.

If the particles are indistinguishable
for example if all have energy $\varepsilon_j$
and one has energy $\varepsilon_i$

$$\varepsilon_i + \varepsilon_j + \varepsilon_j + \varepsilon_j ---$$

This is the same as

$$\varepsilon_j + \varepsilon_i + \varepsilon_j + \varepsilon_j$$

So there are $N!$ ways in which
undistinguishable particles can occupy
the N st. energy levels

$$Q(N, v, \tau) = \frac{q^N}{N!}$$

This works for a system of identical,
undistinguishable particles satisfyiing the condition
that the number of levels is much greater than N.

--- 
### [n18 · page-07]

[Top right corner: circled number 5, handwritten in blue ink]

Statistical weight for a set of
occupation numbers $\{n_1, n_2 \ldots n_k\}$

For the Maxwell-Boltzmann distribution

$$g^{MB}\{n_k\} = \frac{1}{n_1! n_2! \ldots}$$

For Bosons

$$g^B\{n_k\} = 1 \qquad \text{All states can be occupied}$$

For Fermions

$$g^{FD}\{n_k\} = \begin{cases} 1 & \text{if all } n_k \text{ each one of the } n_k \text{ is} \\ & \text{either } 0 \text{ or } 1 \\ 0 & \text{otherwise} \end{cases}$$

A state can be occupied or not occupied

[Underlined] Canonical

$$\varphi(N, v, T) = \sum_{\{n_k\}} g(n_k) \, e^{-\beta \sum_{k=1} n_k \varepsilon_k}$$

[Underlined] Grand canonical

$$\Xi(N, T, \mu) = \sum_{\{n_k\}} g\{n_k\} \, e^{-\beta \sum_{k=1} n_k (\varepsilon_k - \mu)}$$

--- 
### [n18 · page-08]

The probabilities are

$$P\{n_k\} = \frac{1}{Q}\, g\{n_k\}\, e^{-\beta \sum_{k=1} n_k \varepsilon_k} \qquad \text{Canonical}$$

$$P\{n_k\} = \frac{1}{\Xi}\, g\{n_k\}\, e^{-\beta \sum_{k=1} n_k(\varepsilon_k - \mu)}$$

In the Grand Canonical part. function for Bose-Einstein

$$\Xi(V, T, \mu) = \sum_{n_1, n_2, \dots = 0}^{\infty} \left(e^{-\beta(\varepsilon_1 - \mu)}\right)^{n_1} \left(e^{-\beta(\varepsilon_2 - \mu)}\right)^{n_2} \cdots$$

$$= \prod_{k=1} \sum_{n_k = 0}^{\infty} \left(e^{-\beta(\varepsilon_k - \mu)}\right)^{n_k}$$

$$\sum_{n_k = 0}^{\infty} x^k = [1 - x]^{-1}$$

$$\Xi^{BE}(V, T, \mu) = \prod_{k=1} \left(1 - e^{-\beta(\varepsilon_k)}\right)^{-1}$$

[Box on the right side:] "expand"
$$\frac{1}{1-x} = \sum_{j=0} x^j$$

--- 
### [n18 · page-09]

(7)

For the Fermi-Dirac

$$\Xi^{FD}(V,T,\mu) = \sum_{n_1 n_2 \cdots = 0} \left(e^{-\beta(\varepsilon_1-\mu)}\right)^{n_1} \left(e^{-\beta(\varepsilon_2-\mu)}\right)^{n_2} \cdots$$

$$= \prod_{k=1}^{\infty} \sum_{n_k=0} \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

But since $n_k$ can be either 0 or 1

for 0 or 1

$$\Xi^{FD}(V,T,\mu) = \prod_{k=1} \left[1 + e^{-\beta(\varepsilon_k-\mu)}\right]$$

---

For Maxwell-Boltzmann

$$\Xi^{MB}(V,T,\mu) = \sum_{n_1, n_2, \cdots = 0} \frac{1}{n_1! n_2! \cdots} \left[e^{-\beta(\varepsilon_1-\mu)}\right]^{n_1} \left[e^{-\beta(\varepsilon_2-\mu)}\right]^{n_2} \cdots$$

$$= \prod_{k=1}^{\infty} \sum_{n_k=0} \frac{1}{n_k!} \left[e^{-\beta(\varepsilon_k-\mu)}\right]^{n_k}$$
