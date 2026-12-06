# Transcripción VLM — Lecture 43 (rec 06)
**Origen:** 31107081/20261124_150015_meeting_record.pdf · 10 páginas · Modelo: glm-5.3-flash · Grupo 2 · Transcripción fiel con LaTeX

--- 
### [rec06 · page-01]

# Lecture 43: Identical Particles

Let $\mathcal{P}$ be the parity operator

$$\mathcal{P}\, f(\vec{r}_1, \vec{r}_2) = f(\vec{r}_2, \vec{r}_1)$$

$$\mathcal{P}^2\, f(\vec{r}_1, \vec{r}_2) = \mathcal{P}\, f(\vec{r}_2, \vec{r}_1) = f(\vec{r}_1, \vec{r}_2)$$

$$\mathcal{P}^2 = \mathbb{I} = 1$$

Let $\Psi$ be an eigenfunction of $\mathcal{P}$

then $\mathcal{P}\,|\Psi(\vec{r}_1, \vec{r}_2)\rangle = \lambda\,|\Psi(\vec{r}_2, \vec{r}_1)\rangle$

*(anotación en morado: eigenvalue, apuntando a $\lambda$)*

$$\mathcal{P}^2\,|\Psi\rangle = \lambda^2\,|\Psi\rangle$$

$$\Rightarrow \lambda^2 = 1 \Rightarrow \lambda = \pm 1$$

Eigenfunctions of $\mathcal{P}$ are
either symmetric $\mathcal{P}\,|\Psi_+\rangle = +\,|\Psi_+\rangle$
or asymmetric $\mathcal{P}\,|\Psi_-\rangle = -\,|\Psi_-\rangle$

*(anotación en morado: ∴ eigenstates of $\mathcal{H}$)*

$$\langle \Psi\,|\,\mathcal{P}\mathcal{H}\,|\,\Psi\rangle \qquad \text{hermitian}$$

$$= \langle \Psi\,|\,\mathcal{P}\mathcal{H}\,|\,\Psi\rangle - \langle \Psi\,|\,\mathcal{H}^\dagger \mathcal{P}\,|\,\Psi\rangle$$

$$= \langle \Psi\,|\,\mathcal{P}\,E\,|\,\Psi\rangle - \langle \Psi\,|\,E\,\mathcal{P}\,|\,\Psi\rangle$$

$$= E\,(\langle \mathcal{P} \rangle - \langle \mathcal{P} \rangle) = 0$$

⇒ *(anotación en morado: two identical)* two-particle wavefunctions are either

Bosons — symmetric $\mathcal{P}\,|\Psi\rangle = |\Psi\rangle$

Fermions — or asymmetric $\mathcal{P}\,|\Psi\rangle = -|\Psi\rangle$

*(anotación en morado: where $\mathcal{P}$ applies to any two particle positions)*
--- 
### [rec06 · page-02]

Suppose we have two identical particles in a 1D $\infty$ well in states $n$ & $n'$.

$$\mathcal{H} = \frac{-\hbar^2}{2m}\frac{d^2}{dx^2}$$

$$\Psi_n(x) = \sqrt{\frac{2}{L}} \sin\left(\frac{n\pi x}{L}\right)$$

$$\mathcal{H}\,|\Psi_n\rangle = E_n |\Psi_n\rangle$$

$$E_n = \frac{n^2 \pi^2 \hbar^2}{2mL^2}$$

Two distinguishable particles:

$$\Psi_{nn'}(x,x') = \Psi_n(x)\Psi_{n'}(x')$$

$$\mathcal{H}(x,x')\,\Psi_{nn'}(x,x') = \frac{-\hbar^2}{2m}\left(\frac{d^2}{dx^2} + \frac{d^2}{dx'^2}\right)\Psi_{nn'}(x,x')$$

$$= \frac{-\hbar^2}{2m}\left(\frac{d^2\Psi}{dx^2} + \frac{d^2\Psi}{dx'^2}\right)$$

$$= \frac{-\hbar^2}{2m}\left(\Psi_n''(x)\Psi_{n'}(x') + \Psi_n(x)\Psi_{n'}''(x')\right)$$

$$= \Psi_{n'}(x')\underbrace{\mathcal{H}_x\,\Psi_n(x)}_{E_n\,\Psi_n(x)} + \Psi_n(x)\underbrace{\mathcal{H}_{x'}\,\Psi_{n'}(x')}_{E_{n'}\,\Psi_{n'}(x')}$$

$$= E_n\,\Psi_n(x)\Psi_{n'}(x') + E_{n'}\,\Psi_n(x)\Psi_{n'}(x')$$

$$= (E_n + E_{n'})\,\Psi(x,x')$$

$\Psi(x,x')$ — eigenenergy of the 2-particle hamiltonian; eigenstates of the 2-particle hamiltonian

$$\mathcal{H}(x,x')\,\Psi_{nn'}(x,x') = (E_n + E_{n'})\,\Psi_{nn'}(x,x')$$

for distinguishable particles
--- 
### [rec06 · page-03]

# Symmetric Wavefunctions (Boson)

$$\mathcal{P}\, \Psi_{nn'}(x,x') = \Psi_{nn'}(x,x')$$

$$\Psi_{nn'}(x,x') = \frac{\psi_n(x)\psi_{n'}(x') + \psi_{n'}(x)\psi_n(x')}{\sqrt{2(1+\delta_{nn'})}}$$

$$\mathcal{H}(x,x')\, \Psi_{nn'} = -\frac{\hbar^2}{2m}\, \frac{\psi_n''(x)\psi_{n'}(x) + \psi_n(x)\psi_{n'}''(x) + \psi_{n'}''(x)\psi_n(x) + \psi_{n'}(x)\psi_n''(x')}{\sqrt{2(1+\delta_{nn'})}}$$

$$= \frac{E_n\, \psi_n(x)\psi_{n'}(x') + E_{n'}\, \psi_n(x)\psi_{n'}(x') + E_{n'}\, \psi_{n'}(x)\psi_n(x') + E_n\, \psi_n(x)\psi_{n'}(x')}{\sqrt{2(1+\delta_{nn'})}}$$

$$= E_n\left(\frac{\psi_n(x)\psi_{n'}(x') + \psi_{n'}(x)\psi_n(x')}{\sqrt{2(1+\delta_{nn'})}}\right) + E_{n'}\left(\frac{\psi_n(x)\psi_n(x') + \psi_n(x')\psi_{n'}(x)}{\sqrt{2(1+\delta_{nn'})}}\right)$$

[Figura: llaves moradas bajo cada paréntesis de la ecuación anterior; la primera llave etiqueta la expresión como $\Psi_{nn'}(x,x')$ y la segunda llave etiqueta la expresión como $\Psi_{nn'}(x,x')$]

$$= (E_n + E_{n'})\, \Psi_{nn'}(x,x')$$

[Figura: llave roja bajo $(E_n + E_{n'})$ con anotación manuscrita: "eigenenergy of the 2-particle hamiltonian"; llave roja bajo $\Psi_{nn'}(x,x')$ con anotación manuscrita: "eigenstate of the 2-particle hamiltonian"]

$$\mathcal{H}(x,x')\, \Psi_{nn'}(x,x') = (E_n + E_{n'})\, \Psi_{nn'}(x,x')$$

for **Bosons**
--- 
### [rec06 · page-04]

# Asymmetric Wavefunction (Fermions)

$$\hat{P}\ \Psi_{nn'}(x,x') = -\Psi_{n'n}(x,x')$$

$$\Psi_{nn'}(x,x') = \frac{\psi_n(x)\psi_{n'}(x') - \psi_n(x')\psi_{n'}(x)}{\sqrt{2}}$$

$$\mathcal{H}(x,x')\Psi_{nn'}(x,x') = \frac{-\hbar^2}{2m}\left(\frac{d^2}{dx^2} + \frac{d^2}{dx'^2}\right)\left(\frac{\psi_n(x)\psi_{n'}(x') - \psi_n(x')\psi_{n'}(x)}{\sqrt{2}}\right)$$

$$= -\frac{\hbar^2}{2m}\left[\frac{\psi_n''(x)\psi_{n'}(x') + \psi_n(x)\psi_{n'}''(x') - \psi_n''(x')\psi_{n'}(x) - \psi_n(x')\psi_{n'}''(x)}{\sqrt{2}}\right]$$

$$= \frac{E_n\psi_n(x)\psi_{n'}(x') + E_{n'}\psi_n(x)\psi_{n'}(x') - E_n\psi_n(x')\psi_{n'}(x) - E_{n'}\psi_n(x')\psi_{n'}(x)}{\sqrt{2}}$$

$$= E_n\left[\underbrace{\frac{\psi_n(x)\psi_{n'}(x') - \psi_n(x')\psi_{n'}(x)}{\sqrt{2}}}_{\Psi_{nn'}}\right] + E_{n'}\left[\underbrace{\frac{\psi_n(x)\psi_{n'}(x') - \psi_n(x')\psi_{n'}(x)}{\sqrt{2}}}_{\Psi_{nn'}}\right]$$

$$= (E_n + E_{n'})\ \Psi_{nn'}(x,x')$$

[Figura: llaves y subrayados en morado identificando $\Psi_{nn'}$ debajo de los corchetes de la línea anterior; en rojo, notas manuscritas debajo de la ecuación final: "$(E_n + E_{n'})$" → "eigenenergy of the 2-particle Hamiltonian" y "$\Psi_{nn'}(x,x')$" → "eigenstate of the 2-particle Hamiltonian"]
--- 
### [rec06 · page-05]

Distinguishable: $\Psi_{nn'}(x,x') = \frac{2}{L} \sin\left(\frac{n\pi x}{L}\right) \sin\left(\frac{n'\pi x'}{L}\right)$

Bosons: $\Psi_{nn'}(x,x') = \frac{\sqrt{2}}{L\sqrt{1+\delta_{nn'}}}\left[\sin\left(\frac{n\pi x}{L}\right)\sin\left(\frac{n'\pi x'}{L}\right) + \sin\left(\frac{n\pi x'}{L}\right)\sin\left(\frac{n'\pi x}{L}\right)\right]$

Fermions: $\Psi_{nn'}(x,x') = \frac{\sqrt{2}}{L}\left[\sin\left(\frac{n\pi x}{L}\right)\sin\left(\frac{n'\pi x'}{L}\right) - \sin\left(\frac{n\pi x'}{L}\right)\sin\left(\frac{n'\pi x}{L}\right)\right]$

$$E_{nn'} = E_n + E_{n'} = (n^2 + n'^2)\frac{h^2 \pi^2}{2mL^2} = E_1$$

[Figura: la expresión $\frac{h^2\pi^2}{2mL^2}$ está marcada/encerrada con un círculo amarillo, destacándola]
--- 
### [rec06 · page-06]

electrons

$$\Psi_{11}(x,x') = \frac{\sqrt{2}}{L}\left[\sin\left(\frac{\pi x}{L}\right)\sin\left(\frac{\pi x'}{L}\right) - \sin\left(\frac{\pi x'}{L}\right)\sin\left(\frac{\pi x}{L}\right)\right] = 0$$

[Flecha en rojo apuntando de los dos términos sinusoidales hacia la derecha, con un "0" escrito al final, indicando que la expresión se anula]

Ground State:

$$E_{11} = (1^2 + 1^2)E_1 = 2E_1 \quad \leftarrow \textit{not possible for fermions}$$

$$E_{12} = (1^2 + 2^2)E_1 = 5E_1 \quad \Big\} \textit{degenerate ground state for electrons}$$

$$E_{21} = (2^2 + 1^2)E_1 = 5E_1 \quad \Big\}$$

electrons

$$\Psi_{12}(x,x') = \frac{\sqrt{2}}{L}\left[\sin\left(\frac{\pi x}{L}\right)\sin\left(\frac{2\pi x'}{L}\right) - \sin\left(\frac{\pi x'}{L}\right)\sin\left(\frac{2\pi x}{L}\right)\right]$$

$$\Psi_{21}(x,x') = \frac{\sqrt{2}}{L}\left[\sin\left(\frac{2\pi x}{L}\right)\sin\left(\frac{\pi x'}{L}\right) - \sin\left(\frac{2\pi x'}{L}\right)\sin\left(\frac{\pi x}{L}\right)\right] = -\Psi_{12}(x,x')$$
--- 
### [rec06 · page-07]

# Exchange Forces

Suppose we have two particles @ $x_1$ & $x_2$ then what is the mean square separation?

$$\left\langle (x_1 - x_2)^2 \right\rangle = \left\langle x_1^2 \right\rangle + \left\langle x_2^2 \right\rangle - 2\left\langle x_1 x_2 \right\rangle$$

for (1) distinguishable, (2) bosons, & (3) fermions.
--- 
### [rec06 · page-08]

(1) ~~Distinguishable Particles~~

$$\Psi_{nn'}(x,x') = \Psi_n(x)\Psi_{n'}(x')$$

$$\langle x_1^2 \rangle = \langle \Psi_{nn'} | x_1^2 | \Psi_{nn'} \rangle = \langle \Psi_n | x_1^2 | \Psi_n \rangle \langle \Psi_{n'} | \Psi_{n'} \rangle$$

$$= \langle x_1^2 \rangle_n = \int_{-\infty}^{\infty} |\Psi_n(x)|^2 x^2 dx = \langle x^2 \rangle_n$$

$$\langle x_2^2 \rangle = \langle \Psi_{nn'} | x_2^2 | \Psi_{nn'} \rangle = \langle \Psi_n | \Psi_n \rangle \langle \Psi_{n'} | x_2^2 | \Psi_{n'} \rangle$$

$$= \langle x_2^2 \rangle_{n'} = \int_{-\infty}^{\infty} |\Psi_{n'}(x)|^2 x^2 dx = \langle x^2 \rangle_{n'}$$

$$\langle x_1 x_2 \rangle = \langle \Psi_{nn'} | x_1 x_2 | \Psi_{nn'} \rangle = \langle \Psi_n | x_1 | \Psi_n \rangle \langle \Psi_{n'} | x_2 | \Psi_{n'} \rangle$$

$$= \langle x_1 \rangle_n \langle x_2 \rangle_{n'} = \langle x \rangle_n \langle x \rangle_{n'}$$

So $\boxed{\langle (x_1 - x_2)^2 \rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_{n'} - 2\langle x \rangle_n \langle x \rangle_{n'}}$

· Distinguishable Particles

[Figura: los productos de bra-ket tienen anotaciones en rojo indicando "$1$" con flechas (señalando que $\langle \Psi_{n'}|\Psi_{n'}\rangle = 1$ y $\langle \Psi_n|\Psi_n\rangle = 1$); el resultado final está resaltado en amarillo; la frase final "Distinguishable Particles" está escrita en morado]
--- 
### [rec06 · page-09]

(2) Bosons

$$\Psi_{nn'}(x_1, x_2) = \frac{\Psi_n(x)\Psi_{n'}(x_2) + \Psi_n(x_2)\Psi_{n'}(x_1)}{\sqrt{2(1+\delta_{nn'})}}$$

$$\langle x_1^2 \rangle = \langle \Psi_{nn'} | x_1^2 | \Psi_{nn'} \rangle$$

$$= \frac{1}{2(1+\delta_{nn'})} \left[ \langle \Psi_n | \langle \Psi_{n'} | + \langle \Psi_{n'} | \langle \Psi_n | \right] x_1^2 \left[ | \Psi_n \rangle | \Psi_{n'} \rangle + | \Psi_{n'} \rangle | \Psi_n \rangle \right]$$

$$= \frac{1}{2(1+\delta_{nn'})} \left[ \langle \Psi_n | x_1^2 | \Psi_n \rangle \langle \Psi_{n'} | \Psi_{n'} \rangle + \langle \Psi_n | x_1^2 | \Psi_{n'} \rangle \langle \Psi_{n'} | \Psi_n \rangle + \langle \Psi_{n'} | x_1^2 | \Psi_n \rangle \langle \Psi_n | \Psi_{n'} \rangle + \langle \Psi_{n'} | x_1^2 | \Psi_{n'} \rangle \langle \Psi_n | \Psi_n \rangle \right]$$

(con anotaciones en rojo: $\delta_{nn'}$ sobre algunos productos escalares que valen 1)

$$= \frac{1}{2(1+\delta_{nn'})} \left[ \langle \Psi_n | x_1^2 | \Psi_n \rangle + \langle \Psi_{n'} | x_1^2 | \Psi_{n'} \rangle + \delta_{nn'} \left[ \langle \Psi_n | x_1^2 | \Psi_{n'} \rangle + \langle \Psi_{n'} | x_1^2 | \Psi_n \rangle \right] \right]$$

$$= \frac{\langle x^2 \rangle_n + \langle x^2 \rangle_{n'} + \delta_{nn'} (\langle x^2 \rangle_n + \langle x^2 \rangle_{n'})}{2(1+\delta_{nn'})}$$

$$= \frac{(\langle x^2 \rangle_n + \langle x^2 \rangle_{n'})(1+\delta_{nn'})}{2(1+\delta_{nn'})} = \frac{\langle x^2 \rangle_n + \langle x^2 \rangle_{n'}}{2}$$

[anotación a la derecha en morado: "the average of $\langle x^2 \rangle_n$ and $\langle x^2 \rangle_{n'}$"]

$$\therefore \quad \langle x_2^2 \rangle = \frac{\langle x^2 \rangle_n + \langle x^2 \rangle_{n'}}{2}$$

$$\langle (x_1 - x_2)^2 \rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_{n'} - 2\langle x_1 x_2 \rangle$$

$$\langle x_1 x_2 \rangle = \langle \Psi_{nn'} | x_1 x_2 | \Psi_{nn'} \rangle$$

$$= \frac{1}{2(1+\delta_{nn'})} \left[ \langle \Psi_n | \langle \Psi_{n'} | + \langle \Psi_{n'} | \langle \Psi_n | \right] x_1 x_2 \left[ | \Psi_n \rangle | \Psi_{n'} \rangle + | \Psi_{n'} \rangle | \Psi_n \rangle \right]$$

$$= \frac{\langle \Psi_n | x_1 | \Psi_n \rangle \langle \Psi_{n'} | x_2 | \Psi_{n'} \rangle + \langle \Psi_n | x_1 | \Psi_{n'} \rangle \langle \Psi_{n'} | x_2 | \Psi_n \rangle + \langle \Psi_{n'} | x_1 | \Psi_n \rangle \langle \Psi_n | x_2 | \Psi_{n'} \rangle + \langle \Psi_{n'} | x_1 | \Psi_{n'} \rangle \langle \Psi_n | x_2 | \Psi_n \rangle}{2(1+\delta_{nn'})}$$

$$= \frac{\langle x \rangle_n \langle x \rangle_{n'} + \langle \Psi_n | x | \Psi_{n'} \rangle \langle \Psi_{n'} | x | \Psi_n \rangle + \langle \Psi_{n'} | x | \Psi_n \rangle \langle \Psi_n | x | \Psi_{n'} \rangle + \langle x \rangle_{n'} \langle x \rangle_n}{2(1+\delta_{nn'})}$$

$$= \frac{2(\langle x \rangle_n \langle x \rangle_{n'} + |\langle \Psi_n | x | \Psi_{n'} \rangle|^2)}{2(1+\delta_{nn'})}$$

[anotación debajo en morado: "exchange term" señalando $|\langle \Psi_n | x | \Psi_{n'} \rangle|^2$]

$$= \frac{\langle x \rangle_n \langle x \rangle_{n'} + |\langle \Psi_n | x | \Psi_{n'} \rangle|^2}{1+\delta_{nn'}}$$

$$\langle (x_1 - x_2)^2 \rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_{n'} - \frac{2\langle x \rangle_n \langle x \rangle_{n'}}{1+\delta_{nn'}} - \frac{2|\langle \Psi_n | x | \Psi_{n'} \rangle|^2}{1+\delta_{nn'}}$$

[anotación al final en morado: "Let $\langle x \rangle_{nn'} = \langle \Psi_n | x | \Psi_{n'} \rangle$"]
--- 
### [rec06 · page-10]

(1): $\langle (x_1 - x_2)^2 \rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_{n'} - 2\langle x \rangle_n \langle x \rangle_{n'}$

(2): $\langle (x_1 - x_2)^2 \rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_n - \frac{2\langle x \rangle_n \langle x \rangle_{n'}}{1+\delta_{nn'}} - \frac{2|\langle x \rangle_{nn'}|^2}{1+\delta_{nn'}}$

when $n = n'$

$$\langle (x_1 - x_2)^2 \rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_n - 2\langle x \rangle_n \langle x \rangle_n$$

when $n \neq n'$

$$\langle (x_1 - x_2)^2 \rangle = \langle x^2 \rangle_n + \langle x^2 \rangle_n - 2\langle x \rangle_n \langle x \rangle_{n'} \pm 2|\langle x \rangle_{nn'}|^2$$

[Figura: llave morada bajo los tres primeros términos agrupándolos con la etiqueta "$\langle (x_1 - x_2)^2 \rangle$ for distinguishable particles"; segunda llave morada bajo el término $\pm 2|\langle x \rangle_{nn'}|^2$ con la etiqueta "exchange force (attractive for bosons)" y debajo "for $n \neq n'$"; nota en rojo con flecha apuntando al signo $\pm$: "$+$ for fermions!"]
