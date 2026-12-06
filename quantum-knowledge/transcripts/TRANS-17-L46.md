# Transcripción VLM — Lecture 46 (rec 08)
**Origen:** 20261201_150059_meeting_record.pdf · 10 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX
**Nota: NO se recibió Lecture 45 — hueco registrado en el índice.**

--- 
### [rec08 · page-01]

# Lecture 46: Band Structure

Bulk solid materials are inherently periodic

e.g. metals

[Figura: celda unitaria cúbica con átomos en las esquinas y caras, con dimensiones etiquetadas $L_x$, $L_y$, $L_z$; una flecha señala "periodic unit cell"]

FCC &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; BCC

face-centered-cubic &nbsp;&nbsp;&nbsp;&nbsp; bulk-centered cubic

In 1D we have a potential $V$ s.t.

$$V(x + L_x) = V(x) \quad \text{(periodic with}$$

$$\text{unit cell of } L_x$$

[Figura: gráfica de $V(x)$ en función de $x$, con pozos de potencial profundos y periódicos etiquetados "atoms" en las posiciones $L_x$, $2L_x$, $3L_x$, $4L_x$ sobre el eje $x$]
--- 
### [rec08 · page-02]

# Bloch's Theorem

Solution's to the TISE

$$-\frac{\hbar^2}{2m}\frac{d^2 \psi}{dx^2} + V(x)\psi(x) = E\psi(x)$$

[Figura: flecha morada señalando $V(x)$ en la ecuación anterior con la anotación "unit cell $L_x$"]

where $V(x+L_x) = V(x)$

[Figura: la palabra "are" escrita a la derecha, sugiriendo que la frase continúa]

$$\psi_{k_x}(x+L_x) = \psi(x)\, e^{iK_x L_x}$$

[Figura: llave morada bajo $\psi(x)$ en la ecuación anterior con la anotación "defined only inside $x \in [0, L_x]$"; flechas moradas señalando el exponente $iK_x L_x$ con las anotaciones "wave number" (señalando $K_x$) y "unit cell" (señalando $L_x$)]
--- 
### [rec08 · page-03]

Consider a chain of C atoms

[Figura: diagrama del espacio recíproco con ejes $k_y$ y $k_x$, con el punto $\Gamma$ marcado en el origen]

$k_x = 0$

$$\psi(x + L_x) = \psi(x)$$

[Figura: cadena de átomos de carbono con orbitales $2p_x$ alternando lóbulos rojos y azules, separados por planos nodales (etiquetados "nodal plane"), con posiciones $0$, $L_x$, $2L_x$ sobre el eje $x$]

for $k_x = 0$, $\Gamma$ point

we have an antibonding wavefunction
the wavefunction $\psi_0(x)$ has periodicity of $L_x$

$k_x = \frac{\pi}{L_x}$

$$\psi(x + L_x) = \psi(x) e^{i k_x L_x}$$
$$\psi(x + L_x) = -\psi(x)$$

[Figura: cadena de átomos de carbono con orbitales alternando signo (lóbulos rojos y azules opuestos entre vecinos), con el factor $e^{i k_x L_x}$ anotado sobre la cadena]

for $k_x = \frac{\pi}{L_x}$

we have a bonding wavefunction

periodicity of $2L_x$

Idea: We can represent wavefunctions with wavelengths greater than the unit cell employing $\psi(x) e^{i k_x L_x}$
--- 
### [rec08 · page-04]

# Proof of Bloch's Theorem

Let $D$ be the displacement operator

$$D\psi(x) = \psi(x + L_x)$$

$$\langle \psi | [D, \mathcal{H}] | \psi \rangle = \langle \psi | D\mathcal{H} | \psi \rangle - \langle \psi | \mathcal{H} D | \psi \rangle$$

$$\mathcal{H}|\psi\rangle = E|\psi\rangle, \quad \langle \psi | \mathcal{H}^{\dagger} = \langle \psi | E$$

$$= \langle \psi | D\mathcal{H} | \psi \rangle - \langle \psi | \mathcal{H}^{\dagger} D | \psi \rangle$$

$$= E[\langle \psi | D | \psi \rangle - \langle \psi | D | \psi \rangle] = 0$$
--- 
### [rec08 · page-05]

$$[D, \mathcal{H}] = D\mathcal{H} - \mathcal{H}D$$

but $D = D^{+}$ since displacement is an observable

$$= D\left(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + V(x)\right) - \left(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + V(x)\right)D^{+}$$

$$-\frac{\hbar^2}{2m}\underbrace{\frac{d^2}{d(x+a)^2}}_{\textcolor{purple}{\frac{d^2}{dx^2}}} + \underbrace{V(x+a)}_{\textcolor{purple}{V(x)}} - \left(-\frac{\hbar^2}{2m}\underbrace{\frac{d^2}{d(x+a)^2}}_{\textcolor{purple}{\frac{d^2}{dx^2}}} + \underbrace{V(x+a)}_{\textcolor{purple}{V(x)}}\right)$$

$$= 0$$
--- 
### [rec08 · page-06]

Since $[D, \mathcal{H}] = 0$,

if $\Psi(x)$ are eigenfunctions of $\mathcal{H}$, $\mathcal{H}|\Psi\rangle = E|\Psi\rangle$

then $\Psi(x)$ are eigenfunctions of $D$, $D|\Psi\rangle = \lambda|\Psi\rangle$

$$\Rightarrow \Psi(x+L_x) = \lambda \Psi(x)$$

$$1 = \langle \Psi | \Psi \rangle = \langle \Psi | D^\dagger D | \Psi \rangle = \langle \Psi | \lambda^* \lambda | \Psi \rangle = |\lambda|^2 \langle \Psi | \Psi \rangle$$

(con llave debajo de $D^\dagger D$: "I since $D$ is hermitian")

$$\Rightarrow |\lambda|^2 = 1$$

$$\Rightarrow \lambda = e^{i\theta} \quad \text{for some } \theta$$

w.l.o.g. let $\theta = k_x L_x$

(con flechas y notas en morado: $\theta$ → "unknown real"; $k_x$ → "unknown wavenumber")

$$\Rightarrow \Psi(x+a) = e^{i k_x L_x} \Psi(x),$$

$$\theta = k_x L_x, \quad \theta \in [-\pi, \pi]$$

$$\Rightarrow k_x \in \left[-\frac{\pi}{L_x}, \frac{\pi}{L_x}\right] \quad \text{QED}$$

[símbolo de fin de demostración: cuadrado $\square$]
--- 
### [rec08 · page-07]

What about edge effects?, as the solid is finite?

[Figura: barra gris horizontal que representa un metal; una llave encima la etiqueta "size of metal"; en el extremo izquierdo de la barra se etiqueta $\psi(x)$ y en el extremo derecho $\psi(x + N_A L_x)$]

The macroscopic size of the crystal is

$\sim N_A L_x$

$\sim 10^{23}$ $\underset{\text{per unit cell}}{\# \text{ of atoms in total}}$

Say $\psi(x) = \psi(x + N_A L_x)$

i.e. "wrap the wavefunction around like on a circle of length $N_A L_x$"

i.e. $\psi$ is periodic in $x$ with wavelength $N_A L_x$
--- 
### [rec08 · page-08]

# Applying Bloch's Theorem

$$\Psi(x + N_A L_x) = \underbrace{\Psi(x)\, e^{i N_A L_x k_x}}_{\text{Bloch's Th'm}} = \underbrace{\Psi(x)}_{\text{enforced periodicity}}$$

$$\Rightarrow e^{i N_A L_x k_x} = 1$$

$$\Rightarrow N_A L_x k_x = 2\pi n, \quad n \in \mathbb{Z}$$

$$k_x = \frac{2\pi n}{N_A L_x}$$
--- 
### [rec08 · page-09]

# Delta-Comb Potential

[Figura: eje horizontal $x$ con marcas en $0$, $L_x$, $2L_x$, $3L_x$, $4L_x$, $5L_x$, $\dots$, $(N-1)L_x$; en cada marca hay una flecha azul hacia abajo indicando deltas de potencial atractivas]

$$V(x) = -\alpha \sum_{j=0}^{N-1} \delta(x - jL_x)$$

i.e. $N$ $\delta$ functions with magnitude $-\alpha$ separated by $L_x$.

[Dibujo: caricatura de un perfil de rostro con cabello amarillo y un peine]
--- 
### [rec08 · page-10]

TISE

$$-\frac{\hbar^2}{2m}\frac{d^2\psi(x)}{dx^2}=E\psi(x),\ ;$$

$$\text{where } x\in\{0,L_x,\dots,(N-1)L_x\}$$

(PDE)

$$\psi''(x)=-\frac{2mE}{\hbar^2}\psi(x)$$

Let

$$\xi^2=\frac{2mE}{\hbar^2},\qquad \xi=\frac{\sqrt{2mE}}{\hbar}\quad (E\geq 0)$$

(scaterring states)

$$\psi''(x)=-\xi^2\psi(x)$$

$$\psi(x)=A\cos(\xi x)+B\sin(\xi x)\quad (0<x<L_x)$$

Bloch's Theorem

$$\Rightarrow\ \psi(x+L_x)=e^{ik_xL_x}\psi(x)$$

$$\psi(x)=e^{-ik_xL_x}\left[A\cos(\xi(x+L_x))+B\sin(\xi(x+L_x))\right]$$

$$=A\cos\xi x+B\sin(\xi x)$$
