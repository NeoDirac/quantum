# Transcripción VLM — Nota 19 — Considerations on Distributions (Lote 2)
**Origen:** PDF (12 páginas) · MD5: 10acd614fff36cf431904bdd64a452da · Modelo: z-ai vision (CLI) · Transcripción fiel con LaTeX

--- 
### [n19 · page-01]

(19) [margen: 30-4-2025 ①]

**Statistrecal Physics**

Some further considerations om distributions

Example: A low-density gas where there
is no intraction between the particles:
am ideal gas.

A system contaiming an idial gas
can have many energius $\{ E_i(N,V) \}$.
The system dypends om $N$, the total
number of particles. We assume that
the particles don't interact so that

$$E_i(N,V) = \varepsilon_1 + \varepsilon_2 + \cdots + \varepsilon_N$$

Now, the energies $\{ \varepsilon_i \}$ form a set of
all available energies for such particle.
For example, for a moroatomic ideal
gas in a cubic container with $V = a^3$
if we ignore the ilactronic status of
each atom and focus only on the transla-
tional states (triatid by quantum
mechanics) the $\varepsilon_i$'s are

$$\varepsilon_{(n_x, n_y, n_z)} = \frac{h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right)$$

--- 
### [n19 · page-02]

[encabezado con círculo: ②] Actually, we should label the individual particle energy levels by $\xi \ \varepsilon_i^a$ ? where
a denotes the particle and i the energy levels. Thus:

$$E_I(N,V) = \varepsilon_i^a(V) + \xi_j^b(V) + \varepsilon_k^c(V) + \cdots \epsilon$$

$$\underbrace{\qquad\qquad}_{N \ terms}$$

The canonical partition function is
$$Q(N,V,T) = \sum_I e^{-\beta E_I}$$

$$= \sum_i \sum_j \sum_{k\,\cdots} e^{-\beta(\varepsilon_i^a + \xi_j^b + \varepsilon_k^c + \cdots)}$$

Now we have the following cases:
- The particles are distinguishable [margen: being independent]

Then we can sum over each label
i, j, k independently

$$Q(N,V,T) = \sum_i e^{-\beta\varepsilon_i^a} \sum_j e^{-\beta\varepsilon_j^b} \sum_k e^{-\beta\varepsilon_k^c} \cdots$$

But each sum is a partition function of particle a. When each particle is [tachado: an] a distinguishable atom or molecule we call these partition functions

$$q_a(V,T) = \sum_i e^{-\beta\varepsilon_i^a} \qquad etc$$

--- 
### [n19 · page-03]

[encabezado: circled ③]

$$Q(N,V,T) = q_a(V,T)\, q_b(V,T)\, q_c(V,T)\ \cdots$$

So, we can write the total energy as
a sum of individual independent terms.
Note: This happens if the particles are
independent and distinguishable

— Indistinguishable particles (and independent)
when the particles are indistinguishable
Then $\sum_{I} e^{-\beta E_I(N,V)}$ cannot be a
product of independent sums

$$E_I = E_{ijh\ldots} = \underbrace{\varepsilon_i + \varepsilon_j + \varepsilon_k + \cdots}_{N-\text{terms}}$$

We cannot use a label to identify a given
particle because although they are independent,
they are indistinguishable

The Canonical partition function is
$$Q(N,V,T) = \overline{\sum_i}\,\overline{\sum_j}\,\overline{\sum_k}\ e^{-\beta(\varepsilon_i + \varepsilon_j + \varepsilon_k + \cdots)}$$

Because the particles are indistinguishable
we cannot sum over $i, j, k$ separately

--- 
### [n19 · page-04]

(4)

Example : (2) non-interacting identical particles [margen: 4 underlined in "identical"]

Each particle has energy levels $\varepsilon_1, \varepsilon_2, \varepsilon_3, \varepsilon_4$

$$Q(2,V,T) = \sum_{i=1} \sum_{j=1} e^{-\beta(\varepsilon_i + \varepsilon_j)}$$

To go further we need to know the statistics of the particles.

Bose - Einstein statistics

Each particle can be simultaneously in the same energy level

[Drawings: four columns of energy combinations]

$$\varepsilon_1 + \varepsilon_1$$ (circled)
$$\varepsilon_1 + \varepsilon_2$$
$$\varepsilon_1 + \varepsilon_3$$
$$\varepsilon_1 + \varepsilon_4$$

$\varepsilon_2 + \varepsilon_1$ [boxed]
$(\varepsilon_2 + \varepsilon_2)$ (circled and boxed)
$\varepsilon_2 + \varepsilon_3$
$\varepsilon_2 + \varepsilon_4$

$\varepsilon_3 + \varepsilon_1$ [boxed]
$\varepsilon_3 + \varepsilon_2$ [boxed]
$(\varepsilon_3 + \varepsilon_3)$ (circled)
$\varepsilon_3 + \varepsilon_4$

$\varepsilon_4 + \varepsilon_1$ [boxed]
$\varepsilon_4 + \varepsilon_2$ [boxed]
$\varepsilon_4 + \varepsilon_3$ [boxed]
$(\varepsilon_4 + \varepsilon_4)$ (circled)

The [crossed out: words] states (circled) have two identical and undistinguishable particles in the same level

The states [boxed] are repeated states

For Bc sons [For Boseons] , the summation is over the 10 different states with different energies [margen: Four]. ($\varepsilon_i + \varepsilon_i$) are included

$$Q(2,V,T) = \sum_{i=1}^{4} \sum_{j=1}^{4} \frac{e^{-\beta(\varepsilon_i + \varepsilon_j)}}{2!}$$

--- 
### [n19 · page-05]

[margen: circled 5]

— Fermi-Dirac statistics

Fermions: These are independent
indistinguishable particle [tachado: which]
[tachado: cannot both o] with the occupation
restriction that no two particles can
occupy the same energy level

$\varepsilon_1 + \varepsilon_2$

$\varepsilon_1 + \varepsilon_3 \quad \varepsilon_2 + \varepsilon_3$

$\varepsilon_1 + \varepsilon_4 \quad \varepsilon_3 + \varepsilon_4 \quad \varepsilon_3 + \varepsilon_4$

There are only 6 states that contribute
to the summation

This is tantamount to writing

$$Q(2,V,T) = \sum_{i=1}^{3\,[\text{tachado: }4]} \sum_{j>i}^{4} e^{-\beta(\varepsilon_i + \varepsilon_j)}$$

However, we could also write

$$Q(2,V,T) = \sum_{i=1}^{4} \sum_{\substack{j=1 \\ i \neq j}}^{4} \frac{e^{-\beta(\varepsilon_i + \varepsilon_j)}}{2!}$$

---

In general then:

Bose-Einstein $\quad Q(N,V,T) = \dfrac{\sum_{i=1}^{N} \sum_{j=1} \cdots \sum_{k=1}^{N} \cdots \; e^{-\beta(\varepsilon_i + \varepsilon_j + \varepsilon_k + \dots)}}{N!}$

$$Q(N,V,T) = \frac{\left(q(V,T)\right)^N}{N!}$$

--- 
### [n19 · page-06]

(6)

Fermi- Dirac
$$Q(N,V,T) = \sum_{i=1}^{N} \sum_{j=1}^{N} \sum_{k=1}^{N} \frac{e^{-\beta(\varepsilon_i + \varepsilon_j + \cdots \varepsilon_N)}}{N!}$$
$$i \neq j \neq k \ldots$$

---

Distinguishable and independent particl
$$Q(N,V,T) = \left[q(V,T)\right]^N$$

---

Partition Function for Ideal Gases

Ideal gases are independent and
undistinguishable atoms (particles)
or molecules. Hence the partition
function is
$$Q(N,V,T) = \frac{\left[q(V,T)\right]^N}{N!}$$

The energy of an atom in an ideal
monatomic gas

$$\varepsilon_{atomic} = \varepsilon_{trans} + \varepsilon_{electronic}$$

$$q(V,T) = q_{trans}(V,T)\ q_{elec}(V,T)$$

--- 
### [n19 · page-07]

To calculate the [tachado: translational] partition function (7) [en rojo/encima: "translational"] of the [tachado: monoatomic] monatomic gas we need to know the available levels of energy of the translational motion.

In classical mechanics, the kinetic energy of the particles (atoms) in a box can take any value. But we take, instead, the quantum description of an atom moving in a box. The translational energy

$$\varepsilon_{n_x,\,n_y,\,n_z} = \frac{h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right)$$

where the quantum numbers $n_x, n_y, n_z$ can take the values $1, 2, 3$.

So: $q_{\text{trans}}(V,T) = \sum^{\infty} e^{-\beta \varepsilon_{n_x n_y n_z}}$

$$= \sum_{n_x=1}^{\infty} \sum_{n_y=1}^{\infty} \sum_{n_z=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right)}$$

$$= \sum_{n_x=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n_x^2} \sum_{n_y=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n_y^2} \sum_{n_z=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n_z^2}$$

Each one of these summations is

$$\sum_{n=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n^2} = e^{-\beta h^2/8ma^2} + e^{-4\beta h^2/8ma^2} + e^{-9\beta h^2/8ma^2} + \cdots$$

--- 
### [n19 · page-08]

[margen: (8) circled]

$$q(V,T)_{trans} = \left[ \sum_{n=1}^{\infty} e^{-\frac{\beta h^2 n^2}{8ma^2}} \right]^3$$

Approximation of a summation by an integral

$$\sum_{n=1}^{\infty} e^{-\alpha^2 \beta h^2/8ma^2} \approxeq \int_0^{\infty} dn \ e^{-n^2 \frac{\beta h^2}{8ma^2}}$$

$$= \int_0^{\infty} e^{-\alpha n^2} dn = \left( \frac{\pi}{4\alpha} \right)^{1/2}$$

$$q(V,T)_{trans} \approxeq \left[ \int_0^{\infty} e^{-\alpha n^2} dn \right]^3$$

$$= \left( \frac{\pi}{4\alpha} \right)^{3/2} = \left( \frac{\pi}{\frac{4\beta h^2}{8ma^2}} \right)^{3/2} = \left( \frac{2\pi m a^2}{\beta h^2} \right)^{3/2}$$

$$= \left( \frac{2\pi m a^2}{\frac{1}{kT} h^2} \right)^{3/2} = \left( \frac{2\pi m k T}{h^2} \right)^{3/2} \left( a^2 \right)^{3/2}$$

$$q(V,T)_{trans} = \left( \frac{2\pi m k T}{h^2} \right)^{3/2} V \qquad \text{since } a^3 = V$$

$$Q(N,V,T)_{trans} = \frac{\left( q(V,T)_{tra} \right)^N}{N!} = \frac{\left( 2\pi m k T \ \frac{3N}{2} \right) V^N}{\frac{h^2}{N!}}$$

--- 
### [n19 · page-09]

(9)

From a partition function we can calculate the internal energy of a system

$$U = \langle E \rangle = \frac{\sum_j E_j \, e^{-\beta E_j}}{Q}$$

$$Q = \frac{\left( \frac{2\pi m k T}{h^2} \right)^{\frac{3}{2}N} V^N}{N!} = \left( \frac{2\pi m}{h^2 \beta} \right)^{3/2} \frac{V^N}{N!}$$

$$\ln Q = \frac{3N}{2} \ln\left( \frac{2\pi m k T}{h^2} \right) + N \ln V - \ln N!$$

But $\ln N! \approx N \ln N - N$

$$U = \langle E \rangle = -\left( \frac{\partial \ln Q}{\partial \beta} \right)_{N,V}$$

$$\ln\left( \frac{2\pi m}{h^2 \beta} \right) = \ln\left( \frac{2\pi m}{h^2} \right) - \ln \beta$$

$$\frac{3N}{2} \ln(\quad) = \frac{3N}{2} \ln\left( \frac{2\pi m}{h^2} \right) - \frac{3N}{2} \ln \beta$$

$$\left( \frac{d \ln Q}{d\beta} \right)_{N,V} = -\frac{3N}{2} \frac{d \ln \beta}{d\beta} = -\frac{3N}{2} \frac{1}{\beta} = -\frac{3}{2}N k T$$

$$U = -\left( \frac{\partial \ln Q}{\partial \beta} \right)_{N,V} = \frac{3}{2}N k T = \frac{3}{2}RT \quad \begin{cases} \text{for 1 mol} \\ \text{of material} \end{cases}$$

There were three directions of motion: $x, y, z$. So for each direction, the translational energy is $U_x = U_y = U_z = \frac{1}{2}RT$

This is the Equipartition Theorem

--- 
### [n19 · page-10]

[margen: circled 10]

Equation of state from a partition function

The avarage prissure is

[tachado: <P>]
$$\langle P \rangle = \frac{\sum_i P_i(N,v)\ e^{-\beta E_i(N,v)}}{\sum_i e^{-\beta E_i(N,v)}}$$

$$P_i(N,v) = -\left(\frac{\partial E_i(N,v)}{\partial V}\right)_N$$

But we have that

$$\left(\frac{\partial Q}{\partial .V}\right)_{N,\beta} = -\ \beta \sum_j \left(\frac{\partial E_j}{\partial V}\right)_N e^{-\beta E_j(N,v)}$$

$$\Rightarrow\ \frac{1}{\beta}\left(\frac{d Q}{\partial v}\right)_{N,\beta} = -\ \sum_j \left(\frac{\partial E_j}{\partial v}\right)_N e^{-\beta E_j(N,v)}$$

It follors that

$$\langle P \rangle = \frac{k\ T}{Q(N,v,T)}\left(\frac{\partial Q(N,v,T)}{\partial V}\right)_{N,T}$$

$$\langle p \rangle = k\ T \left(\frac{\partial\ \ln\ Q(N,v,T)}{\partial v}\right)_{N,T}$$

[espacio en blanco]

--- 
### [n19 · page-11]

(19) [dibujo: pequeño garabato]

But we have the partition function

$$Q(N,V,T) = \frac{[q(N,T)]^N}{N!}$$

$$\ln Q = N \ln q - \ln N!$$

$$q(v,T) = \left(\frac{2\pi m kT}{h^2}\right)^{3/2} V$$

$$\ln Q = \frac{3}{2} N \ln \left(\frac{2\pi m kT}{h^2}\right) + N \ln V - N \ln N - N$$

$$\left(\frac{\partial \ln Q}{\partial V}\right)_{N,T} = \frac{N}{V}$$

$$P \equiv \langle P \rangle = kT \left(\frac{\partial \ln Q}{\partial V}\right)_{N,T} = kT \frac{N}{V}$$

$$P = R\frac{T}{V} \quad \text{(for 1 mol)}$$

$$PV = RT \quad \text{equation of state}$$

for an ideal gas

---

**Equation of State for a van der Waals gas**

Consider the partition function

$$Q(N,V,T) = \frac{1}{N!} \left(\frac{2\pi m kT}{h^2}\right)^{\frac{3N}{2}} (V-Nb)^N e^{\frac{aN^2}{kT V}}$$

where $a$ and $b$ are constants

--- 
### [n19 · page-12]

(12) [sello/tachado en la esquina superior derecha]

$$\ln Q = N \ln (V - Nb) + \frac{aN^2}{kT\,V} + \frac{3N}{2}\ln\left(\frac{2\pi kT}{h^2}\right)$$

$$+ N \ln N - N$$

$$\left(\frac{\partial \ln Q}{\partial V}\right)_{N,T} = \frac{N}{V-Nb} - \frac{aN^2}{kT}\,\frac{1}{V^2}$$

Hence $$p = \frac{NkT}{(V-Nb)} - \frac{aN^2}{V^2}$$

The Van-der Waals equation

[resto de la página en blanco]

--- 
