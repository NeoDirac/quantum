# Transcripción VLM — Nota 20 — Einsteins Model Heat Capacity Crystal (Lote 2)
**Origen:** PDF escaneado · 6 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n20 · page-01]

(20) Einstein's model for the heat capacity of an atomic crystal

An atomic crystal consists of N atoms located at the lattice sites. Each atom is a three-dimentional harmonic oscillator.
Because all the atomic sites are identical Einstein assumed that each atom vibrated with the same frequency.
The partition function for a harmonic oscillator is

$$q_{ho}(T) = \sum_{n=0}^{\infty} e^{-\beta\varepsilon_n}$$

$$\varepsilon_n = \left(n+\tfrac{1}{2}\right)\hbar\omega$$

$$q_{ho}(T) = \sum_{n=0}^{\infty} e^{-\beta\left(n+\frac{1}{2}\right)\hbar\omega}$$

$$= \sum_{n=0}^{\infty} e^{-\beta n\hbar\omega} \cdot e^{-\beta\frac{1}{2}\hbar\omega}$$

$$= e^{-\frac{\beta}{2}\hbar\omega} \sum_{n=0}^{\infty} e^{-\beta n\hbar\omega}$$

call $x = e^{-\beta\hbar\omega}$

$$x^n = \left(e^{-\beta\hbar\omega}\right)^n =$$

--- 
### [n20 · page-02]

Page number (circled, top right): ②

$$\left(e^{-\alpha}\right)^2 = e^{-\alpha} \cdot e^{-\alpha} = e^{-2\alpha}$$

$$\left(e^{-\alpha}\right)^n = e^{-\alpha n}$$

$$q_{h_0}(T) = e^{-\frac{\beta h\omega}{2}} \sum_{n=0}^{ } x^n$$

$$\text{But} \quad \sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$$

$$\text{Hence}$$

$$q_{h_0}(T) = e^{-\frac{\beta h\omega}{2}} \frac{1}{1 - e^{-\beta h\omega}}$$

This is the partition function of a 1-D harmonic oscillator. For a three dimensional

$$n = n_x, n_y, n_z$$

$$q_{h_0}^{3\text{-D}}(T) = \left(q_{h_0}(T)\right)^3$$

$$Q = \left[\left(q_{h_0}(T)\right)^3\right]^N$$

Since the locations of the lattice sites where the atoms are placed are distinguishable, there is no need to divide Q by N!

$$Q = \left(e^{-\frac{\beta h\omega}{2}}\right)^{3N} \quad \text{[crossed out, with a scribbled correction next to it]}$$

$$Q = \left(\frac{e^{-\frac{\beta h\omega}{2}}}{1 - e^{-\beta h\omega}}\right)^{3N}$$

--- 
### [n20 · page-03]

# Nota 20 — Einsteins Model Heat Capacity Crystal

(3)  [page number circled at top right]

$$U = -\left(\frac{\partial \ln \varphi}{\partial \beta}\right)_{N,V}$$

$$\ln Q = \ln\left(\frac{e^{-\frac{\beta h\omega}{2}}}{1 - e^{-\beta h\omega}}\right)^{3N}$$

$$= 3N\left\{\ln\left(e^{-\frac{\beta h\omega}{2}}\right) - \ln\left(1-e^{-\beta h\omega}\right)\right\}$$

$$= 3N\left(-\frac{\beta h\omega}{2}\right) - 3N\ln\left(1-e^{-\beta h\omega}\right)$$

$$= -\frac{3N}{2}\beta h\omega - 3N\ln\left(1-e^{-\beta h\omega}\right)$$

[boxed:]
$$V = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{v,N} = \underbrace{\frac{3N h\omega}{2}}_{\text{zero-point energy of harmonic oscillators}} + \underbrace{\frac{3N h\omega\, e^{-\beta h\omega}}{1-e^{-\beta h\omega}}}_{\text{increase of vibrational energy with temperature}}$$

To calculate $C_V$

$$C_V = \left(\frac{\partial U}{\partial T}\right)_{N,V} = \frac{1}{k\,T^2}\left(\frac{\partial U}{\partial \beta}\right)_{N,V}$$

$$C_V = -\frac{3N h\omega}{k\,T^2}\left[-\frac{h\omega\, e^{-\beta h\omega}}{\left(1-e^{-\beta h\omega}\right)} - \frac{h\omega\, e^{-2\beta h\omega}}{\left(1-e^{-\beta h\omega}\right)^2}\right]$$

Notice that $C_V$ depends upon the vibrational frequency $\omega$. In the Einstein model $\omega$ is a given frequency for a particular material. Thus for diamond $\omega = 2.75 \times 10^{13}\, s^{-1}$

$\lambda\omega = c \qquad c = 3\times 10^{10}\, \text{cm/s} \qquad \lambda = \frac{3\times 10^{10}\,\text{cm}}{2.75\times 10^{13}} = 1.09\times 10^{-3}\,\text{cm} = 1.09\times 10^{-5}\,\text{m}$

--- 
### [n20 · page-04]

(4)

In terms of the gas constant, $R$, this becomes ( $kN = R$ )

$$C_V = 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})} + \frac{e^{-2\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right)$$

$$= 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\beta\hbar\omega}(1-e^{-\beta\hbar\omega}) + e^{-2\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right)$$

$$C_V = 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right) = 3R\left(\frac{\hbar\omega}{kT}\right)^2\left(\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}\right)$$

[Graph: plot of $C_V/R$ on vertical axis (marked 1, 2, 3) vs $T$ (K) on horizontal axis (marked 500, 1000, 1500, 2000); an S-shaped curve rising from 0 toward 3, with small circles as experimental data points along the curve; annotation next to curve: $\omega = 2.75\ 10^{13}$/s]

Einstein model for the heat capacity of <u>diamond</u> as a function of the temperature

At high temperature $\left(\frac{\hbar\omega}{kT}\right)$ is small and

$$e^{-\hbar\omega/kT} \approx 1 - \frac{\hbar\omega}{kT} + \cdots$$

$$C_V \approx 3R\left(\frac{\hbar\omega}{kT}\right)^2 \frac{\left(1 - \frac{\hbar\omega}{kT}\right)}{\left(1 - 1 + \frac{\hbar\omega}{kT}\right)^2} \approx 3R$$

At high T $C_V \approx 3R$ (Law of Dulong and Petit)

--- 
### [n20 · page-05]

(5)

# The electronic energy partition function for atoms

## States vs levels

The Schrödinger equation is

$$\hat{H}\,\Psi_n = E_n\,\Psi_n$$

A state $n$ is characterized by a wavefunction $\Psi_n$ and an energy $E_n$

All the wavefunctions $\Psi_n$ are different. $\Psi_n \neq \Psi_m$ if $n \neq m$. However there can be different wavefunctions that nevertheless have the same energy

A level is characterized by the same energy. There can be different states that have the same energy. For example

### Atomic Energy Levels

[Table: columns — Atom | Electron Configuration (written with crossed-out "Configuration" above) | Term Symbol | Degeneracy $g = 2J+1$ | Energy cm⁻¹]

| Atom | Electron Configuration | Term Symbol | Degeneracy $g = 2J+1$ | Energy cm⁻¹ |
|---|---|---|---|---|
| H | 1s | $2S_{1/2}$ | 2 | 0 |
| | 2P₀ | $2P_{1/2}$ | 2 | 82258.907 |
| | 2s | $2S_{1/2}$ | 2 | 82258.942 |
| | 2P₊₁ | $4P_{3/2}$ | 4 | 82259.272 |

--- 
### [n20 · page-06]

# Nota 20 — Einsteins Model Heat Capacity Crystal

*(Page marked with circled "6" in top right corner)*

He  $1S^2$  $1S_0$  1  0
    $1S2p$  $3S_1$  3  159 850.318
            $1S_0$  1  166 271.700

Ref. CE Moore "Atomic Energy Tables"

---

When several states have the same energy
(are in the same energy level) they
are said to be <u>degenerate</u>. The number
of states occupying the same level is
called the degeneracy of the level and
is labelled by $g_e$.

The electronic partition function
can be written as a summation
over levels

$$q_{\text{elec}}(T) = g_{e_1} e^{-\beta\varepsilon_{e_1}} + g_{e_2} e^{-\beta\varepsilon_{e_2}} + \cdot$$

But since we define $\varepsilon_{e_1} = 0$ (and measure
the excited energies from this one) $[e^{-\beta 0} = 1]$

$$q_{\text{elec}}(T) = g_{e_1} + e^{-\beta\varepsilon_{e_2}} + \cdot$$

For example, for H

$$q_{\text{elec(H)}}(T) = g_{e_1\ 1s_2} e^{-\beta\varepsilon_e\left(^2S_{1/2}\right)} + g_{e_2} e^{-\beta\varepsilon_e\left(^2P_{1/2}\right)} + \cdot$$

$$= 2 + 2e^{-\beta\{\beta 2258.907} + 2e^{-\beta 82258.942\ -\beta 82259.272}} + 4e$$
