# Transcripción VLM — Nota 14p — Mathematical Tools for Distributions and Ensembles (Lote 1)
**Origen:** PDF escaneado (RICOH) · 14 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n14p · page-01]

[Handwritten page in blue ink; circled "14'" at top left, circled "①" at top right]

# Statistical Mechanics
## Mathematical Tools for Distributions and Ensembles

Reference: McQuarrie "Statistical Mechanics" ch. 1

Here we develop some mathematical concepts which are essential (and useful) for the understanding of distributions and ensembles in statistical mechanics.

### Probability distributions

Let there be M discrete variables $u_1, \dots u_N$ each one with a corresponding probability $p(u_1), p(u_2) \dots p(u_M)$.

The average value $\bar{u}$ is given by

$$\bar{u} = \frac{\sum_{j=1}^{M} u_j \, p(u_j)}{\sum_{j=1}^{M} p(u_j)} \quad ; \quad \text{If} \quad \sum_{j=1}^{M} p(u_j) = 1$$

Example: when we distributed 4 particles and two levels $\varepsilon_1 = 1$ and $\varepsilon_2 = 2$

| Macrostate | Number of Particles $\varepsilon_1=1$ | $\varepsilon_2=2$ | Total energy $E_T$ | Probability |
|---|---|---|---|---|
| I | 4 | 0 | 4 | 1/16 |
| II | 3 | 1 | 5 | 4/16 |
| III | 2 | 2 | 6 | 6/16 |
| IV | 1 | 3 | 7 | 4/16 |
| V | 0 | 4 | 8 | 1/16 |

$$\bar{u} = \sum_{j=1}^{M} u_j \, p(u_j)$$

--- 
### [n14p · page-02]

[Top right corner: circled "2"]

$$\overline{\mathcal{E}}_T = 4 \times \frac{1}{16} + 5 \times \frac{4}{16} + 6 \times \frac{6}{16} + 7 \times \frac{4}{16} + 8 \times \frac{1}{16}$$

$$= 0.25 + 1.25 + 2.25 + 1.75 + 0.50$$

$$= 6.0$$

[Graph: axes labeled $P(\varepsilon_T)$ (vertical) and $\varepsilon_T$ (horizontal); y-axis marked at 0.0625, 0.25, 0.375; x-axis ticks with 4, 5, 6, 7, 8; a bell-shaped curve peaked at 6 with value ~0.375, dots at data points]

Actually, any function (discrete)

$$f(u_1) \;--\; f(u_N)$$

satisfies

$$\overline{f(u)} = \sum_{j=1}^{N} f(u_j)\, p(u_j)$$

* [underlined] The moment of a distribution is

defined by the function

$$f(u_j) = u_j^m$$

$m = 1$  first - moment
$m = 2$  second moment
$\vdots$
$m = N$  Nth - moment

--- 
### [n14p · page-03]

The variance (or dispersion) of a distribution is (3)

$$\overline{(u-\bar{u})^2} = \sum_{j=1}^{M} (u_j - \bar{u})^2 \, P(u_j)$$

$$\overline{(u-\bar{u})^2} = \sum_{j=1}^{M} \left( u_j^2 - 2u_j\bar{u} + \bar{u}^2 \right) P(u_j)$$

$$= \sum_{j=1}^{M} u_j^2 P(u_j) - 2\bar{u}\sum_{j=1}^{M} u_j P(u_j) + \bar{u}^2 \sum_{j=1}^{M} P(u_j)$$

$$= \overline{u_u^2} - 2\bar{u}\,\bar{u} + \bar{u}^2$$

$$\underline{\Delta u} = \overline{u^2} - 2(\bar{u})^2 + (\bar{u})^2 = \overline{u^2} - (\bar{u})^2$$

The square root of the variance is the standard deviation σ

$$\sigma = \left(\Delta_\mu u\right)^{1/2} = \sqrt{\overline{u^2} - (\bar{u})^2}$$

The Poisson distribution

$$p(m) = \frac{a^m e^{-a}}{m!}$$

is an example of a distribution which is continuous

(Actually the variable in one-dimension is α so

$$P(\alpha; m) = \frac{\alpha^m e^{-\alpha}}{m!}$$

)

The uses of the Poisson distribution in

--- 
### [n14p · page-04]

(4)

physics is multiple and varied. For example, it is used to determine the number of photons from a laser which impact a detector in a given lapse of time

The value $\overline{m}$ is

$$\overline{m} = \sum_{m=0}^{\infty} m \; p(m) = \sum_{m=0}^{\infty} m \; \frac{e^{-a}\, a^{m}}{(m-1)!}$$

$$= e^{-a} \sum_{m=1}^{\infty} \frac{m\, a^{m}}{(m+1)!} = \cancel{a} e^{-a} \sum_{m=1}^{\infty} \frac{a^{m-1}}{(m-1)!}$$

$$= \cancel{a} e^{-a} \sum_{j=0}^{\infty} \frac{a^{j}}{\cancel{j}!} = \cancel{a} e^{-a} e^{a} = a$$

So, the mean value of $m = a$

The normalization of the Poisson distribution is obtained by summing over all values of $m$ from $0$ to $\infty$

$$\sum_{m=0}^{M} \frac{a^{m}\, e^{-a}}{m!} = e^{-a} \sum_{m=0}^{\infty} \frac{a^{m}}{m!} = e^{-a} e^{a} = 1$$

---

The Gaussian Distribution

$$p(x) = \frac{1}{(2\pi\sigma^{2})^{1/2}} \; e^{-\frac{(x-\overline{x})^{2}}{2\sigma^{2}}} \qquad -\infty \leq x \leq \infty$$

The quantity $\sigma$ is the variance.
The value of the variance controls the width of the Gaussian distribution

--- 
### [n14p · page-05]

(5) [circled at top right]

Notation: $\bar{x} = \int_{-\infty}^{\infty} x\, p(x)\, dx$

Generally $\bar{x} \equiv \mu$

[Hand-drawn Gaussian bell curve with y-axis marked 0,4, 0,3, 0,2, 0,1 and x-axis marked X; vertical bands labeled from left to right: 0,1% 2,1% 13,6% 34,1% 34,1% 13,6% 2,1% 0,1%; below the axis, tick labels: M-3σ M-2σ M-σ μ [marked with circled 0 above] M+σ M+2σ M+3σ]

The areas contain the probability accumulated between each standard deviation σ
when σ is very small, the curve is very peaked

The Gaussian or 'normal' distribution describes the probability distribution for many continuous phenomena.
In statistical mechanics the Gaussian distribution is fundamental for linking microscopic phenomena to macroscopic ones. For example, for describing equilibrium in Boltzmann-Gibbs statistics

The Gaussian distribution, for example, appears in the distribution of velocities, or Maxwell distribution.

--- 
### [n14p · page-06]

[Page number in circle at top right: (6)]

**Binomial and Multisinomial**
**Distributions**
[Title underlined]

The binomial expansion

$$(x+y)^N = \sum_{N_1=0}^{N} \frac{N!}{N_1!\,(N-N_1)!}\; x^{N-N_1}\; y^{N_1}$$

If we call $\quad N_2 = N - N_1$ [with an asterisk written between $N$ and $N_1$]

$$(x+y)^N = \sum_{N_1=0}^{N}\; \sum_{N_2}^{*} \left(\frac{N!}{N_1!\,N_2!}\right) x^{N_1}\; y^{N_2}$$

The coefficient [written to the left of the following lines] particles into two ( groups ) [written inside a parenthesis] is the division of $N$ distinguish- shabe [written above the line] The first summation goes from $N_1 = 0$ to $N_1 = N$ . But the second summation [asterisk written above "summation"] over $N_2$ has the restriction that

$N_2 = N - N_1 \quad$ so , it depends upon the value that $N_1$ takes . This is the reason why we put an asterisk in the second summation

The Multinomial distribution [underlined] is a generalization of the binomial one. If we have to distribute $N$ distinguish- shable [hyphenated across lines: "distingu-shable"] particles into $r$ groups , then the coefficient is

--- 
### [n14p · page-07]

$$\frac{N!}{N_1!\, N_2! \cdots N_r!} \qquad \text{Such that}$$

$$N_1 + N_2 + \cdots N_r = N$$

The Multinomial expansion is

$$(x_1 + x_2 + \cdots x_r)^N = \sum^*_{N_1=0} \sum^*_{N_2=0} \cdots \sum^*_{N_r=0} \frac{N!}{N_1! \cdots N_r!}\, x_1^{N_1} x_2^{N_2} \cdots x_r^{N_r}$$

$$= \sum_{N_1=0} \sum^*_{N_2=0} \cdots \sum^*_{N_r=0} \frac{N!\ x_1^{N_1} \cdots x_r^{N_r}}{\prod^N_{j=1} N_j!}$$

The asterisks over the summation signs signify that the restriction over the summations for $N_2 \cdots N_r$ is that

$$N_1 + N_2 + \cdots N_r = N$$

---

**The Random Walk Problem and the Binomial Distribution (Reif ch.1)** *(underlined)*

Consider a particle performing successive displacements (randomly) either to the right or to the left of an initial position. Each displacement has a length $\underline{\ell}$. After $N$ such displacements we want to know where the particle is.

--- 
### [n14p · page-08]

[Page number "8" circled in top right corner, in blue ink]

clearly, the particle (in 1 dimension - measured
along x) is located at

$$x = m\,\ell$$

where m is some integer lying between
- N and + N

$$N \leq m \leq N$$

Let $n_1$ denote the steps to the right
and $n_2$, those to the left

$$N = n_1 + n_2 \;\; \Rightarrow \;\; n_2 = N - n_1$$
$$m = n_1 - n_2 = n_1 - (N - n_1)$$
$$= 2\,n_1 - N$$

The probability that a step is taken
is independent of the previous history, so, if

p = probability that the step is to the right
then any step to the right has that probability

p + g = 1 [boxed] (because the step is either taken
to the right or left

$\Rightarrow$ [boxed] q = 1 - p

q = probability that the step is taken to the left

--- 
### [n14p · page-09]

[Top right corner: circled page number "9"]

The probability of a <u>given</u> sequence of steps labelled by $n_1$ (steps to the right) and $n_2$ (steps to the left) is given by multiplying the respective probabilities

$$p \times p \times p \cdots p = p^{n_1} \qquad\qquad q \times q \times \cdots \times q = q^{n_2}$$

[above the p's: small labels "1  2  ⋯  $n_1$"; above the q's: small labels "1  2  ⋯  $n_2$"]

But since there are many possible ways of taking $N$ steps ($N = n_1 + n_2$), the number of distinct possibilities is

$$\frac{N!}{n_1!\; n_2!}$$

Thus, the probability $W_N(n_1)$ of taking $n_1$ steps to the right (in a total of $N$ steps) is

$$W_N(n_1) = \frac{N!}{n_1!\, n_2!}\; p^{n_1} q^{n_2}$$

We can rewrite this expression in terms of only $n_1$

$$W_N(n_1) = \frac{N!}{n_1!\,(N-n_1)!}\; p^{n_1} q^{(N-n_1)}$$

We can also rewrite this expression in terms of the net displacement described by $m$ ($x = m\,\ell$)

--- 
### [n14p · page-10]

Since $m = 2\,n_1 - N$

$$n_1 = \frac{m+N}{2} \quad \text{and} \quad n_2 = N - n_1$$

$$n_2 = N - \left(\frac{m+N}{2}\right) = \frac{2N - m - N}{2} = \frac{N-m}{2}$$

$\downarrow$ [boxed] $P_N(m) = W_N(n_1)$

$$P_N(m) = \frac{N!}{\left[\left(\frac{N+m}{2}\right)\right]!\,\left[\left(\frac{N-m}{2}\right)\right]!}\; p^{\left(\frac{N+m}{2}\right)}\, q^{\left(\frac{N-m}{2}\right)}$$

✱ The probability that the particle has performed $n_1$ steps to the right determines because $n_2 = N - n_1$ the probability of $W_N(n_2)$ and hence the position $m$ = $x$ at which it will be found. Therefore $P_N(m) = W_N(n_1)$.

From the binomial expansion we have

$$(p+q)^N = \sum_{n=0}^{N} \frac{N!}{n!\,(N-m)!}\; p^n\, q^{(N-n)}$$

If we identify $n$ with $n_1$ we have

$$(p+q)^N = \sum_{n_1=0}^{N} W_N(n_1)$$

But since $p+q = 1$

$$\sum_{n_1=0}^{N} W_N(n_1) = 1$$

[Page number circled in top right corner: (10)]

--- 
### [n14p · page-11]

(11)

**Calculation of average values for the random walk problem** [underlined]

Since $W_N(n_1) = \sum_{n_1=0}^{N} \frac{N!}{n_1!\,(N-n_1)!}\, p^{n_1}\, q^{(N-n_1)}$

The average value of $n_1$ is

$$\overline{n}_1 = \sum_{n_1=0}^{N} (n_1)\, W_N(n_1)$$

$$\overline{n}_1 = \sum_{n_1=0}^{N} \frac{N!}{n_1!\,(N-n_1)!}\, \left(n_1\, p^{n_1}\right)\, q^{N-n_1}$$

But $n_1\, p^{n_1} = p\, \frac{\partial\,(p^{n_1})}{\partial p}$

Hence

$$\overline{n}_1 = \sum_{n_1=0}^{N} \frac{N!}{n_1!\,(N-n_1)!}\, \left[\, p\, \frac{\partial}{\partial p}\,(p^{n_1}) \,\right]\, q^{N-n_1}$$

$$\overline{n}_1 = p\, \frac{\partial}{\partial p}\ \sum\ \frac{N!}{n_1!\,(N-n_1)!}\ p^{n_1}\, q^{N-n_1}$$

$$\overline{n}_1 = p\, \frac{\partial}{\partial p}\ \left[p+q\right]^{N} = p\, N\, (p+q)^{N-1}$$

But since $p+q = 1$ [boxed]

$$\boxed{\ \overline{n}_1 = p\, N\ }$$

Similarly $\quad \overline{n}_2 = q\, N$

--- 
### [n14p · page-12]

[Page number circled top right: 12]

$$\overline{n}_1 + \overline{n}_2 = pN + qN = (p+q)N = N$$

Similarly, for $m = n_1 - n_2$

$$\overline{m} = \overline{n}_1 - \overline{n}_2 = pN - qN = N(p-q)$$

Thus if $p = q$  $\overline{m} = 0$

Calculation of the variance (or dispersion) of the Random Walk problem

$$(\Delta n_1)^2 = \overline{(n_1 - \overline{n}_1)^2} = \overline{n_1^2} - (\overline{n}_1)^2$$

Since we know already $\overline{n}_1$ we have to compute

$$\overline{n_1^2} = \sum_{n_1=0}^{N} W_N(n_1)\, n_1^2$$

$$\overline{n_1^2} = \sum_{n_1=0}^{N} \frac{N!}{n_1!(N-n_1)!}\,\left(n_1^2\, p^{n_1}\right) q^{N-n_1}$$

But $n_1^2\, p^{n_1} = n_1\,(n_1\, p^{n_1}) = n_1\, p \left(\frac{d}{dp}\, p^{n_1}\right)$

$$= \left(p\, \frac{d}{dp}\right)^2 (p^{n_1})$$

$$\overline{n_1^2} = \left(p\, \frac{d}{dp}\right)^2 \sum_{n_1=0}^{N} \frac{N!}{n_1!(N-n_1)!}\, p^{n_1} q^{N-n_1}$$

$$= \left(p\, \frac{d}{dp}\right)^2 (p+q)^N = p\, \frac{d}{dp}\left[pN(p+q)^{N-1}\right]$$

$$= p\left[\,N(p+q)^{N-1} + pN(N-1)(p+q)^{N-2}\,\right]$$

--- 
### [n14p · page-13]

(13) [circled, top right]

Since $p+q=1$

$$\overline{n_1}^2 = p\left[N + pN(N-1)\right] = Np\left[1 + pN - p\right]$$

$$= (Np)^2 + Npq \quad \text{since } p = (1-q)$$

$$\overline{(\Delta n_1)^2} = \overline{n_1}^2 + Npq - \overline{n_1}^2 = Npq$$

The standard deviation is

$$\sigma \equiv \Delta^* n_1 \equiv \left(\overline{\Delta n_1}^2\right)^{1/2} = (Npq)^{1/2}$$

The relative width of the distribution is given by

$$\frac{\Delta^* n_1}{\overline{n}_1} = \frac{\sqrt{Npq}}{Np} = \frac{1}{\sqrt{N}}\sqrt{\frac{q}{p}}$$

When $p = q = 1/2$

$$\frac{\Delta^* n_1}{\overline{n}_1} = \frac{1}{\sqrt{N}}$$

<u>The Gaussian Distribution for a</u>
<u>continuous Random walk problem</u>

For $N$ very large, the relative steps become very short and in the limit we can consider that $n_1$ is a continuous variable.

--- 
### [n14p · page-14]

*(14)*

In this case we have

$$W(n_1) = (2\pi N p q)^{-1} \, e^{-\frac{(n_1 - \bar{n}_1)^2}{2 N p q}}$$

$$\sigma^2 = N p q$$

$$W(n_1) = \frac{1}{(2\pi \sigma^2)^{1/2}} \, e^{-\frac{(n_1 - \bar{n}_1)^2}{2 \sigma^2}}$$
