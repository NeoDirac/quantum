# Transcripción VLM — Lecture 26 (rec 01)
**Origen:** 20261012_185011_meeting_record.pdf · 8 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec01 · page-1]

# Lecture 26: Quantum in 3D

Assignment 4: Code to calculate & plot the wavefunctions & eigenenergies of a 1D Hamiltonian, subject to an arbitrary potential $V(x)$.

[Figura: Diagrama de flujo que representa la estructura de la tarea. A la izquierda, una caja grande etiquetada "input" contiene: $V(x)$ on grid (en rojo), $\# \text{ of grid points}$ (en rojo), $x \in [0, N\Delta x]$, $h = \Delta x = 0.01\, a_0$ (en morado), con una flecha etiquetada "grid spacing" (en morado) y una etiqueta "Bohr" (en rojo) apuntando a $a_0$. Una flecha grande sale de esta caja hacia una caja central etiquetada "TISE code in 1D". De esta caja salen dos flechas: una hacia una caja con $E_n$ y otra hacia una caja con $\psi_n(x)$; ambas flechas apuntan hacia una caja a la derecha etiquetada "graphical plot". Debajo, una llave roja bajo "TISE code in 1D" conecta hacia: una caja con $\mathcal{H}(x)$ (etiquetada debajo "hamiltonian matrix") que apunta mediante una flecha a un círculo que dice "python eigenvalue & eigenfunction code"; este círculo conecta con flechas hacia dos cajas: una con $\psi_n(x)$ y otra con $E_n$. Sobre la caja del hamiltoniano hay un símbolo $\mathcal{H}$ y el número "1".]
--- 
### [rec01 · page-2]

Q: How do we represent the Hamiltonian and wavefunctions?

A: We will represent both on a 1D grid with spacing $h = \Delta x \approx 0.18 - 0.2 \, \text{\AA} \approx 0.34 - 0.38 \, a_0$

$\sim \frac{1}{3} a_0$

Unit Cell length $= N \cdot \Delta x = N \cdot h = L$

$(\uparrow$ # of grid points$)$

Separation via vacuum of $\sim 10 - 12 \, \text{\AA}$ between states

[Figura: eje horizontal $x$ con origen en $0$ y extremo en $N\Delta x$; una curva de potencial con una depresión (pozo) en el centro. Sobre el eje, flechas indican "separation" desde $0$ hasta el inicio del pozo y "width" a lo ancho del pozo. Debajo del inicio se anota $\sim 10-12 \, \text{\AA}$ y $19 - 23 \, a_0$.]
--- 
### [rec01 · page-3]

# Transcripción de apuntes — Mecánica Cuántica

Bound States $\Rightarrow E < 0$

$$\Rightarrow \Psi(0) \sim \Psi(N\Delta x) \sim 0$$

Scattering States $\Rightarrow E > 0$

Are delocalized.

[Nota en rojo, con llave que agrupa las dos líneas anteriores:]
Keep increasing $N$ until $\Psi(N\Delta x) \approx \Psi(0) \approx 0$

$V(0) = V(N\Delta x) = 0$

scattering state →

[Figura: gráfica sobre un eje horizontal $x$ que va de $0$ a $L$. Una curva oscilante azul, de amplitud creciente hacia el centro y luego decreciente, representa un estado ligado confinado entre $0$ y $L$; una curva roja suave y extendida que sobresale más allá de $L$ representa un scattering state. Una etiqueta morada "bound states" con flecha señala la zona de oscilaciones pequeñas cerca del origen ($0$).]

$$\Psi(0) = \Psi(N\Delta x) = 0$$
--- 
### [rec01 · page-4]

Periodic Unit Cell $\Rightarrow$ $\mathcal{H}(0) = \mathcal{H}(N\Delta x)$

$\Rightarrow$ bound states require a large unit cell to avoid interaction between periodic images

[Figura: curva azul periódica (potencial) con mínimos sucesivos, sobre el eje horizontal marcado en $0$, $L$, $2L$, $3L$ (líneas punteadas verticales); en rojo, una flecha de doble punta sobre el intervalo entre $0$ y $L$ etiquetada $\sim 20a_0$, indicando el tamaño requerido de la celda unitaria]
--- 
### [rec01 · page-5]

$$\mathscr{H}(x) = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + V(x)$$

Units: ~~Units~~ Atomic units

$$a_0 = \hbar = e = m_e = 4\pi\epsilon_0 = 1$$

$$\alpha = \frac{1}{c} = \frac{1}{137}$$

Electrostatic Potential

$$\Phi_H(x) = \frac{-e^2}{4\pi\epsilon_0}\frac{1}{\sqrt{(x-\frac{L}{2})^2 + \epsilon^2}}$$

[llave bajo el denominador:] 1D H-atom

Example 1: 1D H atom

[Figura: eje horizontal de $0$ a $L$, con un pozo/pico en el centro etiquetado $H^+$ en $x = \frac{L}{2}$; curvas azules de funciones de onda alrededor del centro; etiquetas $e^-$, $H^+$ cerca del centro. A la derecha: $\epsilon = a_0$]

$$H(x) = -\frac{1}{2}\frac{d^2}{dx^2} - \frac{1}{\sqrt{(x-L/2)^2 + r_{\min}^2}}$$
--- 
### [rec01 · page-6]

# Representation of $\widehat{H}$ on the grid

$$-\frac{1}{2}\frac{d^2}{dx^2}\Psi(x) + V(x)\Psi(x) = E\ \Psi(x)$$

## Representing the $2^{ND}$ derivative numerically

$$\Psi''(x) \cong \frac{\Psi'(x+h) - \Psi'(x-h)}{2h} \quad \begin{cases} \text{central} \\ \text{difference} \end{cases}$$

$$\cong \frac{\Psi'(x+h) - \Psi'(x)}{h} \quad \begin{cases} \text{forward} \\ \text{difference} \end{cases}$$

$$\cong \frac{\Psi'(x) - \Psi'(x-h)}{h} \quad \begin{cases} \text{backward} \\ \text{difference} \end{cases}$$

$$\approx \frac{\Psi(x+h) - \Psi(x) - (\Psi(x) - \Psi(x-h))}{h^2}$$

$$\Psi''(x) = \frac{\Psi(x+h) - 2\Psi(x) + \Psi(x-h)}{h^2}$$

$$\Psi''(n\cdot\Delta x) = \frac{\Psi((n+1)\Delta x) - 2\Psi(n\Delta x) + \Psi((n-1)\Delta x)}{\Delta x^2}$$
--- 
### [rec01 · page-7]

$$\widehat{H}\ \psi(n\Delta x) = -\frac{1}{2}\ \frac{\psi((n+1)\Delta x) - 2\psi(n\Delta x) + \psi((n-1)\Delta x)}{\Delta x^2} + V(n\Delta x)\,\psi(n\Delta x) = E\,\psi(n\Delta x)$$

(con nota en rojo: "if periodic" apuntando a un término $1$ fuera de la diagonal)

$$-\frac{1}{2\Delta x^2}
\begin{pmatrix}
-2 & 1 & 0 & 0 & 0 & 0 \\
1 & -2 & 1 & 0 & 0 & 0 \\
0 & 1 & -2 & 1 & 0 & 0 \\
0 & 0 & 1 & -2 & 1 & 0 \\
\vdots & & \ddots & \ddots & \ddots & \\
0 & 0 & \cdots & & -2 & 1 \\
\textcolor{red}{1} & 0 & 0 & 0 & \cdots & \ \ \ 1\ \ -2
\end{pmatrix}
\begin{pmatrix}
\psi(0) \\
\psi(\Delta x) \\
\psi(2\Delta x) \\
\vdots \\
\psi((n-1)\Delta x) \\
\psi(n\Delta x) \\
\psi((n+1)\Delta x) \\
\vdots \\
\psi((N-1)\Delta x)
\end{pmatrix}
= E
\begin{pmatrix}
\psi(0) \\
\psi(\Delta x) \\
\vdots
\end{pmatrix}
-
\begin{pmatrix}
V(0)\psi(0) \\
V(\Delta x)\psi(\Delta x) \\
\vdots
\end{pmatrix}$$

[Figura: matriz tridiagonal de laplaciano discretizado con entradas $-2$ en la diagonal y $1$ en las subdiagonales; en rojo hay unos $1$ en las esquinas opuestas (superior derecha y superior izquierda de la última fila), que indican las condiciones periódicas]

$$\text{Periodicity} \Rightarrow \psi(0) = \psi(N\Delta x)$$
$$\psi(-\Delta x) = \psi((N-1)\Delta x)$$
--- 
### [rec01 · page-8]

Check $\Psi(x)$ is normalized.

$$\text{eigh}\left(\mathscr{H}_{N\times N}\right)$$

[Figura: la expresión eigh($\mathscr{H}_{N\times N}$) tiene dos flechas que salen hacia dos cajas dibujadas a mano: la caja izquierda contiene $\Psi_{nN}$ y la caja derecha contiene $E_n$; representan las salidas de la función eigh aplicada a la matriz hamiltoniana $N\times N$: los autovectores ($\Psi$) y autovalores/energías ($E_n$)]