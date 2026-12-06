# Transcripción VLM — Lecture 40 (rec 03)
**Origen:** 20261117_145814_meeting_record.pdf · 14 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX

--- 
### [rec03 · page-01]

# Lecture 40: Stern-Gerlach Experiment

$-e \longrightarrow$

initial state

$\alpha|\chi_+\rangle + \beta|\chi_-\rangle$

$\alpha, \beta$ are constants

[Figura: Diagrama del experimento Stern-Gerlach. A la izquierda entra un electrón ($-e$ con flecha hacia la derecha) en el estado inicial $\alpha|\chi_+\rangle + \beta|\chi_-\rangle$. En el centro hay un imán dibujado como dos bloques (uno rojo arriba y uno azul abajo) con flechas rojas apuntando hacia arriba entre ellos, etiquetadas $\hat{k}B_0$, indicando el campo magnético $\vec{B}_0$ en dirección $\hat{k}$. El eje horizontal marca los tiempos: $t = 0$ (entrada al imán, región $\hat{\mathcal{H}}_B$) y $t = \tau$ (salida). Debajo del eje de tiempo se indican los estados $|\chi(0)\rangle$, $|\chi(t)\rangle$ y $|\chi(\tau)\rangle$. A la derecha del imán salen dos trayectorias del electrón ($-e^\uparrow$ y $-e^\downarrow$), cada una llegando a una pantalla/detector (dibujados como manchas grises alargadas): la trayectoria superior termina en una flecha hacia arriba $\uparrow$ y la inferior en una flecha hacia abajo $\downarrow$, representando los dos resultados de spin (spin up y spin down).]

$t = 0 \quad \hat{\mathcal{H}}_B \quad t = \tau$

$|\chi(0)\rangle \quad |\chi(t)\rangle \quad |\chi(\tau)\rangle$
--- 
### [rec03 · page-02]

$$\mathcal{H}_B = -\vec{\mu}\cdot\vec{B} = -\gamma(B_0 + \alpha z)S_z \, , \quad 0 \le t \le \tau$$

a time interval $\tau$

[Figura: anotaciones de sustitución en colores debajo de la ecuación principal:
- en morado, debajo de $-\vec{\mu}$: $\gamma\vec{S}$
- en rojo, debajo de $\vec{B}$: $\hat{k}B_0 + \alpha z\,\hat{k}$
- en rojo, debajo: $\alpha \ll 1$]

$$|\chi(t)\rangle = \alpha|\chi_+\rangle e^{-i(E_+\wedge\hbar)t} + \beta|\chi_-\rangle e^{-i(E_-\wedge\hbar)t}$$

from the TDSE, since $\mathcal{H}_B$ is time independent (it just turns on & off)
--- 
### [rec03 · page-03]

$$E_{\pm} = \mp \frac{\hbar}{2} \gamma (B_0 + \alpha z)$$

$$|\chi(t)\rangle = \alpha \, e^{\frac{+\frac{i\hbar}{2}\gamma(B_0+\alpha z)t}{2\hbar}} \, |\chi_+\rangle + \beta \, e^{\frac{-\frac{i\hbar}{2}\gamma(B_0+\alpha z)t}{2\hbar}} \, |\chi_-\rangle$$

[Nota: los exponentes tienen correcciones en rojo tachando el $\hbar$ sobrante; quedan como $e^{\mp \frac{i}{2}\gamma(B_0+\alpha z)t}$ aproximadamente]

$$= \alpha \, e^{\frac{i\gamma B_0 t}{2}} |\chi_+\rangle e^{\frac{i\gamma \alpha z t}{2}} + \beta \, e^{-\frac{i\gamma B_0 t}{2}} |\chi_-\rangle e^{-\frac{i\gamma \alpha z t}{2}}$$

For $t > \gamma$

$$|\chi(z,t)\rangle = \alpha \, e^{\frac{i\gamma B_0 \gamma}{2}} |\chi_+\rangle e^{\frac{i\gamma \alpha z \gamma}{2}} + \beta \, e^{-\frac{i\gamma B_0 \gamma}{2}} |\chi_-\rangle e^{-\frac{i\gamma \alpha z \gamma}{2}}$$

[Nota: hay dos flechas moradas ↓ señalando los exponentes $e^{\frac{i\gamma \alpha z \gamma}{2}}$ y $e^{-\frac{i\gamma \alpha z \gamma}{2}}$]
--- 
### [rec03 · page-04]

# What is the $z$-component of the momentum for $t > \tau$ in the $|\uparrow\rangle$ state $|X_+\rangle$?

$$\langle p_z \rangle_{\pm} = \langle X_\pm | \hat{p}_z | X(z, \tau) \rangle$$

$$= \langle X_\pm | \frac{\hbar \partial}{i\, \partial z} \left[ \alpha\, e^{\frac{i\,\sigma B_0 z}{2}} |X_+\rangle e^{\frac{i\,\sigma_0 z \tau}{2}} + \beta\, e^{-\frac{i\,\sigma B_0 \tau}{2}} |X_-\rangle e^{\frac{-i\,\sigma_0 z \tau}{2}} \right]$$

$$\langle p_z \rangle_{\pm} = \frac{\hbar}{i} \left( \pm \frac{i\,\sigma \tau}{2} \binom{\alpha}{\beta} e^{\frac{+\,i\,\sigma B_0 \tau}{2}} e^{\frac{+\,i\,\sigma_0 z \tau}{2}} \right)$$

$$\langle p_z \rangle_{\pm} = \pm \frac{\hbar\, \sigma \tau}{2} \binom{\alpha}{\beta} e^{\frac{+\,i\,\sigma \tau}{2} (B_0 + \alpha z)}$$

$$\langle X(t) | X_+ \rangle\, p_z\, \langle X_+ | X(t) \rangle \quad = \frac{\hbar\, \sigma \tau}{2}$$

$$|X(t)\rangle \rightarrow e^{\frac{i\,\sigma}{2} B_0 \tau}\, e^{\frac{i\,\sigma}{2} \alpha z \tau} |X_+\rangle$$
--- 
### [rec03 · page-05]

Suppose $|\chi(\tau)\rangle$ is in $|\uparrow\rangle$

$$|\chi(\tau)\rangle \rightarrow e^{\frac{i\gamma}{2}B_0\tau}|\chi_+\rangle \quad e^{\frac{i\gamma}{2}\alpha z \tau}$$

$$\langle p_z \rangle_\uparrow = \langle \chi_+ | e^{-\frac{i\gamma}{2}(B_0+\alpha z)\tau} \left( \frac{\hbar\,\partial}{i\,\partial z} \right) e^{\frac{i\gamma}{2}(B_0+\alpha z)\tau} |\chi_+\rangle$$

$$= \frac{\hbar}{i}\left( \frac{i\gamma\alpha\tau}{2} \right) \langle \chi_+|\chi_+\rangle \; e^{-\frac{i\gamma}{2}(B_0+\alpha z)\tau + \frac{i\gamma}{2}(B_0+\alpha z)\tau}$$

$$\boxed{\;\langle p_z \rangle_\uparrow = \frac{\hbar\gamma\alpha\tau}{2}\;}$$

[Nota al margen en rojo: flechas indicando la cancelación de los exponenciales $e^{-\frac{i\gamma}{2}(B_0+\alpha z)\tau + \frac{i\gamma}{2}(B_0+\alpha z)\tau} = 1$, y tachado del factor $\frac{i}{2}$ parcialmente cancelado con $\frac{1}{i}$]
--- 
### [rec03 · page-06]

# Two Spin ½ Particles

Suppose we have two spin $\frac{1}{2}$ particles, e.g. two electrons

$$\vec{S} = \vec{S}_{(1)} + \vec{S}_{(2)}$$

(con llaves/annotations debajo: $\vec{S}$ = "total spin"; $\vec{S}_{(1)}$ = "spin for particle 1"; $\vec{S}_{(2)}$ = "spin for particle 2")

(en azul, a la derecha:) What spin states can the two particles occupy?

$$\left\{ |\uparrow\uparrow\rangle, \ |\uparrow\downarrow\rangle, \ |\downarrow\uparrow\rangle, \ |\downarrow\downarrow\rangle \right\}$$

(con la etiqueta debajo:) basis

If we apply $S_{z(1)}$ or $S_{z(2)}$ to our basis:

$$S_{z(1)} |\chi_{\pm(1)} \chi_{\pm(2)}\rangle = \pm \frac{\hbar}{2} |\chi_{\pm(1)} \chi_{\pm(2)}\rangle$$

$$\therefore \quad S_{z(2)} |\chi_{\pm(1)} \chi_{\pm(2)}\rangle = \pm \frac{\hbar}{2} |\chi_{\pm(1)} \chi_{\pm(2)}\rangle$$

$$\Rightarrow \ S_{z(1)} + S_{z(2)} \text{ are eigenstates of our basis}$$
--- 
### [rec03 · page-07]

$$S_z|\chi_1\chi_2\rangle = (S_{z(1)} + S_{z(2)})|\chi_1\chi_2\rangle$$
$$= \hbar m_1|\chi_1\chi_2\rangle + \hbar m_2|\chi_1\chi_2\rangle$$
$$= \hbar(m_1 + m_2)|\chi_1\chi_2\rangle$$

$$|\chi_1\chi_2\rangle = |s_1 m_1, s_2 m_2\rangle$$

$$S_z|\uparrow\uparrow\rangle = \hbar\left(\frac{1}{2} + \frac{1}{2}\right)|\uparrow\uparrow\rangle = \hbar|\uparrow\uparrow\rangle \Bigg\} \begin{gathered} m = 1 \\ p = \frac{1}{4} \end{gathered}$$

$$S_z|\uparrow\downarrow\rangle = \hbar\left(\frac{1}{2} - \frac{1}{2}\right)|\uparrow\downarrow\rangle = 0 \Bigg\} \begin{gathered} m = 0 \\ p = \frac{1}{2} \end{gathered}$$

$$S_z|\downarrow\uparrow\rangle = \hbar\left(-\frac{1}{2} + \frac{1}{2}\right)|\downarrow\uparrow\rangle = 0 \Bigg\} \begin{gathered} m = 0 \\ p = \frac{1}{2} \end{gathered}$$

$$S_z|\downarrow\downarrow\rangle = \hbar\left(-\frac{1}{2} - \frac{1}{2}\right)|\downarrow\downarrow\rangle = -\hbar|\downarrow\downarrow\rangle \Bigg\} \begin{gathered} m = -1 \\ p = \frac{1}{4} \end{gathered}$$

*Anotación lateral (en morado):* degeneracy $= 2^{\text{tot}}$ = 4
--- 
### [rec03 · page-08]

$$S_1 = S_2 = \frac{1}{2}$$

$$|S_1 + S_2, m_1 + m_2\rangle = \begin{cases} |1\ 1\rangle & |\uparrow\uparrow\rangle \\ |1\ 0\rangle & \frac{|\uparrow\downarrow\rangle + |\downarrow\uparrow\rangle}{\sqrt{2}} \\ |1\ -1\rangle & |\downarrow\downarrow\rangle \end{cases} \quad S = 1 \text{ triplet}$$

$$m_1, m_2 \in \left\{ -\frac{1}{2}, \frac{1}{2} \right\}$$

[Figura: recuadro destacado en amarillo que contiene:]

$$|\beta_{00}\rangle = \frac{|\uparrow\downarrow\rangle + |\downarrow\uparrow\rangle}{\sqrt{2}}$$

Bell State

Maximally Entangled
--- 
### [rec03 · page-09]

$$S_-|\uparrow\uparrow\rangle = S_-^{(1)}|\uparrow\rangle|\uparrow\rangle + |\uparrow\rangle S_-^{(2)}|\uparrow\rangle$$

$$= \hbar\,|\downarrow\rangle|\uparrow\rangle + |\uparrow\rangle\,\hbar\,|\downarrow\rangle$$

$$= \hbar\left(|\downarrow\uparrow\rangle + |\uparrow\downarrow\rangle\right)$$
--- 
### [rec03 · page-10]

$$m = 0 \,, \qquad |00\rangle = \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}} \,\Big\}\ \begin{matrix} S=0 \\ \text{singlet} \\ \text{state} \end{matrix}$$

$(\vec{S}_{(1)} + \vec{S}_{(2)}) \cdot (\vec{S}_{(1)} + \vec{S}_{(2)})$ → [Figura: corchetes azules alrededor de $(\vec{S}_{(1)}+\vec{S}_{(2)})$ con anotación de los índices (1) y (2)]

$$\vec{S}^2 = S_{(1)}^2 + S_{(2)}^2 + 2\vec{S}_{(1)} \cdot \vec{S}_{(2)}$$

[anotación en rojo con flecha: "phase factor"]

$$(S_{(1)}^2 + S_{(2)}^2)\ \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}} + 2\vec{S}_{(1)} \cdot \vec{S}_{(2)} \left( \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}} \right)$$

$$= \frac{S_{(1)}^2 |\uparrow\rangle |\downarrow\rangle + |\uparrow\rangle S_{(2)}^2 |\downarrow\rangle - S_{(1)}^2 |\downarrow\rangle |\uparrow\rangle - |\downarrow\rangle S_{(2)}^2 |\uparrow\rangle}{\sqrt{2}}$$

[anotación en rojo con flecha: "$\to 0$"]

$$= \hbar^2 \big( s_1(s_1+1) - s_1(s_1+1) \big)\ \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}} + \hbar^2 \big( s_2(s_2+1) - s_2(s_2+1) \big) \left( \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}} \right)$$

[anotación en rojo con flecha: "$\to 0$"]

$$= 0 \quad \Longrightarrow \quad \boxed{S = 0}$$

[Figura: recuadro remarcado en amarillo con lo siguiente:]

$$\beta_{01} = \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}}$$

Bell State

Maximally Entangled
--- 
### [rec03 · page-11]

$$\vec{S}_{(1)} \cdot \vec{S}_{(2)} \, |\uparrow\downarrow\rangle = \left( S_{x(1)} S_{x(2)} + S_{y(1)} S_{y(2)} + S_{z(1)} S_{z(2)} \right) |\uparrow\downarrow\rangle$$

$$= \left( \frac{\hbar}{2} \right)^{2} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix} + \frac{\hbar^{2}}{4} \sigma_{y} \begin{pmatrix} 1 \\ 0 \end{pmatrix} \sigma_{y} \begin{pmatrix} 0 \\ 1 \end{pmatrix} + \frac{\hbar^{2}}{4} \sigma_{z} \begin{pmatrix} 1 \\ 0 \end{pmatrix} \sigma_{z} \begin{pmatrix} 0 \\ 1 \end{pmatrix}$$

[Figura: anotaciones en morado sobre la línea anterior — $\sigma_x$ apuntando a la primera matriz de Pauli, y flechas moradas señalando los vectores $|x\rangle$ (ket $\begin{pmatrix}1\\0\end{pmatrix}$ y $\begin{pmatrix}0\\1\end{pmatrix}$)]

$$= \left( \frac{\hbar}{2} \right)^{2} \left( |\downarrow\uparrow\rangle + i(-i)\,|\downarrow\uparrow\rangle - |\uparrow\downarrow\rangle \right)$$

[Figura: una flecha roja tacha el término intermedio $i(-i)$ en la ecuación anterior]

$$= \frac{\hbar^{2}}{4} \left( 2|\downarrow\uparrow\rangle - |\uparrow\downarrow\rangle \right)$$

$$\therefore \quad \vec{S}_{(1)} \cdot \vec{S}_{(2)} \, |\downarrow\uparrow\rangle = \frac{\hbar^{2}}{4} \left( 2|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle \right)$$

$$\vec{S}_{(1)} \cdot \vec{S}_{(2)} \left( \frac{|\uparrow\downarrow\rangle + |\downarrow\uparrow\rangle}{\sqrt{2}} \right) = \frac{\hbar^{2}}{4} \left( \frac{(2-1)|\uparrow\downarrow\rangle + (2-1)|\downarrow\uparrow\rangle}{\sqrt{2}} \right)$$

[Figura: flechas rojas sobre los factores $(2-1)$ en la ecuación anterior, indicando la resta $2-1$]

$$= \frac{\hbar^{2}}{4} \left( \frac{|\uparrow\downarrow\rangle + |\downarrow\uparrow\rangle}{\sqrt{2}} \right)$$

$$\vec{S}_{(1)} \cdot \vec{S}_{(2)} \, |10\rangle = \frac{\hbar^{2}}{4} |10\rangle$$
--- 
### [rec03 · page-12]

$$\vec{S}_{(1)} \cdot \vec{S}_{(2)} \, |00\rangle = \vec{S}_{(1)} \cdot \vec{S}_{(2)} \left( \frac{| \uparrow \downarrow \rangle - | \downarrow \uparrow \rangle}{\sqrt{2}} \right)$$

$$= \left( \frac{2|\downarrow \uparrow \rangle - |\uparrow \downarrow \rangle - 2|\uparrow \downarrow \rangle + |\downarrow \uparrow \rangle}{\sqrt{2}} \right) \frac{\hbar^2}{4}$$

$$= -\frac{3\hbar^2}{4} \left( \frac{|\uparrow \downarrow \rangle - |\downarrow \uparrow \rangle}{\sqrt{2}} \right) = -\frac{3\hbar^2}{4} |00\rangle$$
--- 
### [rec03 · page-13]

$$S^2|110\rangle = S_{(1)}^2|110\rangle + S_{(2)}^2|110\rangle + 2\vec{S}_1\cdot\vec{S}_2|110\rangle$$

$$= \frac{3\hbar^2}{4}|110\rangle + \frac{3\hbar^2}{4}|110\rangle + \frac{2\hbar^2}{4}|110\rangle$$

[Término tachado en rojo: $\frac{\hbar^2}{2}$ sobre $\frac{2\hbar^2}{4}$ — corrección/cancelación marcada en rojo]

$$= 2\hbar^2|110\rangle = \hbar^2 s(s+1)|110\rangle$$

$$(S=1)$$

$$|110\rangle = \frac{|\uparrow\downarrow\rangle + |\downarrow\uparrow\rangle}{\sqrt{2}} \quad \text{triplet state}$$
--- 
### [rec03 · page-14]

$$S^2|100\rangle = S_{(1)}^2|100\rangle + S_{(2)}^2|100\rangle + 2\vec{S}_{(1)}\cdot\vec{S}_{(2)}|100\rangle$$

$$= \frac{3\hbar^2}{4}|100\rangle + \frac{3\hbar^2}{4}|100\rangle + 2\left(-\frac{3\hbar^2}{4}\right)|100\rangle$$

(Nota: los tres términos $\frac{3\hbar^2}{4}$ y $-\frac{3\hbar^2}{4}$ aparecen tachados en rojo)

$$= 0 = \hbar^2 \cdot s(s+1)|100\rangle$$

$$\boxed{s = 0}$$

$$|100\rangle = \frac{|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle}{\sqrt{2}}$$

$s = 0$
singlet
