# Transcripción VLM — Lecture 38 (rec 10)
**Origen:** 20261112_145135_meeting_record.pdf · 16 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec10 · page-01]

# Lecture 38: Spin

## Spin States: $|s, m_s\rangle$

(total spin of the spin) (z-component)

## For Spin $\frac{1}{2}$ Particles

(Electrons, Protons, Neutrons, etc.)

$$|\tfrac{1}{2}, \pm\tfrac{1}{2}\rangle = |s, m_s\rangle$$

Let $|\chi_+\rangle = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $|\chi_-\rangle = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$

where $|\chi_\pm\rangle = |\tfrac{1}{2}, \pm\tfrac{1}{2}\rangle = |\pm\rangle = \{|{\uparrow}\rangle, |{\downarrow}\rangle\}$

In this basis:

$$S^2 |\chi_\pm\rangle = \hbar^2 s(s+1)|\chi_\pm\rangle = \tfrac{3}{4}\hbar^2 |\chi_\pm\rangle$$

so in the $|\chi_\pm\rangle$ basis:

$$S^2 = \frac{3}{4}\hbar^2 \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \frac{3}{4}\hbar^2$$

$$S_z |\chi_\pm\rangle = \hbar m_s |\chi_\pm\rangle = \pm \tfrac{\hbar}{2} |\chi_\pm\rangle$$

$$S = \frac{\hbar}{2}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \frac{\hbar}{2}\sigma_z$$

$\sigma_z$ = Z Pauli Matrix

$$S_+|\chi_-\rangle = \hbar|\chi_+\rangle \;,\quad S_-|\chi_+\rangle = \hbar|\chi_-\rangle$$
$$S_+|\chi_+\rangle = \hbar|\chi_+\rangle \;,\quad S_-|\chi_-\rangle = 0$$

(Note: transcribed as written)

$$S_x = \frac{S_+ + S_-}{2} \;,\quad S_y = \frac{S_+ - S_-}{2i}$$

$$S_x|\chi_+\rangle = \frac{\hbar}{2}|\chi_-\rangle \quad S_y|\chi_+\rangle = \frac{\hbar}{2i}|\chi_-\rangle$$

$$S_x|\chi_-\rangle = \frac{\hbar}{2}|\chi_+\rangle \quad S_y|\chi_-\rangle = \frac{\hbar}{2i}|\chi_+\rangle$$

$$S_x = \frac{\hbar}{2}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \frac{\hbar}{2}\sigma_x$$

$\sigma_x$ = X Pauli Matrix

$$S_y = \frac{\hbar}{2i}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = \frac{\hbar}{2}\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = \frac{\hbar}{2}\sigma_y$$

$\sigma_y$ = Y Pauli Matrix

$$(S_x, S_y, S_z) = \frac{\hbar}{2}\begin{pmatrix} \sigma_x, \sigma_y, \sigma_z \end{pmatrix}$$

$$\vec{S} = \frac{\hbar}{2}\vec{\sigma}$$

(σ = tensor)
--- 
### [rec10 · page-02]

If we measure $S^2$, $\langle S^2 \rangle = \frac{3\hbar^2}{4}$

$$\langle S_z \rangle = \frac{\frac{\hbar}{2} - \frac{\hbar}{2}}{2} = 0$$

$$|S_z - \lambda I| = 0$$

$$\det \left| \begin{pmatrix} \frac{\hbar}{2} - \lambda & 0 \\ 0 & -\frac{\hbar}{2} - \lambda \end{pmatrix} \right| = 0$$

$$\left(\frac{\hbar}{2} - \lambda\right)\left(-\frac{\hbar}{2} - \lambda\right) = 0$$

$$\lambda^2 - \frac{\hbar^2}{4} = 0 \Rightarrow \lambda = \pm \frac{\hbar}{2} \quad \text{← eigenvalues}$$

$$\langle S_z \rangle = \frac{\hbar}{2}\cdot\frac{1}{2} - \frac{\hbar}{2}\cdot\frac{1}{2} = 0$$

$$= \sum_n \lambda_n p_n = \sum_n \frac{\lambda_n}{2} = 0$$
--- 
### [rec10 · page-03]

$\langle S_x \rangle$?

$$S_x = \frac{\hbar}{2}\sigma_x = \frac{\hbar}{2}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$

$$\det|S_x - \lambda I| = 0$$

$$\det\left|\begin{pmatrix} -\lambda & \frac{\hbar}{2} \\ \frac{\hbar}{2} & -\lambda \end{pmatrix}\right| = 0$$

$$\lambda^2 - \frac{\hbar^2}{4} = 0$$

$$\lambda = \pm\frac{\hbar}{2}$$

$$\langle S_x \rangle = \frac{\hbar}{2}\cdot\frac{1}{2} - \frac{\hbar}{2}\cdot\frac{1}{2} = 0$$

What are the eigenvectors of $S_x$?

$$S_z = \{|\uparrow\rangle, |\downarrow\rangle\} = \{|\chi_+\rangle, |\chi_-\rangle\}$$
--- 
### [rec10 · page-04]

$$\begin{pmatrix} M \end{pmatrix} \begin{pmatrix} \alpha \\ \beta \end{pmatrix} = \lambda \begin{pmatrix} \alpha \\ \beta \end{pmatrix}$$

$$\frac{\hbar}{2}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} \alpha \\ \beta \end{pmatrix} = \pm\frac{\hbar}{2}\begin{pmatrix} \alpha \\ \beta \end{pmatrix}$$

$$\sigma_x \quad \beta = \pm\alpha$$
$$\alpha = \pm\beta$$

$(+)\ \alpha = \beta$, Normalization: $|\alpha|^2 + |\beta|^2 = 1$

$$2|\alpha|^2 = 1$$

$$\alpha = \frac{1}{\sqrt{2}} \quad (\text{w.l.o.g})$$

$$\beta = \alpha$$

$$|+\rangle = \frac{|\uparrow\rangle + |\downarrow\rangle}{\sqrt{2}}$$

$(-)\ \alpha = -\beta,\ 2|\alpha|^2 = 1$

$$\alpha = \frac{1}{\sqrt{2}}, \quad (\text{w.l.o.g.})$$

$$\beta = -\alpha = -\frac{1}{\sqrt{2}}$$

$$|-\rangle = \frac{|\uparrow\rangle - |\downarrow\rangle}{\sqrt{2}}$$
--- 
### [rec10 · page-05]

Para $S_x$:

$$\{|\pm\rangle\} = \left\{ \frac{|\uparrow\rangle + |\downarrow\rangle}{\sqrt{2}}, \frac{|\uparrow\rangle - |\downarrow\rangle}{\sqrt{2}} \right\} = \left\{ \frac{|\chi_+\rangle + |\chi_-\rangle}{\sqrt{2}}, \frac{|\chi_+\rangle - |\chi_-\rangle}{\sqrt{2}} \right\}$$

$$S_x |+\rangle = \frac{\hbar}{2} |+\rangle$$

$$S_x |-\rangle = -\frac{\hbar}{2} |-\rangle$$

superpositions of $|\uparrow\rangle + |\downarrow\rangle$
--- 
### [rec10 · page-06]

[Figura: esfera de Bloch dibujada en azul sobre papel cuadriculado, con ejes etiquetados $x$ (hacia el observador, abajo a la izquierda), $y$ (hacia la derecha) y $z$ (hacia arriba; el eje $z$ lleva una anotación "a" junto a la etiqueta). Los estados sobre la esfera: $|\uparrow\rangle$ en el polo norte azul (etiquetado también $|\uparrow\rangle$ en azul), $|\downarrow\rangle$ en el polo sur azul, $|i\rangle$ en el lado derecho (verde) y $|-i\rangle$ en el lado izquierdo (verde). Puntos rojos intermedios etiquetados $|+\rangle$ (abajo a la izquierda del ecuador, en rojo) y $|-\rangle$ (arriba a la derecha, en rojo). Flechas rojas curvas rotaciónales marcadas con $H$: una desde $|-\rangle$ hacia $|\uparrow\rangle$ pasando por el ecuador, otra desde $|-\rangle$ hacia abajo hacia $|\downarrow\rangle$, y una tercera con $H$ en el lado derecho inferior. Flechas verdes a lo largo del ecuador con etiquetas de ángulo $\pi/8$ (aparece dos veces: "π/8" en verde cerca del lado izquierdo y "π/8" en verde en el frente del ecuador). Las flechas verdes representan rotaciones sobre el ecuador de la esfera entre los estados $|-i\rangle$ y $|i\rangle$.]
--- 
### [rec10 · page-07]

# Hadamard Gate

$$H = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2} \begin{pmatrix} 1+1 & 1-1 \\ 1-1 & 1+1 \end{pmatrix}$$

[Figura: flechas en rojo (anotación) sobre los elementos de la matriz resultado: el elemento superior izquierdo apunta hacia "$\to 2$", el elemento superior derecho apunta hacia "$\to 0$", el elemento inferior izquierdo apunta hacia "$\to 0$", y el elemento inferior derecho apunta hacia "$\to 2$"; indican los valores resultantes de cada suma/resta]

$$= \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I$$

$$H \, |\uparrow\rangle = |+\rangle$$

$$H \, |\downarrow\rangle = |-\rangle$$
--- 
### [rec10 · page-08]

$$S_y = \frac{\hbar}{2}\sigma_y = \frac{\hbar}{2}\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}$$

$$\det\left|\begin{pmatrix} -\lambda & -i\frac{\hbar}{2} \\ i\frac{\hbar}{2} & -\lambda \end{pmatrix}\right| = 0$$

$$\lambda^2 - \hbar^2/4 = 0$$

$$\lambda = \pm\frac{\hbar}{2}$$
--- 
### [rec10 · page-09]

$$\frac{\hbar}{2}\begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}\begin{pmatrix} \alpha \\ \beta \end{pmatrix} = \pm\frac{\hbar}{2}\begin{pmatrix} \alpha \\ \beta \end{pmatrix}$$

$$-i\beta = \pm\alpha$$

$$i\alpha = \pm\beta$$

$(+)$: $\alpha = -i\beta$

$$i\alpha = \beta$$

$$\alpha = \frac{1}{\sqrt{2}}, \quad \beta = \frac{i}{\sqrt{2}}$$

$$|+i\rangle = \frac{|\uparrow\rangle + i|\downarrow\rangle}{\sqrt{2}}$$

$(-)$: $-\alpha = -i\beta$

$$i\alpha = -\beta$$

$$\alpha = \frac{1}{\sqrt{2}}, \quad \beta = -\frac{i}{\sqrt{2}}$$

$$|-i\rangle = \frac{|\uparrow\rangle - i|\downarrow\rangle}{\sqrt{2}}$$
--- 
### [rec10 · page-10]

$$\frac{W}{8} = S = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}$$

$$S|+\rangle = |i\rangle$$
$$S|-\rangle = |-i\rangle$$
$$S|\uparrow\rangle = |\uparrow\rangle$$
$$S|\downarrow\rangle = i|\downarrow\rangle = |\downarrow\rangle$$

*gobal phase* (anotación en rojo, con la $i$ de $S|\downarrow\rangle$ tachada y señalada con una línea)
--- 
### [rec10 · page-11]

Example: $|X\rangle = \frac{1}{\sqrt{6}} \begin{pmatrix} 1+i \\ 2 \end{pmatrix}$ ← *normalized*

Check: $\langle X | X \rangle = \frac{1}{6} (1+i, \; 2)^* \begin{pmatrix} 1+i \\ 2 \end{pmatrix}$

We **must** have a normalized eigenfunction to obtain well-defined expectation values.

$$= \frac{1}{6} \left( (1+i)^*(1+i) + 2 \cdot 2 \right)$$

$$= \frac{1}{6} \left( 2 + 4 \right) = 1$$
--- 
### [rec10 · page-12]

Probability of measuring $\frac{\hbar}{2}$?

$$P_{\uparrow} = |\langle \chi_+ | \chi \rangle|^2 = \left| \frac{1+i}{\sqrt{6}} \right|^2 = \frac{(1+i)(1-i)}{6} = \frac{2}{6} = \frac{1}{3}$$

$$P_{\downarrow} = |\langle \chi_- | \chi \rangle|^2 = \left| \frac{2}{\sqrt{6}} \right|^2 = \frac{4}{6} = \frac{2}{3}$$

Expectation value: $\frac{\hbar}{2} \cdot \frac{1}{3} - \frac{\hbar}{2} \cdot \frac{2}{3} = -\frac{\hbar}{6}$

[Figura: los resultados $\frac{1}{3}$ y $\frac{2}{3}$ están destacados con recuadros amarillos]
--- 
### [rec10 · page-13]

What is the probability of measuring $\hbar/2$ via $S_x$?

$$P_{|+\rangle} = |\langle + | \chi \rangle|^2 = \left| \frac{\langle \uparrow | + \langle \downarrow |}{\sqrt{2}} \cdot \frac{(1+i)|\uparrow\rangle + 2|\downarrow\rangle}{\sqrt{6}} \right|^2$$

$$= \left| \frac{1}{\sqrt{3}} \left( \frac{1+i}{2} + \frac{2}{2} \right) \right|^2$$

$$= \left| \frac{3+i}{2\sqrt{3}} \right|^2 = \frac{9+1}{4 \cdot 3} = \frac{10}{12} = \frac{5}{6}$$

probability of $S_x |\chi\rangle = \frac{\hbar}{2} |+\rangle$
--- 
### [rec10 · page-14]

$\langle \uparrow | \uparrow \rangle = 1 = \langle \downarrow | \downarrow \rangle, \quad \langle \uparrow | \downarrow \rangle = 0$

$$P_{\uparrow} = |\langle - | \chi \rangle|^2 = \left| \frac{\langle \uparrow | - \langle \downarrow |}{\sqrt{2}} \cdot \frac{(1+i)|\uparrow\rangle + 2|\downarrow\rangle}{\sqrt{6}} \right|^2$$

$$= \left| \frac{(1+i) - 2}{2\sqrt{3}} \right|^2 = \left| \frac{i - 1}{2\sqrt{3}} \right|^2 = \frac{1+1}{4 \cdot 3} = \frac{2}{12} = \frac{1}{6}$$

[Figura: el resultado final $\frac{1}{6}$ está resaltado/circulado en amarillo]
--- 
### [rec10 · page-15]

Expectation value of $S_x$

$$\langle \chi | S_x | \chi \rangle = \frac{\hbar}{2}\cdot\frac{5}{6} - \frac{\hbar}{2}\cdot\frac{1}{6} = \frac{4\hbar}{2\cdot 6} = \frac{\hbar}{3}$$

[Encerrado en amarillo: $\frac{\hbar}{3}$, con una flecha de doble punta apuntando hacia este resultado]

$$\langle \chi | \frac{\hbar}{2}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} | \chi \rangle$$

$$= \frac{(1-i)\langle \uparrow | + 2\langle \downarrow |}{\sqrt{6}} \cdot \frac{\hbar}{2} \cdot \frac{2|\uparrow\rangle + (1+i)|\downarrow\rangle}{\sqrt{6}}$$

$$= \frac{\hbar}{12}\left[ 2 - 2i + 2 + 2i \right] = \frac{\hbar}{12} \times 4 = \frac{\hbar}{3}$$

[Encerrado en amarillo: $\frac{\hbar}{3}$; los términos $-2i$ y $+2i$ aparecen tachados en rojo, indicando su cancelación]
--- 
### [rec10 · page-16]

Start in $|\uparrow\rangle$ — What is the $x$-component of spin?

$$S_x|\uparrow\rangle = \frac{\hbar}{2}\sigma_x|\uparrow\rangle = \frac{\hbar}{2}|\downarrow\rangle$$

$$S_x = \frac{S_+ + S_-}{2}$$

$$S_x|\downarrow\rangle = -\frac{\hbar}{2}|\uparrow\rangle$$

$S_z$: $|\uparrow\rangle$ — $\frac{\hbar}{2}, \frac{\hbar}{2}, \frac{\hbar}{2}, \frac{\hbar}{2}, \cdots$ — $S_z$: $|+\rangle, |-\rangle, |+\rangle,$ — $\frac{\hbar}{2}, -\frac{\hbar}{2}, \frac{\hbar}{2}$

$S_x$: $|\uparrow\rangle |\downarrow\rangle |\uparrow\rangle |\downarrow\rangle$ — $\frac{\hbar}{2}, -\frac{\hbar}{2}, \frac{\hbar}{2}, -\frac{\hbar}{2}, \cdots$ — $S_x$: $|+\rangle, |+\rangle$ — $\frac{\hbar}{2}, \frac{\hbar}{2},$

$$\frac{\hbar}{2}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} \end{pmatrix} = \frac{\hbar}{2}\,\frac{|\uparrow\rangle - |\downarrow\rangle}{\sqrt{2}} = \frac{\hbar}{2}|-\rangle$$