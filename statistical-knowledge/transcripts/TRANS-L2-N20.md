# Transcripción VLM — Nota 20 — Einstein Model of the Heat Capacity of a Crystal (Lote 2)
**Origen:** PDF (6 páginas) · MD5: 73538005a0dc31182215696dc3f1905c · Modelo: z-ai vision (CLI) · Transcripción fiel con LaTeX

--- 
### [n20 · page-01]

(20) Einstein's model for the heat capacity of an atomic crystal

An atomic crystal consists of N atoms located at the lattice sites. Each atom is a three-dimensional harmonic oscillator.

Because all the atomic sites are identical Einstein assumed that each atom vibrated with the same frequency.

The partition function for a harmonic oscillator is

$$q_{h_0}(T) = \sum_{n=0}^{\infty} e^{-\beta\, \varepsilon_n}$$

$$\varepsilon_n = \left(n+\tfrac{1}{2}\right)\hbar\omega$$

$$q_{h_0}(T) = \sum_{n=0}^{\infty} e^{-\beta\left(n+\frac{1}{2}\right)\hbar\omega}$$

$$= \sum_{n=0}^{\infty} e^{-\beta n\hbar\omega} \cdot e^{-\beta\frac{1}{2}\hbar\omega}$$

$$= e^{-\frac{\beta}{2}\hbar\omega} \sum_{n=0}^{\infty} e^{-\beta n\hbar\omega}$$

call $x = e^{-\beta\hbar\omega}$

$$x^n = \left(e^{-\beta\hbar\omega}\right)^n =$$

--- 
### [n20 · page-02]

[arriba a la derecha: ② en círculo]

$$\left(e^{-\alpha}\right)^2 = e^{-\alpha} \cdot e^{-\alpha} = e^{-2\alpha}$$

$$\left(e^{-\alpha}\right)^n = e^{-\alpha n}$$

$$q_{h_0}(T) = e^{-\frac{\beta h\omega}{2}} \sum_{n=0}^{\infty} x^n$$

$$\text{But} \quad \sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$$

Hence

$$q_{h_0}(T) = e^{-\frac{\beta h\omega}{2}} \frac{1}{1 - e^{-\beta h\omega}}$$

This is the partition function of a 1-D harmonic oscillator. For a three dimensional

$$n = n_x, n_y, n_z$$

$$q_{h_0}^{3\text{-D}}(T) = \left(q_{h_0}(T)\right)^3$$

$$Q = \left[\left(q_{h_0}(T)\right)^3\right]^N$$

Since the locations of the lattice sites where the atoms are placed are distinguishable, there is no need to divide Q by N!

[tachado: $Q = \left(e^{-\frac{\beta h\omega}{2}}\right)^{3N} \left(\frac{1}{1-\beta h\omega}\right)$] [tachado, ilegible]

$$Q = \left(\frac{e^{-\frac{\beta h\omega}{2}}}{1 - e^{-\beta h\omega}}\right)^{3N}$$

--- 
### [n20 · page-03]

(3)

$$U = -\left(\frac{\partial \ln \varphi}{\partial \beta}\right)_{N,V}$$

$$\ln Q = \ln\left(\frac{e^{-\frac{\beta h\omega}{2}}}{1 - e^{-\beta h\omega}}\right)^{3N}$$

$$= 3N\left\{\ln\left(e^{-\frac{\beta h\omega}{2}}\right) - \ln\left(1 - e^{-\beta h\omega}\right)\right\}$$

$$= 3N\left(-\frac{\beta h\omega}{2}\right) - 3N \ln\left(1 - e^{-\beta h\omega}\right)$$

$$= -\frac{3}{2}N\beta h\omega - 3N \ln\left(1 - e^{-\beta h\omega}\right)$$

$$\boxed{U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{V,N} = \frac{3Nh\omega}{2} + \frac{3Nh\omega\, e^{-\beta h\omega}}{1 - e^{-\beta h\omega}}}$$

[margen: 2 are port energy of harmonic oscillator]
[en color: 'increase of vibrational energy with temperature']

To calculate $C_V$

$$C_V = \left(\frac{\partial U}{\partial T}\right)_{N,V} = \frac{1}{kT^2}\left(\frac{\partial U}{\partial \beta}\right)_{N,V}$$

$$C_V = -\frac{3Nh\omega}{kT^2}\left[-\frac{h\omega\, e^{-\beta h\omega}}{(1 - e^{-\beta h\omega})} - \frac{h\omega\, e^{-2\beta h\omega}}{(1 - e^{-\beta h\omega})^2}\right]$$

Notice that $C_V$ depends upon the vibrational frequency $\omega$. In the Einstein model $\omega$ is a given frequency for a particular material.

Thus for diamond $\omega = 2.75 \times 10^{13}\, s^{-1}$

$\lambda\omega = c \quad c = 3\,10^{10}\, cm/s \quad \lambda = \frac{3\,10^{10}\, cm}{2.75\, 10^{13}} = 1.09\, 10^{-3}\, cm = 1.09\, 10^{-5}\, m$

--- 
### [n20 · page-04]

(4)

In terms of the gas constant, R, this becomes ( kN = R )

$$C_V = 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})} + \frac{e^{-2\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right)$$

$$= 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\beta\hbar\omega}(1-e^{-\beta\hbar\omega}) + e^{-2\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right)$$

$$C_V = 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right) = 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}\right)$$

[dibujo: gráfica de $C_V/R$ contra $T$ (K), eje vertical marcado 1, 2, 3; puntos experimentales que se aproximan a 3; escala horizontal 500, 1000, 1500, 2000]
$\omega = 2.75\ 10^{13}/.s$

Einstein model for the heat capacity of diamond as a function of the temperature

At high temperature $\left(\frac{\hbar\omega}{kT}\right)$ is small and

$$e^{-\hbar\omega/kT} \approx 1 - \frac{\hbar\omega}{kT} + \cdots$$

$$C_V \approx 3R\left(\frac{\hbar\omega}{kT}\right)^2\frac{\left(1 - \frac{\hbar\omega}{kT}\right)}{\left(1 - 1 + \frac{\hbar\omega}{kT}\right)^2} \approx 3R$$

At high T $C_V \approx 3R$ (Law of Dulong and Petit)

--- 
### [n20 · page-05]

(5)

The electronic energy partition
function for atoms

States vs levels

The Schrödinger equation is

$$\hat{H}\,\Psi_n = E_n\,\Psi_n$$

A state $\underline{n}$ is characterized by a
wave function $\Psi_n$ and an energy $E_n$

All the wave functions $\underline{\Psi}_n$ are different.
$\Psi_n \neq \Psi_m$ if $n \neq m$. However there
can be different wave functions that
nevertheless have the same energy

A level is characterized by the same
energy. There can be different states
that have the same energy. For example

Atomic Energy Levels

| Atom | Electron configuration [tachado: configuration] | Term Symbo [en color, círculo] | Degeneracy [círculo] $g = 2J+1$ | Energy cm⁻¹ |
|---|---|---|---|---|
| H | 1s | $2S_{1/2}$ | 2 | 0 [en color] |
| | $2P_0$ | $2P_{1/2}$ | 2 | 82258.907 |
| | 2s | $2S_{1/2}$ | 2 | 82258.942 |
| | $2P_{+1}$ | $4P_{3/2}$ | 4 | 82259.272 |

--- 
### [n20 · page-06]

$$\boxed{6}$$

He  1s²  1S₀  1  0
     1s2p  3S₁  3  159 850.318
           1S₀  1  166 271.700

Ref. CEMoore "Atomic Energy Tables"

When several states have the same energy (are in the same energy level) they are said to be <u>degenerate</u>. The number of states occupying the same level is called the degeneracy of the level and is labelled by $g_e$.

The electronic partition function can be written as a summation over levels

$$q_{elec}(T) = g_{e_1}\, e^{-\beta\,\varepsilon_{e_1}} + g_{e_2}\, e^{-\beta\,\varepsilon_{e_2}} + \ldots$$

But since we define $\varepsilon_{e_1} = 0$ (and measure the excited energies from this one) $\left[e^{-\beta 0} = 1\right]$

$$q_{elec}(T) = g_{e_1} + e^{-\beta\varepsilon_{e_2}} + \ldots$$

For example, for H

$$q_{elec(H)}(T) = g_{e_1\,{}^2S_{1/2}}\, e^{-\beta\,\varepsilon_e\,({}^2S_{1/2})} + g_{e_2}\, e^{-\beta\,\varepsilon_e\,({}^2P_{1/2})} + \ldots$$

$$= 2 + 2\, e^{-\beta\,82258.907} + 2\, e^{-\beta\,82258.942} + 4\, e^{-\beta\,85129.242} + \ldots$$

--- 
