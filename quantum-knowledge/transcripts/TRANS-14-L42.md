# Transcripción VLM — Lecture 42 (rec 05)
**Origen:** 20261123_185555_meeting_record.pdf · 11 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX

--- 
### [rec05 · page-01]

# Lecture 42: Identical Particles

For distinguishable particles:

$$\Psi(\vec{r}_1, \vec{r}_2) = \Psi_a(\vec{r}_1)\,\Psi_b(\vec{r}_2)$$

where the particles are in the states $a$ + $b$

$$\mathcal{H}_{\vec{r}_1}|\Psi_a\rangle = \varepsilon_a |\Psi_a\rangle$$

$$\mathcal{H}_{\vec{r}_2}|\Psi_b\rangle = \varepsilon_b |\Psi_b\rangle$$

Electrons are identical particles

so we cannot distinguish between them

$$\Psi(\vec{r}_1, \vec{r}_2) = A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) \pm \Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right]$$

[Figura: llaves bajo los términos de la ecuación etiquetando los estados: primer término: "electron 1 in a", "electron 2 in b"; segundo término: "electron 2 in a", "electron 1 in b"]

assuming both electrons are in the same spin state

More generally:

$$\Psi(\vec{r}_1, \vec{r}_2) = A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + e^{i\theta}\,\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right]$$

[Figura: llave bajo el término $e^{i\theta}$ con la etiqueta "generalized phase factor"]

But $e^{i\theta} = \pm 1$.

by the parity operator $\hat{P}$

$$\hat{P}\,\Psi(\vec{r}_1, \vec{r}_2) = \lambda\,\Psi(\vec{r}_2, \vec{r}_1)$$

[Figura: llave bajo $\lambda$ con la etiqueta "eigenvalue"]
--- 
### [rec05 · page-02]

# Parity Operator $\mathcal{P}$

$$[\mathcal{P}, \mathcal{H}]\,\Psi = \mathcal{P}\mathcal{H}\Psi - \mathcal{H}\mathcal{P}\Psi$$

$$= \mathcal{P}\,E\,\Psi(\vec{r}_1, \vec{r}_2) - \mathcal{H}\,\Psi(\vec{r}_2, \vec{r}_1)$$

$$= E\,\mathcal{P}\,\Psi(\vec{r}_1, \vec{r}_2) - E\,\Psi(\vec{r}_2, \vec{r}_1)$$

$$= E\left(\Psi(\vec{r}_2, \vec{r}_1) - \Psi(\vec{r}_2, \vec{r}_1)\right)$$

$$= 0$$
--- 
### [rec05 · page-03]

$$\langle \Psi(\vec{r}_1,\vec{r}_2) | [P, \mathcal{H}] | \Psi(\vec{r}_1,\vec{r}_2) \rangle$$

where $\mathcal{H} | \Psi(\vec{r}_1,\vec{r}_2) \rangle = E | \Psi(\vec{r}_1,\vec{r}_2) \rangle$

$$\langle \Psi(\vec{r}_1,\vec{r}_2) | P\mathcal{H} - \mathcal{H}P | \Psi(\vec{r}_1,\vec{r}_2) \rangle$$

$$P | \Psi(\vec{r}_1,\vec{r}_2) \rangle = | \Psi(\vec{r}_2,\vec{r}_1) \rangle$$

since parity $P$ and the hamiltonian $\mathcal{H}$ are observables $P = P^{\dagger}$ & $\mathcal{H} = \mathcal{H}^{\dagger}$

$$= \langle \Psi(\vec{r}_1,\vec{r}_2) | P\mathcal{H} | \Psi(\vec{r}_1,\vec{r}_2) \rangle - \langle \Psi(\vec{r}_1,\vec{r}_2) | \mathcal{H}^{\dagger} P | \Psi(\vec{r}_1,\vec{r}_2) \rangle$$

$$= \langle \Psi(\vec{r}_1,\vec{r}_2) | E P | \Psi(\vec{r}_1,\vec{r}_2) \rangle - \langle \Psi(\vec{r}_1,\vec{r}_2) | E P | \Psi(\vec{r}_1,\vec{r}_2) \rangle$$

$$= E \left( \langle P \rangle - \langle P \rangle \right) = 0$$

$$\Rightarrow [P, \mathcal{H}] = 0$$
--- 
### [rec05 · page-04]

Since $\mathcal{P}$ & $\mathcal{H}$ commute, they share eigenfunctions $\Psi(\vec{r}_1, \vec{r}_2)$

$$\mathcal{P}|\Psi(\vec{r}_1, \vec{r}_2)\rangle = \lambda |\Psi(\vec{r}_2, \vec{r}_1)\rangle$$

$$\mathcal{P}\mathcal{H}|\Psi\rangle = \mathcal{H}\mathcal{P}|\Psi\rangle$$

$$E\mathcal{P}|\Psi(\vec{r}_1, \vec{r}_2)\rangle = \mathcal{H}\lambda |\Psi(\vec{r}_2, \vec{r}_1)\rangle$$

$$E|\Psi(\vec{r}_2, \vec{r}_1)\rangle = \lambda \mathcal{H}|\Psi(\vec{r}_2, \vec{r}_1)\rangle$$

$$(E - \lambda\mathcal{H})|\Psi(\vec{r}_2, \vec{r}_1)\rangle = 0$$
--- 
### [rec05 · page-05]

$$P^2 |\Psi(\vec{r}_1, \vec{r}_2)\rangle = P |\Psi(\vec{r}_2, \vec{r}_1)\rangle$$

$$= \lambda^2 |\Psi(\vec{r}_1, \vec{r}_2)\rangle$$

$$\boxed{\lambda^2 = 1}$$

where $\lambda$ is the eigenvalue of $P$

$$\Rightarrow \lambda = \pm 1$$

$$P P |\Psi(\vec{r}_1, \vec{r}_2)\rangle = \lambda^2 |\Psi(\vec{r}_1, \vec{r}_2)\rangle$$

$$= |\Psi(\vec{r}_1, \vec{r}_2)\rangle$$

$$\Rightarrow \lambda^2 = 1 \Rightarrow \lambda = \pm 1$$
--- 
### [rec05 · page-06]

Eigenvalues of the parity operator $P$ are $\lambda = \pm 1$ and $[P, \mathscr{H}] = 0$

$$\Rightarrow P \Psi(\vec{r}_1, \vec{r}_2) = \pm \Psi(\vec{r}_2, \vec{r}_1)$$

Bosons are symmetric w.r.t. parity, $\lambda = +1$

Fermions are antisymmetric w.r.t. parity, $\lambda = -1$.
--- 
### [rec05 · page-07]

$$\Psi(\vec{r}_1, \vec{r}_2) = \pm \Psi(\vec{r}_2, \vec{r}_1)$$

Fermions antisymmetric w.r.t. parity

$$P|\Psi(\vec{r}_1, \vec{r}_2)\rangle = -|\Psi(\vec{r}_2, \vec{r}_1)\rangle$$

In general

$$|\Psi(\vec{r}_1, \vec{r}_2)\rangle = A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + e^{i\theta}\Psi_b(\vec{r}_1)\Psi_a(\vec{r}_2)\right]$$

$$P|\Psi(\vec{r}_1, \vec{r}_2)\rangle = -|\Psi(\vec{r}_2, \vec{r}_1)\rangle$$

$$= -A\left[\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1) + e^{i\theta}\Psi_b(\vec{r}_2)\Psi_a(\vec{r}_1)\right]$$

$$= -A\left[e^{i\theta}\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + \Psi_b(\vec{r}_1)\Psi_a(\vec{r}_2)\right]$$

$$= -e^{i\theta}A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + e^{-i\theta}\Psi_b(\vec{r}_1)\Psi_a(\vec{r}_2)\right]$$
--- 
### [rec05 · page-08]

# Transcripción de apuntes — Mecánica Cuántica

**[anotación superior]** phase factor

In General, two identical particles @ $\vec{r}_1 + \vec{r}_2$ in states $\Psi_a + \Psi_b$

$$\Psi(\vec{r}_1, \vec{r}_2) = A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + e^{i\theta}\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right]$$

**[anotación]** equal probability for each possibility

$$P\Psi(\vec{r}_1, \vec{r}_2) = \Psi(\vec{r}_2, \vec{r}_1)$$

$$= A\left[\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1) + e^{i\theta}\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2)\right]$$

$$= e^{i\theta}A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + e^{-i\theta}\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right]$$

$\Psi(\vec{r}_1, \vec{r}_2)$ is an eigenstate of $P$

$$\Rightarrow \pm\Psi(\vec{r}_1, \vec{r}_2) = \Psi(\vec{r}_2, \vec{r}_1)$$

**[anotación]** eigenvalues of $P\Psi$

$$\pm A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + e^{i\theta}\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right] = e^{i\theta}A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + e^{-i\theta}\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right]$$

**[anotaciones con llaves]** $\underbrace{\phantom{x}}_{\lambda}$ (bajo el término $\pm A[\dots]$, junto a $\Psi(\vec{r}_1,\vec{r}_2)$) ; $\underbrace{e^{i\theta}}_{\phantom{x}}$ (sobre el lado derecho, con anotación $= \Psi(\vec{r}_1,\vec{r}_2)$)

$$\Rightarrow e^{-i\theta} = e^{i\theta} \Rightarrow \theta = n\pi, \ n \in \mathbb{Z}$$

[Figura: círculo unitario en el plano complejo con un ángulo $\theta$ marcado; en el eje real se indican dos puntos: uno azul etiquetado $\theta = 2n\text{ D}\pi$ (a la izquierda) y uno rojo etiquetado $\theta = 2n\pi$ (a la derecha); representa las posiciones sobre el círculo para los valores de $\theta$]

$$\Rightarrow \text{Recall} \quad \boxed{\lambda = \pm 1 = e^{i\theta}}$$

$$\theta = (2n-1)\pi \quad \text{Fermion}$$
$$\theta = 2n\pi \quad \text{Bosons}$$
$$n \in \mathbb{N}$$

$$\Psi_{\pm}(\vec{r}_1, \vec{r}_2) = A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) \pm \Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right]$$

where bosons $\Rightarrow$ symmetric $\Rightarrow \pm$
fermions $\Rightarrow$ asymmetric $\Rightarrow \mp$
--- 
### [rec05 · page-09]

# Transcripción de apuntes — Mecánica Cuántica

What is $A$ for bosons?

$$\Psi_+(\vec{r}_1, \vec{r}_2) = A\left[\, \Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + \Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1) \,\right]$$

[etiqueta con flechas apuntando a los términos: "single-particle wavefunctions"]

Normalize: $1 = \langle \Psi_+ | \Psi_+ \rangle$

$$= |A|^2 \left[ \langle \Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) | + \langle \Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1) | \right] \left[ |\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2)\rangle + |\Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\rangle \right]$$

$$= |A|^2 \Big[ \langle \Psi_a | \Psi_a \rangle \langle \Psi_b | \Psi_b \rangle + \langle \Psi_a | \Psi_b \rangle \langle \Psi_b | \Psi_a \rangle + \langle \Psi_b | \Psi_a \rangle \langle \Psi_a | \Psi_b \rangle + \langle \Psi_b | \Psi_b \rangle \langle \Psi_a | \Psi_a \rangle \Big]$$

[En la línea anterior hay tachaduras en rojo/naranja indicando cancelaciones y etiquetas con flechas sobre los productos escalares: $\delta_{ab}$, $\delta_{ba}$, $\delta_{ab}$, y "1" sobre los términos de norma]

$$= |A|^2 \Big[ \delta_{aa}\,\delta_{bb} + \delta_{bb}\,\delta_{aa} + 2\,\delta_{ab}^2 \Big]$$

[el término $2\,\delta_{ab}^2$ está escrito en color naranja/rojo]

If $a \neq b$ are different:

$$1 = |A|^2 \left[ 2 + 2\,\delta_{ab} \right]$$

[el término $2\,\delta_{ab}$ está en naranja/rojo]

$$\Rightarrow \boxed{A = \frac{1}{\sqrt{2}}}$$

[la ecuación anterior está resaltada con una caja amarilla]

If $a \neq b$ are equal:

$$\Psi_+(\vec{r}_1, \vec{r}_2) = A\left[\, 2\,\Psi_a(\vec{r}_1)\Psi_a(\vec{r}_2) \,\right]$$

$$\Rightarrow \boxed{A = \frac{1}{2}}$$

[la ecuación anterior está resaltada con una caja amarilla]

$$\boxed{\Psi_+(\vec{r}_1, \vec{r}_2) = \frac{\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) + \Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)}{\sqrt{2}\,(1 + \delta_{ab})}}$$

[toda la ecuación anterior está resaltada con una caja amarilla grande]

"two-particle wavefunction for bosons"
--- 
### [rec05 · page-10]

$$\Psi_-(\vec{r}_1,\vec{r}_2)=\psi_a(\vec{r}_1)\psi_b(\vec{r}_2)-\psi_a(\vec{r}_2)\psi_b(\vec{r}_1)$$

Normalization:

$$1=\langle\Psi_-|\Psi_-\rangle=|A|^2\left(\langle\psi_a(\vec{r}_1)|\langle\psi_b(\vec{r}_2)|-\langle\psi_a(\vec{r}_2)|\langle\psi_b(\vec{r}_1)|\right)\left(|\psi_a(\vec{r}_1)\rangle|\psi_b(\vec{r}_2)\rangle-|\psi_a(\vec{r}_2)\rangle|\psi_b(\vec{r}_1)\rangle\right)$$

$$=|A|^2\left[\langle\psi_a|\psi_a\rangle\langle\psi_b|\psi_b\rangle-\langle\psi_a|\psi_b\rangle\langle\psi_b|\psi_a\rangle-\langle\psi_b|\psi_a\rangle\langle\psi_a|\psi_b\rangle+\langle\psi_b|\psi_b\rangle\langle\psi_a|\psi_a\rangle\right]$$

[Figura: encima de la línea anterior, en rojo, se indican los valores de los productos escalares con flechas: $\langle\psi_a|\psi_a\rangle \to 1$, $\langle\psi_b|\psi_b\rangle \to 1$, $\langle\psi_a|\psi_b\rangle \to 0$, $\langle\psi_b|\psi_a\rangle \to 0$, $\langle\psi_b|\psi_a\rangle \to 0$, $\langle\psi_a|\psi_b\rangle \to 0$, $\langle\psi_b|\psi_b\rangle \to 1$, $\langle\psi_a|\psi_a\rangle \to 1$]

$$=|A|^2\left[1+1\right]=2|A|^2 \quad \text{when } a\neq b$$

$$\Rightarrow A=\frac{1}{\sqrt{2}} \quad \text{if } a\neq b$$

$a=b$: con los valores en rojo $\delta_{ab}^2$ y $\delta_{ab}$:

$$1=|A|^2\left[1\cdot 1 - 1\cdot 1 - 1\cdot 1 + 1\cdot 1\right] = 0$$

(aquí hay un círculo grande en rojo señalando este resultado)

$$|A|^2(1-\delta_{ab})^2 = \frac{1}{2}$$

$$A(1-\delta_{ab})=\frac{1}{\sqrt{2}}$$

(a la derecha, con una flecha: "$a=b$ is the empty state" y un círculo dibujado, representando el estado nulo)

$$\Psi_-(\vec{r}_1,\vec{r}_2)=\frac{\left[\psi_a(\vec{r}_1)\psi_b(\vec{r}_2)-\psi_a(\vec{r}_2)\psi_b(\vec{r}_1)\right](1-\delta_{ab})}{\sqrt{2}}$$
--- 
### [rec05 · page-11]

Bosons

$$\Psi_+(\vec{r}_1,\vec{r}_2) = \frac{\psi_a(\vec{r}_1)\psi_b(\vec{r}_2) + \psi_a(\vec{r}_2)\psi_b(\vec{r}_1)}{\sqrt{2(1+\delta_{ab})}}$$

$\Rightarrow$ we can have as many bosons as we want in the same state

Fermions

$$\Psi_-(\vec{r}_1,\vec{r}_2) = \frac{\left(\psi_a(\vec{r}_1)\psi_b(\vec{r}_2) - \psi_a(\vec{r}_2)\psi_b(\vec{r}_1)\right)(1-\delta_{ab})}{\sqrt{2}}$$

$\Rightarrow$ we can have only one fermion in a given state

<u>Pauli Exclusion Principle</u>

$\Rightarrow$ only two electrons, $\uparrow$ and $\downarrow$, can have the same energy state.
