# Transcripción VLM — Lecture 37 (rec 09)
**Origen:** 20261110_150652_meeting_record.pdf · 12 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec09 · page-01]

# Lecture 37: Spin $\vec{S}$

[Figura: Sistema de coordenadas 3D con ejes $x$, $y$, $z$. Se muestra un vector $\vec{r}$ apuntando desde el origen (etiquetado "nucleus", con $+3e$ en rojo cerca del origen) hacia un electrón ($-e$, en morado) en el extremo, formando ángulo $\varphi$ con respecto al eje $z$, ángulo $\theta$ respecto al eje $x$, y una proyección punteada sobre el plano $xy$. El vector $\vec{L}$ (momento angular) sale perpendicular a $\vec{r}$.]

Let $|lm\rangle$ be the eigenfunction of our state w quantum number $l$ & $m$ where
$$m \in \{-l, -l+1, \ldots, l-1, l\}$$

$$L^2|lm\rangle = \hbar^2 l(l+1)|lm\rangle$$
$$L_z|lm\rangle = \hbar\, m\, |lm\rangle$$
$$L_{\pm}|lm\rangle = \hbar\ ?\ |l\ m\pm 1\rangle$$

$$L^2 = L_x^2 + L_y^2 + L_z^2$$
$$L_{\pm} = L_x \pm iL_y$$
$$L_{\pm}L_{\mp} = (L_x \pm iL_y)(L_x \mp iL_y)$$
$$= L_x^2 \mp i(L_yL_x - L_xL_y) + L_y^2$$

con $[L_y, L_x] = -i\hbar L_z$ (y el término marcado con $-1$ en rojo):

$$= L_x^2 \mp i(-\hbar L_z)\; \boxed{\text{(con } \mp i \cdot [\cdots]\text{)}} + L_y^2$$

$$L_{\pm}L_{\mp} = L_x^2 + L_y^2 \pm \hbar L_z$$

$$\Rightarrow \quad L^2 = \underbrace{(L_x^2 + L_y^2 \pm \hbar L_z)}_{L_{\pm}L_{\mp}} \mp \hbar L_z + L_z^2$$

$$L^2 = L_{\pm}L_{\mp} + L_z^2 \mp \hbar L_z$$
--- 
### [rec09 · page-02]

# Transcripción

Apply $L^2$ to the "top rung"

$$L^2 \, |\ell, m=\ell\rangle = L_- L_+ |\ell\ell\rangle + L_z^2 |\ell\ell\rangle + \hbar L_z |\ell\ell\rangle$$

[anotación en morado bajo $L_-$: "cannot go to $|\ell, \ell+1\rangle$, $|0\rangle$"]

$$= L_-|0\rangle^0 + \hbar^2 \ell \, |\ell\ell\rangle + \hbar^2 \ell \, |\ell\ell\rangle$$

$$L^2 |\ell, \ell\rangle = \hbar^2 \ell(\ell+1)|\ell\ell\rangle$$

Apply $L^2$ to the "bottom rung"

$$L^2 \, |\ell, m=-\ell\rangle = L_+ L_- |\ell\bar{\ell}\rangle + L_z^2 |\ell\bar{\ell}\rangle - \hbar L_z |\ell\bar{\ell}\rangle$$

[anotación en morado bajo $L_-$: "cannot go to $|\ell, \ell+1\rangle$"]

$$= 0 + \hbar^2 \bar{\ell}^2 |\ell\bar{\ell}\rangle - \hbar^2 \bar{\ell} \, |\ell\bar{\ell}\rangle$$

$$= \hbar^2 \bar{\ell}(\bar{\ell}-1)|\ell\bar{\ell}\rangle$$

$$\bar{\ell} = -\ell$$

$$L^2 |\ell, -\ell\rangle = \hbar^2 (-\ell)(-\ell-1)|\ell, -\ell\rangle = \hbar^2 \ell(\ell+1)|\ell, -\ell\rangle$$

Idea: [en morado]

$$L^2 |\ell, \ell\rangle = \hbar^2 \ell(\ell+1)|\ell, \ell\rangle$$
$$L^2 |\ell, -\ell\rangle = \hbar^2 \ell(\ell+1)|\ell, -\ell\rangle$$

[anotación en naranja al lado: "eigenstates share eigenvalues!"]

$$\Rightarrow \, L^2 |\ell', m\rangle = \hbar^2 \ell(\ell+1)|\ell', m\rangle$$

[anotaciones en morado debajo, con flechas]:
- flecha a $\ell'$: "total angular momentum squared"
- flecha a $m$: "z-component of total angular momentum quantum #"

[anotación en naranja a la derecha: "$L^2$ has $\ell$ as its quantum number."]
--- 
### [rec09 · page-03]

What is the eigenvalue of $L_{\pm}$?

$$L^2 = L_{\pm}L_{\mp} + L_z^2 \mp \hbar L_z$$

$$L_{\pm} \, |lm\rangle = ? \; |l, m\pm 1\rangle$$

$$L_{\pm} = L_x \pm i L_y$$

$$(L_{\pm})^{\dagger} = (L_x \pm i L_y)^{\dagger} = L_x^{\dagger} \mp (i L_y)^{\dagger}$$

$$= L_x^{\dagger} \mp i^{\dagger} L_y^{\dagger}$$

But $L_x$ & $L_y$ are physical observables (measurable)

so $L_x$ & $L_y$ are Hermitian operators

$$\Rightarrow L_x^{\dagger} = L_x \;\&\; L_y^{\dagger} = L_y$$

so

$$(L_{\pm})^{\dagger} = L_x \mp i L_y = L_{\mp}$$
--- 
### [rec09 · page-04]

The raising & lowering operators $L_\pm$ are **NOT** Hermitian, and their complex conjugate transpose $(L_\pm)^{\dagger} = L_\mp$

$$L_\pm L_\mp = (L_\pm)(L_\pm)^{\dagger} = \mathbb{1} \quad \text{the identity matrix!}$$
--- 
### [rec09 · page-05]

$$L^2 = L_{\pm}L_{\mp} + L_z^2 \mp \hbar L_z$$

$$L_{\pm}L_{\mp} = L^2 - L_z^2 \pm \hbar L_z$$

$$L_{\pm}L_{\mp}|\ell m\rangle = L^2|\ell m\rangle - L_z^2|\ell m\rangle \pm \hbar L_z|\ell m\rangle$$

$$= \hbar^2 \ell(\ell+1)|\ell m\rangle - \hbar^2 m^2|\ell m\rangle \pm \hbar^2 m|\ell m\rangle$$

$$L_{\pm}L_{\mp}|\ell m\rangle = \hbar^2\left(\ell(\ell+1) - m(m \mp 1)\right)|\ell m\rangle$$

$$L_+ L_- |\ell m\rangle = L_+ \lambda_m |\ell m-1\rangle$$

$$= \mu_{m-1}\lambda_m |\ell m\rangle = \hbar^2\left(\ell(\ell+1) - m(m-1)\right)|\ell m\rangle$$

$$L_- L_+ |\ell m\rangle = L_- \mu_m |\ell m+1\rangle$$

$$= \mu_m \lambda_{m+1}|\ell m\rangle = \hbar^2\left(\ell(\ell+1) - m(m+1)\right)|\ell m\rangle$$

$$L_+|\ell m\rangle = \mu_m |\ell m+1\rangle$$

$$L_-|\ell m\rangle = \lambda_m|\ell m-1\rangle$$

$$\mu_m = \hbar\sqrt{\ell(\ell+1) - m(m+1)}$$

$$\lambda_m = \hbar\sqrt{\ell(\ell+1) - m(m-1)}$$

$$\mu_m \lambda_{m+1} = \hbar\sqrt{\ell(\ell+1) - m(m+1)}\,\hbar\sqrt{\ell(\ell+1) - (m+1)m}$$

$$= \hbar^2\left(\ell(\ell+1) - m(m+1)\right)$$

$$\mu_{m-1}\lambda_m = \hbar\sqrt{\ell(\ell+1) - (m-1)m}\,\hbar\sqrt{\ell(\ell+1) - m(m-1)}$$

$$= \hbar^2\left(\ell(\ell+1) - m(m-1)\right)$$
--- 
### [rec09 · page-06]

$$L_\pm |\ell m\rangle = \hbar\sqrt{\ell(\ell+1) - m(m\pm 1)}\, |\ell, m\pm 1\rangle$$

2$^{ND}$ Quantization

eigenbasis of $L^2$, $L_z$, and $\downarrow$ $H = \frac{p^2}{2m} + V(r)$

$$L^2 |\ell m\rangle = \hbar^2 \ell(\ell+1) |\ell m\rangle$$

$$L_z |\ell m\rangle = \hbar m |\ell m\rangle$$
--- 
### [rec09 · page-07]

# Spin

$$\vec{S} = (S_x, S_y, S_z)$$

$$S^2 |s, m_s\rangle = \hbar^2 s(s+1) |s, m_s\rangle$$

$$S_z |s, m_s\rangle = \hbar m_s |s, m_s\rangle$$

$$S_\pm |s, m_s\rangle = \hbar \sqrt{s(s+1) - m_s(m_s \pm 1)} \, |s, m_s\rangle \,, $$

$m_s \in \{-s, -s+1, \ldots, s-1, s\}$

$$S_\pm = S_x \pm i S_y$$

$$[S_x, S_y] = i\hbar S_z$$

$$[S_y, S_z] = i\hbar S_x$$

$$[S_z, S_x] = i\hbar S_y$$

$$s = 0, \frac{1}{2}, 1, \frac{3}{2}, \ldots$$

[Figura: flechas de colores apuntando a los valores de $s$: "pions" (naranja) apunta a $s=0$; "electron, proton" (azul) apunta a $s=\frac{1}{2}$; "photon" apunta a $s=1$]

# Angular Momentum

$$\vec{L} = (L_x, L_y, L_z)$$

$$L^2 |\ell m\rangle = \hbar^2 \ell(\ell+1) |\ell m\rangle$$

$$L_z |\ell m\rangle = \hbar m |\ell m\rangle$$

$$L_\pm |\ell m\rangle = \hbar \sqrt{\ell(\ell+1) - m(m \pm 1)} \, |\ell m \pm 1\rangle$$

$m \in \{-\ell, -\ell+1, \ldots, \ell-1, \ell\}$

$$L_\pm = L_x \pm i L_y$$

$$[L_x, L_y] = i\hbar L_z$$

$$[L_y, L_z] = i\hbar L_x$$

$$[L_z, L_x] = i\hbar L_y$$

$$\ell = 0, \frac{1}{2}, 1, \frac{3}{2}, \ldots$$

Every fundamental particle has an immutable or unchangeable intrinsic spin.

$$s = \frac{1}{2}, \; m = \pm \frac{1}{2} \quad \text{electron}$$

$$s = 0, \; m = 0, \quad \text{photon}$$
--- 
### [rec09 · page-08]

~~Fermions~~ Spin $\frac{1}{2}$

E.g., electrons, protons, neutrons

Basis: $\{|\frac{1}{2},\frac{1}{2}\rangle, |\frac{1}{2},-\frac{1}{2}\rangle\}$  $|s, m_s\rangle = |\frac{1}{2}, \pm\frac{1}{2}\rangle$

For spin $\frac{1}{2}$ particles, the spin basis is composed of only two eigenstates $|\frac{1}{2}, \pm\frac{1}{2}\rangle$

$$|\chi_{\pm}\rangle = |\tfrac{1}{2}, \pm\tfrac{1}{2}\rangle$$

[Figura: la ecuación anterior está resaltada con una caja amarilla]

So an arbitrary spin state $|\chi\rangle$ may be decomposed in the $|\chi_{\pm}\rangle$ basis

$$|\chi\rangle = \alpha|\chi_+\rangle + \beta|\chi_-\rangle$$

where $|\alpha|^2 + |\beta|^2 = 1$.

i.e. $|\chi\rangle$ is a generic superposition of these eigenstates.
--- 
### [rec09 · page-09]

Equivalently: $|\chi\rangle = \cos\left(\frac{\varphi}{2}\right)|\uparrow\rangle + e^{i\theta}\sin\left(\frac{\varphi}{2}\right)|\downarrow\rangle$

$\theta \in [0, 2\pi]$, $\varphi \in [0, \pi]$

Bloch Sphere

[Figura: Esfera de Bloch con ejes $z$ (vertical), $y$ (horizontal derecha) y $x$ (hacia abajo-izquierda). En el polo norte $z$: $|0\rangle$, $|\uparrow\rangle$, $|\Gamma\rangle$ (etiquetas en rojo/purple); cerca: $|\chi\rangle$ con ángulos $\theta$ y $\varphi$ marcados desde el eje $z$. En el polo sur $z$: $|1\rangle$, $|\downarrow\rangle$. En el eje $y$: a la derecha $\frac{|\uparrow\rangle + i|\downarrow\rangle}{\sqrt{2}}$ con etiqueta $|z\rangle$ (en morado), a la izquierda $\frac{|\uparrow\rangle - i|\downarrow\rangle}{\sqrt{2}}$ con etiqueta $|-i\rangle$ (en morado). En el ecuador, punto azul marcado con $|\uparrow\rangle + |\downarrow\rangle \over \sqrt{2}$. Otras etiquetas parciales en el interior de la esfera, parcialmente ilegibles: $|\uparrow\rangle, |\downarrow\rangle$, $\theta$, $\varphi$.]

$$|\uparrow\rangle = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$$

$$|\downarrow\rangle = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$$

$$|\chi\rangle = \alpha|\uparrow\rangle + \beta|\downarrow\rangle = \begin{pmatrix} \alpha \\ \beta \end{pmatrix}$$

$$|\chi\rangle = \begin{pmatrix} \cos\left(\frac{\varphi}{2}\right) \\ e^{i\theta}\sin\left(\frac{\varphi}{2}\right) \end{pmatrix}$$
--- 
### [rec09 · page-10]

$$S^2|\uparrow\rangle = S^2|\tfrac{1}{2}\,\tfrac{1}{2}\rangle = \hbar^2 \tfrac{1}{2}(\tfrac{1}{2}+1)|\tfrac{1}{2}\,\tfrac{1}{2}\rangle$$

$$= \tfrac{3}{4}\hbar^2 |\tfrac{1}{2}\,\tfrac{1}{2}\rangle$$

(nota arriba: $\hbar^2\, s(s+1)$)

$$S^2|\downarrow\rangle = \tfrac{3}{4}\hbar^2 |\tfrac{1}{2}\,\tfrac{1}{2}\rangle$$

$$S_z|\uparrow\rangle = S_z|\tfrac{1}{2}\,\tfrac{1}{2}\rangle = \hbar/2\, |\tfrac{1}{2}\,\tfrac{1}{2}\rangle$$

(nota en morado: $\sqrt{s(s+1) - m(m\pm 1)}$)

$$S_z|\downarrow\rangle = S_z|\tfrac{1}{2},\tfrac{1}{2}\rangle = -\tfrac{\hbar}{2}|\tfrac{1}{2}\,\tfrac{1}{2}\rangle$$

$$S_+|\downarrow\rangle = S_+|\tfrac{1}{2},-\tfrac{1}{2}\rangle = \hbar\sqrt{\tfrac{1}{2}(\tfrac{1}{2}+1) - (-\tfrac{1}{2})(\tfrac{1}{2}+1)}\; |\tfrac{1}{2},-\tfrac{1}{2}+1\rangle$$

$$= \hbar\sqrt{\tfrac{3}{4}+\tfrac{1}{4}}\; |\tfrac{1}{2},\tfrac{1}{2}\rangle$$

$$= \hbar\, |\tfrac{1}{2}\,\tfrac{1}{2}\rangle = \hbar|\uparrow\rangle$$

$$S_-|\uparrow\rangle = S_-|\tfrac{1}{2}\,\tfrac{1}{2}\rangle = \hbar\sqrt{\tfrac{1}{2}(\tfrac{1}{2}+1) - \tfrac{1}{2}(\tfrac{1}{2}-1)}\; |\tfrac{1}{2}\,\tfrac{1}{2}-1\rangle$$

$$= \hbar\sqrt{3/4 + 1/4}\; |\tfrac{1}{2}\, -\tfrac{1}{2}\rangle$$

$$= \hbar\, |\tfrac{1}{2}\, -\tfrac{1}{2}\rangle = \hbar|\downarrow\rangle$$

$$S_+|\uparrow\rangle = 0\,, \quad S_-|\downarrow\rangle = 0$$

Recuadro destacado en amarillo:

$$S_{\pm}|\chi_{\mp}\rangle = \hbar\,|\chi_{\pm}\rangle \quad \leftarrow \text{spin flip}$$

$$S_{\pm}|\chi_{\pm}\rangle = 0 \quad \leftarrow \text{zeroing}$$
--- 
### [rec09 · page-11]

What do $S_x + S_y$ do to $|\uparrow\rangle + |\downarrow\rangle$?

Note: $S_\pm = S_x \pm iS_y \Longleftrightarrow S_x = \frac{S_+ + S_-}{2}, \quad S_y = \frac{S_+ - S_-}{2i}$

$$S_x |\uparrow\rangle = \frac{S_+|\uparrow\rangle + S_-|\uparrow\rangle}{2} = \frac{\hbar}{2}|\downarrow\rangle$$

[Figura: anotaciones en rojo sobre los términos: $S_+|\uparrow\rangle \to 0$, $S_-|\uparrow\rangle \to \hbar|\downarrow\rangle$]

$$S_y |\uparrow\rangle = \frac{S_+|\uparrow\rangle - S_-|\uparrow\rangle}{2i} = -\frac{\hbar}{2i}|\downarrow\rangle$$

[Figura: anotaciones en rojo: $S_+|\uparrow\rangle \to 0$, $S_-|\uparrow\rangle \to \hbar|\downarrow\rangle$]

$$S_x |\downarrow\rangle = \frac{S_+|\downarrow\rangle + S_-|\downarrow\rangle}{2i} = \frac{\hbar}{2}|\uparrow\rangle$$

[Figura: anotaciones en rojo: $S_+|\downarrow\rangle \to \hbar|\uparrow\rangle$, $S_-|\downarrow\rangle \to 0$]

$$S_y |\downarrow\rangle = \frac{S_+|\downarrow\rangle + S_-|\downarrow\rangle}{2i} = \frac{\hbar}{2i}|\uparrow\rangle$$

[Figura: anotaciones en rojo: $S_+|\downarrow\rangle \to \hbar|\uparrow\rangle$, $S_-|\downarrow\rangle \to 0$]
--- 
### [rec09 · page-12]

We now have the action of each operator on our basis, hence we can formulate each operator as a matrix operator within the selfsame basis.

[anotación en rojo: "same eigenbasis" sobre la matriz de $S^2$]

$$S^2 = \frac{3\hbar^2}{4}\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \frac{3\hbar^2}{4}\,\mathbb{1} \qquad \left(S^2|\chi_{\pm}\rangle = \frac{3\hbar^2}{4}|\chi_{\pm}\rangle\right)$$

[anotación en rojo: "eigenvalue" bajo el factor $\frac{3\hbar^2}{4}$]

$$S_z = \frac{\hbar}{2}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \frac{\hbar}{2}\,\sigma_z \qquad \left(S_z|\chi_{\pm}\rangle = \pm\frac{\hbar}{2}|\chi_{\pm}\rangle\right)$$

[llave bajo la matriz: $\sigma_z$ — "Z-Pauli Matrix → sign flips (phase)"]

$$S_x = \frac{\hbar}{2}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \frac{\hbar}{2}\,\sigma_x \qquad \left(S_x|\chi_{\pm}\rangle = \frac{\hbar}{2}|\chi_{\mp}\rangle\right)$$

[llave bajo la matriz: $\sigma_x$ — "X-Pauli Matrix → spin flip (bit flip)"]

$$S_y = \frac{\hbar}{2i}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = \frac{\hbar}{2}\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = \frac{\hbar}{2}\,\sigma_y \qquad \left(S_y|\chi_{\pm}\rangle = \frac{\hbar}{2i}|\chi_{\mp}\rangle\right)$$

[llave bajo la matriz: $\sigma_y$ — "Y-Pauli Matrix"]