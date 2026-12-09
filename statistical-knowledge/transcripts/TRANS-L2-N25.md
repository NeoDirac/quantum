# Transcripción VLM — Nota 25 — Grand Canonical Partition Function Reminder (Lote 2)
**Origen:** PDF escaneado · 7 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n25 · page-01]

Top right corner: "6-5-2025 ①" (encircled 1)

Top left: "(25)" (circled)

# Reminder on the grand canonicol partition funetion (title, underlined)

The GCPF can be written as

$$\Xi(v,T,\mu) = \sum_{N=0}^{\infty} e^{\beta\mu N}\, Q(N,v,T)$$

where

$$Q(N,v,T) = \sum_j e^{-\beta E_j} = \sum_{\{n_k\}}^{*} e^{-\beta \sum_i \varepsilon_i n_i}$$

where the asterisk in the summation means $\sum_i n_i = N$

Introducing the definition of $Q(N,v,T)$

$$\Xi(v,T,\mu) = \sum_{N=0}^{\infty} e^{\beta\mu N} \sum_{\{n_k\}}^{*} e^{-\beta \sum_i \varepsilon_i n_i}$$

$$= \sum_{N=0}^{\infty} \sum_{\{n_k\}} e^{\beta\mu \sum_i n_i}\, e^{-\beta \sum_j \varepsilon_j n_j}$$

$$= \sum_{N=0}^{\infty} \sum_{\{n_k\}} e^{-\beta \sum_j (\varepsilon_j - \mu)\, n_j}$$

$$= \sum_{N=0}^{\infty} \sum_{\{n_k\}}^{*} \prod_k \left(e^{-\beta(\varepsilon_k - \mu)}\right)^{n_k}$$

(Boxed equation, boxed in blue):

$$\boxed{\Xi(v,T,\mu) = \sum_{n_1=0} \sum_{n_2=0} \cdots \sum_{n_k=0} \prod_k \left(e^{-\beta(\varepsilon_k - \mu)}\right)^{n_k}}$$

This last equation presents the grand canonicol partition funetion in terms of the occupation numbers $n_1, n_2, \ldots, n_k$

[Whole page is handwritten in blue ink; the title is underlined, and the final equation is enclosed in a rectangular box.]

--- 
### [n25 · page-02]

[Page 2, "Nota 25 — Grand Canonical Partition Function Reminder", handwritten in blue ink, page number (2) circled in top-right corner]

More explicitly,

$$\Xi(V,T,\mu) = \sum_{n_1=0}^{n_1^{max}} \left(e^{-\beta(\varepsilon_1-\mu)}\right)^{n_1} \sum_{n_2=0}^{n_2^{max}} \left(e^{-\beta(\varepsilon_2-\mu)}\right)^{n_2} \dots$$

[Boxed equation:]
$$\Xi(V,T,\mu) = \prod_k \sum_{n_k=0}^{n_k^{max}} \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

Since the occupation numbers for
Fermion are $n_k = 0 \quad n_k^{max} = 1$ , the

grand canonical partition function
for Fermi–Dirac statistics is :

$$\Xi_{FD}(V,T,\mu) = \prod_k \left\{ \left(e^{-\beta(\varepsilon_k-\mu)}\right)^0 + \left(e^{-\beta(\varepsilon_k-\mu)}\right)^1 \right\}$$

[Boxed equation:]
$$\Xi_{FD}(V,T,\mu) = \prod_k \left( 1 + e^{-\beta(\varepsilon_k-\mu)} \right)$$

Since the occupation numbers for Bosons
can be $n_k = 0, 1, 2, \dots$ ( there is no restriction
in the occupancy )

$$\Xi_{BE}(V,T,\mu) = \prod_k \sum_{n_k=0}^{\infty} \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

$$= \prod_k \frac{1}{1 - e^{-\beta(\varepsilon_k-\mu)}}$$

provided that $e^{-\beta(\varepsilon_k-\mu)} < 1$

[Boxed equation, with "FD" above "BE" subscript:]
$$\Xi_{\substack{FD \\ BE}}(V,T,\mu) = \prod_k \left( 1 \pm e^{-\beta(\varepsilon_k-\mu)} \right)^{\pm 1}$$

--- 
### [n25 · page-03]

# Nota 25 — Grand Canonical Partition Function Reminder

*(page number "(3)" circled, top right corner)*

## Some characteristics of $\Xi(V,T,\mu)$ *(underlined)*

- The average number of particles in the kth quantum state is $\bar{n}_k$

- The summation of the $\bar{n}_k$'s yields $\bar{N}$, the averge number of particles for the whole system

$$\bar{N} = \sum_k \bar{n}_k$$

$$\bar{N} = kT \left(\frac{\partial \ln \Xi(V,T,\mu)}{\partial \mu}\right)_{V,T}$$

Calling $\lambda = e^{\beta\mu}$

$$\boxed{\Xi}_{FD \atop BE}(V,T,\mu) = \prod_k \left(1 \pm \lambda e^{-\beta\epsilon_k}\right)^{\pm 1}$$

$$\bar{N} = \lambda \left(\frac{\partial \ln \Xi}{\partial \lambda}\right)_{V,T}$$

- Since we need the $\ln \Xi_{FD \atop BE}(V,T,\mu)$

$$\ln \Xi_{FD}(V,T,\mu) = \sum_k \ln\left(1 + \lambda e^{-\beta\epsilon_k}\right)$$

$$\left(\frac{\partial \ln \Xi_{FD}(V,T,\mu)}{\partial \lambda}\right)_{V,T} = \sum_k \frac{\partial \ln\left(1 + \lambda e^{-\beta\epsilon_k}\right)}{\partial \lambda}$$

$$= \sum_k \frac{e^{-\beta\epsilon_k}}{1 + \lambda e^{-\beta\epsilon_k}}$$

*[crossed-out word before next equation; annotation: "Ešte to nevieme" — appears struck through/illegible, in darker ink]*

$$\bar{N}_{FD} = \sum_k \frac{\lambda e^{-\beta\epsilon_k}}{1 + \lambda e^{-\beta\epsilon_k}} = \sum_k \frac{e^{-\beta(\epsilon_k - \mu)}}{1 + e^{-\beta(\epsilon_k - \mu)}}$$

--- 
### [n25 · page-04]

(4)

The quantity

$$\overline{n}_{k_{FD}} = \frac{e^{-\beta(\varepsilon_k - u)}}{1 + e^{-\beta(\varepsilon_k - u)}} = \frac{1}{e^{\beta(\varepsilon_k - u)} + 1}$$

indicates the average occupation number for a Fermi-Dirac distribution for state $\varepsilon_k$

For the BE statistical distribution

$$\ln \Xi_{BE}(v, T, u) = \sum_k \ln \left(1 - \lambda e^{-\beta \varepsilon_k}\right)^{-1}$$

$$= -\sum_k \ln \left(1 - \lambda e^{-\beta \varepsilon_k}\right)$$

$$\lambda \left(\frac{\partial \ln \Xi}{\partial \lambda}\right)_{v, T} = -\sum_k \lambda \, \frac{\partial \ln}{\partial \lambda}\left(1 - \lambda e^{-\beta \varepsilon_k}\right)$$

$$= -\sum_k \lambda \, \frac{-e^{-\beta \varepsilon_k}}{1 - \lambda e^{-\beta \varepsilon_k}}$$

$$= \sum_k \frac{\lambda e^{-\beta \varepsilon_k}}{1 - \lambda e^{-\beta \varepsilon_k}}$$

$$\overline{N}_{BE} \;\; = \sum_k \frac{e^{-\beta(\varepsilon_k - u)}}{1 - e^{-\beta(\varepsilon_k - u)}}$$

It follows therefore that

$$\overline{n}_{k_{BE}} = \frac{e^{-\beta(\varepsilon_k - u)}}{1 - e^{-\beta(\varepsilon_k - u)}}$$

$$\overline{n}_{k_{BE}} = \frac{1}{e^{\beta(\varepsilon_k - u)} - 1}$$

[Page color: dark navy/black with blue handwriting throughout; the phrase "the average occupation number for a Fermi-Dirac distribution for state" is underlined]

--- 
### [n25 · page-05]

Nota 25 — Grand Canonical Partition Function Reminder

(page number "5" circled in top right corner, blue ink)

The average energy for thun distributions
n's

$$E_{\substack{FD\\ BE}} = \sum_k \; \varepsilon_k \; \frac{e^{-\beta(\varepsilon_k - u)}}{1 \pm e^{-\beta(\varepsilon_k - u)}}$$

Similarly

$$(PV)_{\substack{FD\\ BE}} = \pm kT \sum_k \ln\left(1 \pm e^{-\beta(\varepsilon_k - u)}\right)$$

[double horizontal blue line drawn across the page]

Density of States
[underlined]

It n's very convenient to change
the summation for rutegrals.

For example, consider

$$\bar{N}_{FD} = \sum_k \; n_{FD}(\varepsilon_k)$$

In gnvral we consider a $d$-diomensional
space where the volume $V_d$ is given by

$$V_d = \frac{\pi^{d/2}}{\Gamma\left(1+\frac{d}{2}\right)} \; R^d$$

For 1-dimensiocal space [underlined]

$$V_1 = \frac{\pi^{1/2} R}{\Gamma\left(\frac{3}{2}\right)} = \frac{\pi^{1/2} R}{\pi^{1/2}} = 2R$$

Th's is the diameter of a circle

--- 
### [n25 · page-06]

# Nota 25 — Grand Canonical Partition Function Reminder — Page 6

⑥ *(page number in circle, top right)*

For a <u>2-di men sional</u> space $d=2$

$$V_2 = \frac{\pi^{2/2}}{\Gamma(1+\frac{2}{2})} R^2 = \frac{\pi \ R^2}{\Gamma(2)} = \frac{\pi R^2}{1}$$

$\Gamma$ is the value of the cir~~cum~~ferma of a circle. For a <u>3-dimensional space</u>

$$\Gamma(5/2) = \frac{3}{4}\ \pi^{1/2}$$

$$V_3 = \frac{\pi^{3/2} \ R^3}{\frac{3}{4}\ \pi^{1/2}} = \frac{4}{3}\ \pi \ R^3$$

The volume of a sphere

---

Consider the transformation of the quantity ($\underline{a \ sum}$)

$$A = \frac{1}{V_d} \sum_k a(\varepsilon_k)$$

When we transform it <u>into an integral</u>

$$\frac{1}{V_d} \sum_k a(\varepsilon_k) = \int_{-\infty}^{+\infty} a(\varepsilon)\, g(\varepsilon)\, d\varepsilon$$

Here the function $g(\varepsilon)$ is called the density of states $\underline{\text{DOS}}$

If we define

$$g(\varepsilon) = \frac{1}{V_d} \sum_k \delta(\varepsilon - \varepsilon_k)$$

--- 
### [n25 · page-07]

We see that

$$\frac{1}{V_d}\sum_k\ a(\epsilon_k) = \int\limits_{-}^{+} a(\epsilon)\sum_k \frac{1}{V_d}\ \delta(\epsilon-\epsilon_k)$$

$$= \frac{1}{V_d}\sum_k\ a(\epsilon_k)$$

Hence the definition satisfies the equality

---

Density of States for Fermions

---

Consider the case where we transform the discrete average occupation number for FD

$$\overline{n}_{k_{FD}} = \frac{1}{e^{\beta(\epsilon_k-\mu)} + 1}$$

into a continuous function

$$n_{_{FD}}(\epsilon) = \frac{1}{e^{\beta(\epsilon-\mu)} + 1}$$

Tabo

$$\overline{n} \equiv \frac{\overline{N}}{V_d}$$

$$\overline{n} = \frac{1}{V_d}\sum_k n_{k_{FD}}(\epsilon_k) = \int\limits_{-\infty}^{+\infty} n_{_{FD}}(\epsilon)\, g(\epsilon)\, d\epsilon$$

This is the average of the total number of particles in a volume $V_d$.

Also, the average energy per unit volume is

$$u = \frac{U}{V_d} = \sum_k \epsilon_k\ n_{k_{FD}}(\epsilon_k) = \int\limits_{-\infty}^{+\infty} \epsilon\ n_{_{FD}}(\epsilon)\ g(\epsilon)\ d\epsilon$$

[Top right corner: circled number "7"]
