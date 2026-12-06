# Transcripción VLM — Lecture 36 (rec 08)
**Origen:** 20261109_190057_meeting_record.pdf · 14 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec08 · page-01]

Lecture 36: Angular Momentum

$$[\hat{L}_i, \hat{L}_{i+1}] = i\hbar L_{i+2}$$

$$\vec{L} = \vec{r} \times \vec{p} = \frac{\hbar}{i}\left( y\frac{\partial}{\partial z} - z\frac{\partial}{\partial y}, \; z\frac{\partial}{\partial x} - x\frac{\partial}{\partial z}, \; x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x} \right)$$

$$[L_z, x] = \frac{\hbar}{i}\left[ \left( x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x} \right) x - x\left( x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x} \right) \right]$$

$$= -\frac{\hbar}{i} y = i\hbar y$$

$$[L_z, y] = \frac{\hbar}{i}\left[ \left( x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x} \right) y - y\left( x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x} \right) \right]$$

$$= -i\hbar x$$

$$[L_z, z] = \frac{\hbar}{i}\left[ x\frac{\partial z}{\partial y} - y\frac{\partial z}{\partial x} - z\left( x\frac{\partial 1}{\partial y} - y\frac{\partial 1}{\partial x} \right) \right]$$

$$= 0$$

$\Rightarrow$ $L_z$ & $z$ commute, as do $L_x$ & $x$, $L_y$ & $y$

[Nota: en los corchetes azul/rojo de las derivadas hay flechas rotuladas "0" y "1" en rojo, indicando qué términos se anulan (derivadas de constantes = 0) y cuáles sobreviven (derivadas que dan 1), con tachaduras rojas sobre los términos que se cancelan]
--- 
### [rec08 · page-02]

$$[L_z, P_x] = \frac{\hbar}{i}\left[\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)\frac{\hbar\partial}{i\partial x} - \frac{\hbar^2\partial}{i^2\partial x}\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)\right]$$

[Etiquetas en morado: el primer paréntesis se anota $L_z$; sobre $\frac{\hbar\partial}{i\partial x}$ se anota $P_x$, con una flecha roja y un $0$ marcando el término que se anula]

$$= \hbar^2\left[\frac{\partial}{\partial y} + x\frac{\partial^2}{\partial x \partial y} - y\frac{\partial^2}{\partial x^2}\right]$$

[Una flecha roja y un $0$ marcan el término $x\frac{\partial^2}{\partial x \partial y}$; otra flecha roja y un $0$ marcan el término $-y\frac{\partial^2}{\partial x^2}$]

$$= i\hbar\, D_y$$

$$[L_z, P_y] = -\hbar^2\left[\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)\frac{\partial}{\partial y} - \frac{\partial}{\partial y}\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)\right]$$

[En morado, entre paréntesis: $\left(P_y = \frac{\hbar}{i}\frac{\partial}{\partial y}\right)$; una flecha roja y un $0$ marcan el término $\frac{\partial}{\partial y}$ del primer paréntesis]

$$= -\hbar^2\frac{\partial}{\partial x} = -i\hbar\left(\frac{\hbar}{i}\frac{\partial}{\partial x}\right) = -i\hbar P_x$$

[En morado se subraya/llaves el término $\frac{\hbar}{i}\frac{\partial}{\partial x}$ con la etiqueta $P_x$ debajo]

$$[L_z, P_z] = -\hbar^2\left[\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)\frac{\partial}{\partial z} - \frac{\partial}{\partial z}\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)\right]$$

[Una flecha roja y un $0$ sobre el término $\frac{\partial}{\partial z}$ del primer paréntesis; otra flecha roja y un $0$ sobre el término $\frac{\partial}{\partial z}$ del segundo; arriba, la etiqueta $P_z$ con un $0$]

$$= 0$$

*(en rojo, tachado "z + P_z")* So $L_z$ commutes w/ z + $P_z$

$$\Rightarrow$$ we can have simultaneous eigenfunctions of $z \,\&\, L_z$ or $P_z \,\&\, L_z$.
--- 
### [rec08 · page-03]

Show—

$$[L_z, L_x] = i\hbar L_y$$

$$L_x = yP_z - zP_y$$

$$[L_z, L_x] = [L_z, yP_z - zP_y]$$

$$= [L_z, yP_z] - [L_z, zP_y]$$

$$= [L_z, y]P_z - z[L_z, P_y] \quad \text{since}$$

$$[L_z, P_z] = [L_z, z] = 0$$

(con llaves moradas debajo: $[L_z, y]$ anotado como $-i\hbar x$, y $[L_z, P_y]$ anotado como $-i\hbar P_x$)

$$= -i\hbar x P_z + i\hbar z P_x$$

$$= i\hbar \left( zP_x - xP_z \right) = \boxed{i\hbar L_y}$$

(con llave roja y morada debajo de $(zP_x - xP_z)$: $(\vec{r} \times \vec{p}) \cdot \hat{j}$, anotado como $L_y$)
--- 
### [rec08 · page-04]

$$[L_z, r^2] = [L_z, x^2 + y^2 + z^2]$$

$$= [L_z, x^2] + [L_z, y^2] + [L_z, z^2]$$

$$= (L_z x^2 - x^2 L_z) + (L_z y^2 - y^2 L_z) + (L_z z^2 - z^2 L_z)$$

$$= (L_z x - x L_z)x - x(x L_z - L_z x) + (L_z y - y L_z)y - y(y L_z - L_z y)$$

Anotaciones (en color) bajo los corchetes:

$$[L_z, x] = i\hbar y$$

$$[x, L_z] = -i\hbar y$$

$$[L_z, y] = -i\hbar x$$

$$[y, L_z] = i\hbar x$$

(Ambos términos con $z$ aparecen tachados con flechas indicando $\to 0$.)

$$+\ (L_z z - z L_z)z - z(z L_z - L_z z)$$

$$[L_z, z] = 0 \qquad [z, L_z] = 0$$

$$= i\hbar yx - x(-i\hbar y) - i\hbar xy - y(i\hbar x)$$

$$= i\hbar(yx + xy - xy - yx) = 0$$

(los términos $yx$, $xy$, $xy$, $yx$ aparecen tachados en rojo)

$$\boxed{[L_z, r^2] = 0}$$

so we may have eigenfunctions of $r^2$ & $L_z$ i.e. $m$, simultaneously
--- 
### [rec08 · page-05]

$[L_z, p^2] = [L_z, p_x^2] + [L_z, p_y^2] + [L_z, p_z^2]$

(en rojo, arriba: $[L_z, p_z^2] = 0$, y el término $[L_z, p_z^2]$ está tachado)

$$= L_z p_x^2 - p_x^2 L_z + L_z p_y^2 - p_y^2 L_z$$

$$= (L_z p_x - p_x L_z)p_x + p_x(L_z p_x - p_x L_z) + (L_z p_y - p_y L_z)p_y + p_y(L_z p_y - p_y L_z)$$

(en rojo, debajo de cada paréntesis: $[L_z, p_x]$, $[L_z, p_x]$, $[L_z, p_y]$, $[L_z, p_y]$; encima de los corchetes de la línea siguiente, en rojo: $p^{x} p_y$, $p_y$, $-p_x$, $p_x$)

$$= [L_z, p_x]p_x + p_x[L_z, p_x] + [L_z, p_y]p_y + p_y[L_z, p_y]$$

$$= i\hbar [-p_y p_x + p_x p_y - p_x p_y - p_y p_x] \cdot 0 = 0$$

(en azul): so $[L_z, p^2] = 0$, we have simultaneous eigenfunctions of $L_z$ ($m$) and $p^2$.
--- 
### [rec08 · page-06]

Show $\mathcal{H} = \frac{p^2}{2m} + V(r)$

commutes with $L_x, L_y, \,\&\, L_z$

$$[L_z, H] = \left[ L_z, \frac{p^2}{2m} + V(r) \right]$$

$$= [L_z, p^2]\, 0 + [L_z, V(r)]$$

$= [L_z, V(r)]$, but since $[L_z, r^2]$

$\therefore\ [L_x, V(r)] = [L_y, V(r)] = 0$

$$L_z = x p_y - y p_x$$

$$\vec{L} = \vec{r} \times \vec{p}$$

$\Rightarrow$ [Recuadro resaltado en amarillo, texto en rojo/naranja:] $H, L^2, L_z$ all commute and share eigenfunctions

$V(r^2)$ i.e. $V(r^2)$

since $V(r), V(r^2)$

since $[L_z, r^2] = 0$

$\Rightarrow [L_z, V(r^2)] = 0$

$\Rightarrow [L_z, V(r)] = 0$

$\Rightarrow [L_z, H] = 0$

when $H = \frac{p^2}{2m} + V(r)$
--- 
### [rec08 · page-07]

# Eigenfunctions of $\vec{L}$

Rewrite $\vec{L}$ in spherical coordinates

$$\vec{L} = \vec{r} \times \vec{p} = \vec{r} \times \left( \frac{\hbar}{i} \vec{\nabla} \right)$$

$$= \frac{\hbar}{i} \left( \vec{r} \times \vec{\nabla} \right)$$
--- 
### [rec08 · page-08]

In spherical coords

$$\vec{r} = r\,\hat{e}_r$$

$$\vec{\nabla} = \hat{e}_r\frac{\partial}{\partial r} + \hat{e}_\theta\frac{\partial}{r\sin\varphi\,\partial\theta} + \hat{e}_\varphi\frac{\partial}{r\,\partial\varphi}$$

$$\vec{L} = \frac{\hbar}{i}\,r\,\hat{e}_r \times \left[\hat{e}_r\frac{\partial}{\partial r} + \hat{e}_\theta\frac{\partial}{r\sin\varphi\,\partial\theta} + \hat{e}_\varphi\frac{\partial}{r\,\partial\varphi}\right]$$

$$= \frac{\hbar}{i}\left(r\,\hat{e}_r \times \hat{e}_r\frac{\partial}{\partial r} + \frac{r}{r\sin\varphi}\,\hat{e}_r \times \hat{e}_\theta\frac{\partial}{\partial\theta} + \frac{r}{r}\,\hat{e}_r \times \hat{e}_\varphi\frac{\partial}{\partial\varphi}\right)$$

[Anotaciones en rojo sobre la ecuación anterior: tachado sobre el primer término cruzado con una "0" (el término $\hat{e}_r\times\hat{e}_r$ se anula); sobre $\hat{e}_r\times\hat{e}_\theta$ está escrito $\hat{e}_\varphi$; sobre $\hat{e}_r\times\hat{e}_\varphi$ está escrito $-\hat{e}_\theta$; tachado de la $r$ en el tercer término]

$$\vec{L} = \frac{\hbar}{i}\left(\frac{\hat{e}_\varphi}{\sin\varphi}\frac{\partial}{\partial\theta} - \hat{e}_\theta\frac{\partial}{\partial\varphi}\right)$$
--- 
### [rec08 · page-09]

$$\vec{L} = \frac{\hbar}{i}\left( \frac{\hat{e}_\varphi}{\sin\varphi}\frac{\partial}{\partial\theta} - \hat{e}_\theta \frac{\partial}{\partial\varphi} \right)$$

$$\vec{L} = i\hbar\left( \hat{e}_\theta \frac{\partial}{\partial\varphi} - \frac{\hat{e}_\varphi}{\sin\varphi}\frac{\partial}{\partial\theta} \right)$$

Recall: $\hat{e}_\theta = (-\sin\theta,\ \cos\theta,\ 0) = \frac{\partial\hat{e}_r}{\partial\theta}\cdot\frac{1}{\sin\varphi}$

$\hat{e}_\varphi = (\cos\theta\cos\varphi,\ \sin\theta\cos\varphi,\ \sin\varphi) = \frac{\partial\hat{e}_r}{\partial\varphi}$

$$\vec{L} = i\hbar\left( -\sin\theta\frac{\partial}{\partial\varphi} - \cos\theta\cos\varphi\frac{\partial}{\partial\theta}\cdot\frac{1}{\sin\varphi},\ \cos\theta\frac{\partial}{\partial\varphi} - \sin\theta\cos\varphi\frac{1}{\sin\varphi}\frac{\partial}{\partial\theta},\ -\frac{\partial}{\partial\theta} \right)$$

$$L_x = -i\hbar\left( \sin\theta\frac{\partial}{\partial\varphi} + \cos\theta\cot\varphi\frac{\partial}{\partial\theta} \right)$$

$$L_y = i\hbar\left( \cos\theta\frac{\partial}{\partial\varphi} - \sin\theta\cot\varphi\frac{\partial}{\partial\theta} \right)$$

$$L_z = -i\hbar\frac{\partial}{\partial\theta} = \frac{\hbar}{i}\frac{\partial}{\partial\theta}$$
--- 
### [rec08 · page-10]

$$L_\pm = L_x \pm i L_y$$

$$= \frac{\hbar}{i}\left( \sin\theta \frac{\partial}{\partial\varphi} + \cos\theta\cot\varphi \frac{\partial}{\partial\varphi} \mp i \cos\theta \frac{\partial}{\partial\varphi} \pm i\sin\theta\cot\varphi \frac{\partial}{\partial\theta} \right)$$

$$= \frac{\hbar}{i}\left( (\sin\theta \mp i\cos\theta)\frac{\partial}{\partial\varphi} + (\cos\theta \pm i\sin\theta)\cot\varphi \frac{\partial}{\partial\theta} \right)$$

[Anotación en rojo con llaves bajo los paréntesis: bajo $(\sin\theta \mp i\cos\theta)$ está escrito $\mp i e^{\pm i\theta}$; bajo $(\cos\theta \pm i\sin\theta)$ está escrito $e^{\pm i\theta}$]

$$= \frac{\hbar e^{\pm i\theta}}{i}\left( \cot\varphi \frac{\partial}{\partial\theta} \mp i \frac{\partial}{\partial\varphi} \right)$$

$$L_\pm = \mp \hbar e^{\pm i\theta}\left( \frac{\partial}{\partial\varphi} \pm i\cot\varphi \frac{\partial}{\partial\theta} \right)$$
--- 
### [rec08 · page-11]

Let $|m\rangle$ be an eigenfunction of $L_z$ so that

$$L_z |m\rangle = \hbar m |m\rangle$$

$$L_z = \frac{\hbar}{i}\frac{\partial}{\partial\theta} \Rightarrow |m\rangle = e^{im\theta} f(\varphi)$$

so that

$$L_z \left(e^{im\theta} f(\varphi)\right) = \frac{\hbar}{i}\frac{\partial\left(e^{im\theta}\right)}{\partial\theta} f(\varphi)$$

$$= \frac{\hbar (im)}{i} e^{im\theta} f(\varphi)$$

$$= \hbar m |m\rangle$$
--- 
### [rec08 · page-12]

$$L^2 |\ell\ell\rangle = L_- L_+ |\ell\ell\rangle + L_z^2 |\ell\ell\rangle + \hbar L_z |\ell\ell\rangle$$

[Figura: sobre el término $L_- L_+ |\ell\ell\rangle$ hay una flecha roja que lo cruza con la etiqueta "D" (tachado); debajo, anotación en rojo con flecha: "max momentum in z 'top rung'"]

$$= \hbar^2 \ell^2 |\ell\ell\rangle + \hbar^2 \ell |\ell\ell\rangle$$

$$= \hbar^2 \ell(\ell+1) |\ell\ell\rangle$$

d.e. $L^2 |\ell m\rangle = \hbar^2 \ell(\ell+1) |\ell m\rangle$

[Figura: llave roja bajo $\hbar^2 \ell(\ell+1)$ con la anotación "eigenvalue of $L^2$"]
--- 
### [rec08 · page-13]

$$L^2|\ell m\rangle = \hbar^2 \ell(\ell+1)|\ell m\rangle$$

$$= \left( L_+ L_- + L_z^2 - \hbar L_z \right)|\ell m\rangle$$

$$= \left( -\hbar^2 \left( \frac{\partial}{\partial\varphi} + i\cot\varphi \frac{\partial}{\partial\theta} \right)\frac{\partial}{\partial\varphi} - i\cot\varphi\frac{\partial}{\partial\theta} \right) - \hbar^2 \frac{\partial^2}{\partial\theta^2} - \hbar^2 \frac{\partial}{\partial\theta} \Bigg) |\ell m\rangle$$

$$= -\hbar^2 \left( \frac{\partial^2}{\partial\varphi^2} + \cot^2\varphi \frac{\partial^2}{\partial\theta^2} + \frac{\partial^2}{\partial\theta^2} + \frac{\partial}{\partial\theta} - i\left( \frac{\partial}{\partial\varphi}\cot\varphi \frac{\partial}{\partial\theta} \right) \right) |\ell m\rangle$$

[Anotación en rojo con flecha señalando el término $\frac{\partial}{\partial\varphi}\cot\varphi$: $\rightarrow \csc^2\varphi$]

$$= -\hbar^2 \left( \frac{\partial^2}{\partial\varphi^2} + \left(\cot^2\varphi + 1\right)\frac{\partial^2}{\partial\theta^2} + \left(1 + i\csc^2\varphi\right)\frac{\partial}{\partial\theta} \right) |\ell m\rangle$$

$$Y_\ell^m(\theta, \varphi)$$
--- 
### [rec08 · page-14]

**Idea:** For radial potentials $V(r)$
the eigenfunctions are $R_{nlm}(r)Y_l^m(\theta,\varphi)$
where $Y_{lm}(\theta,\varphi) = N\, P_l^m(\cos\theta)\, e^{\pm i m\varphi}$
are the spherical harmonics.

Since $[\,L^2,\frac{p^2}{2m}+V(r)\,] = 0 = [\,L_z,\frac{p^2}{2m}+V(r)\,]$

i.e. $\mathcal{H}$, $L^2$ & $L_z$ commute

the eigenfunctions $R_{nlm}(r), Y_l^m(\theta,\varphi)$

of $\mathcal{H}(r)$ are also eigenfunctions

of $L^2$ & $L_z$. $\quad |nlm\rangle = R_{nlm}(r)\, Y_l^m(\theta,\varphi)$