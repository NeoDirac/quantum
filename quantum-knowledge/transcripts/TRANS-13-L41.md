# Transcripción VLM — Lecture 41 (rec 04)
**Origen:** 20261119_150043_meeting_record.pdf · 12 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX
**Nota: el encabezado manuscrito se transcribió "Lecture 4 |" — es "Lecture 41" (continuidad L40→L41→L42 confirmada por contenido y fechas).**

--- 
### [rec04 · page-01]

# Lecture 4 |: Identical Particles

Suppose we have a system of two particles, with masses $m_1 = m_2 = m$ @ $\vec{r}_1$ & $\vec{r}_2$

$\Psi(\vec{r}_1, \vec{r}_2, t)$ is their 2-particle wavefunction

(TDSE)

$$i\hbar \frac{\partial \Psi}{\partial t} = \hat{\mathcal{H}}(\vec{r}_1, \vec{r}_2, t)\, \Psi(\vec{r}_1, \vec{r}_2, t)$$

$$i\hbar \frac{\partial \Psi}{\partial t} = \hat{\mathcal{H}} \Psi$$

↑ hamiltonian

$$\hat{\mathcal{H}}(\vec{r}_1, \vec{r}_2, t) = -\frac{\hbar^2}{2m}\nabla_{\vec{r}_1}^2 - \frac{\hbar^2}{2m}\nabla_{\vec{r}_2}^2 + V(\vec{r}_1, \vec{r}_2, t)$$

[Figura: llaves debajo de la ecuación etiquetando cada término: el primer término "K.E. operator for the 1st particle" (con $T_{\vec{r}_1}$ debajo), el segundo término "K.E. operator for the 2nd particle" (con $T_{\vec{r}_2}$ debajo), y el tercer término "P.E. for both particles"]

$$\hat{\mathcal{H}}(\vec{r}_1, \ldots, \vec{r}_N, t) = -\frac{\hbar^2}{2m}\sum_{n=1}^{N} \nabla_{\vec{r}_n}^2 + V(\vec{r}_1, \ldots, \vec{r}_N, t)$$

[Figura: llaves debajo de la ecuación etiquetando: la suma con término cinético como $T$ (sombreado) y el potencial $V$ (sombreado)]
--- 
### [rec04 · page-02]

Probability of
finding the 2 particles
@ $\vec{r}_1$ and $\vec{r}_2$

$$= \rho(\vec{r}_1, \vec{r}_2, t)\, d^3\vec{r}_1\, d^3\vec{r}_2$$

[Figura: flecha en morado apuntando a $\rho(\vec{r}_1, \vec{r}_2, t)$ con la anotación "probability density"]

$$= |\Psi(\vec{r}_1, \vec{r}_2, t)|^2\, d^3\vec{r}_1\, d^3\vec{r}_2$$

$$\rho(\vec{r}_1, \ldots, \vec{r}_N, t) = |\Psi(\vec{r}_1, \vec{r}_2, \ldots, \vec{r}_N, t)|^2 \quad \text{for } N \text{ particles}$$

$$\langle \Psi | \Psi \rangle = \iint |\Psi|^2\, d^3\vec{r}_1\, d^3\vec{r}_2 = \iint_{\mathbb{R}^3} \rho(\vec{r}_1, \vec{r}_2, t)\, d^3\vec{r}_1\, d^3\vec{r}_2 = 1$$
--- 
### [rec04 · page-03]

For time independent potentials

$$\Psi(\vec{r}_1, \vec{r}_2, t) = \psi(\vec{r}_1, \vec{r}_2)\, e^{-iEt/\hbar}$$

- anotación en morado: "sol'n TISE" con flecha señalando $\psi(\vec{r}_1, \vec{r}_2)$
- anotación en morado: "total energy" con flecha señalando el exponente
- anotación a la derecha: "2 particles"

$$\Psi(\vec{r}_1, \ldots, \vec{r}_N, t) = \psi(\vec{r}_1, \ldots, \vec{r}_N)\, e^{-iEt/\hbar}$$

- anotación a la derecha: "N particles"

(TISE)

$$\left[-\frac{\hbar^2}{2m}\left(\nabla_{\vec{r}_1}^2 + \nabla_{\vec{r}_2}^2\right) + V(\vec{r}_1, \vec{r}_2)\right]\psi(\vec{r}_1, \vec{r}_2) = E\,\psi(\vec{r}_1, \vec{r}_2)$$

- anotación a la derecha: "2 particles"

$$-\frac{\hbar^2}{2m}\sum_{n=1}^{N}\nabla_{\vec{r}_n}^2\,\psi + V(\vec{r}_1, \ldots, \vec{r}_N)\,\psi = E\,\psi$$

- anotación a la derecha: "N particles"
--- 
### [rec04 · page-04]

# 2 Particles

Typically $V(\vec{r}_1, \vec{r}_2, t) = V(\vec{r}_1 - \vec{r}_2) = V(\vec{r})$

where $\vec{r} \equiv \vec{r}_1 - \vec{r}_2$

Express the problem in $\vec{r}_1 + \vec{r}_2$ in

$\vec{r} = \vec{r}_1 - \vec{r}_2$ and $\vec{R} \equiv \frac{m_1 \vec{r}_1 + m_2 \vec{r}_2}{m_1 + m_2}$

[Figura: diagrama vectorial con dos masas; $m_1$ en el origen de la izquierda, $m_2$ arriba a la derecha; el vector $\vec{r}_1$ va del origen a un punto intermedio, $\vec{r}_2$ va desde allí hasta $m_2$, y el vector $\vec{r} = \vec{r}_1 - \vec{r}_2$ (etiquetado $\vec{r} = \vec{r}_1 - \vec{r}_2$, $m_2$) apunta de $m_2$ hacia $m_1$; $\vec{R}$ se dibuja en rojo como vector desde el vértice inferior hacia el punto intermedio, representando la coordenada del centro de masa]

$\vec{r}$ is the difference in positions

$\vec{R}$ is the center of mass coordinate

$\mu = \frac{m_1 m_2}{m_1 + m_2}$ reduced mass

$\hat{V} = V(\vec{r}_1, \vec{r}_2, t) = V(\vec{r})$ hypothesis

$\hat{T} = -\frac{\hbar^2}{2}\left(\frac{\nabla_{\vec{r}_1}^2}{m_1} + \frac{\nabla_{\vec{r}_2}^2}{m_2}\right) = \hat{T}(\mu, \vec{r}, \vec{R})$
--- 
### [rec04 · page-05]

$$\vec{r}_1(m_1, m_2, \vec{r}, \vec{R}) = \,?$$

$$\vec{R} = \frac{m_1 \vec{r}_1 + m_2 \vec{r}_2}{m_1 + m_2}$$

$$\vec{r}_1 = \frac{m_1 + m_2}{m_1 + m_2} \vec{r}_1 = \frac{m_1 \vec{r}_1 + m_2 \vec{r}_2 + m_2 \vec{r}_1 - m_2 \vec{r}_2}{m_1 + m_2}$$

$$= \frac{m_1 \vec{r}_1 + m_2 \vec{r}_2}{m_1 + m_2} + \frac{m_2 (\vec{r}_1 - \vec{r}_2)}{m_1 + m_2}$$

(con llaves moradas indicando que el primer término es $\vec{R}$, el segundo es $\frac{\mu}{m_1}$, y $(\vec{r}_1 - \vec{r}_2)$ es $\vec{r}$)

$$\boxed{\begin{aligned}
\vec{r}_1 &= \vec{R} + \frac{\mu \vec{r}}{m_1} \\
\vec{r}_2 &= \vec{R} - \frac{\mu \vec{r}}{m_2}
\end{aligned}}$$

(recuadro amarillo resaltando las dos ecuaciones anteriores)
--- 
### [rec04 · page-06]

$$\nabla_{\vec{r}_1}^2 = \nabla_{\vec{R}+\frac{\mu\vec{r}}{m_1}}^2 =$$

$$\vec{r}_1 = (x_1, y_1, z_1) = (X, Y, Z) + \frac{\mu}{m_1}(x, y, z)$$

$$\vec{r}_2 = (x_2, y_2, z_2) = (X, Y, Z) - \frac{\mu}{m_2}(x, y, z)$$

$$\nabla_{\vec{r}_1}^2 = \frac{\partial^2}{\partial x_1^2} + \frac{\partial^2}{\partial y_1^2} + \frac{\partial^2}{\partial z_1^2}$$

$$x_1 = X + \frac{\mu}{m_1}x, \quad 1 = \frac{\partial X}{\partial x_1} + \frac{\mu}{m_1}\frac{\partial x}{\partial x_1}$$

$$\nabla_r = \frac{\mu}{m_2}\nabla_R - \nabla_r$$
--- 
### [rec04 · page-07]

Show $\vec{\nabla}_{\vec{r}_1} = \frac{\mu}{m_2}\vec{\nabla}_{\vec{R}} + \vec{\nabla}_{\vec{r}}$

$\vec{\nabla}_{\vec{r}_2} = \frac{\mu}{m_1}\vec{\nabla}_{\vec{R}} - \vec{\nabla}_{\vec{r}}$

$$x_1 = X + \frac{\mu}{m_1}x = \frac{m_1x_1 + m_2x_2}{m_1+m_2} + \frac{m_1m_2}{m_1(m_1+m_2)}(x_1 - x_2)$$

$$= \frac{m_1x_1 + m_2x_2 + m_2x_1 - m_2x_2}{m_1+m_2} = x_1$$

$$\frac{\partial}{\partial x_1} = \frac{\partial}{\partial X}\frac{\partial X}{\partial x_1} + \frac{\partial}{\partial x}\frac{\partial x}{\partial x_1}$$

$$\frac{\partial X}{\partial x_1} = \frac{m_1}{m_1+m_2} \;,\; \frac{\partial x}{\partial x_1} = 1$$

$$\frac{\partial}{\partial x} = \sum_{i=1}^{N} \frac{\partial}{\partial \xi_i}\frac{\partial \xi_i}{\partial x} \quad \text{where } x(\xi_1, \ldots, \xi_N)$$

$$\vec{\nabla}_{\vec{r}_1} = \vec{\nabla}_{\vec{R}}\left(\frac{\partial X}{\partial x_1}, \frac{\partial Y}{\partial y_1}, \frac{\partial Z}{\partial z_1}\right) + \vec{\nabla}_{\vec{r}}\left(\frac{\partial x}{\partial x_1}, \frac{\partial y}{\partial y_1}, \frac{\partial z}{\partial z_1}\right)$$

[Figura: flechas rojas indicando bajo el primer paréntesis el factor $\frac{m_1}{m_1+m_2}$ y bajo el segundo paréntesis el valor $1$]

$$\vec{\nabla}_{\vec{r}_1} = \left(\frac{m_1m_2}{m_1+m_2}\right)\frac{1}{m_2}\vec{\nabla}_{\vec{R}} + \vec{\nabla}_{\vec{r}} = \frac{\mu}{m_2}\vec{\nabla}_{\vec{R}} + \vec{\nabla}_{\vec{r}}$$

[Figura: llave morada indicando que $\frac{m_1m_2}{m_1+m_2} = \mu$]

$$\vec{\nabla}_{\vec{r}_2} = \frac{\mu}{m_1}\vec{\nabla}_{\vec{R}} - \vec{\nabla}_{\vec{r}} \qquad \left(\vec{r}_2 = \vec{R} - \vec{r}\right)$$
--- 
### [rec04 · page-08]

$$\nabla_{\vec{r}_1}^2 = \left( \frac{\mathcal{M}}{m_2} \vec{\nabla}_{\vec{R}} + \vec{\nabla}_{\vec{r}} \right) \cdot \left( \frac{\mathcal{M}}{m_2} \vec{\nabla}_{\vec{R}} + \vec{\nabla}_{\vec{r}} \right)$$

$$= \frac{\mathcal{M}^2}{m_2^2} \nabla_{\vec{R}}^2 + \nabla_{\vec{r}}^2 + \frac{\mathcal{M}}{m_2} \left( \vec{\nabla}_{\vec{R}} \cdot \vec{\nabla}_{\vec{r}} \right) + \frac{\mathcal{M}}{m_2} \left( \vec{\nabla}_{\vec{r}} \cdot \vec{\nabla}_{\vec{R}} \right)$$

$$\nabla_{\vec{r}_2}^2 = \left( \frac{\mathcal{M}}{m_1} \vec{\nabla}_{\vec{R}} - \vec{\nabla}_{\vec{r}} \right) \cdot \left( \frac{\mathcal{M}}{m_1} \vec{\nabla}_{\vec{R}} - \vec{\nabla}_{\vec{r}} \right)$$

$$= \frac{\mathcal{M}^2}{m_1^2} \nabla_{\vec{R}}^2 + \nabla_{\vec{r}}^2 - \frac{\mathcal{M}}{m_1} \left( \vec{\nabla}_{\vec{R}} \cdot \vec{\nabla}_{\vec{r}} + \vec{\nabla}_{\vec{r}} \cdot \vec{\nabla}_{\vec{R}} \right)$$

$$\frac{-\hbar^2}{2} \left( \frac{\nabla_{\vec{r}_1}^2}{m_1} + \frac{\nabla_{\vec{r}_2}^2}{m_2} \right) = -\frac{\hbar^2}{2} \left( \frac{\mathcal{M}^2}{m_1 m_2^2} + \frac{\mathcal{M}^2}{m_2 m_1^2} \right) \nabla_{\vec{R}}^2 - \frac{\hbar^2}{2} \left( \frac{1}{m_1} + \frac{1}{m_2} \right) \overset{1/\mathcal{M}}{\nabla_{\vec{r}}^2}$$

$$-\frac{\hbar^2}{2} \left( \frac{\mathcal{M}}{m_1 m_2} \right) \left( \vec{\nabla}_{\vec{R}} \cdot \vec{\nabla}_{\vec{r}} + \vec{\nabla}_{\vec{r}} \cdot \vec{\nabla}_{\vec{R}} - \vec{\nabla}_{\vec{R}} \cdot \vec{\nabla}_{\vec{r}} - \vec{\nabla}_{\vec{r}} \cdot \vec{\nabla}_{\vec{R}} \right)$$

*(nota: los cuatro términos cruzados de la expresión anterior aparecen tachados en el original, es decir, se cancelan)*

$$= -\frac{\hbar^2}{2} \left( \frac{m_1^2 m_2^2}{(m_1+m_2)^2} \right) \left( \frac{m_1 + m_2}{m_1^2 m_2^2} \right) \nabla_{\vec{R}}^2 - \frac{\hbar^2}{2\mathcal{M}} \nabla_{\vec{r}}^2$$

*(nota: los factores $\frac{m_1^2 m_2^2}{(m_1+m_2)^2}$ y $\frac{m_1+m_2}{m_1^2 m_2^2}$ aparecen tachados en rojo en el original, como simplificación intermedia)*

$$= -\frac{\hbar^2}{2 \underbrace{(m_1+m_2)}_{\text{total mass}}} \nabla_{\vec{R}}^2 - \frac{\hbar^2}{2 \underbrace{\mathcal{M}}_{\text{reduced mass}}} \nabla_{\vec{r}}^2$$

*(anotación en morado debajo, con llaves: bajo el primer término: "K.E. of center of mass"; bajo el segundo término: "K.E. internally")*
--- 
### [rec04 · page-09]

(TISE) for two particles

[Figura: ecuación central destacada/enmarcada con resaltador amarillo]

$$-\frac{\hbar^2}{2(m_1+m_2)}\nabla_{\vec{R}}^2\,\Psi - \frac{\hbar^2}{2\mu}\nabla_{\vec{r}}^2\,\Psi + V(\vec{r})\,\Psi = E\,\Psi$$

$$\Psi(\vec{R},\vec{r}) = \chi(\vec{R})\,\phi(\vec{r})$$

*Separability Ansatz* (subrayado en rojo)
--- 
### [rec04 · page-10]

$$-\frac{\hbar^2}{2}\left[\frac{\nabla_{\vec{R}}^2\chi(\vec{R})}{m_1+m_2}\phi(\vec{r})+\frac{\nabla_{\vec{r}}^2\phi(\vec{r})}{\mu}\chi(\vec{R})\right]+\chi(\vec{R})V(\vec{r})\phi(\vec{r})=E\,\chi(\vec{R})\phi(\vec{r})$$

$$-\frac{\hbar^2}{2(m_1+m_2)}\frac{\nabla_{\vec{R}}^2\chi(\vec{R})}{\chi(\vec{R})}-\frac{\hbar^2}{2\mu}\frac{\nabla_{\vec{r}}^2\phi(\vec{r})}{\phi(\vec{r})}+\frac{V(\vec{r})\phi(\vec{r})}{\phi(\vec{r})}=E=E_{\vec{R}}+E_{\vec{r}}$$

$$-\frac{\hbar^2}{2\mu}\frac{\nabla_{\vec{r}}^2\phi(\vec{r})}{\phi(\vec{r})}+\frac{V(\vec{r})\phi(\vec{r})}{\phi(\vec{r})}-E_{\vec{r}}=\frac{\hbar^2}{2(m_1+m_2)}\frac{\nabla_{\vec{R}}^2\chi(\vec{R})}{\chi(\vec{R})}+E_{\vec{R}}=\lambda$$

(con $\lambda$ = constant)

$$-\frac{\hbar^2}{2(m_1+m_2)}\nabla_{\vec{R}}^2\chi(\vec{R})=(E_{\vec{R}}-\lambda)\chi(\vec{R})$$

1 particle TISE for a particle of mass $m=m_1+m_2$ ... with no potential and energy $E_{\vec{R}}-\lambda$

$$\Rightarrow \chi(\vec{R})=e^{i\vec{k}\cdot\vec{r}} \quad \text{where } E_{\vec{R}}-\lambda=-k^2<0$$

$$\chi(\vec{R})=e^{-\vec{\chi}\cdot\vec{r}} \quad \text{where } E_{\vec{R}}-\lambda=\chi^2>0$$

$$-\frac{\hbar^2}{2\mu}\nabla_{\vec{R}}^2\phi(\vec{r})+V(\vec{r})\phi(\vec{r})=(E_{\vec{r}}+\lambda)\phi(\vec{r})$$

$\phi(\vec{r})$ is the sol'n of the one particle TISE with mass $\mu$ and potential $V(\vec{r})$
--- 
### [rec04 · page-11]

Suppose we have two particles in states $\Psi_a + \Psi_b$

$$\Psi(\vec{r}_1, \vec{r}_2) = \Psi_a(\vec{r}_1)\,\Psi_b(\vec{r}_2)$$

distinguishable particles

$$-\frac{\hbar^2}{2m}\left(\nabla_{\vec{r}_1}^2 \Psi_a(\vec{r}_1)\cdot\Psi_b(\vec{r}_2) + \Psi_a(\vec{r}_1)\,\nabla^2 \Psi(\vec{r}_2)\right) + V(\vec{r}_1, \vec{r}_2)\,\Psi_a(\vec{r}_1)\,\Psi_b(\vec{r}_2) = E\,\Psi_a(\vec{r}_1)\,\Psi_b(\vec{r}_2)$$

Here, the particles must be distinguishable
i.e. particle 1 is in state a (not particle 2)
--- 
### [rec04 · page-12]

But electrons are completely identical
& indistinguishable, so
either particle 1 or 2 are in state a
and particle 2 or 1 are in state b.

bosons
symmetric under parity
↓

$$\Psi(\vec{r}_1,\vec{r}_2) = A\left[\Psi_a(\vec{r}_1)\Psi_b(\vec{r}_2) \pm \Psi_a(\vec{r}_2)\Psi_b(\vec{r}_1)\right]$$

↑ fermions
asymmetric under parity

If both states are the same ($a=b$)

$$\Psi_{\pm}(\vec{r}_1,\vec{r}_2) = A\left[\Psi_a(\vec{r}_1)\Psi_a(\vec{r}_2) \pm \Psi_a(\vec{r}_2)\Psi_a(\vec{r}_1)\right]$$

$$= \begin{cases} 2A\,\Psi_a(\vec{r}_1)\Psi_a(\vec{r}_2) & (+\text{ sign}) \\ 0 & (-\text{ sign}) \end{cases} \quad (A = \tfrac{1}{2}$$
