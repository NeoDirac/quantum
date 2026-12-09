# Transcripción VLM — Nota 23 — Bose Einstein Fermi Dirac Statistics (Lote 2)
**Origen:** PDF escaneado · 5 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n23 · page-01]

[Blue handwritten notes. Top left: circled "2" (page/section marker). Top right: circled "①"]

**Bose–Einstein and Fermi–Dirac Statistics** [underlined]

**The Ideal Bose Gas and the Ideal Fermi–Dirac Gas** [underlined; "Dirac" appears written over a crossed-out word]

The grand canonical partition function

$$\Xi(V,T,\mu) = \sum_{N=0}^{\infty} e^{\beta\mu N}\; Q(N,V,T)$$

$$Q(N,V,T) = \sum_{j} e^{-\beta E_j}$$

which in turn can be written as

$$Q(N,V,T) = \sum_{\{n_k\}} e^{-\beta \sum_i \varepsilon_i n_i}$$

[Left margin annotation: the sum $\sum_i$ appears crossed out and replaced by an alternative symbol $\sum_k$ written below it]

with the condition that $N = \sum_k n_k$

In the canonical ensemble $N$ is conserved. But in the grand canonical ensemble, $N$ is not conserved and ranges over the values $N = 0, \ldots \; \infty$.

So, in the Grand Canonical ensemble

$$\Xi(V,T,\mu) = e^{\beta\mu\,(0)} Q(0,V,T) + e^{\beta\mu\,1} Q(1,V,T) + e^{\beta\mu\,2} Q(2,V,T) + \cdots$$

--- 
### [n23 · page-02]

[Page number circled: 2]

The grand canonical ensemble can be rewritten as

$$\Xi(V,T,\mu) = \sum_{N=0}^{\infty} \sum_{\{n_k\}} e^{-\beta \sum_k (\varepsilon_k - \mu)n_k}$$

This may be again rewritten as

$$e^{-\beta \sum_k (\varepsilon_k - \mu)n_k} = e^{-\beta\left[(\varepsilon_1-\mu)n_1 + (\varepsilon_2-\mu)n_2 + \cdots\right]}$$

$$= e^{-\beta(\varepsilon_1-\mu)n_1} e^{-\beta(\varepsilon_2-\mu)n_2} e^{-\beta(\varepsilon_3-\mu)n_3} \ldots$$

$$= \left(e^{-\beta(\varepsilon_1-\mu)}\right)^{n_1} \left(e^{-\beta(\varepsilon_2-\mu)}\right)^{n_2} \left(e^{-\beta(\varepsilon_3-\mu)}\right)^{n_3} \ldots$$

$$= \prod_k \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

$$\Xi(V,T,\mu) = \sum_{N=0}^{\infty} \sum_{\{n_k\}} \prod_k \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

Now, since for each N value, we have that $N = \sum_k n_k$ , it follows that the $\{n_k\}$ can take any value from $n_k = 0$ up to a maximum value $n_k^{\max}$ so that

$$\Xi(V,T,\mu) = \sum_{n_1=0}^{n_1^{\max}} \sum_{n_2=0}^{n_2^{\max}} \ldots \prod_k \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

--- 
### [n23 · page-03]

$$\Xi(v,T,\mu) = \sum_{n_1=0}^{n_1^{max}} \left(e^{-\beta(\varepsilon_1-\mu)}\right)^{n_1} \sum_{n_2=0}^{n_2^{max}} \left(e^{-\beta(\varepsilon_2-\mu)}\right)^{n_2} \cdots$$

$$= \prod_k \sum_{n_k=0}^{n_k^{max}} \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

For Fermi-Dirac statistics the
$n_k$ can have values of $0$ and $1$. Any state can be not occupied or occupied by only one particle. [words "can be" squeezed in above line]

$$\Xi_{FD}(v,T,\mu) = \prod_k \sum_{n_k=0}^{1} \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

$$= \prod_k \left[\left(e^{-\beta(\varepsilon_k-\mu)}\right)^0 + \left(e^{-\beta(\varepsilon_k-\mu)}\right)^1\right]$$

$$\boxed{\Xi_{FD}(v,T,\mu) = \prod_k \left[\ 1 + e^{-\beta(\varepsilon_k-\mu)}\right]}$$

For Bose-Einstein statistics the

$n_k$ can take values $0, 1, 2, \ldots$. This is because there is no restriction on the occupation. The state can be either not occupied or occupied by 1 or more particles

$$\Xi(v,T,\mu) = \prod_k \sum_{n_k=0}^{\infty} \left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$

If we call $x = e^{-\beta(\varepsilon_k-\mu)}$

[Page number "3" circled in top right corner]

--- 
### [n23 · page-04]

$$\sum_{n_k=0}^{\infty}\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}=\sum_{n_k=0}x^{n_k}=\sum x^0+x^1+x^2+\cdots$$

Annotation top right: circled ψ (psi symbol).

But $$\sum_{i=0}x^i=\frac{1}{1-x}$$

So

$$\boxed{\;\Xi_{BE}(v,T,\mu)=\prod_k\frac{1}{1-e^{-\beta(\varepsilon_k-\mu)}}\;}$$

So, we have

$$\Xi_{\substack{FD\\ BE}}(v,T,\mu)=\prod_k\left(1\pm e^{-\beta(\varepsilon_k-\mu)}\right)^{\pm 1}$$

---

In the calculation of the <u>photon gas</u>

we used the canonical ensemble for Bose–Einstein statistics

$$\varphi(v,T)=\prod_k\left(\sum_{n_k=0}^{\infty}e^{-\beta\varepsilon_k n_k}\right)$$

$$=\prod_k\sum_{n_k=0}^{\infty}\left(e^{-\beta\varepsilon_k}\right)^{n_k}$$

$$=\prod_k\left[\left(e^{-\beta\varepsilon_k}\right)^0+\left(e^{-\beta\varepsilon_k}\right)^1+\left(e^{-\beta\varepsilon_k}\right)^2+\cdots\right]$$

$$Q(v,T)=\prod_k\frac{1}{1-e^{-\beta\varepsilon_k}}\qquad\text{Bose–Einstein partition function}$$

--- 
### [n23 · page-05]

[Page number "5" circled in top right corner; small illegible marks in top left corner]

Also, in the calaculation of the heat capacity of metal crystals (Einstein's model) we have used the Bose-Einstein partition function in the description of

$$q_{h_0}(T) = \sum_{n=0}^{\infty} e^{-\beta\left(n+\frac{1}{2}\right)\hbar\omega}$$

$$= e^{-\beta\frac{\hbar\omega}{2}} \sum_{n=0}^{\infty} e^{-\beta n\hbar\omega}$$

$$= e^{-\beta\frac{\hbar\omega}{2}} \sum_{n=0}^{\infty} \left(e^{-\beta\hbar\omega}\right)^n$$

[Boxed equation:]
$$q_{h_0} = e^{-\beta\frac{\hbar\omega}{2}} \frac{1}{1 - e^{-\beta\hbar\omega}}$$

This is a partition function of Bose-Einstein statistis. We treat the vibrations by means of <u>ideal phonons</u>
