# Transcripción VLM — Nota 32 — Density Matrix (Lote 3)
**Origen:** PDF escaneado · 10 páginas · MD5: 73a5a703392861b29900c1c6606b4a64 · Archivo: `32 Density Matrix.pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [n32 · page-01]

[circled "32" at top left]
27-5-2025 [circled "1" at top right]

# The Density Matrix

The density matrix formalism of quantum mechanics has important implications in Statistical Mechanics and allows a more general treatment of systems. In the context of the density matrix approach, it is possible to study in the same formulation both ideal and non-ideal systems.

In quantum mechanics, the Schrodiger equation

$$\widehat{H}\,\Psi = E\,\Psi$$

is an eigenvalue equation leading to a whole set of eigenfunctions and eigenvalues For the same Hamiltonian operator $\widehat{H}$, there are $\{\Psi_m\}_{n=1}$ eigen functions and $\{E_m\}_{n=1}$ eigenvalues. For each pair $\Psi_i$, $E_i$, the Schrodinger equation is

$$\widehat{H}\,\Psi_i = E_i\,\Psi_i \quad \text{where } \Psi_i \in \{\Psi_m\}_{n=1}$$
$$\text{and } E_i \in \{E_m\}_{n=1}$$

Each wavefunctron $\Psi_i$ characterizes a given state "i" with energy $E_i$

--- 
### [n32 · page-02]

[circled "2" at top right]

The states $\Psi_i \in \{\Psi_n\}_{n=1}$ is a pure state.

In Dirac's notation, a state is known as

$\Psi_i \equiv |\Psi_i\rangle$  In general, for an $N$-particle system  $\Psi_i \equiv \Psi(\vec{r}_1, \vec{r}_2, \dots \vec{r}_N)$  where each $\vec{r}_i = x_i, y_i, z_i$. These are the "particle coordinates". If spin is included, then $\Psi_i(\vec{r}_1, s_1, \vec{r}_2, s_2 \dots \vec{r}_N s_N)$ where each $s_i$ denotes the "spin coordinates".

The Hamiltonian operator $\hat{H}$ is also an operator which includes the coordinates of the particles and operators given in terms of $\vec{r}$ for the momentum. In QM $\hat{\vec{p}}_i$ is an operator and is given by

$$\hat{\vec{p}}_i = -i\hbar \vec{\nabla}_{\vec{r}_i} = -i\hbar \left( \frac{\partial}{\partial x_i} \hat{i} + \frac{\partial}{\partial y} \hat{j} + \frac{\partial}{\partial z} \hat{k} \right)$$

Consider a pure state defined by the operator

$\hat{H} = \hat{H}(\vec{r}_1, \dots \vec{r}_n)$ and the wavefunction $\Psi_i(\vec{r}_1 \dots \vec{r}_n)$ and energy $E_i$. $\hat{H} = \hat{T} + \hat{V} = \sum_{i=1} \frac{\hbar^2}{2m} \nabla_{\vec{r}_i}^2 + V(\vec{r}_1 \dots \vec{r}_n)$

The density operator (or density matrix) corresponding to this pure state is

$$\rho_i^N(\vec{r}_1 \dots \vec{r}_n) = |\Psi(\vec{r}_1 - \vec{r}_n)\rangle \langle \Psi_i(\vec{r}_1 - \vec{r}_n)|$$

--- 
### [n32 · page-03]

[circled "3" at top right]

In what follows we skip in our notation the coordinates. So, we have

$$\rho_i^N = |\Psi_i\rangle\langle\Psi_i| \quad \text{for a pure state.}$$

If we multiply on the right by $|\Psi_i\rangle$

$$\rho_i^N = |\Psi_i\rangle\langle\Psi_i| \;\rightarrow\; \rho_i^N|\Psi_i\rangle = |\Psi_i\rangle\langle\Psi_i|\Psi_i\rangle$$

but since $\langle\Psi_i|\Psi_i\rangle = 1$ (normalized functions)

$$\rho_i^N|\Psi_i\rangle = |\Psi_i\rangle$$

Similarly $\rho_i^N\rho_i^N = |\Psi_i\rangle\underbrace{\langle\Psi_i|\Psi_i\rangle}_{\text{[brace underneath]}}\langle\Psi_i|$
$$= |\Psi_i\rangle\langle\Psi_i| = \rho_i^N$$

$$\left(\rho_i^N\right)^2 = \rho_i^N \quad \text{This is called the idempotency condition. It is satisfied for \underline{pure states}}$$

For a non-pure or mixed state

$$\rho^N = \sum_i \omega_i |\Psi_i\rangle\langle\Psi_i| = \sum_i \omega_i \rho_i^N \quad \text{where}$$

$$\sum_i \omega_i = 1$$

--- 
### [n32 · page-04]

[circled "3" at top right]

The functions $|\Psi_i\rangle$ belong to a Hilbert space. In such a space it is always possible to have another set $\left\{|\Phi_j\rangle\right\}_{j=1}$ which also spans the Hilbert space. Any function $|\Psi_i\rangle$ can, therefore be expanded in terms of the set $\left\{|\Phi_j\rangle\right\}$:

$$|\Psi_i\rangle = \sum_{j=1}^{M} a_j^i\, |\Phi_j\rangle$$

[arrow pointing to the equation, with text:] We assume a finite set $j'=1, \cdots M$

In particular, the density matrix

$$\rho_i' = |\Psi_i\rangle\langle\Psi_i|$$

becomes:

$$\rho_{i'} = \sum_{j=1}^{M} \sum_{k=1}^{M} |\Phi_j\rangle\ a_j^i\, a_k^{i'} \langle\Phi_k|$$

This can be written in a simpler way

$$\langle\Psi_i| = (a_1^i \cdots a_M^i) \begin{pmatrix} \langle\Phi_1| \\ \vdots \\ \langle\Phi_M| \end{pmatrix} \equiv \vec{a} \langle\Phi|$$

$$= a_1^i \langle\Phi_1| + a_2^i \langle\Phi_2| + \cdots a_M^i \langle\Phi_M\rangle$$

$$\langle\Psi_i| = \sum_{j=1}^{M} a_j^i \langle\Phi_j|$$

--- 
### [n32 · page-05]

[circled "3''" at top right]

Similarly

$$|\Psi_i\rangle = \left(|\Phi_i\rangle - |\Phi_M\rangle\right)^T \begin{pmatrix} a_1^i \\ a_2^i \\ \vdots \\ a_M^i \end{pmatrix}^T$$

[crossed out: parts of the previous line, including crossed-out symbols and a crossed-out character at the end of the next line]

$$|\Psi_i\rangle\langle\Psi_i|^{\dagger} = |\vec{\Phi}\rangle^T \; \vec{a}^{i\,T} \; \vec{a}^{\,i} \langle\vec{\Phi}| \; [crossed-out\ character]$$

$$|\Psi_i\rangle\langle\Psi_i| = |\vec{\Phi}\rangle^T \; \vec{a}^{i\,T} \; \vec{a}^{\,i} \langle\vec{\Phi}|$$

$$= |\vec{\Phi}\rangle^T \; \underline{\rho} \; \langle\vec{\Phi}|$$

$$\vec{a}^{i\,T}\vec{a}^{\,i} = \underline{\rho}_i \quad \text{the density matrix}$$

$$(\rho_i)_{jk} = a_j^i a_k^i \quad\left[\boxed{\;\sum_k (\beta_i)_{kk} = \sum_k \left(a_k^i a_k^i\right) = 1\;}\right]$$

[large closing bracket enclosing the following equation]

$$\hat{\rho}_i = \sum_j \sum_k \; |\Phi_j\rangle \, (\rho_i)_{jk} \, \langle\Phi_k|$$

The Trace Tr is the summation over diagonal terms
The expectation value of an operator

$$\langle A\rangle = \langle\Psi_i|A|\Psi_i\rangle$$

$$= \sum_j a_j^i \; \sum_k a_k^i \; \langle\Phi_j|A|\Phi_k\rangle$$

$$= \sum_j \sum_k \; a_j^i a_k^i \; A_{jk}$$

$$= \sum_j \sum_k \; (\rho_i)_{jk} \; A_{jk}$$

$$\langle A\rangle = Tr\left[\rho A\right]$$

--- 
### [n32 · page-06]

[circled "4" at top right]

## Connection with Statistical Mechanics

In statistical mechanics we have partition functions and average values. For example, for a Canonical ensemble we have

$$Q = \sum_j e^{-\beta E_j} \qquad \beta = \frac{1}{k_B T} \qquad E_j \text{ is the}$$

discrete energy value of a system. However, because the system is a quantum system, $E_j$ is the eigenvalue of the Schrödinger equation

$$\hat{H}\,\Psi_j = E_j\,\Psi_j$$

We can rewrite the Schrödinger equation

$$\hat{H}\,\hat{H}\,\Psi_j = E_j\,E_j\,\Psi_j \;\Rightarrow\; \left(\hat{H}\right)^2 \Psi_j = \left(E_j\right)^2 \Psi_j$$

In general $\quad \hat{H}^n\,\Psi_j = E_j^{\,n}\,\Psi_j$

Let us consider

$$e^{-\beta\hat{H}}\,\Psi_j = \left(\sum_{n=0}^{\infty} \frac{(-\beta)^n}{n!}\,\hat{H}^n\right)\Psi_j$$

$$= \sum_{n=0}^{\infty} \frac{(-\beta)^n}{n!}\,\hat{H}^n \Psi_j$$

$$= \sum_{n=0}^{\infty} \frac{(-\beta)^n}{n!}\;E_j^{\,n}\,\Psi_j = e^{-\beta E_j}\,\Psi_j$$

--- 
### [n32 · page-07]

[circled "5" at top right]

This shows that instead of the energy eigenvalues, we can use

$$e^{-\beta \hat{H}} \Psi_j = e^{-\beta E_j} \Psi_j$$

Multiplying the right-hand-side by $\Psi_j^*$ and integrating, we get

$$\int \Psi_j^* \, e^{-\beta \hat{H}} \, \Psi_j \, d\tau = e^{-\beta E_j} \int \underbrace{\Psi_j^* \Psi_j \, d\tau}_{\text{[brace underneath]}} = e^{-\beta E_j}$$

We can rewrite the partition function

$$Q = \sum_J e^{-\beta E_j} = \sum_J \int \Psi_j^* \, e^{-\beta \hat{H}} \, \Psi_j \, d\tau$$

In general for the quantum mechanical operator $e^{-\beta \hat{H}}$ we can have the matrix elements

$$\left(e^{-\beta H}\right)_{ij} = \int \Psi_i^* \, e^{-\beta \hat{H}} \, \Psi_j$$

Viewed in terms of matrix elements

$$Q = \sum_J \left(e^{-\beta H}\right)_{jj} = \mathrm{Tr}\left(e^{-\beta \hat{H}}\right)$$

--- 
### [n32 · page-08]

[circled "6" at top right]

Let's consider the matrix

$$\left( \begin{array}{cccc} \left(e^{-\beta \hat{H}}\right)_{11} & \left(e^{-\beta \hat{H}}\right)_{12} & \cdots & \left(e^{-\beta \hat{H}}\right)_{1m} \\ \vdots & & & \\ \left(e^{-\beta \hat{H}}\right)_{m1} & \left(e^{-\beta \hat{H}}\right)_{m2} & \cdots & \left(e^{-\beta \hat{H}}\right)_{mm} \end{array} \right)$$

Q is equal to the sum of the diagonal terms, namely, it is the "Trace" of the matrix

Here $\left(e^{-\beta \hat{H}}\right)_{ij} = \int \Psi_i^* \, e^{-\beta \hat{H}} \, \Psi_j \, d\tau$

[large left brace enclosing the following block]

Let's expand the function $\Psi_i^*$ and $\Psi_j$ in terms of a different base $\{\Phi_i\}_{i=1}$

$$\Phi_i^* = \sum_{k=1} a_k^* \, \Psi_k^* \qquad \Phi_j = \sum_{l=1} a_l^j \, \Psi_l$$

$$\int \Phi_i^* \, e^{-\beta \hat{H}} \, \Phi_j = \sum_k \sum_l \, a_{ik}^* \, a_{jl} \int \Psi_k^* \, e^{-\beta \hat{H}} \, \Psi_l \, d\tau$$

But due to the fact that $e^{-\beta \hat{H}} \Psi_n = e^{-\beta E_n} \Psi_n$

$$\int \Phi_i^* \, e^{-\beta \hat{H}} \, \Phi_j = \sum_k \sum_l \, a_{ik}^* \, a_{jl} \, e^{-\beta E_l} \int \Psi_k^* \Psi_l$$

[underbrace beneath the last integral, labeled:] $\delta_{kl}$

$$= \sum_k \, a_{ik}^* \, a_{jk} \, e^{-\beta E_k}$$

Let $i = j$ summing over $j$

$$\sum_j \int \Phi_j^* \, e^{-\beta \hat{H}} \, \Phi_j = \sum_j \sum_k \, a_{jk}^* \, a_{jk} \, e^{-\beta E_k}$$

$$= \sum_k \, \Big(\underbrace{\sum_j a_{jk}^* \, a_{jk}}_{1}\Big) e^{-\beta E_k} = \sum_k \, e^{-\beta E_k} = Q$$

--- 
### [n32 · page-09]

[circled "7" at top right]

The trace is invariant with respect to a change of basis

$$Q = \sum_j \int \Psi_j^* \, e^{-\beta \hat{H}} \, \Psi_j$$

$$= \sum_j \int \Phi_j^* \, e^{-\beta \hat{H}} \, \Phi_j$$

The average value of $M$

$$\langle M \rangle = \overline{M} = \frac{\sum_j M_j \, e^{-\beta E_j}}{\sum_j e^{-\beta E_j}}$$

In quantum mechanics

$$M_j = \int \Psi_j \, \hat{M} \, \Psi_j \, d\tau$$

$$\sum_j M_j \, e^{-\beta E_j} = \sum_j e^{-\beta E_j} \int \Psi_j \, \hat{M} \, \Psi_j \, d\tau$$

$$= \sum_j \int \Psi_j \, \hat{M} \, e^{-\beta E_j} \, \Psi_j \, d\tau$$

$$= \sum_j \int \Psi_j \, \hat{M} \, e^{-\beta \hat{H}} \, \Psi_j$$

$$= \sum_j \left( \hat{M} e^{-\beta \hat{H}} \right)_{jj} = Tr \left( \hat{M} e^{-\beta \hat{H}} \right)$$

--- 
### [n32 · page-10]

[circled "6" at top right corner]

But since

$$\overline{M} = \frac{\sum\limits_{J} \, M_J \, e^{-\beta \, E_J}}{\sum\limits_{J} \, e^{-\beta \, E_J}}$$

$$\overline{M} = \frac{Tr \, (M \, e^{-\beta \, \hat{H}})}{Tr \, (e^{-\beta \, \hat{H}})}$$

Identifying

$$\hat{\rho} = \frac{e^{-\beta \, \hat{H}}}{Tr \, (e^{-\beta \hat{H}})}$$

$$\overline{M} = Tr \, [\, \hat{M} \, \hat{\rho} \,]$$
