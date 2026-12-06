# Transcripción VLM — Lecture 27 (rec 02)
**Origen:** 20261013_150017_meeting_record.pdf · 8 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec02 · page-1]

Lecture 27: Quantum Mechanics in 3D

TDSE:

$$i\hbar\frac{\partial \Psi(\vec{r},t)}{\partial t} = \hat{\mathcal{H}}\, \Psi(\vec{r},t) \quad \text{(3D)}$$

$$\hat{\mathcal{H}}(\vec{r},t) = \hat{T} + V(\vec{r},t)$$

[Figura: llaves en morado bajo la ecuación — bajo $\hat{T}$: "kinetic energy operator"; bajo $V(\vec{r},t)$: "potential energy @ $\vec{r}$ @ time $t$"]

$$\hat{\mathcal{H}}(\vec{r},t) = -\frac{\hbar^2}{2m}\nabla_{\vec{r}}^2 + V(\vec{r},t)$$

$$\nabla_{\vec{r}}^2 \equiv \frac{\partial^2}{\partial r^2} + \frac{2}{r}\frac{\partial}{\partial r} + \frac{1}{r^2\sin^2\varphi}\frac{\partial^2}{\partial\theta^2} + \frac{1}{r^2}\frac{\partial^2}{\partial\varphi^2} + \frac{\cot\varphi}{r^2}\frac{\partial}{\partial\varphi}$$

[Figura: llave roja bajo toda la expresión del laplaciano con la etiqueta "spherical coordinates"]
--- 
### [rec02 · page-2]

Consider a system of $N_e$ electrons @ $\vec{r}_i$ and $N_I$ ions @ $\vec{R}_I$, interacting via the Coulomb potential alone:

$$\hat{\mathcal{H}}(\vec{r}_1, \ldots, \vec{r}_i, \ldots, \vec{r}_{N_e}; \vec{R}_1, \ldots, \vec{R}_I, \ldots, \vec{R}_{N_I}) = \sum_{i=1}^{N_e} -\frac{\hbar^2}{2m_e}\nabla_{\vec{r}_i}^2 + \sum_{I=1}^{N_I} -\frac{\hbar^2}{2M_I}\nabla_{\vec{R}_I}^2 + \hat{V}_{ee} + \hat{V}_{en} + V_{nn}$$

(where $\hat{V}_{en}$ es la *electron-ion interaction* [anotación en morado con llave sobre $\hat{V}_{en}$])

- bajo $\sum_{i=1}^{N_e} -\frac{\hbar^2}{2m_e}\nabla_{\vec{r}_i}^2$: "$\hat{T}$ for the $i^{\text{th}}$ electron"
- bajo $\sum_{I=1}^{N_I} -\frac{\hbar^2}{2M_I}\nabla_{\vec{R}_I}^2$: "$\hat{T}$ for the $I^{\text{th}}$ ion"
- bajo $\hat{V}_{ee}$: "electron-electron interaction"
- bajo $V_{nn}$: "ion-ion interaction"

where $Z_I$ is the atomic number of the $I^{\text{th}}$ ion or alternatively $Q_I = Z_I e$ is the charge of the $I^{\text{th}}$ ion.

[Figura: diagrama de vectores desde un origen común; vectores $\vec{r}_j$ y $\vec{r}_i$ (etiquetados en negro), $\vec{R}_j$ y $\vec{R}_I$; en el extremo de $\vec{R}_j$ la etiqueta roja $M_j Z_j$, en el de $\vec{R}_I$ la etiqueta morada $M_I Z_I e$; dos electrones etiquetados $-e_{m_e}$ (azul) y $-e_{m_e}$; flechas moradas representando la interacción $V_{e\text{-}n}$ entre electrones e iones (atracción), flecha amarilla/naranja entre los dos electrones etiquetada $V_{ee}$ (repulsión), y flecha verde entre los iones etiquetada $V_{nn}$ (repulsión). Representa las posiciones relativas de iones y electrones y los pares de interacción de Coulomb.]
--- 
### [rec02 · page-3]

$$\hat{\mathcal{H}} = \sum_{i=1}^{N_e} \frac{-\hbar^2}{2m_e}\nabla_{\vec{r}_i}^2 + \sum_{I=1}^{N_I} \frac{-\hbar^2}{2m_e}\nabla_{\vec{R}_I}^2 + \sum_{i=1}^{N_e}\sum_{\substack{j=1\\ j\neq i}}^{N_e} \frac{e^2}{4\pi\epsilon_0|\vec{r}_i-\vec{r}_j|} + \sum_{i=1}^{N_e}\sum_{I=1}^{N_I} \frac{-Z_I e^2}{4\pi\epsilon_0|\vec{r}_i-\vec{R}_I|} + \sum_{I=1}^{N_I}\sum_{\substack{J=I+1}}^{N_I} \frac{Z_I Z_J e^2}{4\pi\epsilon_0|\vec{R}_I-\vec{R}_J|}$$

[Etiquetas moradas arriba con llaves: $\hat{T}_{\vec{r}_i}$ sobre el primer término, $\hat{T}_{\vec{R}_I}$ sobre el segundo término, $V_{ee}$ sobre el tercer término, $V_{en}$ sobre el cuarto término, $V_{nn}$ sobre el quinto término]

[Anotaciones moradas debajo de cada término de potencial:]
- debajo de $V_{ee}$: "electrostatic repulsion between the i-th + j-th electrons"
- debajo de $V_{en}$: "electrostatic attraction between the i-th electron and I-th ion"
- debajo de $V_{nn}$: "electrostatic repulsion between the I-th + J-th ions"

$$= \sum_{i=1}^{N_e}\left( -\frac{\hbar^2}{2m_e}\nabla_{\vec{r}_i}^2 + \sum_{\substack{j=1\\ j\neq i}}^{N_e} \frac{e^2}{4\pi\epsilon_0|\vec{r}_i-\vec{r}_j|} - \sum_{I=1}^{N_I} \frac{Z_I e^2}{4\pi\epsilon_0|\vec{r}_i-\vec{R}_I|} \right) + \sum_{I=1}^{N_I}\left( -\frac{\hbar^2}{2M_I}\nabla_{\vec{R}_I}^2 + \sum_{\substack{J=I+1}}^{N_I} \frac{Z_I Z_J e^2}{4\pi\epsilon_0|\vec{R}_I-\vec{R}_J|} \right)$$

[Debajo del primer paréntesis, con llave morada: $\hat{\mathcal{H}}_e(\vec{r}_1,\ldots,\vec{r}_{N_e};\vec{R}_1,\ldots,\vec{R}_{N_I})$ — "electronic hamiltonian" (anotación morada con flecha)]

[Anotación en rojo/naranja debajo de $\vec{R}_1,\ldots,\vec{R}_{N_I}$, con corchete sobre los $\vec{R}$: "this dependence on the ion's positions is parametric i.e., not as an independent variable"]

[Debajo del segundo paréntesis, con llave morada: $\hat{\mathcal{H}}_I(\vec{R}_1,\ldots,\vec{R}_{N_I})$ — "ionic hamiltonian" (anotación en rojo/naranja)]
--- 
### [rec02 · page-4]

$$\hat{\mathcal{H}}(\vec{r}_1, \ldots, \vec{r}_{Ne}; \vec{R}_1, \ldots, \vec{R}_{N_I}) = \hat{\mathcal{H}}_e(\vec{r}_1, \ldots, \vec{r}_{Ne}) + \hat{\mathcal{H}}_I(\vec{R}_1, \ldots, \vec{R}_{N_I})$$

[Figura: anotación en rojo rodeando $\vec{R}_1, \ldots, \vec{R}_{N_I}$ dentro del hamiltoniano, etiquetada "Parameters"; anotación "electron mass" con flecha apuntando a $m_e$]

Note, for H$^+$

$$M_{H^+} = 1836\, m_e$$

[anotación junto a $M_{H^+}$: "smallest ion mass is 3 orders of magnitude greater than an electron's mass, so"]

$$\hat{T}_i = -\frac{\hbar^2}{2m_e}\vec{\nabla}_{\vec{r}_i}^2, \qquad \hat{T}_I = -\frac{\hbar^2}{2M_I}\vec{\nabla}_{\vec{R}_I}^2$$
--- 
### [rec02 · page-5]

# Bohr–Oppenheimer Approximation

The electrons will drop to the ground state before the ion has moved

$\therefore$ 2 time scales: electron time scale (quantum mechanically)

ion time scale (classically)
--- 
### [rec02 · page-6]

# Electronic Hamiltonian

$$\mathcal{H}_e(\vec{R}_1,\ldots,\vec{R}_{N\!E};\ \vec{r}_1,\ldots,\vec{r}_{N_e}) = \sum_{i=1}^{N_e} \frac{-\hbar^2}{2m_e}\nabla_{\vec{r}_i}^2 + \sum_{i=1}^{N_e}\sum_{j=i+1}^{N_e} \frac{e^2}{4\pi\epsilon_0|\vec{r}_i - \vec{r}_j|} - \sum_{i=1}^{N_e}\sum_{I=1}^{N_I} \frac{Z_I e^2}{4\pi\epsilon_0|\vec{r}_i - \vec{R}_I|}$$

- Término azul: kinetic energy of the electrons, $\hat{T}_e$
- Término morado (centro): electrostatic repulsion between electrons, $\hat{V}_{ee}$
- Término morado (derecha): electrostatic attraction between electrons & ions, $\hat{V}_{en}$
--- 
### [rec02 · page-7]

What is the Bohr Hamiltonian for an H atom?

$$
\hat{H}_e(\vec{r}) = -\frac{\hbar^2}{2m_e}\nabla_{\vec{r}}^2 - \frac{e^2}{4\pi\epsilon_0 r}
$$

$N_e = 1$, $N_I = 1$

$Z_I = 1$

w.l.o.g. $\vec{R} = \vec{0}$

$\hat{V}_{ee} = 0$ ($N_e = 1$)

(Las llaves moradas indican:) $-\frac{\hbar^2}{2m_e}\nabla_{\vec{r}}^2 \;\to\; \hat{T}_e$ y $-\frac{e^2}{4\pi\epsilon_0 r} \;\to\; \hat{V}_{e-n}(r)$

[Figura: sistema de ejes coordenados en 3D con origen marcado en rojo con etiqueta "$m_p$ $+e$" (el protón/núcleo en el origen); desde el origen sale un vector rojo hacia arriba a la derecha, etiquetado con "$r$" (distancia) y en su extremo "$-e$, $m_e$" (el electrón). Representa el átomo de hidrógeno: el núcleo en el origen y el electrón en la posición $\vec{r}$.]
--- 
### [rec02 · page-8]

$$\hat{\mathcal{H}}_{\text{Bohr}}(r,\theta,\varphi) = -\frac{\hbar^2}{2m}\left(\frac{\partial^2}{\partial r^2} + \frac{2}{r}\frac{\partial}{\partial r} + \frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial \theta^2} + \frac{1}{r^2}\frac{\partial^2}{\partial \varphi^2} + \frac{\cot\theta}{r^2}\frac{\partial}{\partial \varphi}\right) - \frac{e^2}{4\pi\epsilon_0 r}$$

[Figura: llaves de color debajo del paréntesis indicando que toda la parte de las derivadas es $\nabla^2_{r\theta\varphi}$, y debajo del término $-\frac{e^2}{4\pi\epsilon_0 r}$ la etiqueta $V(r)$]

For convenience, let's use atomic units, so that

$$a_0 = \hbar = m_e = e = 4\pi\epsilon_0 = 1$$

$$\hat{\mathcal{H}}_B(r,\theta,\varphi) = -\frac{\nabla^2_{r\theta\varphi}}{2} - \frac{1}{r}$$

(TISE): $\hat{\mathcal{H}}_B \Psi = E \Psi$

$$-\frac{1}{2}\nabla^2_{r\theta\varphi}\Psi(r,\theta,\varphi) - \frac{\Psi(r,\theta,\varphi)}{r} = E\Psi(r,\theta,\varphi)$$

Note: The potential $V(r)$ has angular independence
Separability Ansatz: Assume $\Psi(r,\theta,\varphi) = R(r)Y(\theta,\varphi)$

$$-\frac{1}{2}\left(R''(r)Y(\theta,\varphi) + \frac{2}{r}R'(r)Y(\theta,\varphi) + R(r)\nabla^2_{r\theta\varphi}Y(\theta,\varphi)\right) + \frac{R(r)Y(\theta,\varphi)}{r} = E\, R(r)Y(\theta,\varphi)$$

$$-\frac{1}{2}\frac{\nabla^2 Y(\theta,\varphi)}{Y(\theta,\varphi)} = \frac{R''(r)}{2R(r)} + \frac{R'(r)}{rR(r)} - \frac{1}{r} + E = \lambda$$

(PDE $\theta\varphi$): $\nabla^2 Y(\theta,\varphi) = -2\lambda\, Y(\theta,\varphi)$