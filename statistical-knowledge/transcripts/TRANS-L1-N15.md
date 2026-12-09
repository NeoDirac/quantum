# Transcripción VLM — Nota 15 — Statistical Calculation of the Entropy of an Ideal Gas (Lote 1)
**Origen:** PDF escaneado (RICOH) · 7 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n15 · page-01]

26-3-2025 ①

**Statistical Calculation of the entropy of an ideal gas**  *(underlined)*  Groiner ch. 5

For a given macrostate there are a large number $\Omega(E,V,N)$ of different microstates which are constant with this macrostate.

As a measure of the number of microstates we can use the area of the <u>energy surface</u> *(underlined)* and assume $\Omega(E,V,N)$ is proportional to this surface

$$\Omega(E,V,N) = \frac{\Sigma(E,V,N)}{\Sigma_0}$$

with

$$\Sigma(E,V,N) = \int_{H(q_\nu,P_\nu)=E} d\Sigma$$

However by Cavalieri's theorem, it is sufficient to calculate the volume whose boundary surface is given by the energy hyper surface $H(q_\nu,P_\nu)=E$ . The volume is

$$\omega(E,V,N) = \int_{H(q_\nu,P_\nu)\leq E} d^{3N}q \, d^{3N}p$$

--- 
### [n15 · page-02]

*[Page number circled in top right corner: ②]*

For small $\Delta E$ the volume between two energy surfaces with energies $E$ and $E+\Delta E$ is given by

$$\Delta W = W(E+\Delta E) - W(E) = \left.\frac{\partial W}{\partial E}\right)_{V,N} \Delta E$$

But in this case

$$\Delta W = \sigma(E)\Delta E$$

and hence $\quad \sigma(E) = \left.\frac{\partial W}{\partial E}\right)_{V,N}$

Example: if the volume is that of a sphere

$W(R) = \frac{4}{3}\pi R^3$, then $\sigma(R) = \frac{\partial W(R)}{\partial R} = 4\pi R^2$. *[annotation above: "and depends on R"]*

Therefore

$$\Omega(E,V,N) = \frac{\sigma(E,V,N)}{\sigma_0} = \frac{1}{\sigma_0}\frac{\partial W}{\partial E}$$

---

For an ideal gas

$$H(q,p) = \sum_{i=1}^{N} \frac{\vec{p}_i^{\,2}}{2m} = \sum_{i=1}^{N} \frac{(p_{x_i}^2 + p_{y_i}^2 + p_{z_i}^2)}{2\,m} = \sum_{\nu=1}^{3N} \frac{p_\nu^2}{2m}$$

The volume

$$W(E,V,N) = \int\limits_{H(q_\nu,p_\nu)\le E} d^{3N}q\ d^{3N}p$$

But the Hamiltonian only has $\vec{p}_i^{\,2}$ and hence the energy ~~surface~~ volume can *[the words "surface" struck through]*

--- 
### [n15 · page-03]

[Page 3, handwritten in blue ink; page number "3)" circled at top right corner]

can be defined by $H(P_\nu) \leq E$ and
the position coordinates can be integrated out.

$$\omega(E, V, N) = \int d^{3N}q \int\limits_{H(P_\nu) \leq E} d^{3N}p$$

$$d^3 q_\nu = dx_\nu dy_\nu dz_\nu = dV_\nu \quad \text{etc}$$

$$\int dV_1 \cdots dV_N = V^N$$

$$W(E, V, N) = V^N \int\limits_{H(P_\nu) \leq E} d^{3N}p$$

$$H(P_\nu) \leq E$$

$$\sum_\nu^{3N} \frac{p_\nu^2}{2m} \leq E \quad \Rightarrow \quad \sum_\nu^{3N} p_\nu^2 \leq 2mE$$

$$\Rightarrow \sum_\nu^{3N} p_\nu^2 \leq \left(\sqrt{2mE}\right)^2$$

This condition is met by all $p$ values
(points) within a sphere with radius

$$R = \sqrt{2mE}$$

Thus, the general volume $V_N(R)$ of an $N$-dim<u>e</u>nsional
sphere of radius $R$ defines the volume

$$V_N(R) = \int\limits_{\frac{1}{2mE}\sum_\nu^{3N} p_\nu^2 \leq 1} \underbrace{dp_1 dp_1 dp_{p_1}}_{dp_1} \cdots \underbrace{dp_n}_{dp_{n_1} dp_{l_1} dp_{n_l}}$$

[above the integral sign, handwritten labels: "$dp_1$" over the first group and "$dp_n$" over the last group; the subscripts under the first differential group appear partly ilegible]

$$V_N(R) = R^N \int\limits_{\sum_{i=1}^{n} \frac{p_i^2}{R} \leq 1}^{\text{Leb}} \frac{dD_{r_1}}{R} - \frac{dP_{n}}{R^2}$$

[handwritten annotation "Leb" (underlined) above the last equation at the left margin]

--- 
### [n15 · page-04]

[page number "4" circled, top right]

So, $V_N(R) = R^N \, C_N$

[scribbled-out word] Let $\frac{dP_i}{R} = d\gamma_i$

$$V_N(R) = R^N \int_{\sum_{i=1}^{N} \gamma_i^2 \,\leq\, 1} d^3\gamma_1 \cdots d^3\gamma_N$$

[brace under the integral domain, labeled] $C_N$

$$V_N(R) = R^N \, C_N$$

In order to calculate $C_N$ we use a trick

$$\int d^3\gamma_1 \cdots \int d^3\gamma_n \; e^{-(\gamma_1^2 + \cdots \gamma_n^2)} = \left(\pi^{1/2}\right)^N$$

because $\int d^3\gamma_1 \, e^{-\gamma_1^2} = \pi^{1/2}$

$$d^3\gamma_1 \cdots d^3\gamma_N \big|_{\text{shell}} = d\, V_N(R) \big|_{\text{shell}}$$

$$= d\,(R^N C_N)\big|_{\text{shell}}$$

$$= N R^{N-1} C_N \, dR$$

Since $R^2 = \gamma_1^2 + \cdots \gamma_N^2$

$$\int d^3\gamma \cdots \int d^3\gamma_n \; e^{-(\gamma_1^2 + \cdots \gamma_n^2)} = N \, C_N \int dR \; R^{N-1} e^{-R^2}$$

$$= \pi^{N/2}$$

--- 
### [n15 · page-05]

[Blue handwritten notes throughout. Page number "5" circled at top right corner.]

But the integral

$$\int dR \; R^{N-1} \, e^{-R^2} \quad \text{can be written in}$$

terms of the $\Gamma(z)$ function

$$\Gamma(z) = \int_0^\infty dx \; x^{z-1} e^{-x}$$

Taking $R^2 = x \;\Rightarrow\; R = x^{1/2} \qquad dR = \frac{1}{2} x^{-1/2} dx$

$$\int \frac{1}{2} x^{-1/2} dx \; \left(x^{1/2}\right)^N \left(x^{1/2}\right)^{-1} e^{-x}$$

$$= \frac{1}{2} \int x^{-1/2} dx \; x^{\frac{N}{2}} \; \frac{x^{-1/2}}{x^{1/2}} \;{\scriptstyle[\text{crossed out}]} \; = \frac{1}{2} \int dx \; x^{N/2-1} \, e^{-x}$$

$$N \, C_N \; \frac{1}{2} \; \Gamma\!\left(\tfrac{N}{2}\right) \; = \; \pi^{N/2}$$

$$\Rightarrow \quad C_N = \frac{\pi^{N/2}}{\frac{N}{2}\,\Gamma\!\left(\tfrac{N}{2}\right)}$$

$$V_N(R) = \frac{R^N \; \pi^{N/2}}{\frac{N}{2} \; \Gamma\!\left(\tfrac{N}{2}\right)}$$

From here we have for $3N$ dimensions

$$\omega(E, V, N) = \frac{\pi^{3N/2}}{\frac{3N}{2}\,\Gamma\!\left(\tfrac{3N}{2}\right)} \; R^{3N} \; V^N$$

Since $R = \sqrt{2\, m \, E}$

--- 
### [n15 · page-06]

Now, since

$$\frac{1}{\sigma_0}\,\frac{\partial\,\omega}{\partial E} = \frac{1}{\sigma_0}\; V^N\,\frac{\pi^{3N/2}}{\Gamma\!\left(\frac{3N}{2}\right)}\;(2m)^{3N/2}\; E^{\frac{3N}{2}-1}$$

$$\Omega\,(E,V,N) = \left[\frac{1}{\sigma_0}\; E^{\frac{3N}{2}-1}\; V^N\;\frac{\pi^{3N/2}}{\Gamma\!\left(\frac{3N}{2}\right)}\;(2m)^{3N/2}\right]$$

---

$$S\,(E,V,N) = \,k\,\ln\left[\qquad\qquad\right]$$

$$\ln\,P\,(n) \;=\; (n-1)\,\ln\,(n-1)\;-\;(n-1)\;\approx\; n\,\ln n - n$$

$$E^{\frac{3N}{2}-1}\,\approx\; E^{\frac{3N}{2}}$$

$$S\,(E,V,N)\;=\; N k\,\left[\frac{3}{2} + \ln\,\left\{\;\frac{V}{\sigma}\left(\frac{4\pi m\,E}{3N}\right)^{3/2}\right\}\right]$$

[Page number "(6)" handwritten in top right corner; rest of page blank]

--- 
### [n15 · page-07]

[Page appears blank; only faint smudges and scanning artifacts along the left edge and bottom margin, no legible text, equations, or annotations.]
