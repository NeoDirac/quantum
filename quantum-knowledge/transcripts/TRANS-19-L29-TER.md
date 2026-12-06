# Transcripción VLM — Lecture 29 — TERCERA grabación (rec 10)
**Origen:** Lecture 29.1.pdf · 13 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX
**Nota: archivo titulado "Lecture 29.1" — es una tercera sesión de la Lecture 29 del Grupo 1 (H atom in 3D); se conserva completa; el análisis permanece unificado en LECTURE_29.md.**

--- 
### [rec10 · page-01]

# Transcripción de apuntes

[Figura: diagrama de bloques de un programa, con tres cajas conectadas por flechas]

Entradas (flechas apuntando hacia abajo hacia la caja "User Interface"):
- user
- pickle file
- $eV$, Å, user
- $kJ$, $nm$
- $\Delta x$
- $L$, $x$, $y$

**Caja: User Interface**

Flecha (ida) User Interface → TISE, etiquetada:
- $V$
- $\Delta x$

Flecha (regreso) TISE → User Interface, etiquetada:
- $\psi_n$, $E_n$

**Caja: TISE**
- atomic units: $2l$ [posiblemente $\ell$], $a_0$, Ha

**Caja: Interpolater** (conectada con flechas de ida y vuelta ↓ ↑ con User Interface)

Flecha desde User Interface hacia Graphical Display (arco superior, etiqueta "user")

**Caja: Graphical Display**
- $\psi_n$, $E_n$
- Å, eV

Conversiones (debajo de Graphical Display):
$$a_0 \times 0.529177 = \text{Å}$$
$$Ha \times 27.211386 = eV$$

[Figura: gráfica de ejes — eje vertical etiquetado "Energy (eV)", eje horizontal etiquetado "$x$ (Å)"]
--- 
### [rec10 · page-02]

# Lecture 29: H atom in 3D

$$\hat{\mathcal{H}}_{Bohr} = -\frac{\hbar^2}{2m}\nabla_{rot}^2 - \frac{e^2}{4\pi\epsilon_0 r}$$

*(anotación en morado, a la derecha):* Bohr-Oppenheimer approx, H-atom Hamiltonian

*(llave bajo el segundo término):* $V(r)$ $\Rightarrow$ no angular dependence in potential

$$\Psi(r,\theta,\varphi) = R_{nlm}(r)\, Y_\ell^m(\theta,\varphi)$$

*(subrayado en morado):* spherical harmonics

Let $u_{nlm}(r) = r\,R_{nlm}(r)$

$$u''(\rho) = \left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right]u(\rho) \quad (\text{TISE}_\rho)$$

*(ecuación anterior resaltada en amarillo)*

$$\rho = \chi\, r, \qquad K = \frac{\sqrt{2mE}}{\hbar}, \qquad E < 0 \ \ \text{for bound states}$$

*(encerrado en rojo):*

$$\rho_0 = \frac{m e^2}{2\pi\epsilon_0 \hbar^2 K}$$

$$= \frac{2}{\chi} \ \text{in a.u.}$$
--- 
### [rec10 · page-03]

Suppose $\rho_0 \ll \rho$, $\rho \gg 1$, $\rho_0$

$$u''(\rho) \approx u(\rho)$$

$$u(\rho) = C e^{\lambda \rho} + D e^{-\lambda \rho}, \quad \lambda = 1$$

$$u(\rho) = C e^{\rho} + D e^{-\rho}$$

[Figura: llave morada bajo el término $Ce^{\rho}$ con la anotación "blows up!"]

$$C = 0$$

$$u(\rho) \sim D e^{-\rho}, \quad \rho \gg 1$$
--- 
### [rec10 · page-04]

[Figura: gráfica de una curva exponencialmente decreciente $u(\rho)$ en función de $\rho$, con eje vertical en el origen etiquetado $u(\rho)$ y eje horizontal etiquetado $\rho$. Una flecha hacia abajo en el eje vertical indica el nivel $-V_0$, delimitado con corchetes morados a la izquierda. Una flecha morada señala a lo largo del eje $\rho$ hacia la derecha, y una marca $xr$ con llave aparece sobre la curva.]

$$\sim D e^{-\rho}\ ,\ \rho \gg 1$$

$$u(r) \sim D e^{-\chi r}\ ,\ \chi r \gg 1$$

sol'n for a finite □ well outside the well
--- 
### [rec10 · page-05]

[Figura: gráfica con eje horizontal marcado con $1$ y $\rho_0$, una flecha horizontal apuntando a la derecha cerca del origen, una pequeña flecha bidireccional en el origen señalando la región $\rho \ll 1$, y una curva exponencial decreciente; la región a la derecha está etiquetada $\rho \gg \rho_0$; sobre la curva está escrito $u \sim \rho e^{-x\rho}$]

$$u \sim \rho e^{-x\rho}$$

$\rho \ll 1$ — $\rho \gg \rho_0$

$$u'' = \left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right] u$$

con anotaciones en rojo:
- "dominates" con flecha señalando el término $1$
- "negligible" con llave sobre el término $-\frac{\rho_0}{\rho}$ y anotación "negligible $\Rightarrow$ dominated $\approx e^{-x\rho}$" [texto en rojo arriba: "dominates negligible ⇒ re $e^{-x\rho}$"]
- "dominates $(\ell \neq 0)$" con flecha señalando el término $\frac{\ell(\ell+1)}{\rho^2}$
--- 
### [rec10 · page-06]

$$u''(\rho) \simeq \frac{\ell(\ell+1)}{\rho^2} u(\rho)$$

$$\Rightarrow\ u(\rho)\ \text{is a polynomial}$$

$$u(\rho) = A\rho^{\ell+1} + B\frac{1}{\rho^{\ell}}$$

[Figura: caja de resaltado amarilla alrededor de la ecuación anterior]

But for small $\rho$ ($\rho \ll 1$) the $\ell$-th term will diverge

$$\Rightarrow\ B = 0\ \text{and}\ u(\rho) = A\rho^{\ell+1}$$

[Figura: caja de resaltado amarilla alrededor de $u(\rho) = A\rho^{\ell+1}$]
--- 
### [rec10 · page-07]

$$u \sim \rho^{\ell+1}$$

$$u \sim e^{-\rho}$$

[Figura: eje vertical con flecha hacia arriba y eje horizontal con flecha hacia la derecha; en la zona cercana al origen se indica $u \sim \rho^{\ell+1}$ y lejos del origen $u \sim e^{-\rho}$; representan los comportamientos asintóticos de $u(\rho)$ para $\rho$ pequeño y $\rho$ grande respectivamente]

Let $u(\rho) = \rho^{\ell+1} e^{-\rho} v(\rho)$ ($*$)

for some $v$ w.l.o.g.

Sub ($*$) into (TISE)

$$u''(\rho) = \left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right] u(\rho)$$

$$\frac{\partial^2}{\partial \rho^2}\left[\rho^{\ell+1} e^{-\rho} v(\rho)\right] = \left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right] \rho^{\ell+1} e^{-\rho} v(\rho)$$
--- 
### [rec10 · page-08]

$$\text{L.H.S.} = \frac{\partial}{\partial \rho}\left[(\ell+1)\rho^{\ell} e^{-\rho} v(\rho) - \rho^{\ell+1} e^{-\rho} v(\rho) + \rho^{\ell+1} e^{-\rho} v'(\rho)\right]$$

$$= \ell(\ell+1)\rho^{\ell-1} e^{-\rho} v(\rho) - (\ell+1)\rho^{\ell} e^{-\rho} v(\rho) + (\ell+1)\rho^{\ell} e^{-\rho} v'(\rho)$$
$$- (\ell+1)\rho^{\ell} e^{-\rho} v(\rho) + \rho^{\ell+1} e^{-\rho} v(\rho) - \rho^{\ell+1} e^{-\rho} v'(\rho)$$
$$+ (\ell+1)\rho^{\ell} e^{-\rho} v'(\rho) - \rho^{\ell+1} e^{-\rho} v'(\rho) + \rho^{\ell+1} e^{-\rho} v''(\rho)$$

$$= e^{-\rho}\left[v(\rho)\left[\ell(\ell+1)\rho^{\ell-1} - 2(\ell+1)\rho^{\ell} + \rho^{\ell+1}\right]\right.$$
$$\left.+ v'(\rho)\left[2(\ell+1)\rho^{\ell} - 2\rho^{\ell+1}\right] + v''(\rho)\cdot\rho^{\ell+1}\right]$$

$$= e^{-\rho} v(\rho)\,\rho^{\ell+1}\left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right]$$

$$v''(\rho) + v'(\rho)\left[\frac{2(\ell+1)}{\rho} - 2\right] + v(\rho)\left[1 - \frac{2(\ell+1)}{\rho} - 1 + \frac{\rho_0}{\rho}\right] = 0$$

$$v''(\rho) + 2\left[\frac{\ell+1}{\rho} - 1\right]v'(\rho) + v(\rho)\left(\frac{\rho_0 - 2(\ell+1)}{\rho}\right) = 0$$

[La ecuación final está encerrada en un recuadro amarillo como resultado principal:]

$$\rho\, v''(\rho) + 2(\ell+1-\rho)\, v'(\rho) + v(\rho)(\rho_0 - 2(\ell+1)) = 0$$
--- 
### [rec10 · page-09]

# Frobenius' Method

Assume

$$v(\rho) = \sum_{k=0}^{\infty} a_k \rho^{k+\alpha}, \quad a_0 \neq 0$$

i.e. a power series soln

$$v'(\rho) = \sum_{k=0}^{\infty} a_k (k+\alpha) \rho^{k+\alpha-1}$$

$$v''(\rho) = \sum_{k=0}^{\infty} a_k (k+\alpha)(k+\alpha-1) \rho^{k+\alpha-2}$$
--- 
### [rec10 · page-10]

$$\sum_{k=0}^{\infty} a_k \left[ \rho (k+\alpha)(k+\alpha-1)\rho^{k+\alpha-2} + \alpha[(\ell+1)-\rho](k+\alpha)\rho^{k+\alpha-1} + (\rho_0 - 2(\ell+1))\rho^{k+\alpha} \right] = 0$$

$$\sum_{k=0}^{\infty} a_k \left[ \left( (k+\alpha)(k+\alpha-1) + 2(\ell+1)(k+\alpha) \right)\rho^{k+\alpha-1} + \left[ -2(k+\alpha) + \rho_0 - 2(\ell+1) \right]\rho^{k+\alpha} \right] = 0$$

$$\sum_{k=0}^{\infty} a_k \left[ (k+\alpha)(k+\alpha - 1 + 2(\ell+1))\rho^{k+\alpha-1} + \left[ \rho_0 - 2(k+\alpha+\ell+1) \right]\rho^{k+\alpha} \right] = 0$$

$$a_0 \cdot \alpha(\alpha - 1 + 2(\ell+1))\rho^{\alpha-1} + \sum_{k=0}^{\infty} \left[ a_{k+1}(k+1+\alpha)(k+\alpha+2(\ell+1)) + a_k\left[\rho_0 - 2(k+\alpha+\ell+1)\right] \right]\rho^{k+\alpha} = 0$$

$$\Rightarrow \quad a_0 \cdot \alpha(\alpha - 1 + 2(\ell+1)) = 0$$

$$\Rightarrow \quad \alpha = 0 \quad \text{o} \quad \alpha = 1 - 2\ell - 2$$

$$\boxed{\alpha = -2\ell - 1} \qquad \alpha = -(2\ell+1)$$

[Nota: la expresión $\alpha = -2\ell - 1$ está resaltada en amarillo en el manuscrito]
--- 
### [rec10 · page-11]

If $\alpha = -2(\ell+1)$

$$v(\rho) = \frac{1}{\rho^{2(\ell+1)}} \sum_{k=0}^{\infty} a_k \rho^k$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho}\, v(\rho) = \frac{e^{-\rho}}{\rho^{\ell+1}} \sum_{k=0}^{\infty} a_k \rho^k$$

$$R(\rho) = \rho \cdot u(\rho) = \frac{e^{-\rho}}{\rho^{\ell}} \sum_{k=0}^{\infty} a_k \rho^k$$

[Figura: flecha morada apuntando a $\rho^{\ell}$ en el denominador, con anotación "diverges for $\ell \neq 0$ as $\rho \to 0^+$"]

$$\Rightarrow \alpha = -(2\ell+1) \text{ is not}$$
$$\text{a well behaved sol'n.}$$
--- 
### [rec10 · page-12]

If $x=0$ (enmarcado en amarillo):

$$v(\rho) = \sum_{k=0}^{\infty} a_k \rho^{k}$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho} \sum_{k=0}^{\infty} a_k \rho^{k}$$

[Figura: llave morada bajo la expresión completa de $u(\rho)$, con la anotación "well-behaved for $\rho \to 0^+$", indicando que la combinación $\rho^{\ell+1} e^{-\rho} \sum a_k \rho^k$ se comporta bien cuando $\rho$ tiende a cero por la derecha]
--- 
### [rec10 · page-13]

# Recursion Relation

$$a_{k+1} = \frac{-a_k \left[ \rho_0 - 2(k+\alpha+\ell+1) \right]}{(k+1+\alpha)(k+\alpha+2(\ell+1))}$$

Let $\alpha = 0$

$$a_{k+1} = \frac{-a_k \left[ \rho_0 - 2(k+\ell+1) \right]}{(k+1)(k+2\ell+2)} = \frac{2a_k \left[ k+\ell+1-\rho_0/2 \right]}{(k+1)(k+2\ell+2)}$$

$$a_{k+1} = \frac{2a_k \left[ 1 + \frac{\ell+1-\rho_0/2}{k} \right]}{(k+1)\left[ 1 + \frac{2\ell+2}{k} \right]} \sim \frac{2a_k}{k+1} \quad \text{for } k \gg 1$$

$$a_{k+1} \sim \frac{2^{k+1} a_0}{(k+1)!} \,, \quad k \gg 1$$

$$v(\rho) \approx a_0 \sum_{k=0}^{\infty} \frac{2^k \rho^k}{k!} = a_0 e^{2\rho}$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho} v(\rho) \sim \rho^{\ell+1} e^{\rho}$$

[Figura: llave/marca en color morado bajo el término $\rho^{\ell+1} e^{\rho}$ con la anotación "diverges!"]
