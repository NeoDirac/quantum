# Transcripción VLM — Lecture 35 (rec 20)
**Origen:** Lecture 35_20261105.pdf (5-nov-2026) · 16 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [l35 · page-01]

Lecture 35: Angular Momentum

$$\vec{L} \equiv \vec{r} \times \vec{p} \quad \text{(classically)}$$

$$\hat{\vec{L}} = \vec{r} \times \hat{\vec{p}}$$

$$\vec{L} = (x, y, z) \times \frac{\hbar}{i}\left(\frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z}\right) \quad \text{(quantum mechanically)}$$
--- 
### [l35 · page-02]

$$[L_x, L_y] = i\hbar L_z$$
$$[L_y, L_z] = i\hbar L_x$$
$$[L_z, L_x] = i\hbar L_y$$
} the components of the angular momentum operator **DO NOT** commute

$$[L^2, L_z] = 0$$
$$[L^2, L_x] = 0$$
$$[L^2, L_y] = 0$$
} the components of the angular momentum operator **DO** commute with $L^2$
--- 
### [l35 · page-03]

$$[L^2, L_z] = 0$$

$$\Rightarrow L^2 \text{ \& } L_z \text{ share eigenstates}$$

$$\text{with their own eigenvalues}$$

$$L^2 \, |\ell m\rangle = \hbar^2 \ell(\ell+1) \, |\ell m\rangle$$

$$L_z \, |\ell m\rangle = \hbar m \, |\ell m\rangle$$

where $|\ell m\rangle$ is a simultaneous eigenbasis for $L^2$ & $L_z$.
--- 
### [l35 · page-04]

Let $\hat{L}_{\pm} = \hat{L}_x \pm i\hat{L}_y$

$[L^2, L_{\pm}] = 0$ since $L^2$ commutes with $\hat{L}_x + \hat{L}_y$

$$\hat{L}_{\pm} L_z \, |\ell m\rangle = \hat{L}_{\pm} \hbar m \, |\ell m\rangle = \hbar m \, \hat{L}_{\pm} |\ell m\rangle$$

$$L_z L_{\pm} |\ell m\rangle = \left( [L_z, L_{\pm}] + L_{\pm} L_z \right) |\ell m\rangle$$

$$[L_z, L_{\pm}] = [L_z, L_x] \pm i[L_z, L_y]$$
$$= i\hbar L_y \pm i(-[L_y, L_z])$$
$$= i\hbar L_y \mp i(i\hbar L_x)$$
$$= \pm \hbar (L_x \pm i L_y) = \pm \hbar \hat{L}_{\pm}$$

$$L_z L_{\pm} |\ell m\rangle = \left( [L_z, L_{\pm}] + L_{\pm} L_z \right) |\ell m\rangle$$

[Figura: debajo del corchete de $[L_z, L_{\pm}]$ hay una llave morada con la anotación $\pm \hbar L_{\pm}$, y debajo de $L_{\pm} L_z$ una llave morada con la anotación $\hbar m$]

$$= \hbar(m \pm 1)\, \hat{L}_{\pm} |\ell m\rangle$$

$$L_z \left( L_{\pm} |\ell m\rangle \right) = \hbar(m \pm 1)\left( L_{\pm} |\ell m\rangle \right)$$

[Figura: debajo de $L_{\pm}|\ell m\rangle$ dentro del paréntesis, una anotación en rojo/naranja: "eigenstate of $L_z$"; debajo de $\hbar(m\pm1)$, otra anotación en rojo/naranja: "constant eigenvalue of $L_z$"]

$$L_{\pm} |\ell m\rangle = |\ell, m \pm 1\rangle$$
--- 
### [l35 · page-05]

[Figura: escalera de estados $|\ell m\rangle$ vertical; flechas hacia arriba con $\widehat{L}_+$ entre niveles superiores y flechas hacia abajo con $\widehat{L}_-$ entre niveles inferiores; a la izquierda, flechas de separación etiquetadas $\hbar$ (hacia arriba) y $\hbar$ (hacia abajo), con puntos verticales $\vdots$ arriba y abajo indicando niveles extremos $|\ell\,\ell\rangle$ y $|\ell,-\ell\rangle$]

$$|\ell\,\ell\rangle,\; L_z|\ell\,\ell\rangle = \hbar\ell\,|\ell\,\ell\rangle$$

*where all angular momentum is in the $z$-direction*

$$|\ell\,m+1\rangle,\; L_z|\ell\,m+1\rangle = \hbar(m+1)|\ell\,m+1\rangle$$

$|\ell\,m\rangle$ , $L_z|\ell\,m\rangle = \hbar m|\ell\,m\rangle$

$$|\ell\,m-1\rangle,\; L_z|\ell\,m-1\rangle = \hbar(m-1)|\ell\,m-1\rangle$$

$$|\ell\,m-2\rangle,\; L_z|\ell\,m-2\rangle = \hbar(m-2)|\ell\,m-2\rangle$$

$$|\ell-\ell\rangle,\; L_z|\ell,-\ell\rangle = \hbar(-\ell)|\ell,-\ell\rangle$$

*where all angular momentum is in the $-z$-direction*

so $L_\pm$ are raising & lowering operators of $L_z$

$\Rightarrow$ $m \in \mathbb{Z}$, where $|m| \leq \ell$ (total angular momentum)
--- 
### [l35 · page-06]

We have raising & lowering operators $\hat{L}_\pm$ which switch between eigenstates of $L_z$, separated by $\hbar$, with maximum & minimum @ $\hbar l$ & $-\hbar l$, so that

$$\text{the eigenstates of } L_z \text{ are } |l\, m\rangle$$

where

$$m \in \{-l, \underbrace{-l+1}_{\text{separation of } \hbar}, \ldots, -1, 0, +1, \ldots, l-1, \overbrace{l}^{\text{maximum}}\}$$

[Figura: anotaciones en morado con flechas apuntando al conjunto de valores de $m$]

- minimum @ $m = -l$ where all angular momentum is in the $-z$ direction
- maximum @ $m = +l$ where all angular momentum is in the $+z$-direction
--- 
### [l35 · page-07]

$$L_{\pm} \cdot L_{\mp} \, |\ell m\rangle = L_{\pm} \, \hbar (m \mp 1) \, |\ell m \mp 1\rangle$$

$$= \hbar (m \mp 1) \, L_{\pm} \, |\ell m \mp 1\rangle$$

$$= \hbar^2 (m \mp 1) \cdot m \, |\ell m\rangle$$

$$= \hbar^2 \, m (m \mp 1) \, |\ell m\rangle$$
--- 
### [l35 · page-08]

$$L_\pm L_\mp = (L_x \pm i L_y)(L_x \mp i L_y)$$

$$= L_x^2 \mp i L_x L_y \pm i L_y L_x + L_y^2$$

$$= L_x^2 + L_y^2 \mp i [L_x, L_y]$$

[Figura: llave morada bajo el conmutador $[L_x, L_y]$ con la anotación $i\hbar L_z$, indicando el valor del conmutador]

$$= L_x^2 + L_y^2 \pm \hbar L_z$$

$$= L_x^2 + L_y^2 + L_z^2 - L_z^2 \pm \hbar L_z$$

[Figura: llave morada bajo $L_x^2 + L_y^2 + L_z^2$ con la anotación $L^2$, indicando que equivale al operador $L^2$]

$$= L^2 - (L_z \mp \hbar)L_z$$

$$\Rightarrow L^2 = L_\pm L_\mp + (L_z \mp \hbar)L_z$$

$$L^2 = L_- L_+ + L_z^2 + \hbar L_z$$

$$L^2 = L_+ L_- + (L_z^2 - \hbar L_z)$$
--- 
### [l35 · page-09]

$$L^2|\ell m\rangle = \left( L_- L_+ + L_z^2 + \hbar L_z \right)|\ell m\rangle$$

$$= L_- \hbar (m+1)|\ell m+1\rangle + \hbar^2 m^2 |\ell m\rangle + \hbar^2 m |\ell m\rangle$$

$$= \hbar^2 (m+1)(m)|\ell m\rangle + \hbar^2 (m)(m+1)|\ell m\rangle$$

$$= 2\hbar^2 m(m+1)|\ell m\rangle$$
--- 
### [l35 · page-10]

Apply $L^2$ to the "top rung"

(all momentum is in $z$-direction)

$$L^2 |l\, l\rangle = L_- L_+ |l\, l\rangle + L_z^2 |l\, l\rangle + \hbar L_z |l\, l\rangle$$

but $L_+ |l\, l\rangle = 0$ since $l$ is the maximum angular momentum in the $z$-direction

$$L^2 |l\, l\rangle = L_- \cdot 0\rangle + \hbar^2 l^2 |l\, l\rangle + \hbar^2 l |l\, l\rangle$$

$$= \hbar^2 l(l+1) |l\, l\rangle$$
--- 
### [l35 · page-11]

Apply $L^2$ to the "bottom rung"

$$L^2|l,-l\rangle = L_+L_-|l,-l\rangle + L_z^2|l,-l\rangle - \hbar L_z |l,-l\rangle$$

[Figura: llave roja bajo el término $L_+L_-|l,-l\rangle$ con la anotación en rojo "bottom rung!"]

$$= 0 + \hbar^2(l)^2|l,-l\rangle - \hbar^2(-l)|l,-l\rangle$$

$$= \hbar^2(l+1)l\,|l,-l\rangle$$
--- 
### [l35 · page-12]

So applying $L^2$ to the bottom and top "rung" of the eigenbasis both yield $\hbar^2 l(l+1)$ as an eigenvalue

In general

$$L^2 |\ell m\rangle = \hbar^2 \ell(\ell+1)|\ell m\rangle$$

[Figura: la ecuación anterior está encuadrada y resaltada con un marcador amarillo]

$\forall$ eigenstates of $\hat{L}_z$
--- 
### [l35 · page-13]

So $l$ is the quantum number of total angular momentum

$m$ is the quantum number of the z-component of the angular momentum

$$L^2|lm\rangle = \hbar^2 l(l+1)|lm\rangle$$

$$L_z|lm\rangle = \hbar m|lm\rangle$$

where $m \in \{-l, -l+1, \ldots, 0, \ldots, l-1, l\}$

*[Nota manuscrita en azul encima del 0: "2"]*

Let $N$ be the number of steps $\Rightarrow N \in \mathbb{Z}^+$

$$\Rightarrow l = N - l$$

$$\Rightarrow l = N/2 \Rightarrow l \text{ is an integer or a half integer}$$

$$l \in \left\{ 0, \frac{1}{2}, 1, \frac{3}{2}, 2, \frac{5}{2}, 3, \ldots \right\}$$

[Figura: la sucesión de valores de $l$ encerrados en cajas de colores con flechas apuntando: "photons" (flecha azul apuntando al $0$), "electrons & protons" (flecha verde apuntando a $\frac{1}{2}$), "bosons $l \in \mathbb{Z}^+$" (flechas magenta apuntando a los enteros $1, 2, 3$), "fermions $l - \frac{1}{2} \in \mathbb{Z}^+$" (flechas moradas apuntando a los semi-enteros $\frac{3}{2}, \frac{5}{2}$)].
--- 
### [l35 · page-14]

[Figura: dos escaleras verticales que representan escaleras de operador de momento angular. Escalera superior: con peldaños separados por flechas marcadas $\hbar$, puntos verticales indicando más peldaños arriba; llave que abarca los peldaños superiores. Escalera inferior: dos peldaños separados por una flecha marcada $\hbar$; llave que abarca esos dos peldaños.]

4 rungs
= 3 steps

$$N = 3 \Rightarrow \ell = \frac{3}{2}$$

$$m \in \left\{ -\frac{3}{2}, -\frac{1}{2}, \frac{1}{2}, \frac{3}{2} \right\}$$

[Figura: llave azul debajo del conjunto anterior con la etiqueta:]

4 eigenstates
3 steps

2 rungs
= 1 step

$$N = 1 \Rightarrow \ell = \frac{1}{2}, \quad m = \pm \frac{1}{2} \quad (\text{electron})$$
--- 
### [l35 · page-15]

$$\frac{d}{dt}\langle\vec{L}\rangle = \frac{d}{dt}\int_0^\infty\int_0^{4\pi}\Psi^*(\vec{r},\Omega)\,\vec{L}\,\Psi(\vec{r},\Omega)\,r^2\,dr\,d\Omega$$

$$\vec{L} = (L_x, L_y, L_z)$$

$$\frac{d}{dt}\langle lm|(L_x, L_y, L_z)|lm\rangle$$

$$\frac{d}{dt}\big(\langle L_x\rangle, \langle L_y\rangle, \langle L_z\rangle\big)$$

$$\frac{d}{dt}\big(\langle L_x\rangle, \langle L_y\rangle, \hbar m\big)$$

$$= \frac{d}{dt}\big(\langle L_x\rangle, \langle L_y\rangle, 0\big)$$
--- 
### [l35 · page-16]

$$\frac{d}{dt}\langle(L_x, L_y, 0)\rangle = \left(\frac{d\langle L_x\rangle}{dt}, \frac{d\langle L_y\rangle}{dt}, 0\right)$$

$$L_x = \frac{L_x \pm iL_y + L_x \mp iL_y}{2}$$

$$= \frac{L_\pm + L_\mp}{2}$$

$$\therefore \quad L_y = \frac{L_\pm - L_\mp}{2i}$$

$$\langle L_x \rangle = \frac{\langle L_\pm + L_\mp \rangle}{2} = \frac{\langle L_\pm \rangle + \langle L_\mp \rangle}{2}$$

$$= \frac{\langle lm|\ \hbar(m \pm 1)\ | lm \pm 1 \rangle + \langle lm|\ \hbar(m \mp 1)\ | lm \mp 1 \rangle}{2}$$

$$= \frac{\hbar(m \pm 1)\langle lm|lm \pm 1\rangle + \hbar(m \mp 1)\langle lm|lm \mp 1\rangle}{2}$$

[Figura: flechas rojas tachando cada término $\langle lm|lm \pm 1\rangle$ y $\langle lm|lm \mp 1\rangle$, con un "$0$" escrito encima, indicando que esos productos interiores son cero por ortogonalidad]

$$= 0 \ !$$

(rojo) $\therefore \quad \langle L_y \rangle = 0$

(rojo) $$\Rightarrow \frac{d\langle L \rangle}{dt} = 0 \ !$$

(purple, encerrado en un recuadro): Conservation of Angular Momentum!

(purple): when in a particular eigenstate of $L^2$ & $L_z$
i.e. $V(r)$.
