# Transcripción VLM — Nota 17 — The Grand Canonical Ensemble (Lote 1)
**Origen:** PDF escaneado (RICOH) · 9 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n17 · page-01]

# Statistical Physics  8-4-2025  ①

## The Grand Canonical Ensemble

Let us remember that the Canonical Ensemble may be represented as

[Diagram: a large outer box containing a grid of small squares (systems), arranged in rows and columns, with columns labeled 1, 2, 3, 4, each row followed by "...", and dotted lines between rows indicating many rows. An arrow points to the grid from the right, labeled "Same $T$ equil."]

State No　　　1, 2, 3, 4, ...

Energy　　　　$U_1$, $U_2$, $U_3$, $U_4$, ...

Occupation No.　$a_1$, $a_2$, $a_3$, $a_4$

There are $A$ copies of the system

$$\sum_i a_i = A \qquad \sum_i a_i U_i = U$$

The $U_i$ values vary. Each subsystem $U_i(N,V)$ [word written over/corrected, appears as "V,A/…", illegible] $U = U(N,V,T)$

$$Q(N,V,T) = \sum_j e^{-U_j(N,V)/kT}$$

In the Canonical Ensemble $N, V, T$ are fixed

--- 
### [n17 · page-02]

[Top right corner: handwritten circled "2"]

— If we allow the walls of the containers to be permeable to particle transfer, then $N$ is not fixed for each system.

Let us call $\mathcal{N}$ the total number of particles in the ensemble

Let us define:

$a_{Nj} \equiv$ the number of systems in the ensemble that contain N particles and are in a state j

$$\sum_N \sum_j \; a_{Nj} = A$$

N (the number of particles in a system can change). So N goes from 1 to the maximum number of particles

$$\sum_N \sum_j \; a_{Nj} \, U_{Nj} = U$$

$E_{Nj}$ is the energy of [the word "system" struck through/corrected] system having N particles and being in the state j

$$\sum_N \sum_j \; a_{Nj} \, N = \mathcal{N}$$

N is the particular number of particles in a system

--- 
### [n17 · page-03]

[Handwritten page, blue ink, top-right corner: circled "(3)"]

[Top of page: a hand-drawn double-bordered table/grid, roughly 3 rows by 6 columns. The first two cells of the first row are labeled: "v,T,μ" and "VTμ"; all other cells are empty]

All systems are at $V, T, \mu$

same volume, same T and same chemical potential $\mu$

The number of states

$$W(\{a_{n_j}\}) = \frac{A!}{\prod_j (a_{n_j})!\, \prod_j (a_{2_j})! \cdots \prod_j (a_{N_j})!}$$

$$= \frac{A!}{\prod_N \prod_j (a_{n_j})!}$$

$W(\{a_{n_j}\})$ is the number of all possible distributions

--- 
### [n17 · page-04]

# Nota 17 — The Grand Canonical Ensemble (page 4/9)

**(i)** [circled, top right, blue ink]

## Maximization of $W(\{a_{N_j}\})$

There are three constraints:

$$\sum_N \sum_j a_{N_j} = A$$

$$\sum_N \sum_j a_{N_j}\, U_{N_j} = U$$

$$\sum_N \sum_j a_{N_j}\, N = \mathcal{N}$$

Following the same steps as in the maximization of the ~~microcanonical~~ and canonical ensembles we have that the optimal distribution $\vec{a}_{N_j}^{\,*}$ giving $W(\vec{a}_{N_j})$ maximum has an $a_{N_j}^*$ value given by

$$a_{N_j}^{*} = e^{-\alpha}\, e^{-\beta\, H_{N_j}(v)}\, e^{-\delta N}$$

Summing over $N$ and $j$

$$\sum_N \sum_j a_{N_j}^{*} = e^{-\alpha} \; \cancel{e^{-\alpha}}\; \sum_N \sum_j e^{-\beta H_{N_j}(v)} e^{-\delta N}$$

[there is a scribbled-out/crossed-out cancellation over the expression after $e^{-\alpha}$]

$$\frac{A}{\sum_N \sum_j e^{-\beta H_{N_j}(v)}\, e^{-\delta N}} = e^{-\alpha}$$

--- 
### [n17 · page-05]

Nota 17 — The Grand Canonical Ensemble

Handwritten page (blue ink). Page number circled top right: ⑦

Hence

$$a_{Nj}^{*} = \frac{A\ e^{-\beta\ U_{Nj}(V)}\ e^{-\gamma N}}{\sum_N \sum_j e^{-\beta U_{Nj}(V)}\ e^{-\gamma N}}$$

$$\frac{a_{Nj}^{*}}{A} \equiv P_{Nj}(V,\beta,\gamma) = \frac{e^{-\beta U_{Nj}(V)}\ e^{-\gamma N}}{\sum_N \sum_j e^{-\beta U_{Nj}(V)}\ e^{-\gamma N}}$$

Let us call the Partition Function for the Grand Canonical Ensemble

$$\Xi(V,\beta,\gamma) = \sum_N \sum_j e^{-\beta U_{Nj}(V)}\ e^{-\gamma N}$$

[underlined] Greek letter Xi ($\Xi$, ξ)

Let us calculate the average values of the energies, pressure and number of particles

$$\overline{U}(V,\beta,\gamma) = \frac{1}{\Xi} \sum_N \sum_j U_{Nj}(V)\ e^{-\beta U_{Nj}(V)}\ e^{-\gamma N}$$

$$= -\left(\frac{\partial \ln \Xi}{\partial \beta}\right)_{V,\gamma}$$

$$\overline{P}(V,\beta,\gamma) = \frac{1}{\Xi} \sum_N \sum_j \left(-\frac{\partial U_{Nj}}{\partial V}\right) e^{-\beta U_{Nj}(V)} e^{-\gamma N}$$

$$= \frac{1}{\beta}\left(\frac{\partial \ln \Xi}{\partial V}\right)_{\beta,\gamma}$$

--- 
### [n17 · page-06]

$$\overline{N}\,(V,\beta,\gamma) = \frac{1}{\Xi}\ \sum_N\ \sum_j\ N\ e^{-\beta\, U_{N_j}(V)} e^{-\gamma N}$$

$$= -\left(\frac{\partial \ln \Xi}{\partial \gamma}\right)$$

[horizontal line]

**Thermodynamic connections for the Grand Canonical Ensemble** [underlined]

Consider the function

$$f(\beta, \gamma, V) = \ln \Xi$$

But actually $V$ is represented in this function by $\{\, U_{N_j}(V) \,\}$. So, the actual variables of $f(\beta,\gamma,V)$ are $f(\beta, \gamma, \{\, U_{N_j}(V) \,\})$

$$df = \left(\frac{\partial f}{\partial \beta}\right)_{\gamma,\, \{U_{N_j}(V)\}} d\beta \;+\; \left(\frac{\partial f}{\partial \gamma}\right)_{\beta,\, \{U_{N_j}(V)\}} d\gamma$$

$$+\; \sum_N \sum_j \left(\frac{\partial f}{\partial\, U_{N_j}(V)}\right)_{\beta,\, \gamma,\, \notin\, U_{N_j}'s\,\pm} d\, U_{N_j}(V)$$

$$d\,\ln \Xi \;=\; \left(\frac{\partial \ln \Xi}{\partial \beta}\right)_{\gamma,\, \{U_{N_j}\}} d\beta \;+\; \left(\frac{\partial \ln \Xi}{\partial \gamma}\right)_{\beta,\, \gamma\, \{U_{N_j}\}}$$

$$+\; \sum_N \sum_j \left(\frac{\partial \ln \Xi}{\partial\, U_{N_j}}\right)_{\beta,\, \gamma,\, \notin\, U_{N_j}'s\,\pm} d\, U_{N_j}$$

[Page number "6" circled in top right corner]

--- 
### [n17 · page-07]

[Page number "7" circled in top right corner]

comparing and substituting

$$d\ln\Xi = -\bar{U}\,d\beta - \bar{N}\,d\gamma - \beta\sum_i\sum_j P_{N_j}\,dU_{N_j}$$

since this term is the Grand Ensemble average of all the reversible work done by the system we replace it just by pressure-volume work  $W = -p\,dV$

$$d\left(\ln\Xi\right) = -\bar{U}\,d\beta - \bar{N}\,d\gamma + \beta\,\bar{P}\,dV$$

To complete the thermodynamic analogy we add  $d(\beta\bar{U}) + d(\gamma\bar{N}) = \bar{U}\,d\beta + \beta\,d\bar{U} + \gamma\,d\bar{N} + \bar{N}\,d\gamma$

to both sides of the equation

$$d\left(\ln\Xi + \beta\bar{U} + \gamma\bar{N}\right) = -\bar{U}\,d\beta - \bar{N}\,d\gamma + \beta\,\bar{P}\,dV$$
$$+\bar{U}\,d\beta + \beta\,d\bar{U} + \gamma\,d\bar{N} + \bar{N}\,d\gamma$$
[underlining below $\beta\,d\bar{U}$ and below $\gamma\,d\bar{N}$]

$$d(\qquad\qquad) = \beta\,d\bar{U} + \beta\,\bar{P}\,dV + \gamma\,d\bar{N}$$
[short horizontal pink/red line in the right margin]

If we let  $\ln\Xi + \beta\bar{U} + \gamma\bar{N} = \beta\,d\beta$ [crossed out]

$$d(\beta) = \beta\,d\bar{U} + \beta\,\bar{P}\,dV + \gamma\,d\bar{N}$$

$$\beta = \frac{1}{k\,T} \qquad \gamma = -\frac{\mu}{k\,T}$$
[scribbled-out/crossed-out curve between the two expressions]

$$\frac{1}{k\,T}\,S = \ln\Xi + \frac{1}{k\,T}\,\bar{U} - \frac{\mu}{k\,T}\,d\bar{N}$$

--- 
### [n17 · page-08]

[Page number circled at top right: ⑧]

If we let $\beta = \frac{1}{kT}$ \quad and \quad $\gamma = -\frac{\mu}{kT}$

$$d(\ \ ) = \frac{dU}{kT} + \frac{P}{kT}\, dV - \frac{\mu}{kT}\, dN$$

$$T\, d\left[k(\ \ )\right] = dU + P\, dV - \mu\, dN$$

By the Thermodynamic analogy

$$k(\ \ ) \equiv S$$

$$k\left(\ln \Xi + \beta\, \bar{U} + \gamma N\right) \equiv S$$

$$= k \ln \Xi + \frac{\bar{U}}{T} - \frac{\mu}{T}\, N \;=\; S$$

Hence

$$TS = kT \ln \Xi + U - \mu N$$

[horizontal line across page]

comparison of  Ensembles  [underlined]

Microcanonical \quad $\Omega(N, V, U)$ [underlined]

$$S = k \ln \Omega$$

$$dS = \frac{1}{T}\, dU + \frac{P}{T}\, dV - \frac{\mu}{T}\, dN$$

$$\frac{1}{kT} = \left(\frac{\partial \ln \Omega}{\partial U}\right)_{N,V}$$

$$\frac{P}{kT} = \left(\frac{\partial \ln \Omega}{\partial V}\right)_{N,U}$$

$$\frac{\mu}{kT} = -\left(\frac{\partial \ln \Omega}{\partial N}\right)_{V,U}$$

--- 
### [n17 · page-09]

**[Page 9, handwritten notes in blue ink]**

# Canonical Ensenblo  Q (N,V,T)

**[Blue circle mark]** $F = -kT \ln Q$

$$dF = -S\,dT - p\,dV + u\,dN$$

$$S = k \ln Q + kT \left(\frac{\partial \ln Q}{\partial T}\right)_{N,V}$$

$$p = kT \left(\frac{\partial \ln Q}{\partial V}\right)_{N,T}$$

$$\mathcal{M} = -kT \left(\frac{\partial \ln Q}{\partial N}\right)_{V,T}$$

$$U = k\,T^2 \left(\frac{\partial \ln Q}{\partial T}\right)_{N,V}$$

---

# Grand Canonical Ensenblo  Ξ (V,T,μ)

$$pV = kT \ln \Xi$$

$$d(pV) = S\,dT + N\,du + p\,dV$$

$$S = k \ln \Xi + kT \left(\frac{\partial \ln \Xi}{\partial T}\right)_{V,\mu}$$

$$N = kT \left(\frac{\partial \ln \Xi}{\partial \mu}\right)_{V,T}$$

$$P = kT \left(\frac{\partial \ln \Xi}{\partial V}\right)_{\mu,T} = kT \frac{\ln \Xi}{V}$$

**[Circled page number "9" in top right corner]**
