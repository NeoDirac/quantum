# Transcripción VLM — Nota 16 — The Concept of an Ensemble (Lote 1)
**Origen:** PDF escaneado (RICOH) · 7 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n16 · page-01]

**Statistical Physics** — 2-4-2025 — ① [underlined]

**Concept of an Ensemble** [underlined]

An ensemble is a (mental or virtual) collection of a <u>very large</u> number of systems

A is the number of systems

Each system is a replica (in the macroscopic - thermodynamic level) of the particular thermodynamic system of interest

[red ink] Example: Suppose a system has volume V, contains N molecules of a single component and has an energy E

It is an isolated system with $V, N, E$ fixed

The ensemble has a volume $AV$, contains $AN$ molecules and a total energy $AE$

$N$ and $V$ along with the potential between the molecules determine $\{E_j\}$ and their degeneracies $\{\Omega(E_j)\}$

For a fixed energy E must be one of these energies and have a degeneracy $\Omega(E)$

There are $\Omega(E)$ quantum states consistent with $(V, N, E)$ which are the variabl[e]s we know about the macroscopic system

Each one of the $\Omega(E)$ is represented by an equal probability.

Each quantum state of the $\Omega(E)$ quantum state is represented an equal number of times in the <u>ensemble</u>

--- 
### [n16 · page-02]

(2) [page number circled, top right, in blue pen]

An <u>isolated system</u> ($N$, $V$ and $E$ fixed) is equally likely to be in any one of the $\Omega(E)$ possible quantum states

We calculate the <u>ensemble average</u> of any mechanical property and set it equal to the Thermodynamic property

<u>Microcanonical Ensemble</u>
In an isolated system  $V = \text{ct}$, $N = \text{ct}$
$E = \text{ct}$   $E = \sum_i E_i$

$\Omega(E)$ = Number of states with energy E

The probability that a system with a fixed energy E is in a given

$$S = -k_B \sum_i p_i \log p_i$$

The microcanonical and canonical ensemble are different probability distributions

<u>They have different entropies</u>

When $N \to \infty$ all properties of these two distributions coincide

---

In a canonical ensemble, the systems are not isolated but are at a <u>fixed temperature</u>

--- 
### [n16 · page-03]

[page 3, red circled "3" at top right]

Each member of the canonical ensemble does not have a fixed energy

$$U = U(S, V, N)$$

$$dU = \left(\frac{\partial U}{\partial S}\right)_{V,N} dS + \left(\frac{\partial U}{\partial V}\right)_{S,N} dV + \left(\frac{\partial U}{\partial N}\right)_{S,V} dN$$

$$dU = T\,dS - p\,dV + \mu\,dN$$

$$dS = \frac{dU}{T} - \frac{p}{T}\,dV + \frac{\mu}{T}\,dN$$

$$dS = \left(\frac{\partial S}{\partial U}\right)_{V,N} dS + \left(\frac{\partial S}{\partial V}\right)_{U,N} dV + \left(\frac{\partial S}{\partial N}\right)_{U,V} dN$$

$$\left(\frac{\partial S}{\partial U}\right)_{V,N} = \frac{1}{T}$$

The temperature is the derivative of S with respect to U. How the probability distribution changes when the energy changes

When the energy changes the entropy changes.
For the <u>canonical ensemble</u> we must consider that in each system the available energy levels are

$$U_1(N,V), \; U_2(N,V) \; \ldots \qquad U_{j+1} \geq U_j$$

each U has its degeneracy $\Omega(U_i)$
So there are states with $U_1$, $U_2$, etc

--- 
### [n16 · page-04]

# Nota 16 — The Concept of an Ensemble

*(page number "4" circled in top right corner)*

State No          1,  2,  3,  4 .. l

Energy            $U_1$  $U_2$  $U_3$  $U_4$  .. $U_l$

Occupation No     $a_1$  $a_2$  $a_3$  $a_4$      $a_l$

[Diagram: a large box containing several small squares labeled 1, 2, 3, 4, one unlabeled square, an ellipsis of dots, and a square labeled $l$; an arrow points from the squares to the text at right]

"in equilibrium with each other"

"Same $T$ for all"

"There are $W$ copies of this system"

"There are $A$ copies of the system"

$$\sum_{i=1}^{l} a_i = A$$

$$\sum_i a_i \, U_i = U$$

"The entire canonical ensemble [crossed out word] is an isolated system with fixed energy $U$"

Each distribution of $a_1, a_2 \dots a_l$ is called [crossed out scribble] $W(a_1 \dots a_l) \equiv W(\vec{a})$

$$W(\vec{a}) = \frac{A!}{a_1! \, a_2! \, \dots \, a_l!} = \frac{A!}{\prod_i a_i!}$$

In any distribution $\dfrac{a_i}{A}$ is the fraction of systems with energy $U_i$

--- 
### [n16 · page-05]

*[Blue page number "5" circled, top right]*

The probability $P_i$

$$P_i = \frac{1}{A} \frac{\sum_{\tilde{a}} W(\tilde{a})\, a_i(\tilde{a})}{\sum_{\tilde{a}} W(\tilde{a})} \quad = \quad \frac{\bar{a}_i}{A}$$

$a_i(\tilde{a})$ means that the value of $a_i$ depends upon the distribution and the summation $\sum_{\tilde{a}}$ runs all over the distribution that satisfy $\sum a_i = A$ and $\sum a_i U_i = U_{fix}$

For any mechanical property

$$\overline{M} = \sum_i M_i\, P_i$$

$M_i$ is the value of $M$ in the $i$th quantum state

We can let $A \to \infty$

In the [underlined] microcanonical ensemble [/underlined] the maximum occurs when $a_1 = a_2 = \cdots = a_p$

In the example
$$\frac{\varepsilon_1 \quad \varepsilon_2}{n_1 \quad n_2}$$
$$2 \quad 2 \qquad P = 6$$

But in the canonical ensemble we have another constraint $\sum a_i = A \qquad \sum_i a_i U_i = E$ and hence the $a_i$'s need not be [underlined] all [/underlined] equal in the most probable distribution

--- 
### [n16 · page-06]

*(Blue handwritten notes; circled "6" in the top-right corner)*

$W(\vec{a})$ will peak at another value $a^*$

$$W(a^*) = \text{maximum}$$

so
$$P_j = \frac{1}{A}\, \frac{\sum_{\vec{a}} W(\vec{a})\, a_j(\vec{a})}{\sum_{\vec{a}} W(\vec{a})} = \frac{1}{A}\, \frac{W(a^*)\, a_j^*}{W(a^*)}$$

$$= \frac{a_j^*}{A} \quad \text{when}$$

To maximize $W(\vec{a})$

$$\frac{\partial}{\partial a_j} \left( \ln W(\vec{a}) - \alpha \sum_j a_j - \beta \sum_k a_k U_k \right\} = 0$$

This yields (using Stirling's approximation, $j = 1,2,\dots$)

$$-\ln a_j^* - \alpha - 1 - \beta U_j = 0 \qquad j = 1,2.$$

$$\Rightarrow \quad \boxed{\, a_j^* = e^{-\alpha'}\, e^{-\beta \, U_j} \,}$$

$$\alpha' = \alpha + 1$$

$$\sum_j a_j^* = e^{-\alpha'} \sum_j e^{-\beta U_j}$$

$$e^{+\alpha'} = \frac{1}{A} \sum_j e^{-\beta U_j} \qquad \text{and from } P_j = \frac{a_j^*}{A}$$

$$P_j = \frac{e^{-\alpha'}}{A}\, e^{-\beta U_j} = \frac{e^{-\beta U_j}}{A\, \frac{1}{A} \sum_j e^{-\beta U_j}} = \frac{e^{-\beta U_j}}{\sum_j e^{-\beta U_j}}$$

--- 
### [n16 · page-07]

[Page number in a circle, top right: ④]

Remembering that $U_j = U_j(N,v)$

$$\overline{U} = U(N,v,\beta) = \frac{\sum_j U_j(N,v)\; e^{-\beta\, U_j(N,v)}}{\sum_j e^{-\beta\, U_j(N,v)}}$$

This average energy is obtained statistically, corresponds to the energy $U$ of a thermodynamic system

$$U(N,v,T) = \overline{U}(N,v,\beta)$$

$$Q(N,v,\beta) = \sum_j e^{-\beta\, U_j(N,v)}$$

[Underlined text, right side: "Canonical Partition Function"]

$$\beta = 1/kT$$

[Boxed equation:]
$$Q(N,v,T) = \sum_j e^{-\,U_j(N,v)/kT}$$

[Underline beneath the box]

$$U = kT^2 \left(\frac{\partial \ln Q}{\partial T}\right)_{N,v} \qquad \text{[side note:] Connection with Thermodynamic variables}$$

$$P = kT \left(\frac{\partial \ln Q}{\partial v}\right)_{N,T}$$

$$S = kT \left(\frac{\partial \ln Q}{\partial T}\right)_{N,v} + k \ln Q$$

$$U = TS + PV$$
