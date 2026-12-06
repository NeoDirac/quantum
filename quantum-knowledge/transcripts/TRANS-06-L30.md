# Transcripción VLM — Lecture 30 (rec 06)
**Origen:** 20261020_150224_meeting_record.pdf · 8 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec06 · page-1]

# Lecture 30: H atom

So, if we take the power series of $v(\rho)$ to infinite order, our sol'n for $u(\rho)$ diverges for $\rho \gg 1$

$\Rightarrow$ We must truncate the series for $v(\rho)$ after a finite # of terms.

Recursion Relation:
$$a_{k+1} = \frac{2\,a_k\,[k+\ell+1-\rho_0/2]}{(k+1)\,[k+2(\ell+1)]}$$

To truncate the series:

$$k+\ell+1-\rho_0/2 = 0$$

$$\rho_0 = 2k+2(\ell+1) = \frac{me^2}{2\pi\epsilon_0\hbar^2 K} \Rightarrow \boxed{\rho_0 = n}$$

$$k+\ell+1 = \frac{me^2}{4\pi\epsilon_0\hbar^2} \cdot \frac{1}{\sqrt{-2mE}}$$

(con $K$ tachado en $\sqrt{-2mE}$, y $n$ señalado sobre $k+\ell+1$)

$$-2mE = \left(\frac{me^2}{4\pi\epsilon_0\hbar\,(k+\ell+1)}\right)^2$$

$$E = -\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2\,(k+\ell+1)^2}$$

(con $n \in \mathbb{N}$ señalado sobre $(k+\ell+1)^2$)

$$E = -\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2} \cdot \frac{1}{n^2} = -\frac{Ha}{2n^2} = -\frac{Ryd}{n^2}$$

(con el factor $\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2}$ resaltado en amarillo; nota debajo: "1 Ha of energy")

Hartree $= \dfrac{me^4}{(4\pi\epsilon_0)^2\hbar^2} = 2\,$Rydberg
--- 
### [rec06 · page-2]

Ground state energy

$$E_1 = -\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2} = -\frac{\text{Ha}}{2} = -\text{Ryd} \approx -13.6\ \text{eV}$$

$$E_n = \frac{E_1}{n^2}, \quad n \in \mathbb{N}$$

[Figura: diagrama de niveles de energía del hidrógeno. Eje vertical de energía con niveles etiquetados a la izquierda: $n=3\ E_3$, $n=2\ E_2$, $n=1\ E_1$. Un "0" en la parte superior del eje. A la derecha de cada nivel se muestran los subniveles con sus números cuánticos:]

- Nivel $n=3$: $E_3$ — $m=0,\ \ell=0$; $\ \ m=0,\ \ell=1$; $\ \ m=1,\ \ell=1$; $\ \ m=-1,\ \ell=1$; $\ \ m=-2,\ -1,\ 0,\ +1,\ +2$ con $\ell=2$ (llave que agrupa: $3d$)
- Nivel $n=2$: $E_2$ — $\ell=0$ (2s, en morado, con flecha etiquetada $n$); $\ \ \ell=1$: $2p_x$, $2p_y$, $2p_z$ (en morado). Nota en morado: "angular momentum quantum #". Junto a $2p_y$ y $2p_z$: $Y_1^0(\theta,\phi)$ y $Y_1^{-1}(\theta,\phi)$
- Nivel $n=1$: $E_1$ — $\ell=0$ — $-13.6\,\text{eV} = -\text{Ryd}$; en morado: $1s$ con flecha etiquetada $n$

$n = k + l + \ell$
--- 
### [rec06 · page-3]

$$\rho v''(\rho) + 2(\ell+1-\rho)v'(\rho) + \left[\rho_0 - 2(\ell+1)\right]v(\rho) = 0$$

$$\rho_0 = 2n$$

$$\rho v''(\rho) + 2(\ell+1-\rho)v'(\rho) + 2[n-\ell-1]v(\rho) = 0$$

let $m = \ell+1$

$$\rho v''(\rho) + 2(m-\rho)v'(\rho) + 2[n-m]v(\rho) = 0$$

$$v(\rho) = L_n^m(2\rho)$$

$$v'(\rho) = L_n^{\prime m}(2\rho) \cdot 2$$

$$v''(\rho) = L_n^{\prime\prime m}(2\rho) \cdot 4$$
--- 
### [rec06 · page-4]

$$\psi_{nlm}(r,\theta,\varphi) = R_{nlm}(r) \cdot Y_l^m(\theta,\varphi)$$

$$= N \frac{u(r)}{r} Y_l^m(\theta,\varphi)$$

$$= N\chi \cdot \rho^{l+1} e^{-\rho} v(\rho) \, Y_l^m(\theta,\varphi)$$

(en $v$ hay una corrección con trazo rojo: la $\rho$ del exponente queda tachada/modificada)

$$= N\chi \rho^l e^{-\rho} L_{n-(l+1)}^{2l+1}(2\rho) \, Y_l^m(\theta,\varphi)$$

$\uparrow$

*Laguerre Polynomials*
--- 
### [rec06 · page-5]

Oct 20 2:27 PM

**Spiegel - Mathematical Handbook.djvu** (página 162 de 278, zoom 265.7%)

# ASSOCIATED LAGUERRE POLYNOMIALS

...tions of 29.1 for nonnegative integers $m$ and $n$ are given by the associated Laguer... [texto cortado por el borde de la pantalla: "tions of 29.1..." y "...Laguer..."]

$$L_n^m(x) = \frac{d^m}{dx^m} L_n(x)$$

[Figura: la ecuación anterior está resaltada con un marcador amarillo / recuadro dibujado a mano]

...$(x)$ are Laguerre polynomials [see page 153].

$$L_n^0(x) = L_n(x)$$

$$L_n^m(x) = 0 \qquad \text{if } m > n$$

# SPECIAL ASSOCIATED LAGUERRE POLYNOMIALS

[Nota: la imagen es una captura de pantalla de un visor de PDF (Spiegel - Mathematical Handbook.djvu), no un apunte manuscrito; solo hay una anotación hecha a mano: el recuadro amarillo alrededor de la definición $L_n^m(x) = \frac{d^m}{dx^m} L_n(x)$]
--- 
### [rec06 · page-6]

La imagen contiene únicamente una hoja de papel cuadriculado en blanco, sin ningún contenido manuscrito, texto, ecuaciones, diagramas ni encabezados visibles.

No hay nada que transcribir.
--- 
### [rec06 · page-7]

# LAGUERRE POLYNOMIALS

…1, 2, … then solutions of Laguerre's equation are Laguerre polynomials $L_n(x)$ and …*formula*.

$$L_n(x) \;=\; e^x \frac{d^n}{dx^n}\left(x^n e^{-x}\right)$$

[Figura: la ecuación anterior está encuadrada/resaltada con un trazo amarillo hecho a mano]

# SPECIAL LAGUERRE POLYNOMIALS

… = 1

**28.6**  $L_3(x) \;=\; -x^3 + 9x^2 - 18x + 6$
--- 
### [rec06 · page-8]

$$\Upsilon_{nlm} \equiv N \; e^{-\frac{r}{n a_0}} \left(\frac{2r}{n a_0}\right)^{l} \, L^{2l+1}_{n-l-1}\!\left(\frac{2r}{n a_0}\right) Y_l^m(\theta, \varphi)$$

*Nota en morado sobre el exponente:* $\frac{r}{n a_0}$, sobre el paréntesis: $(2\rho)^l$, sobre el argumento de $L$: $2\rho$

$$\chi = \sqrt{\frac{-2mE}{\hbar}} = \sqrt{\frac{2\,\hbar a}{n}} \; \; \text{[tachado en rojo]} \; = \sqrt{\frac{\hbar a}{n}} = \frac{1}{n a_0}$$

$a_0$ is the unit of length in atomic units, i.e. a Bohr.

$$\boxed{2\rho = 2\chi r = \frac{2r}{n a_0}}$$