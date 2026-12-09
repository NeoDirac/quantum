# Transcripción VLM — Nota 14 — Some Statistical Concepts (Lote 1)
**Origen:** PDF escaneado (RICOH) · 11 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n14 · page-01]

# Nota 14 — Some Statistical Concepts

25-3-2025 ①

**Some statistical concepts** [underlined, title]

How to relate microstates to macrostates

- Number of distinct microstates belonging to a macrostate

A system (macrosystem) is composed of a very large number of particles

Consider a system formed by 4 particles $a, b, c, d$ which can be in either of two states $\varepsilon_1$ and $\varepsilon_2$ [there is a crossed-out word after $\varepsilon_2$: "Allag" struck through]

List of macrostates $A \to P$

[Table with columns: "Microstate" (word has a crossed-out scribble over it), $\varepsilon_1$, $\varepsilon_2$; blue handwritten table:]

| Microstate | $\varepsilon_1$ | $\varepsilon_2$ |
|---|---|---|
| A | a b c d | — |
| B | a b c | d |
| C | a b d | c |
| D | a c d | b |
| E | b c d | a |
| F | a b | c d |
| G | a c | b d |
| H | a d | b c |
| I | b c | a d |
| J | b d | a c |
| K | c d | a b |
| L | a | b c d |
| M | b | a c d |
| N | c | a b d |
| O | d | a b c |
| P | | a b c d |

[All written in blue ink; horizontal ruled lines above and below title and table header]

--- 
### [n14 · page-02]

**[Page number circled top right: ②]**

| Macrostate | Number of particles $\varepsilon_1$ | $\varepsilon_2$ | Corresponding Microstates | Number of Microstates | Probability |
|---|---|---|---|---|---|
| I | 4 | 0 | A | 1 | 1/16 |
| II | 3 | 1 | B,C,D,E | 4 | 4/16 |
| III | 2 | 2 | F,G,H,I,J,K | 6 | 6/16 |
| IV | 1 | 3 | L,M,N,O | 4 | 4/16 |
| V | 0 | 4 | P | 1 | 1/16 |
| | | | Total 16 | | |

Number of particles $a,b,c,d$ (4)
Number of levels $\varepsilon_1,\varepsilon_2$ (2)
Number of microstates $2^4 = 16$

<u>The particles are assumed to be physically identical</u>

To specify the macrostate we just indicate how many particles are in each <u>available</u> state.

We assume that the probability for the occurance of each microstate is the same

---

Consider a system where a <u>particular</u> macrostate is given by

$$\varepsilon_1 \quad \varepsilon_2 \quad \varepsilon_3 \; -\!- \quad \varepsilon_r$$
$$n_1 \quad n_2 \quad n_3 \; -\!- \quad n_r$$

The set of numbers $\{n_1, -\!- n_r\}$ is a distribution function that specific how the particles are distributed over the available states (energy levels)

--- 
### [n14 · page-03]

(3)

For example, for macrostate III

$\varepsilon_1 \quad \varepsilon_2$ } total macrostates = 6
2  2

Macrostates F, G, H, E, J, K

For a system of 10 partcls and 3 lvlels,
N microstates = $3^{10}$ = 59.049

The number of distinguishable macrostates
is 60

Real Thermodynamics deals with
$10^{23}$ partcls and $10^{15}$ energy lvls

r number of levels = N

$$N_{ms} = r^N$$

How many microstates correspond to
a macrostate $(n_1, n_2 \dots n_r)$

In how many diffrent ways N balls can
be arranped in r boxes such that there
are $n_1$ in the first box, $n_2$ in the second,
and so on ... $n_r$ in the r box ?

[boxed equation, marked (1)]
$$\Omega = \frac{N!}{n_1! n_2! \cdots n_r!}$$   (1)

Macrostates

I  (4,0)
II (3,1)
III (2,2)
IV (1,3)
V  (0,4)

--- 
### [n14 · page-04]

[Page number circled in top right corner: ④]

[Annotation above the first line: "Number of microstates for a given macrostat" (crossed out "a given macrostat")]

Macrostat I : $\Omega_I = \dfrac{4!}{4!\,0!} = \dfrac{4,3,2,1}{4,3,2,1 \times 1} = 1$

II : $\Omega_{II} = \dfrac{4!}{3!\,1!} = \dfrac{4,3,2,1}{3,2,1 \times 1} = 4$

III : $\Omega_{III} = \dfrac{4!}{2!\,2!} = \dfrac{4,3,2,1}{2,1 \times 2,1} = 6$

IV : $\Omega_{IV} = \dfrac{4!}{1!\,3!} = \dfrac{4,3,2,1}{1 \times 3,2,1} = 4$

V : $\Omega_V = \dfrac{4!}{0!\,4!} = \dfrac{4,3,2,1}{1 \times 4,3,2,1} = 1$

The probability

[Boxed equation, with circled number (2) to the right:]
$$P_J = \frac{\Omega_J}{r^N} = \frac{N!}{\prod_{i=1}^{r} n_i!} \; \frac{1}{r^N}$$

[Graph: vertical axis labeled "ln $\Omega_J$", horizontal axis labeled "$\Omega_J$", with an arrow pointing to $\Omega_J$ and "Macrostat" written below it; "ln 1 = 0" marked at the origin; a sharp narrow peak at position $\tilde{n}$ on the axis; below: "j = 1, …"; annotation under the peak: "Most probable macrostat"]

The minimum number of microstates [crossed out "macrostates", replaced above with "microstates 3.14 correspondinq"] corresponding to some Macrostat [crossed out] [crossed out "configuration"] ④

[crossed out at bottom: "microstates ⌐ ①"]

--- 
### [n14 · page-05]

# Nota 14 — Some Statistical Concepts

*(Page number circled in top right corner: 5)*

The most probable macrostate has the largest number of microstates. Hence, it also has the maximum probability of appearing at any moment of time.

For systems with large number of particles the probability $P_j$ and the ~~rate~~ [crossed-out word] $\Omega_j$ have an extremely sharp peak at the <u>macrostate</u> containing the maximum number of microstats. Macrostates that are only slightly different from the maximum probability macrostate have negligible probabilities.

> [Boxed text]
> The maximum macrostate [word with "ta" rewritten/corrected above] corresponds to the equilibrium state of a system

The Boltzman hypothesis

$$\boxed{S = k \ln \Omega} \qquad (2')$$

In statistical mechanics, $\Omega$ is defined in terms of the variables that define the number of microstates that define a macrostate:

Eq (1)

--- 
### [n14 · page-06]

⑥

It also must contain the constraints on these variables $N, \{n_1 \cdots n_r\}$

Example

$$S = k \ln\left(\frac{N!}{n_1! \cdots n_r!}\right)$$

(circled "(2)" annotation on the right)

$N, \{n_1 \cdots n_r\}$ are very large numbers

<span style="text-decoration: underline">Stirling approximation</span>

$$\ln x! = x \ln x - x$$

(arrow → on the right margin)

For $x = 100$, $\ln 100! \simeq 364$

$$100 \ln 100 - 100 = 361$$

For very large $x$, the approximation is very accurate

$$S = k\left[\ln N! - \ln\left(\prod_{i=1}^{r} n_i!\right)\right]$$

$$S = k\left[\ln N! - \sum_{i=1}^{r} \ln(n_i!)\right]$$

$$S = k\left[(N \ln N - N) - \sum_{i=1}^{r}(n_i \ln n_i - n_i)\right]$$

But $\sum_{i=1}^{r} n_i = N$

$$S = k\left[N \ln N - N - \sum_{i=1}^{r} n_i \ln n_i + N\right]$$

--- 
### [n14 · page-07]

$$S = k \left[ N \ln N - \sum_{i=1}^{r} n_i \ln n_i \right]$$

$$S = k\left[ \left(\sum_{i=1}^{r} n_i\right) \ln N - \sum_{i=1}^{r} n_i \ln n_i \right]$$

$$S = k\left[ \sum_{i=1}^{r} n_i (\ln N - \ln n_i) \right]$$

$$S = k \sum_{i=1}^{r} n_i \ln \frac{N}{n_i}$$

$$\boxed{\left[ \; S = -k \sum_{i=1}^{r} n_i \ln \frac{n_i}{N} \; \right]} \quad \text{(circled: Eq } 6''')$$

$$S = -Nk \sum_{i=1}^{r} \frac{n_i}{N} \ln \frac{n_i}{N}$$

---

# Differential form of the entropy

$$S = -k\left[ \sum_{i=1}^{r} n_i \ln \frac{n_i}{N} \right]$$

$$dS = -k \, d\left[ \sum_{i=1}^{r} n_i \ln \frac{n_i}{N} \right]$$

$$dS = -k\left[ \sum_{i=1}^{r} d\left\{ n_i \ln \frac{n_i}{N} \right\} \right]$$

$$dS = -k \sum_{i=1}^{r} \left[ \ln n_i \cdot dn_i + n_i \left(\tfrac{1}{n_i}\right) dn_i - \ln N \cdot dn_i \right.$$
$$\left. - \; n_i \left(\tfrac{1}{N}\right) dN \right]$$

$$= -k\left[ \sum_{i=1}^{r} (\ln n_i - \ln N)\, dn_i + \sum_{i=1}^{r} dn_i - \sum_{i=1}^{r} \left(\tfrac{n_i}{N}\right) dN \right]$$

[Page number "7" circled at top right corner, handwritten in blue ink. Entire page handwritten in blue ink. The boxed equation is marked with a circled label "(6‴)" — possibly "(6''' )". Horizontal line separates the top equations from the section title "Differential form of the entropy".]

--- 
### [n14 · page-08]

$$dN = \sum_{i=1}^{r} dn_i \qquad \sum_{i=1}^{r} \frac{n_i}{N} = 1$$

$$dS = -k\left[\sum_{i=1}^{r}\left(\ln n_i - \ln N\right)dn_i + dN - 1\cdot dN\right]$$

$$\boxed{dS = -k \sum_{i=1}^{r} \ln\left(\frac{n_i}{N}\right)\cdot dn_i} \qquad (3)$$

This expression describes the change in entropy for any process [underlined: "through"] which the system may be taken when [underlined: "no restriction"] is imposed on the nature of the redistribution of the particles over their accessible states (energy levels)

Internal energy

$$U = \sum_{i=1}^{r} n_i \, \varepsilon_i \qquad \text{where } \varepsilon_i \text{ is the energy of the subsystem}$$

[Boxed section, marked with vertical lines on left and right margins:]

For an [underlined: "isolated"] system
$$N = \text{ct} \qquad U = \text{ct}$$

Redistribution of particles over the energy levels are subject to the constraints

$$dU = \sum_{i=1}^{r} \varepsilon_i\, dn_i = 0 \;(4) \qquad dN = \sum_{i=1}^{r} dn_i = 0 \;(5)$$

At equilibrium $S$ is a maximum and
$dS = 0$  But $dS$ is given by Eq. (3).
But since there are 2 constraints (Eqs (4) and (5))

$$\alpha\, dN = \alpha \sum_{i=1}^{r} dn_i = 0$$
$$\beta\, dU = \beta \sum_{i=1}^{r} \varepsilon_i\, dn_i = 0$$

[Page number (8) at top right corner]

--- 
### [n14 · page-09]

# Maximization problem with constraints (circled ⑨, top right)

$$dS + \alpha\, dN + \beta\, dU = 0$$

$$-k \sum_{i=1}^{r} \ln\left(\frac{n_i}{N}\right) dn_i + \alpha \sum_{i=1}^{r} dn_i + \beta \sum_{i=1}^{r} \varepsilon_i\, dn_i = 0$$

Collecting terms

$$\sum_{i=1}^{r} \left[-k \ln\left(\frac{n_i}{N}\right) + \alpha + \beta\, \varepsilon_i\right] dn_i = 0$$

Each term of this equation must be zero

$$-k \ln\left(\frac{n_i}{N}\right) + \alpha + \beta\, \varepsilon_i = 0 \qquad i = 1, 2, \ldots\, r$$

$$\ln\left(\frac{n_i}{N}\right) = \frac{\alpha}{k} + \frac{\beta\, \varepsilon_i}{k}$$

$$\frac{n_i}{N} = e^{\alpha/k}\, e^{\beta \varepsilon_i / k} \qquad i = 1, 2, \ldots\, r$$

These are the conditions for equilibrium

---

Evaluation of the constraint parameter

$$\sum_{i=1}^{r} \frac{n_i}{N} = 1 = \sum_{i=1}^{r} e^{\alpha/k}\, e^{\beta \varepsilon_i / k} = e^{\alpha/k} \sum_{i=1}^{r} e^{\beta \varepsilon_i / k}$$

$$\Rightarrow \quad e^{\alpha/k} = \frac{1}{\boxed{\sum_{i=1}^{r} e^{\beta \varepsilon_i / k}}}$$

This quantity plays a very important role in statistical mechanics; it is called the partition function

--- 
### [n14 · page-10]

$$\mathcal{Z} = \sum_{i=1}^{r} e^{\beta \mathcal{E}_i/k} \quad \text{(circled number 14 in top right corner)}$$

From $\quad e^{\alpha/k} = \frac{n_i}{N} \, \frac{1}{e^{\beta \mathcal{E}_i/k}} = \frac{1}{\mathcal{Z}}$

$$\Rightarrow \frac{n_i}{N} = \frac{e^{\beta \mathcal{E}_i/k}}{\mathcal{Z}}$$

From
$$dS = -k \sum_{i=1}^{r} \ln\left(\frac{n_i}{N}\right) dn_i$$
$$dS = -k \sum_{i=1}^{r} \ln\left(\frac{e^{\beta \mathcal{E}_i/k}}{\mathcal{Z}}\right) dn_i$$

Since $\quad \ln(e^x) = x$
$$dS = -k \sum_{i=1}^{r} \left(\beta \frac{\mathcal{E}_i}{k} - \ln \mathcal{Z}\right) dn_i$$
$$= -\beta \sum_{i=1}^{r} \mathcal{E}_i \, dn_i + k \ln \mathcal{Z} \sum dn_i$$
$$= -\beta \, dU + k \ln \mathcal{Z} \, dN$$

But from
$$dU = T \, dS - p \, dV + \mu \, dN \quad (1^{\text{st}} \text{ law})$$
$$dS = \frac{1}{T} \, dU + \frac{p}{T} \, dV - \frac{\mu}{T} \, dN$$
$$\beta = -\frac{1}{T} \quad \quad \mu = kT \ln \mathcal{Z}$$

--- 
### [n14 · page-11]

[Top right corner, in blue: circled "17"]

[Hma] (in blue)

$$\frac{n_i}{N} = \frac{e^{-\,\varepsilon_i/kT}}{\sum\limits_{i=1}^{r} e^{-\,\varepsilon_i/kT}}$$

[Boxed in red:]

$$P_i = \frac{e^{-\,\varepsilon_i/kT}}{Z}$$
