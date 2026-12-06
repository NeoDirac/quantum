# Transcripción VLM — Lecture 34 (rec 07)
**Origen:** 20261029_145443_meeting_record.pdf · 16 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec07 · page-01]

# Lecture 34: Angular Momentum

The angular momentum $\vec{L}$ is defined as

$$\vec{L} = \vec{r} \times \vec{p} \rightarrow \text{is zero in 1D}$$

$$\vec{L} = \left( y p_z - z p_y, \; z p_x - x p_z, \; x p_y - y p_x \right)$$

[Figura: llaves moradas bajo cada componente de la terna, etiquetando la primera como $L_x$, la segunda como $L_y$ y la tercera como $L_z$]

$$\vec{p} = \frac{\hbar}{i} \left( \frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z} \right) = -i\hbar \vec{\nabla}$$

$$\vec{L} = -i\hbar \left( y\frac{\partial}{\partial z} - z\frac{\partial}{\partial y}, \; z\frac{\partial}{\partial x} - x\frac{\partial}{\partial y}, \; x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x} \right)$$

[Figura: llaves moradas bajo cada componente de la terna anterior, etiquetándolas como $\frac{i}{\hbar} L_x$, $\frac{i}{\hbar} L_y$ y $\frac{i}{\hbar} L_z$]
--- 
### [rec07 · page-02]

Hence, the angular momentum can be expressed as a differential operator

$$\vec{L} = \vec{r} \times \frac{\hbar}{i}\vec{\nabla}_r = (\hat{L}_x, \hat{L}_y, \hat{L}_z)$$

[Figura: la ecuación $\vec{L} = \vec{r} \times \frac{\hbar}{i}\vec{\nabla}_r$ está resaltada con un recuadro amarillo hecho a mano]
--- 
### [rec07 · page-03]

Do these operators commute?

$$[\hat{L}_x, \hat{L}_y] = \hat{L}_x \hat{L}_y - \hat{L}_y \hat{L}_x$$

$$= -\hbar^2 \left[ \left( y\frac{\partial}{\partial z} - z\frac{\partial}{\partial y} \right) \left( z\frac{\partial}{\partial x} - x\frac{\partial}{\partial z} \right) - \left( z\frac{\partial}{\partial x} - x\frac{\partial}{\partial z} \right) \left( y\frac{\partial}{\partial z} - z\frac{\partial}{\partial y} \right) \right]$$

$$= -\hbar^2 \Bigg[ y\frac{\partial}{\partial x} + yz\,\frac{\partial^2}{\partial z \partial x} - xy\,\frac{\partial^2}{\partial z^2} - z^2\frac{\partial^2}{\partial y \partial x} + xz\,\frac{\partial^2}{\partial y \partial z}$$

$$- \left( zy\,\frac{\partial^2}{\partial x \partial z} - z^2\frac{\partial^2}{\partial x \partial y} - xy\,\frac{\partial^2}{\partial z^2} + x\frac{\partial}{\partial y} + xz\,\frac{\partial^2}{\partial z \partial y} \right) \Bigg]$$

$$= -\hbar^2 \left( y\frac{\partial}{\partial x} - x\frac{\partial}{\partial y} + yz\left( \frac{\partial^2}{\partial z \partial x} - \frac{\partial^2}{\partial z \partial x} \right) - z^2\left( \frac{\partial^2}{\partial y \partial x} - \frac{\partial^2}{\partial y \partial x} \right) + xz\left( \frac{\partial^2}{\partial y \partial z} - \frac{\partial^2}{\partial y \partial z} \right) \right)$$

$$= \hbar^2 (x, y, z) \times \left( \frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z} \right) \cdot \hat{k} = \hbar^2 \, \vec{r} \times \vec{\nabla} \cdot \hat{k}$$

$$= i\hbar \hat{L}_z$$

[Figura: llaves moradas debajo de $(x,y,z)$ etiquetadas como $\vec{r}$, y debajo de $\left( \frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z} \right)$ etiquetadas como $\vec{\nabla}$; Flechas rojas tachan los términos de segundas derivadas mixtas que se cancelan, marcados con "0" al final de cada flecha]
--- 
### [rec07 · page-04]

$$[L_x, L_y] = i\hbar L_z = \hbar^2\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)$$

$\because$ $[L_y, L_z] = i\hbar L_x$ & $[L_z, L_x] = i\hbar L_y$

$\Rightarrow$ $L_x$, $L_y$, & $L_z$ do **not** commute!

$\Rightarrow$ the eigenstates of $L_x$, $L_y$, & $L_z$ are each distinct

i.e. they do not share eigenstates
--- 
### [rec07 · page-05]

$$[L_x, L_y] = i\hbar L_z$$

$\Rightarrow$ By the uncertainty principle,

$$\sigma_{L_x}^2 \cdot \sigma_{L_y}^2 \geq \left| \frac{[L_x, L_y]}{2i} \right|^2 = \left| \frac{i\hbar \langle L_z \rangle}{2i} \right|^2 = \frac{\hbar^2}{4} |\langle L_z \rangle|^2$$

$$\boxed{\sigma_{L_x}\, \sigma_{L_y} \geq \frac{\hbar}{2} |\langle L_z \rangle|}$$

[Nota: la relación final está resaltada con un recuadro amarillo; hay correcciones en rojo sobre $i\hbar\langle L_z\rangle$ y sobre el denominador $2i$]
--- 
### [rec07 · page-06]

# What About $L^2$?

$$L^2 = \vec{L} \cdot \vec{L} = L_x^2 + L_y^2 + L_z^2$$

Since $L_x$, $L_y$ & $L_z$ do not commute,

we cannot simultaneously measure two or more components of $\vec{L}$
--- 
### [rec07 · page-07]

Do $L^2$ & $L_z$ commute?

$$[L^2, L_z] = [L_x^2 + L_y^2 + L_z^2, L_z]$$

$$L^2 \equiv -\hbar^2\left[\left(y\frac{\partial}{\partial z} - z\frac{\partial}{\partial y}\right)^2 + \left(z\frac{\partial}{\partial x} - x\frac{\partial}{\partial z}\right)^2 + \left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)^2\right]$$

Idea: Use $[L_x, L_y] = i\hbar L_z$, $[L_y, L_z] = i\hbar L_x$, $[L_z, L_x] = i\hbar L_y$

$$[L^2, L_z] = [L_x^2, L_z] + [L_y^2, L_z] + [L_z^2, L_z]$$

$$= L_x^2 L_z - L_z L_x^2 + L_y^2 L_z - L_z L_y^2 + L_z^2 L_z - L_z L_z^2$$

$$= L_x(L_x L_z) - (L_z L_x)L_x + L_y(L_y L_z) - (L_z L_y)L_y + L_z^3 - L_z^3 \to 0$$

[Figura: una flecha roja curva rodea con un círculo el término $(L_z L_x)L_x$ y apunta hacia la ecuación siguiente:]

$$[L_z, L_x] = L_z L_x - L_x L_z = i\hbar L_y$$

So $L_z L_x = i\hbar L_y + L_x L_z$ (∗)

$\because$ $[L_y, L_z] = L_y L_z - L_z L_y = i\hbar L_x$

So $L_y L_z = i\hbar L_x + L_z L_y$ (∗∗)

$$L_z L_y = -i\hbar L_x + L_y L_z$$
--- 
### [rec07 · page-08]

$$[L^2, L_z] = L_x(L_x L_z) - i\hbar L_y L_x - L_x L_z L_x$$
$$+ L_y L_y L_z - (-i\hbar L_x L_y + L_y L_z L_y)$$
$$= -L_x[L_z, L_x] + i\hbar L_y L_x + i\hbar L_x L_y + L_y[L_y, L_z]$$
$$= -L_x(i\hbar L_y) - i\hbar L_y L_x + i\hbar L_x L_y + i\hbar L_y L_x$$
$$= i\hbar(-L_x L_y - L_y L_x + L_x L_y + L_y L_x) = 0$$

(en la última línea, los cuatro términos $L_x L_y$, $L_y L_x$, $L_x L_y$, $L_y L_x$ aparecen tachados en rojo)

$$\boxed{[L^2, L_z] = 0}$$

(el resultado final $[L^2, L_z] = 0$ está resaltado en amarillo)
--- 
### [rec07 · page-09]

Since $L^2$ + $L_z$ commute, they share eigenstates!

**Idea**: $|r_{\ell m_z}\rangle$ or, the quantum numbers associated with angular momentum
$L^2$ are $\ell(\ell+1)$ and
$L_z$ are $m$ from H atom

$$L^2 |n\ell m\rangle = i\hbar \ell(\ell+1) |n\ell m\rangle$$
$$L_z |n\ell m\rangle = i\hbar\, m\, |n\ell m\rangle$$

**Idea**: the eigenvalues of $L^2$ + $L_z$ are $\ell(\ell+1)$ and $m_z$, resp.
--- 
### [rec07 · page-10]

Similarly $[L^2, L_x] = 0 = [L^2, L_y] = [L^2, L_z]$

so all components of the angular momenta commute with the square magnitude of the angular momenta.

$$\Longleftrightarrow [L^2, \vec{L}] = 0$$

*So the magnitude and direction of the angular commute whereas the individual components do not.*
--- 
### [rec07 · page-11]

Since $L^2$ & $L_z$ commute, $\exists$ eigenstates of both

s.t. $$L^2 |\psi\rangle = \lambda |\psi\rangle$$

and $$L_z |\psi\rangle = \mu |\psi\rangle$$
--- 
### [rec07 · page-12]

# Ladder operators

Let $\hat{L}_{\pm}$ be the ladder operators of $L^2$ & $L_z$ $\quad$ ∴ to $\hat{a}_{\pm} = (\hat{p} \pm i x m \omega)$

Suppose $\hat{L}_{\pm} = L_x \pm i L_y$

Do $\hat{L}_{\pm}$ commute with $\hat{L}_z$?
--- 
### [rec07 · page-13]

$$[\hat{L}_{\pm}, \hat{L}_z] = [\hat{L}_x \pm i\hat{L}_y, \hat{L}_z]$$

$$= [\hat{L}_x, \hat{L}_z] \pm i[\hat{L}_y, \hat{L}_z]$$

$$= -i\hbar L_y \pm i(i\hbar L_x)$$

$$= \mp\hbar(L_x \pm i L_y) = \mp\hbar L_{\pm}$$

But $[\hat{L}_{\pm}, L^2] = [\hat{L}_x \pm i L_y, L^2]$

$$= [L_x, L^2] \pm i[L_y, L^2] = 0$$

[Figura: en la última línea, flechas rojas con "0" señalando los conmutadores $[L_x, L^2]$ y $[L_y, L^2]$, indicando que cada uno se anula (son cero)]
--- 
### [rec07 · page-14]

$$L_z L_\pm |\Psi\rangle = L_z (L_x \pm i L_y)|\Psi\rangle$$

but

$$L_z L_x = L_x L_z + i\hbar L_y$$
$$L_z L_y = L_y L_z - i\hbar L_x$$

$$= \left[ L_x L_z + i\hbar L_y \pm i(L_y L_z - i\hbar L_x) \right]|\Psi\rangle$$

[etiqueta en morado: $L_\pm$ debajo de $L_x L_z + i\hbar L_y$... corchete morado subrayando $L_x \pm i L_y$]

$$= (L_x \pm i L_y) L_z |\Psi\rangle + i\hbar (L_y \mp i L_x)|\Psi\rangle$$

$$= L_\pm (L_z |\Psi\rangle) \pm \hbar (L_x \pm i L_y)|\Psi\rangle$$

$$= L_\pm (L_z \pm \hbar)|\Psi\rangle \qquad (L_z|\Psi\rangle = \mu|\Psi\rangle)$$

$$= L_\pm (\mu \pm \hbar)|\Psi\rangle = L_z L_\pm |\Psi\rangle$$

show $L_z$ & $L_\pm$ DO NOT COMMUTE

$$\Rightarrow L_z L_\pm |\Psi\rangle = (\mu \pm \hbar) L_\pm |\Psi\rangle$$

[etiquetas en morado: $|\varphi\rangle$ debajo de $L_\pm|\Psi\rangle$ y debajo de $L_\pm|\Psi\rangle$ en el lado derecho]

$$\Rightarrow L_z |\varphi\rangle = (\mu \pm \hbar)|\varphi\rangle$$

so $|\varphi\rangle = L_\pm|\Psi\rangle$ are eigenstates of $L_z$ & $L_\pm$

but with different eigenvalues from $|\Psi\rangle$

$\Rightarrow$ our $|\varphi\rangle$ & $|\Psi\rangle$ share a common basis.
--- 
### [rec07 · page-15]

$$L_z L_\pm |\Psi\rangle = (\mu \pm \hbar) L_\pm |\Psi\rangle$$

where $L_z |\Psi\rangle = \mu |\Psi\rangle$

$\Rightarrow$ $L_\pm$ are raising/lowering operators which shift by $\pm\hbar$ the eigenvalues of $|\Psi\rangle$
--- 
### [rec07 · page-16]

[Figura: escala vertical de niveles separados por $\hbar$, desde $\mu_0$ (abajo) hasta $\mu_{max}$ (arriba)]

$\hbar$
$\hbar$
$\hbar$
$\hbar$
$\hbar$
$\hbar$

$\mu_{max}$

[Figura: escalera de operadores $L_+$ subiendo hacia el nivel superior]

$L_+$
$L_+$
$L_+$

$(\mu_0 + n\hbar)|\ell\, m\rangle$

$(\mu_{max})|\ell\, n\rangle \quad \mu_{max} = \mu_0 + n_{max}\hbar$

↖ top rung

Recall $\langle L_z \rangle$ is the $z$-component of the total angular momenta

$$\Rightarrow |\langle L_z \rangle| \leq |\langle L^2 \rangle|^{1/2}$$

or $\vec{L} \cdot \hat{k} \leq |\vec{L}|$