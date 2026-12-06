# Transcripción VLM — Lecture 29 (2.ª grabación, repetición del 20-oct) (rec 05)
**Origen:** 20261020_133555_meeting_record.pdf · 13 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec05 · page-01]

# Transcripción de apuntes

[Figura: diagrama de bloques de arquitectura de software. Hay tres cajas principales: "User Interface" a la izquierda, "TISE" al centro y "Graphical Display" a la derecha, y una caja "Interpolator" abajo a la izquierda conectada con flechas de ida y vuelta a "User Interface".]

**Entradas al User Interface (flechas con etiquetas desde arriba):**
- $\Delta x$
- user
- pickle file
- eV, Å; user
- kJ, nm

**Caja: User Interface**

**Flecha User Interface → TISE:** $\Delta x$, $\mathcal{V}$

**Flecha TISE → User Interface:** $\psi_n$, $E_n$

**Caja: TISE**
- atomic units
- $2\,a_0$, Ha

**Flecha de User Interface (curva por arriba) → Graphical Display**, con etiqueta eV, Å; user; kJ, nm

**Caja: Graphical Display**
- $\psi_n$, $E_n$
- Å, eV

**Conversiones (a la derecha, bajo Graphical Display):**

$$a_0 \times 0.529177 = \text{Å}$$

$$\text{Ha} \times 27.211386 = \text{eV}$$

**Caja: Interpolator** (conectada con flechas de ida y vuelta hacia User Interface)

[Figura: gráfica esbozada con ejes. Eje vertical etiquetado "Energy (eV)", eje horizontal etiquetado $x$ con unidades $(\text{Å})$, con una flecha horizontal apuntando a la derecha a lo largo del eje $x$.]
--- 
### [rec05 · page-02]

# Lecture 29: H atom in 3D

$$\hat{\mathcal{H}}_{\text{Bohr}} = -\frac{\hbar^2}{2m}\nabla_{\text{rop}}^2 - \frac{e^2}{4\pi\epsilon_0\, r},$$

*(anotación en morado a la derecha:)* Bohr-Oppenheimer approx → H-atom Hamiltonian

$$V(r) \Rightarrow \text{no angular dependence in potential}$$

$$\Psi(r,\theta,\varphi) = R_{nlm}(r)\, Y_\ell^m(\theta,\varphi)$$

*(debajo de $Y_\ell^m$, en morado:)* spherical harmonics

Let $u_{nlm}(r) = r\,R_{nlm}(r)$

$$\boxed{u''(\rho) = \left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right]u(\rho)} \quad \text{(TISE in } \rho\text{)}$$

$$\rho = \chi r, \qquad K = \frac{\sqrt{2mE}}{\hbar}, \qquad E < 0 \text{ for bound states}$$

$$\boxed{\rho_0 = \frac{m e^2}{2\pi\epsilon_0\,\hbar^2 K}}$$

$$= \frac{2}{\chi} \text{ in a.u.}$$
--- 
### [rec05 · page-03]

Suppose $\rho_0 \ll \rho$, $\rho \gg 1$, $\rho_0$

$$u''(\rho) \approx u(\rho)$$

$$u(\rho) = C e^{\lambda \rho} + D e^{-\lambda \rho}, \quad \lambda = 1$$

$$u(\rho) = C e^{\rho} + D e^{-\rho}$$

[Figura: llave morada debajo del término $C e^{\rho}$ con la anotación "blows up!"]

$C = 0$

$$u(\rho) \sim D e^{-\rho}, \quad \rho \gg 1$$
--- 
### [rec05 · page-04]

[Figura: Gráfica de una función $u(\rho)$ con pico en el origen y decaimiento exponencial a ambos lados; eje vertical etiquetado $u(\rho)$, eje horizontal etiquetado $\rho$ (con flecha en púrpura). El pozo de potencial se indica con una línea vertical púrpura con etiqueta $-V_0$ y una marca púrpura entre corchetes que delimita su ancho; líneas punteadas verticales púrpura marcan los bordes del pozo. Sobre la curva, a la derecha, está escrito $\sim De^{-\rho}$, $\rho \gg 1$ (en negro), con la anotación púrpura "$\chi r$" con una llave encima de $\rho$.]

$$\chi r$$

$$u(r) \sim De^{-\chi r}, \quad \chi r \gg 1$$

sol'n for a finite □ well

outside the well
--- 
### [rec05 · page-05]

[Figura: eje horizontal ρ con marca en 1 y en ρ₀; región a la izquierda etiquetada ρ≪1 y a la derecha ρ≫ρ₀; una flecha apunta a la derecha hacia una curva decreciente etiquetada $u \sim A e^{-x r}$ (curva exponencial que decae)]

[Figura/anotación derecha, en rojo: "dominates" con flecha apuntando al término $-\frac{\rho_0}{\rho}$; llave roja sobre el término $\frac{l(l+1)}{\rho^2}$ con texto "negligible ⇒ ... $e^{-x r}$"; abajo, llave roja bajo el término 1 con texto "negligible"; flecha roja apuntando al término $\frac{l(l+1)}{\rho^2}$ con texto "dominates (l≠0)"]

$$u'' = \left[ 1 - \frac{\rho_0}{\rho} + \frac{l(l+1)}{\rho^2} \right] u$$
--- 
### [rec05 · page-06]

$$u''(\rho) \simeq \frac{\ell(\ell+1)}{\rho^2} u(\rho)$$

$$\Rightarrow u(\rho) \text{ is a polynomial}$$

$$u(\rho) = A\rho^{\ell+1} + B\frac{1}{\rho^\ell}$$

But for small $\rho$ ($\rho \ll 1$) the $\ell$-th [que aparece como "l^th"] term will diverge

$$\Rightarrow B = 0 \text{ and } u(\rho) = A\rho^{\ell+1}$$

[Figura: dos recuadros resaltados en amarillo: el primero rodea la ecuación $u(\rho) = A\rho^{\ell+1} + B\frac{1}{\rho^\ell}$ y el segundo rodea la ecuación final $u(\rho) = A\rho^{\ell+1}$, indicando los resultados clave para $\rho$ pequeño.]
--- 
### [rec05 · page-07]

[Figura: ejes cartesianos con flecha vertical y flecha horizontal; sobre el eje horizontal hay cotas de flechas indicando regiones: cerca del origen la región "$u \sim \rho^{\ell+1}$" y más a la derecha la región "$u \sim e^{-\rho}$", representando el comportamiento asintótico de $u(\rho)$ en cada zona]

$$u \sim \rho^{\ell+1} \qquad\qquad u \sim e^{-\rho}$$

Let $u(\rho) = \rho^{\ell+1} e^{-\rho} v(\rho)$ (∗)

for some $v$ w.l.o.g.

Sub (∗) into (TISE)

$$u''(\rho) = \left[ 1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2} \right] u(\rho)$$

$$\frac{\partial^2}{\partial \rho^2} \left[ \rho^{\ell+1} e^{-\rho} v(\rho) \right] = \left[ 1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2} \right] \rho^{\ell+1} e^{-\rho} v(\rho)$$
--- 
### [rec05 · page-08]

$$\text{L.H.S.} = \frac{\partial}{\partial \rho}\left[(\ell+1)\rho^{\ell} e^{-\rho} v(\rho) - \rho^{\ell+1} e^{-\rho} v(\rho) + \rho^{\ell+1} e^{-\rho} v'(\rho)\right]$$

$$= \ell(\ell+1)\rho^{\ell-1} e^{-\rho} v(\rho) - (\ell+1)\rho^{\ell} e^{-\rho} v(\rho) + (\ell+1)\rho^{\ell} e^{-\rho} v'(\rho)$$
$$- (\ell+1)\rho^{\ell} e^{-\rho} v(\rho) + \rho^{\ell+1} e^{-\rho} v(\rho) - \rho^{\ell+1} e^{-\rho} v'(\rho)$$
$$+ (\ell+1)\rho^{\ell} e^{-\rho} v'(\rho) - \rho^{\ell+1} e^{-\rho} v'(\rho) + \rho^{\ell+1} e^{-\rho} v''(\rho)$$

$$= e^{-\rho}\left[v(\rho)\left[\ell(\ell+1)\rho^{\ell-1} - 2(\ell+1)\rho^{\ell} + \rho^{\ell+1}\right]\right.$$
$$\left. + v'(\rho)\left[2(\ell+1)\rho^{\ell} - 2\rho^{\ell+1}\right] + v''(\rho)\cdot\rho^{\ell+1}\right]$$

$$= e^{-\rho} v(\rho)\,\rho^{\ell+1}\left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right]$$

$$v''(\rho) + v'(\rho)\left[\frac{2(\ell+1)}{\rho} - 2\right] + v(\rho)\left[1 - \frac{2(\ell+1)}{\rho} - 1 + \frac{\rho_0}{\rho}\right] = 0$$

$$v''(\rho) + 2\left[\frac{\ell+1}{\rho} - 1\right]v'(\rho) + v(\rho)\left(\frac{\rho_0 - 2(\ell+1)}{\rho}\right) = 0$$

[La ecuación final está encerrada en un recuadro amarillo]

$$\rho\, v''(\rho) + 2\left(\ell+1-\rho\right)v'(\rho) + v(\rho)\left(\rho_0 - 2(\ell+1)\right) = 0$$
--- 
### [rec05 · page-09]

# Frobenius' Method

Assume $v(\rho) = \sum_{k=0}^{\infty} a_k \rho^{k+\alpha}$, $a_0 \neq 0$

i.e. a power series soln

$$v'(\rho) = \sum_{k=0}^{\infty} a_k (k+\alpha) \rho^{k+\alpha-1}$$

$$v''(\rho) = \sum_{k=0}^{\infty} a_k (k+\alpha)(k+\alpha-1) \rho^{k+\alpha-2}$$
--- 
### [rec05 · page-10]

$$\sum_{k=0}^{\infty} a_k \left[ \rho (k+\alpha)(k+\alpha-1)\rho^{k+\alpha-2} + \alpha[(\ell+1)-\rho](k+\alpha)\rho^{k+\alpha-1} + (\rho_0 - 2(\ell+1))\rho^{k+\alpha} \right] = 0$$

$$\sum_{k=0}^{\infty} a_k \left[ \left( (k+\alpha)(k+\alpha-1) + 2(\ell+1)(k+\alpha) \right) \rho^{k+\alpha-1} + \left[ -2(k+\alpha) + \rho_0 - 2(\ell+1) \right] \rho^{k+\alpha} \right] = 0$$

$$\sum_{k=0}^{\infty} a_k \left[ (k+\alpha)(k+\alpha-1 + 2(\ell+1)) \rho^{k+\alpha-1} + \left[ \rho_0 - 2(k+\alpha+\ell+1) \right] \rho^{k+\alpha} \right] = 0$$

$$a_0 \cdot \alpha(\alpha - 1 + 2(\ell+1)) \rho^{\alpha-1} + \sum_{k=0}^{\infty} \left[ a_{k+1}(k+1+\alpha)(k+\alpha+2(\ell+1)) + a_k \left[ \rho_0 - 2(k+\alpha+\ell+1) \right] \right] \rho^{k+\alpha} = 0$$

$$\Rightarrow \quad a_0 \cdot \alpha(\alpha - 1 + 2(\ell+1)) = 0$$

$$\Rightarrow \quad \alpha = 0 \quad \text{o} \quad \alpha = 1 - 2\ell - 2$$

$$\boxed{\alpha = -2\ell - 1} \qquad \alpha = -(2\ell+1)$$

[Nota: la expresión $\alpha = -2\ell - 1$ está resaltada con marcador amarillo en el manuscrito]
--- 
### [rec05 · page-11]

Si $\alpha = -2(\ell+1)$

$$v(\rho) = \frac{1}{\rho^{2(\ell+1)}} \sum_{k=0}^{\infty} a_k \rho^k$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho} v(\rho) = \frac{e^{-\rho}}{\rho^{\ell+1}} \sum_{k=0}^{\infty} a_k \rho^k$$

$$R(\rho) = \rho \cdot u(\rho) = \frac{e^{-\rho}}{\rho^{\ell}} \sum_{k=0}^{\infty} a_k \rho^k$$

[Figura: flecha apuntando hacia el factor $\rho^{\ell}$ en el denominador de $R(\rho)$, con anotación en morado: "diverges for $\ell \neq 0$ as $\rho \rightarrow 0^+$"]

$$\Rightarrow \alpha = -(2\ell+1) \text{ is not}$$
$$\text{a well behaved sol'n.}$$
--- 
### [rec05 · page-12]

If $x = 0$

$$v(\rho) = \sum_{k=0}^{\infty} a_k \, \rho^{k}$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho} \sum_{k=0}^{\infty} a_k \, \rho^{k}$$

[Figura: llave morada bajo la expresión $\rho^{\ell+1} e^{-\rho} \sum_{k=0}^{\infty} a_k \rho^k$, con la anotación "well-behaved for $\rho \to 0^+$"]
--- 
### [rec05 · page-13]

# Recursion Relation

$$a_{k+1} = \frac{-a_k \left[ \rho_o - 2(k+\alpha + \ell+1) \right]}{(k+1+\alpha)(k+\alpha + 2(\ell+1))}$$

Let $\alpha = 0$

$$a_{k+1} = \frac{-a_k \left[ \rho_o - 2(k+\ell+1) \right]}{(k+1)(k+2\ell+2)} = \frac{2a_k \left[ k+\ell+1 - \rho_o/2 \right]}{(k+1)(k+2\ell+2)}$$

$$a_{k+1} = \frac{2a_k \left[ 1 + \frac{\ell+1-\rho_o/2}{k} \right]}{(k+1)\left[ 1 + \frac{2\ell+2}{k} \right]} \sim \frac{2a_k}{k+1} \quad \text{for } k \gg 1$$

$$a_{k+1} \sim \frac{2^{k+1} a_o}{(k+1)!} \;, \quad k \gg 1$$

$$v(\rho) \simeq a_o \sum_{k=0}^{\infty} \frac{2^k \rho^k}{k!} = a_o e^{2\rho}$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho} v(\rho) \sim \rho^{\ell+1} e^{\rho}$$

[Figura: llave morada debajo del término $\rho^{\ell+1} e^{\rho}$ con la anotación "diverges!"]