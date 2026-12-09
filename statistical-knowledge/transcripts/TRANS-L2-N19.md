# Transcripción VLM — Nota 19 — Considerations on Distributions (Lote 2)
**Origen:** PDF escaneado · 12 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n19 · page-01]

[Page 1 of 12 — handwritten notes in blue ink; page number "19" circled at top left; date "20-4-2025" and circled "1" at top right]

# Statistical Physics
<u>Some further considerations on distributions</u>

<u>Example</u> : A low-density gas where there is no interaction between the particles: an ideal gas.

A system containing an ideal gas can have many energies $\{ E_I(N,V) \}$.

The system depends on $N$, the total number of particles. We assume that the particles don't interact so that

$$E_I(N,V) = \varepsilon_1 + \varepsilon_2 + \cdots + \varepsilon_N$$

Now, the energies $\{ \varepsilon_i \}$ form a set of all available energies for each particle. For example, for a monatomic ideal gas in a cubic container with $V = a^3$ if we ignore the electronic status of each atom and focus only on the translational states (treated by quantum mechanics) the $\varepsilon_i$'s are

$$\varepsilon_{(n_x,\, n_y,\, n_z)} = \frac{h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right)$$

--- 
### [n19 · page-02]

[Page number "2" circled in blue ink, top right corner]

Actually, we should label the individual particle energy levels by $\xi \varepsilon_i^a$ where $a$ denotes the particle and $i$ the energy levels. Thus:

$$E_I(N,V) = \varepsilon_i^a(V) + \xi_j^b(V) + \varepsilon_k^c(V) + \cdots \epsilon$$

[Underbrace beneath the sum of terms with label:] $N$ terms

The canonical partition function is

$$Q(N,V,T) = \sum_I e^{-\beta E_I}$$

$$= \sum_i \sum_j \sum_{h \cdots} e^{-\beta(\varepsilon_i^a + \xi_j^b + \varepsilon_h^c + \cdots)}$$

Now we have the following cases:

- The particles are distinguishable. [Handwritten annotation above and crossed through: "being independent"]

Then we can sum over each label $i, j, h$ independently

$$Q(N,V,T) = \sum_i e^{-\beta\varepsilon_i^a} \sum_j e^{-\beta\varepsilon_j^b} \sum_k e^{-\beta\varepsilon_k^c} \cdots$$

But each sum is a partition function of particle $a$. When each particle is ~~a~~ distinguishable atom or molecule we call these partition functions

$$q_a(V,T) = \sum_i e^{-\beta\varepsilon_i^a} \quad \text{etc}$$

--- 
### [n19 · page-03]

(3) [circled, top right, in pen]

$Q(N,V,T) = q_a(V,T)\, q_b(V,T)\, q_c(V,T)\ \cdots$

So, we can write the total energy as
a sum of individual independent terms.
<u>Note</u>: This happens if the particles are
independent and distinguishable

— Distinguishable particles (and independant)
when the particles are indistinguishable
then $\sum\limits_I e^{-\beta E_I^{(N,V)}}$ <u>cannot</u> be a
product of independent sums

$$E_I = E_{i,j,k\ldots} = \underbrace{\varepsilon_i + \varepsilon_j + \varepsilon_k + \cdots}_{N-\text{terms}}$$

We cannot use a label to identify a given
particle because although they are independant,
they are indistinguishable

The Canonical partition function is
$$Q(N,V,T) = \overline{\sum_i}\,\overline{\sum_j}\,\overline{\sum_k}\ e^{-\beta(\varepsilon_i + \varepsilon_j + \varepsilon_k + \cdots)}$$

Because the particles are indistinguishable
we cannot sum over $i,j,k$ separately

--- 
### [n19 · page-04]

**Nota 19 — Considerations on Distributions**

[Page number circled at top right: (4)]

<u>Example</u> : (2) non-interacting identical particles

Each particle has energy levels $\varepsilon_1, \varepsilon_2, \varepsilon_3, \varepsilon_4$ [with "4" written above a brace spanning the four energy levels]

$$Q(2,V,T) = \sum_{i=1} \sum_{j=1} e^{-\beta(\varepsilon_i + \varepsilon_j)}$$

To go further we need to know the statistics of the particles.

<u>Bose - Einstein statistics</u>

Each particle can be simultaneously in the same energy level

[Four columns of circled/boxed energy pairings:]
- Column 1: $(\varepsilon_1 + \varepsilon_1)$ [circled], $\varepsilon_1 + \varepsilon_2$, $\varepsilon_1 + \varepsilon_3$, $\varepsilon_1 + \varepsilon_4$
- Column 2: $\boxed{\varepsilon_2 + \varepsilon_2}$ [boxed with circled $(\varepsilon_2 + \varepsilon_2)$], $\varepsilon_2 + \varepsilon_3$, $\varepsilon_2 + \varepsilon_4$
- Column 3: $\boxed{\varepsilon_3 + \varepsilon_3}$ [boxed], $\boxed{\varepsilon_3 + \varepsilon_3}$ [boxed], $(\varepsilon_3 + \varepsilon_3)$ [circled], $\varepsilon_3 + \varepsilon_4$
- Column 4: $\boxed{\varepsilon_4 + \varepsilon_4}$ [boxed], $\boxed{\varepsilon_4 + \varepsilon_4}$ [boxed], $\varepsilon_4 + \varepsilon_3$ [boxed], $(\varepsilon_4 + \varepsilon_4)$ [circled]

The state status [large circle drawn] have two identical and undistinguishish particles in the same level

The states [empty rectangle drawn] are repeated states

For Bc sons, the summation is over the 10 different states with different Four energies, $(\varepsilon_i + \varepsilon_i)$ are included

$$Q(2,V,T) = \sum_{i=1}^{4} \sum_{j=1}^{4} \frac{e^{-\beta(\varepsilon_i + \varepsilon_j)}}{2!}$$

--- 
### [n19 · page-05]

[Page number circled: 5]

— Fermi–Dirac statistics

<u>Fermions</u>: These are independent undistinguishable particles ~~which cannot both o~~ with the occupation restriction that no two particles can occupy the same energy level

$\epsilon_1 + \epsilon_2$

$\epsilon_1 + \epsilon_3 \qquad \epsilon_2 + \epsilon_3$

$\epsilon_1 + \epsilon_4 \qquad \epsilon_3 + \epsilon_4 \qquad \epsilon_3 + \epsilon_4$

The're are only 6 states that contribute to the summation

This is tantamount to writing

$$Q(2, V, T) = \sum_{i=1}^{3} \ \sum_{j>i}^{4} e^{-\beta(\epsilon_i + \epsilon_j)}$$

However, we could also write

$$Q(2, V, T) = \sum_{i=1}^{4} \ \sum_{j=1}^{4} \frac{e^{-\beta(\epsilon_i + \epsilon_j)}}{2!}$$

---

In general then:

Bose–Einstein $\quad Q(N, V, T) = \dfrac{\sum_{i=1}^{N} \ \sum_{j=1}^{N} \cdots \sum_{k=1}^{N} \cdots \ e^{-\beta(\epsilon_i + \epsilon_j + \epsilon_k \dots)}}{N!}$

$$Q(N, V, T) = \frac{\left(q(V,T)\right)^N}{N!}$$

--- 
### [n19 · page-06]

[Page number circled top right: 6]

Fermi- Dirac
$$Q(N,V,T) = \sum_{i=1}^{N} \sum_{j=1}^{N} \sum_{h=1}^{N} \frac{e^{-\beta(\varepsilon_i + \varepsilon_j + \cdots \varepsilon_N)}}{N!}$$
$i \neq j \neq h \ldots$

Distinguishable and independent particles
$$Q(N,V,T) = \left[q(V,T)\right]^N$$

Partition Function for Ideal Gases
[underlined]

Ideal gases are independent and undistinguishable atoms (particles) or molecules. Hence the partition function is
$$Q(N,V,T) = \frac{\left[q(V,T)\right]^N}{N!}$$

The energy of an atom in an ideal monoatomic gas [the word "monoatomic" has "atomic" crossed out/corrected]

$$\varepsilon_{atomic} = \varepsilon_{trans} + \varepsilon_{electronic}$$

$$q(V,T) = q_{trans}(V,T)\, q_{elec}(V,T)$$

--- 
### [n19 · page-07]

[Handwritten page, blue ink. At top right: a circled number "7". Above "partition" a crossed-out/inserted word "Translational".]

To calculate the Translational partition function of the monatomic gas we need to know the available levels of energy of the translational motion.

In classical mechanics, the kinetic energy of the particles (atoms) in a box can take any value. But we take, instead, the quantum description of an atom moving in a box. The translational energy

[Left margin: a small dark mark/smudge]

$$\varepsilon_{n_x,\,n_y,\,n_z} = \frac{h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right)$$

where the quantum numbers $n_x, n_y, n_z$ can take the values $1, 2, 3$.

So: $q_{\text{trans}}(V,T) = \sum_{n_x,n_y,n_z=1}^{\infty} e^{-\beta\,\varepsilon_{n_x n_y n_z}}$

$$= \sum_{n_x=1}^{\infty} \sum_{n_y=1}^{\infty} \sum_{n_z=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right)}$$

$$= \sum_{n_x=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n_x^2} \sum_{n_y=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n_y^2} \sum_{n_z=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n_z^2}$$

Each one of these summations is

$$\sum_{n=1}^{\infty} e^{-\frac{\beta h^2}{8ma^2}n^2} = e^{-\beta h^2/8ma^2} + e^{-4\beta h^2/8ma^2} + e^{-9\beta h^2/8ma^2} + \cdots$$

--- 
### [n19 · page-08]

[Top right: circled "8" in blue pen]

$$q_{trans}(V,T) = \left[ \sum_{n=1}^{\infty} e^{-\beta h^2 n^2 / 8ma^2} \right]^3$$

Approximation of a summation by an integral

$$\sum_{n=1}^{\infty} e^{-\alpha \beta h^2 / 8ma^2} \approx \int_0^{\infty} dn \; e^{-n^2 \frac{\beta h^2}{8ma^2}}$$

$$= \int_0^{\infty} e^{-\alpha n^2} dn = \left( \frac{\pi}{4\alpha} \right)^{1/2}$$

$$q_{trans}(V,T) \cong \left[ \int_0^{\infty} e^{-\alpha n^2} dn \right]^3$$

$$= \left( \frac{\pi}{4\alpha} \right)^{3/2} = \left( \frac{\pi}{\frac{4\beta h^2}{8ma^2}} \right)^{3/2} = \left( \frac{2\pi m a^2}{\beta h^2} \right)^{3/2}$$

$$= \left( \frac{2\pi m a^2}{\frac{1}{kT} h^2} \right)^{3/2} = \left( \frac{2\pi m k T}{h^2} \right)^{3/2} \left( a^2 \right)^{3/2}$$

$$q_{trans}(V,T) = \left( \frac{2\pi m k T}{h^2} \right)^{3/2} V \qquad \text{since } a^3 = V$$

$$Q_{trans}(N,V,T) = \frac{\left( q_{trans}(V,T) \right)^N}{N!} = \frac{\left( \frac{2\pi m k T}{h^2} \right)^{\frac{3N}{2}} V^N}{N!}$$

--- 
### [n19 · page-09]

[Page number: circled (9) in top right corner]

From a partition function we can calculate the internal energy of a system

$$U = \langle E \rangle = \frac{\sum_j \, E_j \, e^{-\beta E_j}}{Q}$$

$$Q = \frac{\left(\frac{2\pi m k T}{h^2}\right)^{\frac{3}{2}N} \, V^N}{N!} = \left(\frac{2\pi m}{h^2 \beta}\right)^{3/2} \frac{V^N}{N!}$$

$$\ln Q = \frac{3N}{2} \ln\left(\frac{2\pi m k T}{h^2}\right) + N \ln V - \ln N!$$

But $\ln N! \approx N \ln N - N$

$$U = \langle E \rangle = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{N,V}$$

$$\ln\left(\frac{2\pi m}{h^2 \beta}\right) = \ln\left(\frac{2\pi m}{h^2}\right) - \ln \beta$$

$$\frac{3N}{2} \ln \left( \quad \right) = \frac{3N}{2} \ln\left(\frac{2\pi m}{h^2}\right) - \frac{3N}{2} \ln \beta$$

$$\left(\frac{d \ln Q}{d\beta}\right)_{N,V} = -\frac{3N}{2} \, \frac{d \ln \beta}{d\beta} = -\frac{3N}{2} \, \frac{1}{\beta} = -\frac{3}{2} N kT$$

$$U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{N,V} = \frac{3}{2} N kT = \frac{3}{2} RT \quad \left( \text{for 1 mol of material} \right)$$

There were three directions of motion: x, y, z. So for each direction, the translational energy is $U_x = U_y = U_z = \frac{1}{2} RT$

This is the Equipartition Theorem

--- 
### [n19 · page-10]

[Page title, underlined twice, in blue ink] Equation of state from a parti'tiom [the last letters appear as "partitiom", with "tiom" underlined; circled "(10)" in the top right corner]

function [underlined]

The avarage prissure i's [crossed-out word "i's"? — reads "is"]

$$\langle\phi\!\!\!\!/ \;\; \#\!\!\!\!/ \rangle \;\; = \;\; \frac{\sum_{i} \; P_{i\,(N,V)} \; e^{-\beta E_{i\,(N,V)}}}{\sum_{i} \; e^{-\beta E_{i\,(N,V)}}}$$

[the "⟨P⟩" appears as a crossed-out "Pw"-like symbol, with "⟨P⟩" written below it; a "#" is crossed out before the equals sign]

$$P_{i\,(N,V)} = -\left( \frac{\partial\, E_{i\,(N,V)}}{\partial\, V} \right)_{N}$$

But we have that

$$\left( \frac{\partial\, Q}{\partial\, V} \right)_{N,\beta} = -\beta \sum_{j} \left( \frac{\partial\, E_{j}}{\partial\, V} \right)_{N} e^{-\beta E_{j\,(N,V)}}$$

$$\Rightarrow \;\; \frac{1}{\beta} \left( \frac{d\, Q}{\partial\, v} \right)_{N,\beta} = -\sum_{j} \left( \frac{\partial\, E_{j}}{\partial\, v} \right)_{N} e^{-\beta E_{j\,(N,V)}}$$

It follows that

$$\langle P \rangle = \frac{k\, T}{Q\,(N,V,T)} \left( \frac{\partial\, Q\,(N,V,T)}{\partial V} \right)_{N,T}$$

$$\langle P \rangle = k\, T \left( \frac{\partial\, \ln\, Q\,(N,V,T)}{\partial\, V} \right)_{N,T}$$

--- 
### [n19 · page-11]

[Handwritten page, blue ink. Top right corner: "(11)" circled, with a small blue stamp/ink mark next to it.]

But we have the partition function

$$Q(N,V,T) = \frac{\left[q(N,T)\right]^{N}}{N!}$$

$$\ln Q = N \ln q - \ln N!$$

$$q(V,T) = \left(\frac{2\pi m k T}{h^2}\right)^{3/2} V$$

$$\ln Q = \frac{3}{2} N \ln\left(\frac{2\pi m k T}{h^2}\right) + N \ln V - N \ln N - N$$

$$\left(\frac{\partial \ln Q}{\partial V}\right)_{N,T} = \frac{N}{V}$$

$$P \equiv \langle P \rangle = kT \left(\frac{\partial \ln Q}{\partial V}\right)_{N,T} = kT \frac{N}{V}$$

$$P = R\frac{T}{V} \qquad (\text{for 1 mol})$$

$$PV = RT \qquad \text{equation of state}$$

for an ideal gas

[horizontal line]

**Equation of State for a van der Waals gas** [underlined twice]

Consider the partition function

$$Q(N,V,T) = \frac{1}{N!}\left(\frac{2\pi m k T}{h^2}\right)^{\frac{3N}{2}} (V-Nb)^N \, e^{\frac{aN^2}{kT\,V}}$$

where $a$ and $b$ are constants

--- 
### [n19 · page-12]

(12) [crossed-out scribble, top right]

$\ln Q = N \ln (V - Nb) + \dfrac{aN^2}{kT\,V} + \dfrac{3N}{2}\ln\left(\dfrac{2\pi kT}{h^2}\right)$

$+ N \ln N - N$

$\left(\dfrac{\partial \ln Q}{\partial V}\right)_{N,T} = \dfrac{N}{V - Nb} - \dfrac{aN^2}{kT}\,\dfrac{1}{V^2}$

Hence $p = \dfrac{NkT}{(V - Nb)} - \dfrac{aN^2}{V^2}$

The Van-der Waals equation
