# Transcripción VLM — Lecture 29 (rec 04)
**Origen:** 20261019_190749_meeting_record.pdf · 13 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [rec04 · page-01]

# Transcripción de apuntes

[Figura: Diagrama de bloques de una arquitectura de software con tres módulos principales: "User Interface", "TISE" y "Graphical Display", conectados por flechas, y un bloque "Interpolator" conectado al User Interface]

- **user**: $\Delta x$
- **pickle file**
- **eV Å user** / **KJ nm**

## Bloques

- **User Interface**
- **TISE** — *atomic units* $2l$? $a_0$, Ha
- **Graphical Display** — $\psi_n$, $E_n$; Å, eV
- **Interpolator**

## Flechas / flujo de datos

- User Interface → TISE: $V$, $\Delta x$
- TISE → User Interface: $\psi_n E_n$
- TISE → Graphical Display: [flecha desde eV/Å user, KJ nm]
- User Interface ↔ Interpolator: [flechas de ida y vuelta]

## Conversiones

$$a_0 \times 0.529177 = \text{Å}$$

$$\text{Ha} \times 27.2113\,86 = \text{eV}$$

## Gráfica

[Figura: ejes de una gráfica; eje vertical etiquetado "Energy (eV)", eje horizontal etiquetado "$x$ (Å)"]
--- 
### [rec04 · page-02]

# Lecture 29: H atom in 3D

$$\hat{\mathcal{H}}_{\text{Bohr}} = -\frac{\hbar^2}{2m}\nabla^2_{\text{roe}} - \frac{e^2}{4\pi\epsilon_0 r}$$

(Nota lateral en morado: Bohr-Oppenheimer (approx), H-atom Hamiltonian)

$V(r) \Rightarrow$ no angular dependence in potential

$$\Psi(r,\theta,\varphi) = R_{nlm}(r)\, Y_\ell^m(\theta,\varphi)$$

(subeíndice en morado: spherical harmonics)

Let $u_{nlm}(r) = r\, R_{nlm}(r)$

$$u''(\rho) = \left[1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2}\right] u(\rho) \quad \text{(TISE}_{\rho}\text{)}$$

$$\rho = \chi r, \quad K = \frac{\sqrt{2mE}}{\hbar}, \quad E < 0 \ \text{for bound states}$$

$$\rho_0 = \frac{m e^2}{2\pi \epsilon_0 \hbar^2 K}$$

$$= \frac{2}{\chi} \ \text{in a.u.}$$
--- 
### [rec04 · page-03]

Suppose $\rho_0 \ll \rho$ , $\rho \gg 1$, $\rho_0$

$$u''(\rho) \approx u(\rho)$$

$$u(\rho) = C e^{\lambda \rho} + D e^{-\lambda \rho} \, , \quad \lambda = 1$$

$$u(\rho) = C e^{\rho} + D e^{-\rho}$$

[Figura: llave morada bajo el término $C e^{\rho}$ con la anotación "blows up!"]

$C = 0$ ;

$$u(\rho) \sim D e^{-\rho} \, , \quad \rho \gg 1$$
--- 
### [rec04 · page-04]

$$u(\rho) \sim D e^{-\rho}, \ \rho \gg 1$$

$x r$

$$u(r) \sim D e^{-xr}, \ xr \gg 1$$

sol'n for a finite □ well
outside the well

[Figura: gráfica de una curva con pico en el origen que decae exponencialmente a ambos lados; eje vertical etiquetado $u(\rho)$, eje horizontal etiquetado $\rho$; línea vertical punteada a la izquierda del pico indicando el borde del pozo; profundidad marcada como $-V_0$ bajo el eje; flechas moradas indicando la región fuera del pozo donde la solución decae como $De^{-\rho}$]
--- 
### [rec04 · page-05]

[Figura: gráfica con eje vertical y eje horizontal; una curva que decae exponencialmente. En el eje horizontal se marcan $1$ y $\rho_0$, con una pequeña zona marcada cerca del origen indicada con una flecha. Etiquetas: $\rho \ll 1$ (a la izquierda, bajo el origen), $\rho \gg \rho_0$ (a la derecha). Una flecha horizontal grande arriba indica el sentido de crecimiento de $\rho$. La curva está etiquetada $u \sim \rho e^{-\varkappa r}$ — nota: probablemente $u \sim \rho e^{-\varkappa \rho}$]

$$u \sim \rho e^{-\varkappa r}$$

$$u'' = \left[ 1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2} \right] u$$

Anotaciones (en rojo):
- Sobre el término $1$ (corchete con flecha hacia abajo): "dominates"
- Sobre $\frac{\rho_0}{\rho}$ (llave): "negligible $\Rightarrow$ "
- Sobre $\frac{\ell(\ell+1)}{\rho^2}$ (llave): "negligible $\Rightarrow$ re $e^{-\varkappa r}$"
- Bajo $\frac{\ell(\ell+1)}{\rho^2}$ (flecha hacia arriba): "dominates $(\ell \neq 0)$"
- Debajo del término $1$: [ilegible]
--- 
### [rec04 · page-06]

$$u''(\rho) \simeq \frac{l(l+1)}{\rho^2} u(\rho)$$

$$\Rightarrow u(\rho) \text{ is a polynomial}$$

$$u(\rho) = A\rho^{l+1} + B\frac{1}{\rho^l}$$

But for small $\rho$ ($\rho \ll 1$) the $l^{th}$ term will diverge

$$\Rightarrow B = 0 \text{ and } u(\rho) = A\rho^{l+1}$$
--- 
### [rec04 · page-07]

[Figura: eje horizontal con flecha hacia la derecha; cerca del origen una flecha pequeña etiquetada "$u \sim \rho^{\ell+1}$" y más a la derecha otra flecha etiquetada "$u \sim e^{-\rho}$"; representa el comportamiento asintótico de $u(\rho)$]

$$\text{Let } u(\rho) = \rho^{\ell+1} e^{-\rho} v(\rho) \; (*)$$
$$\text{for some } v \quad \text{w.l.o.g.}$$

Sub (*) into (TISE)

$$u''(\rho) = \left[ 1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2} \right] u(\rho)$$

$$\frac{\partial^2}{\partial \rho^2} \left[ \rho^{\ell+1} e^{-\rho} v(\rho) \right] = \left[ 1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2} \right] \rho^{\ell+1} e^{-\rho} v(\rho)$$
--- 
### [rec04 · page-08]

L.H.S $= \frac{\partial}{\partial \rho}\left[ (\ell+1)\rho^{\ell} e^{-\rho} v(\rho) - \rho^{\ell+1} e^{-\rho} v(\rho) + \rho^{\ell+1} e^{-\rho} v'(\rho) \right]$

$= \ell(\ell+1)\rho^{\ell-1} e^{-\rho} v(\rho) - (\ell+1)\rho^{\ell} e^{-\rho} v(\rho) + (\ell+1)\rho^{\ell} e^{-\rho} v'(\rho)$

$- (\ell+1)\rho^{\ell} e^{-\rho} v(\rho) + \rho^{\ell+1} e^{-\rho} v(\rho) - \rho^{\ell+1} e^{-\rho} v'(\rho)$

$+ (\ell+1)\rho^{\ell} e^{-\rho} v'(\rho) - \rho^{\ell+1} e^{-\rho} v'(\rho) + \rho^{\ell+1} e^{-\rho} v''(\rho)$

$= e^{-\rho}\left[ v(\rho)\left[ \ell(\ell+1)\rho^{\ell-1} - 2(\ell+1)\rho^{\ell} + \rho^{\ell+1} \right] \right.$

$\left. + v'(\rho)\left[ 2(\ell+1)\rho^{\ell} - 2\rho^{\ell+1} \right] + v''(\rho) \cdot \rho^{\ell+1} \right]$

$= e^{-\rho} v(\rho) \rho^{\ell+1}\left[ 1 - \frac{\rho_0}{\rho} + \frac{\ell(\ell+1)}{\rho^2} \right]$

$v''(\rho) + v'(\rho)\left[ \frac{2(\ell+1)}{\rho} - 2 \right] + v(\rho)\left[ 1 - \frac{2(\ell+1)}{\rho} - 1 + \frac{\rho_0}{\rho} \right] = 0$

$v''(\rho) + 2\left[ \frac{\ell+1}{\rho} - 1 \right] v'(\rho) + v(\rho) \left( \frac{\rho_0 - 2(\ell+1)}{\rho} \right) = 0$

$\rho \, v''(\rho) + 2(\ell+1-\rho) v'(\rho) + v(\rho)(\rho_0 - 2(\ell+1)) = 0$
--- 
### [rec04 · page-09]

# Frobenius' Method

Assume

$$v(\rho) = \sum_{k=0}^{\infty} a_k \rho^{k+\alpha}, \quad a_0 \neq 0$$

i.e. a power series soln

$$v'(\rho) = \sum_{k=0}^{\infty} a_k (k+\alpha)\rho^{k+\alpha-1}$$

$$v''(\rho) = \sum_{k=0}^{\infty} a_k (k+\alpha)(k+\alpha-1)\rho^{k+\alpha-2}$$
--- 
### [rec04 · page-10]

$$\sum_{k=0}^{\infty} a_k \left[ \rho (k+\alpha)(k+\alpha-1)\rho^{k+\alpha-2} + \alpha[(\ell+1)-\rho](k+\alpha)\rho^{k+\alpha-1} + (\rho_0 - 2(\ell+1))\rho^{k+\alpha} \right] = 0$$

$$\sum_{k=0}^{\infty} a_k \left[ \left( (k+\alpha)(k+\alpha-1) + 2(\ell+1)(k+\alpha) \right)\rho^{k+\alpha-1} + \left[ -2(k+\alpha) + \rho_0 - 2(\ell+1) \right]\rho^{k+\alpha} \right] = 0$$

$$\sum_{k=0}^{\infty} a_k \left[ (k+\alpha)(k+\alpha-1+2(\ell+1))\rho^{k+\alpha-1} + \left[ \rho_0 - 2(k+\alpha+\ell+1) \right]\rho^{k+\alpha} \right] = 0$$

$$a_0 \cdot \alpha(\alpha - 1 + 2(\ell+1))\rho^{\alpha-1} + \sum_{k=0}^{\infty} \left[ a_{k+1}(k+1+\alpha)(k+\alpha+2(\ell+1)) + a_k\left[\rho_0 - 2(k+\alpha+\ell+1)\right] \right]\rho^{k+\alpha} = 0$$

$$\Rightarrow \quad a_0 \cdot \alpha(\alpha - 1 + 2(\ell+1)) = 0$$

$$\Rightarrow \alpha = 0 \quad \text{o} \quad \alpha = 1 - 2\ell - 2$$

[Figura: la expresión $\alpha = -2\ell - 1$ está destacada con un recuadro/resaltado amarillo]

$$\alpha = -2\ell - 1 \qquad \alpha = -(2\ell+1)$$
--- 
### [rec04 · page-11]

Si $\alpha = -2(\ell+1)$

$$v(\rho) = \frac{1}{\rho^{2(\ell+1)}} \sum_{k=0}^{\infty} a_k \rho^k$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho} v(\rho) = \frac{e^{-\rho}}{\rho^{\ell+1}} \sum_{k=0}^{\infty} a_k \rho^k$$

$$R(\rho) = \rho \cdot u(\rho) = \frac{e^{-\rho}}{\rho^{\ell}} \sum_{k=0}^{\infty} a_k \rho^k$$
--- 
### [rec04 · page-12]

If $\alpha = 0$

$$v(\rho) = \sum_{k=0}^{\infty} a_k \rho^k$$

$$u(\rho) = \rho^{\ell+1} e^{-\rho} \sum_{k=0}^{\infty} a_k \rho^k$$
--- 
### [rec04 · page-13]

# Recursion Relation

$$a_{k+1} = \frac{-a_k \left[ \rho_o - 2(k+\alpha + \ell+1) \right]}{(k+1+\alpha)(k+\alpha + 2(\ell+1))}$$

Let $\alpha = 0$

$$a_{k+1} = \frac{-a_k \left[ \rho_o - 2(k+\ell+1) \right]}{(k+1)(k+2\ell+2)}$$

$$a_{k+1} \sim \frac{(-1)^k}{(k+1)!} \quad \Rightarrow \quad v(\rho) \sim \sum_{k=0}^{\infty} \frac{(-\rho)^k}{k!} \sim e^{-\rho}$$

$(\ell = 0)$

$$a_{k+1} = \frac{-a_k \left[ \rho_o - 2k - 2 \right]}{(k+1)(k+2)}$$

$$a_{k+1} \sim \frac{(-1)^k \, a_o}{(k+1)!}$$