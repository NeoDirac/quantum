# Transcripción VLM — Nota 25 — Grand Canonical Partition Function Reminder (Lote 2)
**Origen:** PDF (7 páginas) · MD5: 838a3af96f8a23705ff016a287982a54 · Modelo: z-ai vision (CLI) · Transcripción fiel con LaTeX

--- 
### [n25 · page-01]

6-5-2025 ①

(25) Reminder on the grand canonical partition function

The GCPF can be written as

$$\Xi(V,T,\mu) = \sum_{N=0}^{\infty} e^{\beta\mu N}\, Q(N,V,T)$$

where

$$Q(N,V,T) = \sum_{j} e^{-\beta E_j} = \sum_{\{n_k\}}^{*} e^{-\beta\sum_i \varepsilon_i n_i}$$

where the asterisk in the summation means $\sum_i n_i = N$

Introducing the definition of $Q(N,V,T)$

$$\Xi(V,T,\mu) = \sum_{N=0}^{\infty} e^{\beta\mu N} \sum_{\{n_k\}}^{*} e^{-\beta\sum_i \varepsilon_i n_i}$$

$$= \sum_{N=0}^{\infty} \sum_{\{n_k\}} e^{\mu\sum_i n_i}\, e^{-\beta\sum_j \varepsilon_j n_j}$$

$$= \sum_{N=0}^{\infty} \sum_{\{n_k\}} e^{-\beta\sum_j (\varepsilon_j - \mu)n_j}$$

$$= \sum_{N=0}^{\infty} \sum_{\{n_k\}}^{*} \prod_k \left(e^{-\beta(\varepsilon_k - \mu)}\right)^{n_k}$$

$$\boxed{\Xi(V,T,\mu) = \sum_{n_1=0} \sum_{n_2=0} \cdots \sum_{n_k=0} \prod_k \left(e^{-\beta(\varepsilon_k - \mu)}\right)^{n_k}}$$

This last equation presnts the grand canonical partition function in terms of the occupation numbers $n_1, n_2, \ldots n_k$

--- 
### [n25 · page-02]

[encuadre: (2)]

More explicitly,

$$\Xi(V,T,\mu)=\sum_{n_1=0}^{n_1^{max}}\left(e^{-\beta(\epsilon_1-\mu)}\right)^{n_1}\sum_{n_2=0}^{n_2^{max}}\left(e^{-\beta(\epsilon_2-\mu)}\right)^{n_2}\dots$$

$$\boxed{\Xi(V,T,\mu)=\prod_k\;\sum_{n_k=0}^{n_k^{max}}\left(e^{-\beta(\epsilon_k-\mu)}\right)^{n_k}}$$

Since the occupation numbers for
Fermion are $n_k=0$, $n_k^{max}=1$, the

grand canonical partition function
for Fermi-Dirac statistics is:

$$\Xi_{FD}(V,T,\mu)=\prod_k\left\{\left(e^{-\beta(\epsilon_k-\mu)}\right)^0+\left(e^{-\beta(\epsilon_k-\mu)}\right)^1\right\}$$

$$\boxed{\Xi(V,T,\mu)=\prod_k\left(1+e^{-\beta(\epsilon_k-\mu)}\right)}$$

Since the occupation numbers for Bosons
can be $n_k=0,1,2,\dots$ (there is no restriction
in the occupancy)

$$\Xi_{BE}(V,T,\mu)=\prod_k\sum_{n_k=0}^{\infty}\left(e^{-\beta(\epsilon_k-\mu)}\right)^{n_k}$$

$$=\prod_k\frac{1}{1-e^{-\beta(\epsilon_k-\mu)}}$$

provided that $e^{-\beta(\epsilon_k-\mu)}<1$

$$\boxed{\Xi_{FD \atop BE}(V,T,\mu)=\prod_k\left(1\pm e^{-\beta(\epsilon_k-\mu)}\right)^{\pm 1}}$$

--- 
### [n25 · page-03]

(3)

Some characteristics of $\Xi(V,T,\mu)$

- The average number of particles in the $k$th quantum state is $\bar{n}_k$
- The summation of the $\bar{n}_k$'s yields $\bar{N}$, the averge number of particles for the whole system

$$\bar{N} = \sum_k \bar{n}_k$$

$$\bar{N} = kT \left(\frac{\partial \ln \Xi(V,T,\mu)}{\partial \mu}\right)_{V,T}$$

Calling $\lambda = e^{\beta\mu}$

$$\boxed{\Xi}\begin{matrix} FD \\ BE \end{matrix}(V,T,\mu) = \prod_k \left(1 \pm \lambda e^{-\beta\epsilon_k}\right)^{\pm 1}$$

$$\bar{N} = \lambda \left(\frac{\partial \ln \Xi}{\partial \lambda}\right)_{V,T}$$

- Since we need the $\ln \Xi\begin{matrix} (V,T,\mu) \\ BE \end{matrix}$

$$\ln \Xi\begin{matrix} FD \end{matrix}(V,T,\mu) = \sum_k \ln\left(1 + \lambda e^{-\beta\epsilon_k}\right)$$

$$\left(\frac{\partial \ln \Xi_{FD}(V,T,\mu)}{\partial \lambda}\right)_{V,T} = \sum_k \frac{\partial \ln\left(1 + \lambda e^{-\beta\epsilon_k}\right)}{\partial \lambda}$$

$$= \sum_k \frac{e^{-\beta\epsilon_k}}{1 + \lambda e^{-\beta\epsilon_k}}$$

[margen: tachado: text crossed out]

$$\bar{N}_{FD} = \sum_k \frac{\lambda e^{-\beta\epsilon_k}}{1 + \lambda e^{-\beta\epsilon_k}} = \sum_k \frac{e^{-\beta(\epsilon_k - \mu)}}{1 + e^{-\beta(\epsilon_k - \mu)}}$$

--- 
### [n25 · page-04]

[arriba a la derecha, en círculo: 4]

The quantity

$$\boxed{\overline{N}_{k_{FD}} = \frac{e^{-\beta(\varepsilon_k - u)}}{1 + e^{-\beta(\varepsilon_k - u)}} = \frac{1}{e^{\beta(\varepsilon_k - u)} + 1}}$$

indicates the average occupation number
for a Fermi-Dirac distribution for
state $\varepsilon_k$

For the BE statistical distribution

$$\ln \sum_{BE} (v, T, u) = \sum_k \ln \left(1 - \lambda e^{-\beta\varepsilon_k}\right)^{-1}$$

$$= -\sum_k \ln \left(1 - \lambda e^{-\beta\varepsilon_k}\right)$$

$$\lambda \left(\frac{\partial \ln \overline{E}}{\partial \lambda}\right)_{v,T} = -\sum_k \lambda \ \frac{\partial \ln \left(1 - \lambda e^{-\beta\varepsilon_k}\right)}{\partial \lambda}$$

$$= -\sum_k \lambda \ \frac{-e^{-\beta\varepsilon_k}}{1 - \lambda e^{-\beta\varepsilon_k}}$$

$$= \sum_k \frac{\lambda e^{-\beta\varepsilon_k}}{1 - \lambda e^{-\beta\varepsilon_k}}$$

$$\overline{N}_{BE} = \sum_k \frac{e^{-\beta(\varepsilon_k - u)}}{1 - e^{-\beta(\varepsilon_k - u)}}$$

It follows therefore that

$$\overline{N}_{k_{BE}} = \frac{e^{-\beta(\varepsilon_k - u)}}{1 - e^{-\beta(\varepsilon_k - u)}}$$

$$\overline{N}_{k_{BE}} = \frac{1}{e^{\beta(\varepsilon_k - u)} - 1}$$

--- 
### [n25 · page-05]

(5)

The average energy for these distributions is

$$E_{FD \atop BE} = \sum_k \; \varepsilon_k \; \frac{e^{-\beta(\varepsilon_k - u)}}{1 \pm e^{-\beta(\varepsilon_k - u)}}$$

Similarly

$$\left(PV\right)_{FD \atop BE} = \pm kT \sum_k \ln\left(1 \pm e^{-\beta(\varepsilon_k - u)}\right)$$

---

Density of States

It is very convenient to change the summation for integrals. For example, consider

$$\bar{N}_{FD} = \sum_k n_{FD}(\varepsilon_k)$$

In general we consider a $d$-dimensional space where the volume $V_d$ is given by

$$V_d = \frac{\pi^{d/2}}{\Gamma\left(1 + \frac{d}{2}\right)} \, R^d$$

For 1-dimensional space:

$$V_1 = \frac{\pi^{1/2} R}{\Gamma\left(\frac{3}{2}\right)} = \frac{\pi^{1/2} R}{\pi^{1/2}} = 2R$$

This is the diameter of a circle

--- 
### [n25 · page-06]

(6)

For a 2-dimensional space d=2

$$V_2 = \frac{\pi^{2/2}}{\Gamma(1+\frac{2}{2})} R^2 = \frac{\pi \ R^2}{\Gamma(2)} = \frac{\pi R^2}{1}$$

$\Gamma$ is the value of the circumference of a circle. For a 3-dimensional space

$$P(5/2) = \frac{3}{4}\ \pi^{1/2}$$

$$V_3 = \frac{\pi^{3/2} \ R^3}{\frac{3}{4}\ \pi^{1/2}} = \frac{4}{3}\ \pi \ R^3$$

The volume of a sphere

---

Consider the transformation of the quantity (a sum)

$$A = \frac{1}{V_d} \sum_k a(\varepsilon_k)$$

When we transform it into an integral

$$\frac{1}{V_d} \sum_k a(\varepsilon_k) = \int_{-\infty}^{+\infty} a(\varepsilon)\, g(\varepsilon)\, d\varepsilon$$

Here the function $g(\varepsilon)$ is called the density of states DOS

If we define

$$g(\varepsilon) = \frac{1}{V_d} \sum_k \delta(\varepsilon - \varepsilon_k)$$

--- 
### [n25 · page-07]

We see that

$$\frac{1}{V_d}\sum_k a(\epsilon_k) = \int_{-}^{+} a(\epsilon)\sum_k \frac{1}{V_d}\,\delta(\epsilon-\epsilon_k)$$

$$= \frac{1}{V_d}\sum_k a(\epsilon_k)$$

Hence the definition satisfies the equality

Density of States for Fermions

Consider the case where we transform the discrete average occupation number for FD

$$\bar{n}_{k_{FD}} = \frac{1}{e^{\beta(\epsilon_k-\mu)} + 1}$$

into a continuous function

$$n_{FD}(\epsilon) = \frac{1}{e^{\beta(\epsilon-\mu)} + 1}$$

Tabo

$$\bar{n} \equiv \frac{\bar{N}}{V_d}$$

$$\bar{n} = \frac{1}{V_d}\sum_k n_{k_{FD}}(\epsilon_k) = \int_{-\infty}^{+\infty} n_{FD}(\epsilon)\, g(\epsilon)\, d\epsilon$$

This is the average of the total number of particle in a volume $V_d$.

Also, the average energy per unit volume is

$$u = \frac{U}{V_d} = \sum_k \epsilon_k\, n_{k_{FD}}(\epsilon_k) = \int_{-\infty}^{+\infty} \epsilon\, n_{FD}(\epsilon)\, g(\epsilon)\, d\epsilon$$

--- 
