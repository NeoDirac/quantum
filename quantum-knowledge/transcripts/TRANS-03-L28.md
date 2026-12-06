# Transcripción VLM — Lecture 28 (rec 03)
**Origen:** 20261015_150012_meeting_record.pdf · 9 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec03 · page-1]

# Lecture 28: Quantum Mechanics in 3D

Consider a hamiltonian in 3D with a potential $V(r)$, i.e. a radial potential or angular symmetry. E.g. $\hat{H}(\vec{r}) = \frac{\hbar^2}{2m}\vec{\nabla}_r^2 - \frac{e^2}{4\pi\varepsilon_0 r}$ [etiquetado: "Bohr"] or radially symmetric.

$$\hat{H} = -\frac{\hbar^2}{2m}\nabla^2_{r\theta\varphi} + V(r) \quad \text{in spherical coordinates}$$

(TISE)

$$-\frac{\hbar^2}{2m}\nabla^2_{r\theta\varphi}\Psi(r,\theta,\varphi) + V(r)\Psi(r,\theta,\varphi) = E\,\Psi(r,\theta,\varphi)$$

*(texto en morado)* Since the potential is radially symmetric, $V(r)$, we may employ the separability ansatz to $\Psi$ for $\{\vec{r}\} \ni \{r,\theta,\varphi\}$

Assume $\exists\ R(r)\ \&\ Y(\theta,\varphi)$ s.t. $\Psi(r,\theta,\varphi) = R(r)Y(\theta,\varphi)$

$$-\frac{\hbar^2}{2m}\nabla^2_{r\theta\varphi} R(r)Y(\theta,\varphi) = \left(E - V(r)\right)R(r)Y(\theta,\varphi)$$

*(texto en rojo)* Recall: $\nabla^2_{r\theta\varphi} \equiv \frac{\partial^2}{\partial r^2} + \frac{2}{r}\frac{\partial}{\partial r} + \frac{1}{r^2\sin^2\varphi}\frac{\partial^2}{\partial\theta^2} + \frac{1}{r^2}\frac{\partial^2}{\partial\varphi^2} + \frac{\cot\varphi}{r^2}\frac{\partial}{\partial\varphi}$

and $\times\ r^2 + \frac{-2m}{\hbar^2} + \div R(r)Y(\theta,\varphi)$

*(con corchete rojo anotando sobre el lado derecho: "only depends on r" y "constant eigenvalue" con una flecha hacia abajo)*

$$\frac{r^2 R''(r)}{R(r)} + \frac{2r\,R'(r)}{R(r)} + \frac{1}{\sin^2\varphi}\frac{\partial^2 Y}{\partial\theta^2} + \frac{\partial^2 Y}{\partial\varphi^2} + \frac{\cot\varphi\,\partial Y}{\partial\varphi} = \frac{-2m\,r^2\left(E - V(r)\right)}{\hbar^2}$$

$$r^2\frac{R'(r)}{R(r)} + 2r\frac{R'(r)}{R(r)} + \frac{2m r^2}{\hbar^2}\left(E - V(r)\right) = -\left(\frac{1}{\sin^2\varphi}\frac{\partial^2 Y}{\partial\theta^2} + \frac{\partial^2 Y}{\partial\varphi^2} + \cot\varphi\frac{\partial Y}{\partial\varphi}\right) = \lambda_r$$
--- 
### [rec03 · page-2]

(ODE r)

$$r^2 R''(r) + 2r R'(r) + \frac{2mr^2}{\hbar^2}\left(E - V(r)\right)R(r) = \lambda_r R(r)$$

(PDE θφ):

$$-\frac{\partial^2 Y}{\partial \theta^2} = \sin^2\varphi \left( \frac{\partial^2 Y}{\partial \varphi^2} + \cot\varphi \frac{\partial Y}{\partial \varphi} + \lambda_r \right)$$
--- 
### [rec03 · page-3]

Separability Ansatz: $Y(\theta,\varphi) = \Theta(\theta)\,\Phi(\varphi)$

$$-\frac{\Theta''(\theta)}{\Theta(\theta)} = \sin^2\varphi\left(\frac{\Phi''(\varphi)}{\Phi(\varphi)} + \cot\varphi\,\frac{\Phi'(\varphi)}{\Phi(\varphi)} + 2\right) = \lambda_0$$

[Figura: llaves en rojo bajo cada lado de la ecuación: bajo $-\Theta''(\theta)/\Theta(\theta)$ dice "only depends on θ", bajo el paréntesis con $\Phi$ dice "only depends on φ"]

$(\text{ODE}\,\theta)$: $\quad \Theta''(\theta) = -\lambda_0\,\Theta(\theta)$

$\text{sol'n}$: $\quad \Theta(\theta) = A\,e^{i\sqrt{\lambda_0}\,\theta} + B\,e^{-i\sqrt{\lambda_0}\,\theta}$

$(\text{BC}\,\theta)$: $\quad \Theta(\theta + 2\pi n) = \Theta(\theta)$

$$\Theta(-\pi) = \Theta(+\pi)$$

$$\Theta(-\pi) = A e^{-i\sqrt{\lambda_0}\pi} + B e^{i\sqrt{\lambda_0}\pi} = \Theta(\pi) = A e^{i\sqrt{\lambda_0}\pi} + B e^{-i\sqrt{\lambda_0}\pi}$$

$$A + B\,e^{2\pi i\sqrt{\lambda_0}} = A\,e^{2\pi i\sqrt{\lambda_0}} + B$$

$$(A - B) = (A - B)\,e^{2\pi i\sqrt{\lambda_0}}$$

[Figura: círculo unitario en el plano complejo, eje vertical etiquetado $Im$ y eje horizontal etiquetado $Re$; se marca el punto $e^{i\theta}$ sobre el círculo con el ángulo $\theta$ desde el origen; los puntos $1$ en el eje real positivo, $i$ arriba, $-i$ abajo y $-1$ a la izquierda; representa $e^{i\theta}=1$ cuando $\theta = 2\pi n$]

$$\Rightarrow\quad e^{2\pi i\sqrt{\lambda_0}} = 1 \quad\Rightarrow\quad 2\pi\sqrt{\lambda_0} = 2\pi m$$

$$\Rightarrow\quad \lambda_0 = m^2,\quad m \in \mathbb{Z}$$

$$e^{i\theta} = 1 \text{ where } \theta = 2\pi n,\; n \in \mathbb{Z}$$

$$\Theta(\varphi) = A\,e^{im\theta} + B\,e^{-im\theta} \qquad (m \in \mathbb{Z}^+)$$

$$= A\,e^{im\varphi},\quad m \in \mathbb{Z}$$
--- 
### [rec03 · page-4]

$$\Theta(\theta) = A e^{im\theta} \quad \text{w.l.o.g. let } A = 1$$
$$\Theta(\theta) = e^{im\theta}$$

(ODE $\varphi$): $\quad \Phi''(\varphi) + \frac{\cos\varphi}{\sin\varphi}\,\Phi'(\varphi) + \left(\lambda_r - \frac{m^2}{\sin^2\varphi}\right)\Phi(\varphi) = 0$

Note: $\sin^2\varphi = 1 - \cos^2\varphi$

Let $x = \cos\varphi$, $\quad \Phi'(\varphi) = \frac{d\Phi}{dx}\frac{dx}{d\varphi}$ by chain rule

$$\Phi'(\varphi) = \Phi'(x)(-\sin\varphi)$$

$$\cot\varphi\,\Phi'(\varphi) = -x\,\Phi'(x)$$

$$\frac{d}{d\varphi}\left(\Phi'(x)(-\sin\varphi)\right) = \Phi''(x)\sin^2\varphi + \Phi'(x)(-\cos\varphi)$$

$$\Phi''(\varphi) = (1-x^2)\Phi''(x) - x\,\Phi'(x)$$

$$\boxed{(1-x^2)\Phi''(x) - 2x\,\Phi'(x) + \left(\lambda_r - \frac{m^2}{1-x^2}\right)\Phi(x) = 0}$$

Legendre's Associated ODE

where $\lambda_r = \ell(\ell+1)$

sol'ns: $P_\ell^m(\cos\varphi)$
--- 
### [rec03 · page-5]

# Spherical Harmonics

$$Y_\ell^m(\theta,\varphi) = N e^{im\theta} P_\ell^m(\cos\varphi)$$

$$|m| \leq \ell$$

$$\nabla^2_{r\circ\theta} \, Y_\ell^m(\theta,\varphi) = \underbrace{\ell(\ell+1)}_{\lambda_r} Y_\ell^m(\theta,\varphi)$$

$$P_\ell^m(x) = \frac{(1-x^2)^{\frac{|m|}{2}}}{2^\ell \, \ell!} \frac{d^{|m|+\ell}}{dx^{|m|+\ell}} \left( x^2 - 1 \right)^\ell$$

Note, for $|m| > \ell$ \quad $P_\ell^m \equiv 0$

$$\Rightarrow \quad m \in \{-\ell, -\ell+1, \ldots, 0, \ldots, \ell-1, \ell\}, \quad \ell \in \mathbb{Z}^+$$
--- 
### [rec03 · page-6]

$$\Psi_{nl}^{m}(r,\theta,\varphi) = R_{nl}(r)\, Y_l^m(\theta,\varphi)$$

whenever $\quad V(r)$

$$Y_l^m(\theta,\varphi) = \epsilon \sqrt{\frac{(2\ell+1)}{4\pi}\frac{(\ell-|m|)!}{(\ell+|m|)!}}\; e^{im\theta} P_\ell^m(\cos\varphi)$$

where $\epsilon = \begin{cases} (-1)^m, & m \geq 0 \\ 1, & m < 0 \end{cases}$

and $\displaystyle\int_{-\pi}^{\pi}\int_{0}^{\pi} Y_\ell^{m*}(\theta,\varphi)\, Y_{\ell'}^{m'}(\theta,\varphi)\, \sin\varphi\, d\varphi\, d\theta = \delta_{\ell\ell'}\,\delta_{mm'}$

Checking $\displaystyle\int_{-\pi}^{\pi}\int_{0}^{\pi} \langle Y_\ell^m \mid Y_{\ell'}^{m'}\rangle = \delta_{\ell\ell'}\,\delta_{mm'}$

$$\int_{-\pi}^{\pi} \underbrace{e^{i(m-m')\theta}\, d\theta}_{\cos(m)=1}\; P_\ell^m(\cos\varphi) P_{\ell'}^{m'}(\cos\varphi)\, \sin\varphi\, d\varphi$$

$$= |N|^2 2\pi \int_0^{\pi} P_\ell^m(\cos\varphi) P_{\ell'}^{m}(\cos\varphi) \underbrace{\sin\varphi\, d\varphi}_{=\; d(\cos\varphi)}\; \delta_{mm'} \qquad \text{Schaum's}$$

$\quad 0 \quad \cos(\omega) = 1$ $\qquad\qquad\qquad\qquad\qquad\qquad\quad$ $\checkmark$ Handbook

$$= 2\pi |N|^2 \int_{-1}^{+1} P_\ell^m(x) P_{\ell'}^{m}(x)\, dx = |N|^2 \frac{4\pi}{2\ell+1}\frac{(\ell+|m|)!}{(\ell-|m|)!}\,\delta_{\ell\ell'}\,\delta_{mm'}$$

$$= \delta_{\ell\ell'}\,\delta_{mm'}$$

$$\Rightarrow N = \sqrt{\frac{2\ell+1}{4\pi}\frac{(\ell-|m|)!}{(\ell+|m|)!}}$$
--- 
### [rec03 · page-7]

$$
(ODE_r):\quad r^2 R''(r) + 2r R'(r) + \frac{2mr^2}{\hbar^2}\big(E - V(r)\big) R(r) = \ell(\ell+1) R(r)
$$

$$
r^2 R''(r) + 2r R'(r) = \left( \ell(\ell+1) - \frac{2mr^2}{\hbar^2}\big(E - V(r)\big) \right) R(r)
$$

[Figura: llave roja bajo el término $r^2 R''(r) + 2r R'(r)$, indicándolo como el bloque a reescribir]

$$
\frac{d}{dr}\left( r^2 R'(r) \right)
$$

$$
\frac{d^2}{dr^2}\big( r R(r) \big) = \frac{d}{dr}\Big( R(r) + r R'(r) \Big) = R'(r) + R'(r) + r R''(r)
$$

$$
= 2R'(r) + r R''(r)
$$

$$
r\left( \frac{d^2}{dr^2}\big( r R(r) \big) \right) = \left( \frac{\ell(\ell+1)}{r} - \frac{2mr}{\hbar^2}\big(E - V(r)\big) \right) r R(r)
$$

$$
\frac{d^2 (r R(r))}{dr^2} = \left( \frac{\ell(\ell+1)}{r^2} - \frac{2m}{\hbar^2}\big(E - V(r)\big) \right) r R(r)
$$

(en morado) Let $u(r) = r R(r)$

$$
u''(r) = \left( \frac{\ell(\ell+1)}{r^2} - \frac{2m}{\hbar^2}\big(E - V(r)\big) \right) u(r)
$$

$$
-\frac{\hbar^2}{2m} u''(r) + \left( V(r) + \frac{\hbar^2}{2m}\frac{\ell(\ell+1)}{r^2} \right) u(r) = E\, u(r)
$$

(en rojo) where $\displaystyle\int_0^\infty |R(r)|^2 r^2\, dr = 1 = \int_0^\infty |u(r)|^2\, dr$
--- 
### [rec03 · page-8]

Hydrogen Atom: $V(r) = -\frac{e^2}{4\pi\epsilon_0 r}$

$$-\frac{\hbar^2}{2m}u''(r) + \left(\frac{\hbar^2 \ell(\ell+1)}{2m\, r^2} - \frac{e^2}{4\pi\epsilon_0 r}\right)u(r) = E\, u(r)$$

$$u''(r) + \left(\frac{2me^2}{\hbar^2\, 4\pi\epsilon_0\, r} - \frac{\ell(\ell+1)}{r^2}\right)u(r) = -\frac{2mE}{\hbar^2}u(r)$$

(con anotación en rojo: $\kappa^2 \geq 0$ bajo $-\frac{2mE}{\hbar^2}$)

$$u''(r) - \left(\frac{\kappa^2}{E}\frac{e^2}{4\pi\epsilon_0 r} + \frac{\ell(\ell+1)}{r^2}\right)u(r) = \kappa^2 u(r)$$

Note $[\kappa] = \frac{1}{L} \Rightarrow \rho = \kappa r$ is dimensionless, $\frac{d\rho}{dr} = \kappa$

$$\frac{u''(r)}{\kappa^2} - \left(\frac{-me^2}{2\pi\hbar^2\epsilon_0\, r\kappa^2} + \frac{\ell(\ell+1)}{\kappa^2 r^2}\right)u(r) = u(r)$$

$$\frac{u''(\rho)\,\cancel{\kappa^2}}{\cancel{\kappa^2}} = \left[\frac{-me^2}{2\pi\hbar^2\epsilon_0\, \kappa\rho} + \frac{\ell(\ell+1)}{\rho^2} + 1\right]u(r)$$

(con llave en rojo bajo $\frac{-me^2}{2\pi\hbar^2\epsilon_0\,\kappa}$ etiquetada $\rho_0$)

$$u''(\rho) = \left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right]u(\rho)$$
--- 
### [rec03 · page-9]

Bound State Sol'ns: $E \leq 0$

let. $\chi = \sqrt{\frac{2m|E|}{\hbar^2}}$

$$u''(\rho) = \left[ 1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2} \right] u(\rho)$$

Suppose $\rho \gg \rho_0$

$\Rightarrow u''(\rho) \approx u(\rho)$

$\Rightarrow u(\rho) \approx A e^{\rho} + B e^{-\rho}$

(en morado, debajo): $\xrightarrow[\rho \gg \rho_0]{\to \infty} \Rightarrow A = 0$

$$u(\rho) = B e^{-\rho}$$