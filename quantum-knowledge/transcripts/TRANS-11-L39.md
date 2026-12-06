# Transcripción VLM — Lecture 39 (rec 01)
**Origen:** 20261116_185832_meeting_record.pdf · 18 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX
**Nota: el archivo 20261116_185832_meeting_record_261116_185941.pdf es un re-export BYTE A BYTE idéntico de esta misma grabación (verificado MD5 de las 18 páginas); por eso no genera transcripción propia.**

--- 
### [rec01 · page-01]

# Lecture 39: Electron in a Magnetic Field

[Figura: diagrama con flechas verticales; a la izquierda una flecha roja con la anotación en morado "the electron's magnetic field" apuntando hacia arriba hacia $\vec{\mu}$; en el centro, en azul, $-e$ con una partícula y el espín $\vec{S}$ (flecha azul hacia arriba); a la derecha una flecha roja hacia arriba etiquetada $\vec{B}_0$. Representa el electrón con su momento magnético $\vec{\mu}$ y espín $\vec{S}$ alineados con el campo externo $\vec{B}_0$.]

$$\vec{B} = B_0\,\hat{k} \quad \textit{external magnetic field}$$

$$\vec{\mu} = \textit{magnetic dipole moment of the electron}$$

Hamiltonian for the electron's interaction with the external magnetic field:

$$\mathcal{H}_{\vec{B}} = -\vec{\mu}\cdot\vec{B}$$

(marcado con resaltado amarillo)

Anotación en morado con flecha señalando el signo negativo de la ecuación: *more stable when aligned*
--- 
### [rec01 · page-02]

Magnetic Dipole Moment $\vec{\mu}$ is proportional to the spin $\vec{S}$

$$\vec{\mu} = \gamma \vec{S}$$

$\gamma \equiv$ <span style="text-decoration: underline; text-decoration-color: red;">gyromagnetic ratio</span>

a property of the particle

($\gamma = 1/2$ for an electron)
--- 
### [rec01 · page-03]

$$\mathcal{H}_{\vec{B}} = -\gamma \, \vec{B} \cdot \vec{S}$$

$$\text{if } \vec{B} = B_0 \hat{k} \text{ (aligned with z-axis)}$$

$$\mathcal{H}_{\vec{B}} = -\gamma B_0 \hat{k} \cdot \vec{S} = -\gamma B_0 S_z$$

$$\text{so } \mathcal{H}_{\vec{B}} \, |n s m_s\rangle = -\gamma B_0 S_z |n s m_s\rangle$$

$$\mathcal{H}_{\vec{B}} \, |n s m_s\rangle = -\gamma B_0 \hbar m_s |n s m_s\rangle$$

For an electron

$$\mathcal{H}_{\vec{B}} \, |n \tfrac{1}{2}, \pm\tfrac{1}{2}\rangle = \mp \gamma B_0 \frac{\hbar}{2} \, |n \tfrac{1}{2}, \pm\tfrac{1}{2}\rangle$$
--- 
### [rec01 · page-04]

Suppose we are in the arbitrary spin state

$$|\chi\rangle = \alpha |\chi_+\rangle + \beta |\chi_-\rangle$$

$$\mathcal{H}_{\hat{B}} |\chi\rangle = -\gamma B_0 S_z |\chi\rangle$$

[Nota en morado sobre $S_z$: $\frac{\hbar}{2}\sigma_z$]

$$= -\gamma \frac{B_0 \hbar}{2} \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} \alpha \\ \beta \end{pmatrix}$$

$$= -\gamma \frac{B_0 \hbar}{2} \left( \alpha |\chi_+\rangle - \beta |\chi_-\rangle \right)$$
--- 
### [rec01 · page-05]

# Larmor Precession

Since $\mathcal{H}_{\vec{B}}$ is time independent:

$$i\hbar\frac{\partial \chi}{\partial t} = \mathcal{H}_{\vec{B}}\chi \qquad \text{TDSE}$$

$$i\hbar\frac{\partial \chi}{\partial t} = -\frac{\gamma B_0 \hbar}{2}\left(\alpha|\chi_+\rangle - \beta|\chi_-\rangle\right)$$

$$i\hbar\frac{\partial}{\partial t}\left(\alpha|\chi_+\rangle + \beta|\chi_-\rangle\right) = -\frac{\gamma B_0 \hbar}{2}\left(\alpha|\chi_+\rangle - \beta|\chi_-\rangle\right)$$

$$\langle\chi_+|\chi_+\rangle = 1 \qquad \langle\chi_+|\chi_-\rangle = 0$$

$$\times\langle\chi_+|:\quad i\hbar\frac{\partial \alpha(t)}{\partial t}\langle\chi_+|\chi_+\rangle = -\frac{\gamma B_0 \hbar}{2}\alpha(t)\langle\chi_+|\chi_+\rangle$$

$$\alpha'(t) = \frac{i\gamma B_0}{2}\alpha(t)$$

$$\alpha(t) = C e^{\frac{i\gamma}{2}B_0 t}$$

$$\times\langle\chi_-|:\quad i\hbar\frac{\partial \beta}{\partial t} = +\frac{\gamma B_0 \hbar}{2}\beta(t)$$

$$\beta(t) = D e^{-\frac{i\gamma}{2}B_0 t}$$

Normalization:

$$|\alpha(t)|^2 + |\beta(t)|^2 = 1$$

$$|C|^2 + |D|^2 = 1$$

$$C = D = \frac{1}{\sqrt{2}} \qquad \text{w.l.o.g.}$$
--- 
### [rec01 · page-06]

$$|\chi\rangle = \frac{e^{\frac{i\gamma B_0 t}{2}}|\chi_+\rangle + e^{\frac{-i\gamma B_0 t}{2}}|\chi_-\rangle}{\sqrt{2}}$$

In general $\quad \alpha = \cos\frac{\varphi}{2} e^{\frac{i\gamma B_0 t}{2}}, \quad \beta = \sin\frac{\varphi}{2} e^{\frac{-i\gamma B_0 t}{2}}$

$$|\alpha|^2 + |\beta|^2 = \cos^2\frac{\varphi}{2} + \sin^2\frac{\varphi}{2} = 1$$
--- 
### [rec01 · page-07]

[Figura: esfera de Bloch — una esfera con ejes coordenados (eje vertical etiquetado $|\uparrow\rangle$ arriba y $|\downarrow\rangle$ abajo, eje horizontal con etiquetas $|-i\rangle$ a la izquierda (verde) y $|i\rangle$ a la derecha (verde)), un estado $|\chi\rangle$ marcado con un punto rojo, la línea punteada desde el origen hasta el punto, el ángulo $\varphi$ respecto al eje vertical, un círculo/patrá recorrido punteado en morado sobre el paralelo del estado indicando la precesión, y un vector rojo $|\uparrow\rangle$ en el hemisferio inferior izquierdo]

$$|\chi\rangle = \cos\frac{\varphi}{2}\, e^{\frac{i\chi B_0 t}{2}} |\uparrow\rangle + \sin\frac{\varphi}{2}\, e^{\frac{-i\chi B_0 t}{2}} |\downarrow\rangle$$

con $|\chi_+\rangle$ sobre el primer término y $|\chi_-\rangle$ sobre el segundo término.

A generalised state of a spin $\frac{1}{2}$ particle in an external magnetic field $B_0 \hat{k}$
--- 
### [rec01 · page-08]

Expectation Value for $S_x$, $\langle S_x \rangle$?

$$\langle S_x \rangle = \langle \chi | S_x | \chi \rangle$$

$$= \langle \chi | \frac{\hbar}{2} \sigma_x | \chi \rangle$$

(bit flip — anotación en morado con flecha apuntando a $\sigma_x$)

$$= \langle \chi | \frac{\hbar}{2} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} | \chi \rangle$$

$$= \left( \cos\frac{\varphi}{2} e^{-\frac{i\gamma B_0}{2} t} \langle \chi_+ | + \sin\frac{\varphi}{2} e^{\frac{i\gamma B_0}{2} t} \langle \chi_- | \right) \frac{\hbar}{2} \left( \sin\frac{\varphi}{2} e^{-\frac{i\gamma B_0}{2} t} | \chi_+ \rangle + \cos\frac{\varphi}{2} e^{\frac{i\gamma B_0}{2} t} | \chi_- \rangle \right)$$

$$= \frac{\hbar}{2} \left( \cos\frac{\varphi}{2} \sin\frac{\varphi}{2} e^{-i\gamma B_0 t} + \sin\frac{\varphi}{2} \cos\frac{\varphi}{2} e^{i\gamma B_0 t} \right)$$

$$= \hbar \cos\frac{\varphi}{2} \sin\frac{\varphi}{2} \left( \frac{e^{i\gamma B_0 t} + e^{-i\gamma B_0 t}}{2} \right)$$

(con llaves moradas debajo: $\frac{1}{2}\sin\varphi$ bajo $\cos\frac{\varphi}{2}\sin\frac{\varphi}{2}$, y $\cos(\gamma B_0 t)$ bajo el paréntesis)

$$\langle S_x \rangle = \frac{\hbar}{2} \sin\varphi \cos(\gamma B_0 t)$$
--- 
### [rec01 · page-09]

Expectation Value for $S_y$, $\langle S_y \rangle$?

$$\langle S_y \rangle = \langle \chi | \frac{\hbar}{2} \sigma_y | \chi \rangle$$

$$= \begin{pmatrix} \cos\frac{\varphi}{2} e^{-\frac{i\gamma B_0}{2} t}, \ \sin\frac{\varphi}{2} e^{+\frac{i\gamma B_0}{2} t} \end{pmatrix} \frac{\hbar}{2} \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} \begin{pmatrix} \cos\frac{\varphi}{2} e^{\frac{i\gamma B_0}{2} t} \\ \sin\frac{\varphi}{2} e^{-\frac{i\gamma B_0}{2} t} \end{pmatrix}$$

$$= \frac{\hbar}{2} \cos\frac{\varphi}{2} \sin\frac{\varphi}{2} \left( -i e^{-i\gamma B_0 t} + i e^{i\gamma B_0 t} \right)$$

$$= -\frac{\hbar}{2} \sin\varphi \left( \frac{e^{i\gamma B_0 t} - e^{i\gamma B_0 t}}{2i} \right)$$

(anotación en morado subrayando el denominador: $\sin \gamma B_0 t$)

$$\langle S_y \rangle = -\frac{\hbar}{2} \sin\varphi \sin\gamma B_0 t$$
--- 
### [rec01 · page-10]

Expectation Value of $S_z$, $\langle S_z \rangle$?

$$\langle S_z \rangle = \langle \chi | \frac{\hbar}{2} \sigma_z | \chi \rangle$$

$$= \begin{pmatrix} \cos\frac{\varphi}{2} e^{-\frac{i\gamma B_0 t}{2}} , \sin\frac{\varphi}{2} e^{\frac{i\gamma B_0 t}{2}} \end{pmatrix} \frac{\hbar}{2} \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} \cos\frac{\varphi}{2} e^{\frac{i\gamma B_0 t}{2}} \\ \sin\frac{\varphi}{2} e^{-\frac{i\gamma B_0 t}{2}} \end{pmatrix}$$

$$= \frac{\hbar}{2} \left( \cos\frac{\varphi}{2}\cos\frac{\varphi}{2} - \sin\frac{\varphi}{2}\sin\frac{\varphi}{2} \right)$$

$$= \frac{\hbar}{2} \left( \cos^2\frac{\varphi}{2} - \sin^2\frac{\varphi}{2} \right) = \frac{\hbar}{2} \cos\varphi$$

[Llave roja bajo $\cos^2\frac{\varphi}{2} - \sin^2\frac{\varphi}{2}$ con la etiqueta $\cos\varphi$]

$$\langle S_z \rangle = \frac{\hbar}{2} \cos\varphi$$

[Flecha azul hacia $\varphi$ con la anotación: *time independent!*]
--- 
### [rec01 · page-11]

$$\langle \vec{S} \rangle = \frac{\hbar}{2} \left( \sin\varphi \cos(\gamma B_0 t), -\sin\varphi \sin(\gamma B_0 t), \cos\varphi \right)$$

$$= \frac{\hbar}{2} \left( \cos(\omega t)\sin\varphi, -\sin(\omega t)\sin\varphi, \cos\varphi \right)$$

Lamor Frequency

$$\omega = \gamma B_0$$

[Figura: sistema de ejes coordenados con eje $z$ vertical hacia arriba, eje $y$ hacia la derecha y eje $x$ hacia la izquierda-abajo; se dibuja un cono cuyo eje coincide con el eje $z$, con la etiqueta $\omega$ sobre un arco circular en la boca del cono, representando la precesión de Larmor del spin alrededor del eje $z$]
--- 
### [rec01 · page-12]

# Stern-Gerlach Experiment

$$\vec{F} = -\vec{\nabla} V$$

[Figura: la ecuación $\vec{F} = -\vec{\nabla} V$ está encerrada en un recuadro amarillo; hay una flecha morada hacia $\vec{F}$ etiquetada "force" y una flecha morada hacia $V$ etiquetada "potential"]

$$\mathcal{H}_B = -\vec{\mu} \cdot \vec{B}$$

$$\vec{F}_B = -\vec{\nabla}(-\vec{\mu} \cdot \vec{B}) = \vec{\nabla}(\vec{\mu} \cdot \vec{B})$$

$$\vec{F}_B = \vec{\nabla}(\gamma \vec{S} \cdot \vec{B})$$
--- 
### [rec01 · page-13]

Suppose we have a beam of particles

[Figura: sistema de ejes coordenados con etiquetas $z$ (hacia arriba), $y$ (hacia la derecha) y $x$ (hacia el frente/abajo-izquierda)]

[Figura: dos bloques grises (imanes) dispuestos horizontalmente arriba y abajo, entre los cuales pasa un haz de partículas (flecha azul hacia la derecha); flechas rojas verticales hacia arriba dentro de la región entre los bloques indicando el campo magnético]

$$B_0 \hat{k}$$

apply a strong magnetic field

[Figura: a la derecha del aparato, el haz se separa en dos trayectorias (flechas azules divergiendo hacia arriba y hacia abajo), llegando a una pantalla con dos manchas grises; la mancha superior tiene una flecha hacia arriba ($\uparrow$) y la inferior una flecha hacia abajo ($\downarrow$), representando la separación de los dos haces según el espín]
--- 
### [rec01 · page-14]

*inhomogeneity*

$$\vec{B}(x,y,z) = (-\alpha x,\ 0,\ \alpha z + B_0)$$

$$\vec{\nabla} \cdot \vec{B} = -\alpha + \alpha = 0 \quad \text{(MII)}$$
--- 
### [rec01 · page-15]

$$\vec{F} = \vec{\nabla}(\vec{\mu}\cdot\vec{B}) = \vec{\nabla}(\gamma\,\vec{S}\cdot\vec{B})$$

$$= \vec{\nabla}\left(-\gamma S_x \alpha x + \gamma S_z(\alpha z + B_0)\right)$$

[Figura: nota en morado con flechas señalando los términos $S_x \alpha x$ y $\alpha z$: "position independent"]

$$= \gamma\begin{pmatrix} -S_x\alpha \\ 0 \\ S_z\alpha \end{pmatrix}$$

[Figura: nota en morado a la derecha: "In general $2s+1$ beams"]

$$\vec{F}\cdot\hat{k} = \gamma S_z \alpha = \gamma\left(\frac{\pm\hbar}{2}\right)\alpha$$

$$= \frac{\pm\gamma\alpha\hbar}{2}$$

[Figura: llave en morado a la derecha de la ecuación, con texto: "particles are split into two beams for electrons"]
--- 
### [rec01 · page-16]

Silver Atom

Ag $4d^{10}5s^1$

← completamente filled d-band (d states) ↑

← 1 electron in the 5S state

[Figura: sistema de coordenadas con ejes $z$ (vertical, hacia arriba), $y$ (horizontal, hacia la derecha) y $x$ (diagonal hacia abajo a la izquierda). En el origen hay un círculo etiquetado "Ag" (átomo de plata) con un punto rojo marcado en el centro, y una flecha pequeña apuntando hacia arriba junto al eje $z$, representando el átomo de plata con su momento (spin) orientado.]

[Figura: dibujo de un personaje con barba y gorro (tipo profesor/ físico) señalando con el dedo hacia la anotación "completamente filled d-band (d states)".]
--- 
### [rec01 · page-17]

[Figura: Diagrama del experimento de Stern-Gerlach. A la izquierda, un horno/bloque gris etiquetado $Ag$ recibe radiación representada por flechas onduladas rojas; de él sale una flecha curva hacia un círculo etiquetado $Ag$ (átomos de plata), con una flecha horizontal apuntando a la derecha hacia un régimen de campos: un rectángulo azul arriba y un rectángulo rosa/rojo abajo, con tres flechas verticales hacia arriba ($\uparrow\ \uparrow\ \uparrow$) entre ellos y la etiqueta $B_0$ (campo magnético). Del punto $B_0$ salen dos trayectorias que se separan: la superior etiquetada $\uparrow S_z$ y la inferior etiquetada $\downarrow S_z$, que llegan a una pantalla vertical (línea negra) a la derecha, donde se dibujan dos manchas/manchas de deposición grises: una arriba (correspondiente a $\uparrow S_z$) y una abajo (correspondiente a $\downarrow S_z$), representando los dos haces de átomos de plata separados según el espín.]
--- 
### [rec01 · page-18]

$$
\mathcal{H}(t)=\begin{cases}0, & t\le 0\\ -\gamma(B_0+\alpha z)S_z, & 0\le t\le \tau\\ 0, & t\ge \tau\end{cases}
$$

$$X=\alpha X_+ + \beta X_- \quad (t\le 0)$$

*initial prepared state*

$$\chi(t)=\alpha X_+ e^{-iE_+t/\hbar}+\beta X_- e^{-iE_-t/\hbar},\quad 0\le t\le \tau$$

$$E_\pm=\mp\gamma\frac{\hbar}{2}(B_0+\alpha z)$$
