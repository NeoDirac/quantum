# Transcripción VLM — Lecture 44 (rec 07)
**Origen:** 20261126_145729_meeting_record.pdf · 5 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX
**Nota: PDF con xref dañado; pdftoppm lo reconstruyó automáticamente — 5 páginas legibles.**

--- 
### [rec07 · page-1]

# Lecture 44: Exchange Forces

Si $n \neq n'$:

$$\left\langle \left( x_1 - x_2 \right)^2 \right\rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_{n'} - 2\langle x \rangle_n \langle x \rangle_{n'} \mp 2\left| \langle x \rangle_{nn'} \right|^2$$

[Figura: llave roja bajo los tres primeros términos agrupándolos con la etiqueta $\langle \Delta x^2 \rangle_d$; flecha roja apuntando al signo $\mp$ desde arriba con la etiqueta "Bosons" y desde abajo con la etiqueta "Fermions"]

Si $n = n'$:

$$\left\langle \left( x_1 - x_2 \right)^2 \right\rangle = \begin{cases} \langle \Delta x^2 \rangle_d , & \text{Bosons} \\ 0 , & \text{Fermions} \end{cases}$$
--- 
### [rec07 · page-2]

But to describe completely the state of an electron, we must consider both its spin state and its spatial distribution

ie. $\Psi(\vec{r})\chi(s)$

- $\Psi(\vec{r})$: spatial wavefunction
- $\chi(s)$: spin wavefunction

Recall, for two identical particles with spin $\frac{1}{2}$

$$\text{Singlet}: \chi(s_1, s_2) = \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}} = |0\,0\rangle$$

- $\frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}}$: asymmetric
- $|0\,0\rangle$: total spin, z-component

$$\mathcal{P}\left(\frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}}\right) = -\left(\frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}}\right)$$

$$\Psi(\vec{r}_1, \vec{r}_2)|0\,0\rangle$$

- $\Psi(\vec{r}_1, \vec{r}_2)$: symmetric

$$\text{Triplet}: \chi(s_1, s_2) = \begin{cases} |1\,1\rangle & |\uparrow\uparrow\rangle \\ |1\,0\rangle & \frac{|\uparrow\downarrow\rangle + |\downarrow\uparrow\rangle}{\sqrt{2}} \\ |1\,-1\rangle & |\downarrow\downarrow\rangle \end{cases}$$

Symmetric:
- $\mathcal{P}|1\,1\rangle = |1\,1\rangle$
- $\mathcal{P}|1\,0\rangle = |1\,0\rangle$
- $\mathcal{P}|1\,-1\rangle = |1\,-1\rangle$

$$\Psi(\vec{r}_1, \vec{r}_2)|1\,1\rangle$$

- $\Psi(\vec{r}_1, \vec{r}_2)$: asymmetric

$$\Psi(\vec{r}_1, \vec{r}_2)|1\,-1\rangle$$

$$\Psi(\vec{r}_1, \vec{r}_2)|1\,0\rangle$$

[Figura: Diagrama de niveles de energía a la izquierda, junto al Singlet: dos niveles, superior marcado "$n\uparrow\downarrow$" (una partícula con spin up, otra con spin down, ambos en nivel $n$). Junto al Triplet $|1\,1\rangle$: dos niveles, "$n+1$" con una flecha hacia arriba (spin up) y "$n$" con una flecha hacia arriba. Junto al Triplet $|1\,-1\rangle$: niveles "$n+1$" y "$n$" con flechas hacia abajo (spin down). Junto al Triplet $|1\,0\rangle$: niveles "$n+1$" y "$n$" con una flecha hacia arriba y una hacia abajo; anotaciones en morado "this" y "kw" y en rojo "this", indicando las dos configuraciones posibles (una partícula en cada nivel).]

[Nota junto al Singlet, en azul: "$n$ ↑ ↓" con una llave indicating both spins in level $n$.]
--- 
### [rec07 · page-3]

[Figura: Diagrama de niveles de energía de un sólido con niveles de electrón $-e$ arriba cerca del nivel de vacío $\phi_{\text{vac}}$ (línea punteada), con flecha indicando K.E. del electrón emitido; debajo, niveles de energía vacíos (líneas horizontales), luego el nivel de Fermi $\varepsilon_F$ (línea punteada), debajo niveles ocupados con electrones (flechas $\uparrow\downarrow$ en cada nivel), y en la parte inferior el nivel $1s$ con dos electrones $\uparrow\downarrow$. Una flecha curva de color morado representa un fotón $\hbar\omega$ (indicado con un espiral/maraña morada etiquetada $\hbar\omega$) que golpea un electrón del nivel $1s$ y lo excita hacia arriba, saliendo del sólido con energía cinética K.E.]

$$\phi_{\text{vac}} - E_{1s} = \hbar\omega_{xPS} - K.E$$

(Notas: etiqueta $\hbar\omega$ junto al fotón; etiqueta $1s$ junto al nivel inferior; símbolo $-$ y $\phi_{\text{vac}}$ etiquetando el nivel de vacío en la parte superior.)
--- 
### [rec07 · page-4]

# Griffiths - Introduction to Quantum Mechanics (p. 201 of 408)

*(Pantalla: Nov 26, 2:37 PM, zoom 210.3%)*

...energy.

## 5.2.1 Helium

After hydrogen, the simplest atom is helium ($Z = 2$). The Hamiltonian,

$$H = \left\{ -\frac{\hbar^2}{2m}\nabla_1^2 - \frac{1}{4\pi\epsilon_0}\frac{2e^2}{r_1} \right\} + \left\{ -\frac{\hbar^2}{2m}\nabla_2^2 - \frac{1}{4\pi\epsilon_0}\frac{2e^2}{r_2} \right\} + \frac{1}{4\pi\epsilon_0}\frac{e^2}{|\mathbf{r}_1 - \mathbf{r}_2|}, \quad [5.27]$$

[Figura/anotación manuscrita: el término final $\frac{1}{4\pi\epsilon_0}\frac{e^2}{|\mathbf{r}_1 - \mathbf{r}_2|}$ está encerrado con un recuadro amarillo; a la derecha, anotación manuscrita en rojo: $V_{ee}(\vec{r}_1, \vec{r}_2)$]

consists of two *hydrogenic* Hamiltonians (with nuclear charge $2e$), one for electron 1 and one for electron 2, together with a final term describing the repulsion of the two electrons. It is this last term that causes all the problems. If we simply *ignore* it, the Schrödinger equation separates, and the solutions can be written as products of *hydrogen* wave functions:

$$\psi(\mathbf{r}_1, \mathbf{r}_2) = \psi_{nlm}(\mathbf{r}_1)\psi_{n'l'm'}(\mathbf{r}_2), \quad [5.28]$$

only with half the Bohr radius (Equation 4.72), and four times the Bohr energies (Equation 4.70). The total energy would be

$$E = 4(E_{[\text{ilegible}]} + E_{[\text{ilegible}]}) \quad [5.29]$$
--- 
### [rec07 · page-5]

# Hydrogen Atom

$$\mathcal{H}(\vec{r}_1, \vec{r}_2) = -\frac{\hbar^2}{2m}\nabla_{\vec{r}_1}^2 - \frac{\hbar^2}{2m}\nabla_{\vec{r}_2}^2 - \frac{Ze^2}{4\pi\epsilon_0}\frac{1}{r_1} - \frac{Ze^2}{4\pi\epsilon_0}\frac{1}{r_2} + \frac{e^2}{4\pi\epsilon_0|\vec{r}_1 - \vec{r}_2|}$$

$\mathcal{H}_{\text{He}}$

$$Z = 2$$

[En llaves bajo los términos se anota: $\frac{\hbar^2}{2m}\nabla_{\vec{r}_1}^2$ → "K.E. electron 1"; $\frac{\hbar^2}{2m}\nabla_{\vec{r}_2}^2$ → "K.E. electron 2"; $-\frac{Ze^2}{4\pi\epsilon_0 r_1}$ → "$V_{en}(\vec{r}_1)$, $1^{\text{st}}$ electron-nucleus attractive potential"; $-\frac{Ze^2}{4\pi\epsilon_0 r_2}$ → "$V_{en}(\vec{r}_2)$, $2^{\text{nd}}$ electron-nucleus attractive potential"; $\frac{e^2}{4\pi\epsilon_0|\vec{r}_1-\vec{r}_2|}$ → "$V_{ee}(\vec{r}_1,\vec{r}_2)$, electron-electron repulsive potential"]

[Figura: sistema de ejes coordenados con el núcleo $+2e$ en el origen (punto rojo), dos electrones $-e$ (puntos azules) con vectores $\vec{r}_1$ y $\vec{r}_2$ desde el origen, y el vector $\vec{r}_1 - \vec{r}_2$ entre ambos electrones; etiqueta "He atom" señalando el conjunto]

$$\mathcal{H}_{\text{He}}(\vec{r}_1, \vec{r}_2) = \left\{ -\frac{\hbar^2}{2m}\nabla_{\vec{r}_1}^2 - \frac{2e^2}{4\pi\epsilon_0 r_1} \right\} + \left\{ -\frac{\hbar^2}{2m}\nabla_{\vec{r}_2}^2 - \frac{2e^2}{4\pi\epsilon_0 r_2} \right\} + \frac{e^2}{4\pi\epsilon_0|\vec{r}_1 - \vec{r}_2|}$$

[Debajo de las llaves, en azul: "hydrogenic atom ($Z=2$) hamiltonian"]

$$\Psi(\vec{r}_1, \vec{r}_2) = \psi_{nlm}(\vec{r}_1)\,\psi_{n'l'm'}(\vec{r}_2) \quad \left( \text{symmetric wavefunction} \right)$$

[Debajo de $\psi_{nlm}\,\psi_{n'l'm'}$, en morado: "hydrogenic wavefunctions"; a la derecha, en morado: "in singlet state"]

In the ground state, $\chi(\vec{s}) = |100\rangle$ (singlet)

$$\psi_{nlm}(\vec{r}_1) = \psi_{100}(\vec{r}) = \psi_{n'l'm'}(\vec{r}_2)$$

$$\psi_{100}(r) = \frac{Z^{3/2}}{\sqrt{\pi a_0^3}} e^{-r/a_0}$$

[Debajo de $\psi_{100}(r)$, en morado: "1s"]

$$\Psi(\vec{r}_1, \vec{r}_2) = \psi_{100}(r_1)\,\psi_{100}(r_2) = \frac{Z^3}{\pi a_0^3} e^{-2(r_1 + r_2)/a_0} = \frac{8\,e^{-2(r_1 + r_2)/a_0}}{\pi a_0^3}$$
