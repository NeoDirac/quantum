# Transcripción VLM — Nota 18p — McQuarrie Ch 18 — Canonical Partition Function (Lote 2)
**Origen:** PDF escaneado · 33 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n18p · page-01]

CHAPTER 18

# Partition Functions and Ideal Gases

In this chapter, we will apply the general results of the preceding chapter to calculate the partition functions and heat capacities of ideal gases. We have shown in Section 17–7 that if the number of available quantum states is much greater than the number of particles, we can write the partition function of the entire system in terms of the individual atomic or molecular partition functions:

$$Q(N, V, T) = \frac{[q(V, T)]^N}{N!}$$

This equation is particularly applicable to ideal gases because the molecules are independent and the densities of gases that behave ideally are low enough that the inequality given by Equation 17.40 is satisfied. We will discuss a monatomic ideal gas first and then diatomic and polyatomic ideal gases.

**18–1. The Translational Partition Function of an Atom in a Monatomic Ideal Gas is $(2\pi m k_B T/h^2)^{3/2} V$**

The energy of an atom in an ideal monatomic gas can be written as the sum of its translational energy and its electronic energy

$$\varepsilon_{\text{atomic}} = \varepsilon_{\text{trans}} + \varepsilon_{\text{elec}}$$

so the atomic partition function can be written as

$$q(V, T) = q_{\text{trans}}(V, T) q_{\text{elec}}(T) \qquad (18.1)$$

We will evaluate the translational partition function first.

731

--- 
### [n18p · page-02]

732 Chapter 18 / Partition Functions and Ideal Gases

The translational energy states in a cubic container are given by (Section 3-9)

$$\varepsilon_{n_x n_y n_z} = \frac{h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right) \quad n_x, n_y, n_z = 1, 2, \ldots \tag{18.2}$$

We substitute Equation 18.2 into $q_{\text{trans}}$ (Equation 17.47) to get

$$q_{\text{trans}} = \sum_{n_x, n_y, n_z = 1}^{\infty} e^{-\beta\varepsilon_{n_x n_y n_z}} = \sum_{n_x=1}^{\infty}\sum_{n_y=1}^{\infty}\sum_{n_z=1}^{\infty} \exp\left[-\frac{\beta h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right)\right] \tag{18.3}$$

Because $e^{a+b+c} = e^a e^b e^c$, we can write the triple summation as a product of three single summations:

$$q_{\text{trans}} = \sum_{n_x=1}^{\infty}\exp\left(-\frac{\beta h^2 n_x^2}{8ma^2}\right)\sum_{n_y=1}^{\infty}\exp\left(-\frac{\beta h^2 n_y^2}{8ma^2}\right)\sum_{n_z=1}^{\infty}\exp\left(-\frac{\beta h^2 n_z^2}{8ma^2}\right)$$

Now, each of these three single summations is alike, because each one is simply

$$\sum_{n=1}^{\infty}\exp\left(-\frac{\beta h^2 n^2}{8ma^2}\right) = e^{-\beta h^2/8ma^2} + e^{-4\beta h^2/8ma^2} + e^{-9\beta h^2/8ma^2} + \cdots$$

Thus, we can write Equation 18.3 as

$$q_{\text{trans}}(V, T) = \left[\sum_{n=1}^{\infty}\exp\left(-\frac{\beta h^2 n^2}{8ma^2}\right)\right]^3 \tag{18.4}$$

This summation cannot be expressed in terms of any simple analytic function. This situation does not present any difficulty, however, for the following reason. Graphically, a summation such as $\sum_{n=1}^{\infty} f_n$ is equal to the sum of the areas under rectangles of unit width centered at 1, 2, 3, . . . and of height $f_1, f_2, f_3, \ldots$ as shown in Figure 18.1. If the heights of successive rectangles differ by a very small amount, the area of the rectangles is essentially equal to the area under the continuous curve obtained by letting the summation index $n$ be a continuous variable (Figure 18.1). Problem 18-2 helps you prove that the successive terms in the summation in Equation 18.4 do indeed differ very little from each other under most conditions.

Thus, it is an excellent approximation to replace the summation in Equation 18.4 by an integration:

$$q_{\text{trans}}(V, T) = \left(\int_0^{\infty} e^{-\beta h^2 n^2/8ma^2} dn\right)^3 \tag{18.5}$$

Note that the integral starts at $n = 0$, whereas the summation in Equation 18.4 starts at $n = 1$. For the small values of $\beta h^2/8ma^2$ we are considering here, the difference is negligible (Problem 18-41). If we denote $\beta h^2/8ma^2$ by $\alpha$, the above integral becomes (see MathChapter B)

$$\int_0^{\infty} e^{-\alpha n^2} dn = \left(\frac{\pi}{4\alpha}\right)^{1/2}$$

--- 
### [n18p · page-03]

# Page 3

733

[Diagram: Figure showing a curve $f_n$ decreasing with $n$, shaded rectangles under the curve approximating it, with dashed extension of the curve to the right. Axis labels: $f_n$ (vertical), $n$ (horizontal).]

**FIGURE 18.1**
An illustration of the approximation of a summation $\sum_{n=0}^{\infty} f_n$ by an integral. The summation is equal to the areas of the rectangles and the integral is equal to the area under the curve obtained by letting $n$ be a continuous variable.

so we have that

$$q_{\text{trans}}(V,T) = \left(\frac{2\pi m k_{\text{B}} T}{h^2}\right)^{3/2} V \tag{18.6}$$

where we have written $V$ for $a^3$. Note that $q_{\text{trans}}$ is a function of $V$ and $T$.

We can calculate the average translational energy of an ideal-gas atom from this partition function by using Equation 17.51:

$$\langle \varepsilon_{\text{trans}} \rangle = k_{\text{B}} T^2 \left(\frac{\partial \ln q_{\text{trans}}}{\partial T}\right)_V$$

$$= k_{\text{B}} T^2 \left(\frac{\partial}{\partial T}\left[\frac{3}{2}\ln T + \text{terms independent of } T\right]\right)_V$$

$$= \frac{3}{2} k_{\text{B}} T \tag{18.7}$$

in agreement with what we found in Section 17–3.

## 18–2. Most Atoms Are in the Ground Electronic State at Room Temperature

In this section, we will investigate the electronic contributions to $q(V,T)$. It is more convenient to write the electronic partition function as a sum over levels rather than a sum over states (Section 17–8), so we write

$$q_{\text{elec}} = \sum_i g_{ei} e^{-\beta \varepsilon_i} \tag{18.8}$$

--- 
### [n18p · page-04]

734 | Chapter 18 / Partition Functions and Ideal Gases

where $g_{e_i}$ is the degeneracy, and $\epsilon_{e_i}$ the energy of the $i$th electronic level. We first fix the arbitrary zero of energy such that $\epsilon_{e,1} = 0$; that is, we will measure all electronic energies relative to the ground electronic state. The electronic contribution to $q$ can then be written as

$$q_{\text{elec}}(T) = g_{e1} + g_{e2}e^{-\beta\epsilon_{e2}} + \cdots \tag{18.9}$$

where $\epsilon_{e,j}$ is the energy of the $j$th electronic level relative to the ground state. Note that $q_{\text{elec}}$ is a function of $T$ but not of $V$.

As we have seen in Chapter 8, these $\epsilon$'s are typically of the order of tens of thousands of wave numbers. Using the fact that $1.986 \times 10^{-23}\,\text{J} = 1\,\text{cm}^{-1}$, the Boltzmann constant in wave numbers is $k_{\text{B}} = 0.6950\,\text{cm}^{-1}\cdot\text{K}^{-1}$. Thus, we see that typically

$$\beta\epsilon_{\text{elec}} \approx \frac{40\,000\,\text{cm}^{-1}}{0.6950\,\text{cm}^{-1}\cdot\text{K}^{-1}}\frac{1}{T} \approx \frac{10^4\,\text{K}}{T}$$

which is equal to 10 even for $T = 1000$ K. Therefore, $e^{-\beta\epsilon_{e2}}$ in Equation 18.9 typically is around $10^{-4}$ for most atoms at ordinary temperatures, so only the first term in the summation for $q_{\text{elec}}$ is significantly different from zero. There are some cases, however, such as the halogen atoms, for which the first excited state lies only a few hundred wave numbers above the ground state, so that several terms in $q_{\text{elec}}$ are necessary. Even in these cases, the sum in Equation 18.9 converges very rapidly.

As we learned in Chapter 8, the electronic energies of atoms and ions are determined by atomic spectroscopy and are well tabulated. The standard reference, "Moore's tables,"⁵ list the energy levels and energies of many atoms and ions. Table 18.1 lists the first few levels for H, He, Li, and F.

We can make some general observations from tables like Table 18.1. The noble gas atoms have a $^{1}S_0$ ground state with the first excited state of order of $10^5\,\text{cm}^{-1}$ or higher; alkali metal atoms have a $^2S_{1/2}$ ground state with the next state of order of $10^3\,\text{cm}^{-1}$ or higher; halogen atoms have a $^2P_{3/2}$ ground state with the next state, a $^2P_{1/2}$ state, only of order of $10^2\,\text{cm}^{-1}$ higher. Thus, at ordinary temperatures, the electronic partition function of noble gas atoms is essentially unity and that of alkali metal atoms is two, while those for halogen atoms consist of two terms.

Using the data in Table 18.1, we can now calculate the fraction of helium atoms in the first triplet state $^3S_1$. This fraction is given by

$$f_2 = \frac{g_{e2}e^{-\beta\epsilon_{e2}}}{q_{\text{elec}}(T)}$$

$$= \frac{g_{e2}e^{-\beta\epsilon_{e2}}}{g_{e1} + g_{e2}e^{-\beta\epsilon_{e2}} + g_{e3}e^{-\beta\epsilon_{e3}} + \cdots}$$

$$= \frac{3e^{-\beta\epsilon_{e2}}}{1 + 3e^{-\beta\epsilon_{e2}} + e^{-\beta\epsilon_{e3}} + \cdots} \tag{18.10}$$

At 300 K, $\beta\epsilon_{e2} = 770$, so $f_2 \approx 10^{-334}$. Even at 3000 K, $f_2 \approx 10^{-33}$. This is typical of the noble gases. The energy separation between the ground and excited levels must

--- 
### [n18p · page-05]

735

**TABLE 18.1**
Some atomic energy levels.^a

| Atom | Electron configuration | Term symbol | Degeneracy $g_e = 2J+1$ | energy/cm$^{-1}$ |
|---|---|---|---|---|
| H | $1s$ | ${}^2S_{1/2}$ | 2 | 0 |
|  | $2p$ | ${}^2P_{1/2}$ | 2 | 82 258.907 |
|  | $2s$ | ${}^2S_{1/2}$ | 2 | 82 258.942 |
|  | $2p$ | ${}^2P_{3/2}$ | 4 | 82 259.272 |
| He | $1s^2$ | ${}^1S_0$ | 1 | 0 |
|  | $1s2p$ | ${}^3S_1$ | 3 | 159 850.318 |
|  |  | ${}^1S_0$ | 1 | 166 271.70 |
| Li | $1s^2 2s$ | ${}^2S_{1/2}$ | 2 | 0. |
|  | $1s^2 2p$ | ${}^2P_{1/2}$ | 2 | 14 903.66 |
|  |  | ${}^2P_{3/2}$ | 4 | 14 904.00 |
|  | $1s^2 3s$ | ${}^2S_{1/2}$ | 2 | 27 206.12 |
| F | $1s^2 2s^2 2p^5$ | ${}^2P_{3/2}$ | 4 | 0. |
|  |  | ${}^2P_{1/2}$ | 2 | 404.0 |
|  | $1s^2 2s^2 2p^4 3s$ | ${}^4P_{3/2}$ | 6 | 102 406.50 |
|  |  | ${}^4P_{5/2}$ | 4 | 102 681.24 |
|  |  | ${}^4P_{1/2}$ | 2 | 102 841.20 |
|  |  | ${}^2P_{3/2}$ | 4 | 104 731.86 |
|  |  | ${}^2P_{1/2}$ | 2 | 105 057.10 |

^a From C.E. Moore, "Atomic Energy Levels" *Natl. Bur. Std. Circ.* 1 467, U.S. Government Printing Office, Washington D.C., 1949

be less than a few hundred cm$^{-1}$ or so before any population of the excited level is significant.

---

**EXAMPLE 18–1**

Using the data in Table 18.1, calculate the fraction of fluorine atoms in the first excited state at 300 K, 1000 K, and 2000 K.

SOLUTION: Using the second line of Equation 18.10 with $g_{e1} = 4$, $g_{e2} = 2$, and $g_{e3} = 6$, we have

$$f_2 = \frac{2e^{-\beta\varepsilon_{e2}}}{4 + 2e^{-\beta\varepsilon_{e2}} + 6e^{-\beta\varepsilon_{e3}} + \cdots}$$

--- 
### [n18p · page-06]

# Transcription — Page 6

**736** — Chapter 18 / Partition Functions and Ideal Gases

---

with $\epsilon_{e2} = 404.0\ \mathrm{cm^{-1}}$ and $\epsilon_{e3} = 102\,406.50\ \mathrm{cm}^{-1}$. We also have

$$\beta\epsilon_{e2} = \frac{404.0\ \mathrm{cm}^{-1}}{(0.6950\ \mathrm{cm}^{-1}\cdot\mathrm{K}^{-1})T} = \frac{581.3\ \mathrm{K}}{T}$$

and

$$\beta\epsilon_{e3} = \frac{147\,300\ \mathrm{K}}{T}$$

Clearly, we can neglect the third term in the denominator of $f_2$.

The value of $f_2$ for the various temperatures is

$$f_2(T = 300\ \mathrm{K}) = \frac{2e^{-581/300}}{4 + 2e^{-581/300}} = 0.0672$$

$$f_2(T = 1000\ \mathrm{K}) = \frac{2e^{-581/1000}}{4 + 2e^{-581/1000}} = 0.219$$

$$f_2(T = 2000\ \mathrm{K}) = 0.272$$

Thus, the population of the first excited state is significant at these temperatures and so the first two terms of the summation in Equation 18.9 must be evaluated in determining $q_{\mathrm{ele}}(T)$.

---

For most atoms and molecules, the first two terms of the electronic partition function are sufficient, or

$$q_{\mathrm{ele}}(T) \approx g_{e1} + g_{e2}e^{-\beta\epsilon_{e2}} \tag{18.11}$$

At temperatures at which the second term is not negligible with respect to the first term, we must check the possible contribution of higher terms as well.

This completes our discussion of the partition function of monatomic ideal gases. In summary, we have

$$Q(N, V, T) = \frac{\left(q_{\mathrm{trans}}q_{\mathrm{elec}}\right)^N}{N!} \tag{18.12}$$

where

$$q_{\mathrm{trans}}(V, T) = \left(\frac{2\pi mk_{\mathrm{B}}T}{h^2}\right)^{3/2} V \tag{18.13}$$

$$q_{\mathrm{ele}}(T) = g_{e1} + g_{e2}e^{-\beta\epsilon_{e2}} + \cdots$$

We can now calculate some of the properties of a monatomic ideal gas. The average energy is

$$U = k_{\mathrm{B}}T^2\left(\frac{\partial \ln Q}{\partial T}\right)_{N,V} = Nk_{\mathrm{B}}T^2\left(\frac{\partial \ln q}{\partial T}\right)_V = \frac{3}{2}Nk_{\mathrm{B}}T + \frac{Ng_{e2}\epsilon_{e2}e^{-\beta\epsilon_{e2}}}{q_{\mathrm{elec}}} + \cdots \tag{18.14}$$

--- 
### [n18p · page-07]

18–3. The Energy of a Diatomic Molecule Can Be Approximated as a Sum of Separate Terms — 737

The first term represents the average kinetic energy, and the second term represents the average electronic energy (in excess of the ground-state energy). The contribution of the electronic degrees of freedom to the average energy is small at ordinary temperatures. If we ignore the very small contribution from the electronic degrees of freedom, the molar heat capacity at constant volume is given by

$$\overline{C}_V = \left(\frac{d\overline{U}}{dT}\right)_{N,V} = \frac{3}{2}R$$

The pressure is

$$P = k_{\mathrm{B}}T\left(\frac{\partial \ln Q}{\partial V}\right)_{N,T} = Nk_{\mathrm{B}}T\left(\frac{\partial \ln q}{\partial V}\right)_T$$

$$= Nk_{\mathrm{B}}T\left[\frac{\partial}{\partial V}\left(\ln V + \text{terms not involving } V\right)\right]_T$$

$$= \frac{Nk_{\mathrm{B}}T}{V} \tag{18.15}$$

which is the ideal gas equation of state. Note that Equation 18.15 results because $q(V, T)$ is of the form $f(T)V$, and only the translational energy of the atoms contributes to the pressure. This is expected intuitively, because the pressure is due to bombardment of the walls of the container by the atoms and molecules of the gas.

In the next few sections, we will treat a diatomic ideal gas. In addition to translational and electronic degrees of freedom, diatomic molecules also possess vibrational and rotational degrees of freedom. The general procedure would be to set up the Schrödinger equation for two nuclei and $n$ electrons and to solve this equation for the set of eigenvalues of the diatomic molecule. Fortunately, a series of very good approximations can be used to reduce this complicated two-nuclei, $n$-electron problem to a set of simpler problems. The simplest of these approximations is the rigid rotator-harmonic oscillator approximation, which we described in Chapters 13 and 13. We will set up this approximation in the next section and then discuss the vibrational and rotational partition functions within this approximation in Sections 18–4 and 18–5.

**18–3. The Energy of a Diatomic Molecule Can Be Approximated as a Sum of Separate Terms**

When treating diatomic or polyatomic molecules, we use the rigid rotator-harmonic oscillator approximation (Section 13–2). In this case, we can write the total energy of the molecule as a sum of its translational, rotational, vibrational, and electronic energies:

$$\varepsilon = \varepsilon_{\text{trans}} + \varepsilon_{\text{rot}} + \varepsilon_{\text{vib}} + \varepsilon_{\text{elec}} \tag{18.16}$$

--- 
### [n18p · page-08]

738 Chapter 18 / Partition Functions and Ideal Gases

As for a monatomic ideal gas, the inequality given by Equation 17.40 is easily satisfied at normal temperatures, and so we can write

$$Q(N, V, T) = \frac{[q(V, T)]^N}{N!} \tag{18.17}$$

Furthermore, Equation 18.16 allows us to write

$$q(V, T) = q_{\text{trans}} q_{\text{rot}} q_{\text{vib}} q_{\text{elec}} \tag{18.18}$$

so the partition function of a molecular ideal gas is given by

$$Q(N, V, T) = \frac{\left(q_{\text{trans}} q_{\text{rot}} q_{\text{vib}} q_{\text{elec}}\right)^N}{N!} \tag{18.19}$$

The translational partition function of a diatomic molecule is similar to the result we found in Section 18–1 for an atom:

$$q_{\text{trans}}(V, T) = \left[\frac{2\pi(m_1 + m_2)k_{\text{B}}T}{h^2}\right]^{3/2} V \tag{18.20}$$

Note that Equation 18.20 is essentially the same as Equation 18.6. The electronic partition function will be similar to Equation 18.9. We will discuss the vibrational and rotational contributions to the partition function in the next two sections. Although Equation 18.19 is not exact, it is often a good approximation, particularly for small molecules.

Before we consider $q_{\text{rot}}$ and $q_{\text{vib}}$, we must choose a zero of energy for the rotational, vibrational, and electronic states. The natural choice for the zero of rotational energy is the $J = 0$ state, where the rotational energy is zero. In the vibrational case, however, we have two sensible choices. One is to take the zero of vibrational energy to be that of the ground state, and the other is take the zero to be the bottom of the internuclear potential well. In the first case, the energy of the ground vibrational state is zero, and in the second case it is $h\nu/2$. We will choose the zero of vibrational energy to be the bottom of the internuclear potential well of the lowest electronic state, so the energy of the ground vibrational state will be $h\nu/2$.

Last, we take the zero of the electronic energy to be the separated atoms at rest in their ground electronic states (see Figure 18.2). Recall that the depth of the ground electronic state potential well is denoted by $D_e$ ($D_e$ is a positive number; see Section 13–6), and so the energy of the ground electronic state is $\varepsilon_{e1} = -D_e$, and the electronic partition function is

$$q_{\text{elec}} = g_{e1} e^{D_e/k_{\text{B}}T} + g_{e2} e^{-\varepsilon_{e2}/k_{\text{B}}T} \tag{18.21}$$

where $D_e$ and $\varepsilon_{e2}$ are shown in Figure 18.2. We also introduced in Section 13–6 a quantity $D_0$ that is equal to $D_e - \frac{1}{2}h\nu$. As Figure 18.2 shows, $D_0$ is the energy difference between the lowest vibrational state and the dissociated molecule. The quantity $D_0$ can be measured spectroscopically, and values of $D_0$ and $D_e$ for several diatomic molecules are given in Table 18.2.

--- 
### [n18p · page-09]

739

[Figure: Two potential energy curves vs internuclear separation $R$; y-axis labeled "Energy" with a break (zigzag) between curves. Upper curve asymptotes to a line labeled $\epsilon_{e,2}$. Lower curve has minimum near $-D_e$, with a horizontal line at 0, dashed arrows showing $D_0$ (from $v=0$ level to dissociation line) and $D_e$ (from minimum to 0 line), and a line labeled $h\nu/2$ slightly below the 0 line.]

**FIGURE 18.2**
The ground and first excited electronic states as a function of the internuclear separation, illustrating the quantities $D_e$ and $D_0$ of the ground state and $\epsilon_{e,2}$. The quantities $D_e$ and $D_0$ are related by $D_e = D_0 + h\nu/2$ as shown in the figure.

**TABLE 18.2**
Molecular constants for several diatomic molecules. These parameters were obtained from a variety of sources and do not represent the most accurate values because they were obtained under the rigid rotor-harmonic oscillator approximation.

| Molecule | Electronic state | $\Theta_{\text{vib}}$/K | $\overset{.}{\Theta}_{\text{rot}}$/K | $D_0$/kJ·mol⁻¹ | $D_e$/kJ·mol⁻¹ |
|---|---|---|---|---|---|
| H₂ | ¹Σ⁺₉ | 6215 | 85.3 | 432.1 | 457.6 |
| D₂ | ¹Σ⁺₉ | 4394 | 42.7 | 435.6 | 453.9 |
| Cl₂ | ¹Σ⁺₉ | 805 | 0.351 | 239.2 | 242.3 |
| Br₂ | ¹Σ⁺₉ | 463 | 0.116 | 190.1 | 191.9 |
| I₂ | ¹Σ⁺₉ | 308 | 0.0537 | 148.8 | 150.3 |
| O₂ | ³Σ⁻₉ | 2236 | 2.07 | 493.6 | 503.0 |
| N₂ | ¹Σ⁺₉ | 3374 | 2.88 | 941.6 | 953.0 |
| CO | ¹Σ⁺ | 3103 | 2.77 | 1070 | 1085 |
| NO | ²Π₁/₂ | 2719 | 2.39 | 626.8 | 638.1 |
| HCl | ¹Σ⁺ | 4227 | 15.02 | 427.8 | 445.2 |
| HBr | ¹Σ⁺ | 3787 | 12.02 | 362.6 | 377.7 |
| HI | ¹Σ⁺ | 3266 | 9.25 | 294.7 | 308.6 |
| Na₂ | ¹Σ⁺₉ | 229 | 0.221 | 71.1 | 72.1 |
| K₂ | ¹Σ⁺₉ | 133 | 0.081 | 53.5 | 54.1 |

--- 
### [n18p · page-10]

740

**18–4. Most Molecules Are in the Ground Vibrational State at Room Temperature**

In this section, we will evaluate the vibrational part of the partition function of a diatomic molecule under the harmonic-oscillator approximation. If we measure the vibrational energy levels relative to the bottom of the internuclear potential well, the energies are given by (Section 5–4)

$$\varepsilon_v = \left(v + \tfrac{1}{2}\right) h\nu \qquad\qquad v = 0,\ 1,\ 2,\ \ldots \qquad\qquad (18.22)$$

with $v = (k/\mu)^{1/2}/2\pi$, where $k$ is the force constant of the molecule and $\mu$ is its reduced mass. The vibrational partition function $q_{\text{vib}}$ becomes

$$q_{\text{vib}}(T) = \sum_{v} e^{-\beta\varepsilon_v} = \sum_{v=0}^{\infty} e^{-\beta\left(v+\frac{1}{2}\right)h\nu}$$

$$= e^{-\beta h\nu/2} \sum_{v=0}^{\infty} e^{-\beta h\nu v}$$

This summation can be evaluated easily by recognizing it to be a geometric series (MathChapter I):

$$\sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$$

with $x = e^{-\beta h\nu} < 1$. Thus we can write

$$\sum_{v=0}^{\infty} e^{-\beta h\nu v} = \sum_{v=0}^{\infty} \left(e^{-\beta h\nu}\right)^v = \frac{1}{1 - e^{-\beta h\nu}}$$

so $q_{\text{vib}}(T)$ becomes

$$q_{\text{vib}}(T) = \frac{e^{-\beta h\nu/2}}{1 - e^{-\beta h\nu}} \qquad\qquad (18.23)$$

Note that this is the vibrational term encountered in Example 17–2, which presented the partition function for the rigid rotor–harmonic oscillator model of an ideal diatomic gas. If we introduce a quantity, $\Theta_{\text{vib}} = h\nu/k_{\text{B}}$, called the *vibrational temperature*, $q_{\text{vib}}(T)$ can be written as

$$q_{\text{vib}}(T) = \frac{e^{-\Theta_{\text{vib}}/2T}}{1 - e^{-\Theta_{\text{vib}}/T}} \qquad\qquad (18.24)$$

This is one of the rare cases in which $q$ can be summed directly without having to approximate it by an integral, as we did for the translational case in Section 18–1 and will do shortly for the rotational case in Section 18–5.

--- 
### [n18p · page-11]

18–4. Most Molecules Are in the Ground Vibrational State at Room Temperature — **741**

We can calculate the average vibrational energy from $q_{\text{vib}}(T)$

$$\langle E_{\text{vib}} \rangle = N\kappa_{\text{B}} T^2 \frac{d \ln q_{\text{vib}}}{dT} = N\kappa_{\text{B}} \left( \frac{\Theta_{\text{vib}}}{2} + \frac{\Theta_{\text{vib}}}{e^{\Theta_{\text{vib}}/T} - 1} \right) \quad (18.25)$$

Table 18.2 gives $\Theta_{\text{vib}}$ for several diatomic molecules. The vibrational contribution to the molar heat capacity is

$$\overline{C}_{\text{V,vib}} = \frac{d\langle \overline{E}_{\text{vib}} \rangle}{dT} = R \left( \frac{\Theta_{\text{vib}}}{T} \right)^2 \frac{e^{-\Theta_{\text{vib}}/T}}{\left(1 - e^{-\Theta_{\text{vib}}/T}\right)^2} \quad (18.26)$$

Figure 18.3 shows the vibrational contribution of an ideal diatomic gas to the molar heat capacity as a function of temperature. The high temperature limit of $\overline{C}_{\text{v,vib}}$ is $R$, and $\overline{C}_{\text{v,vib}}$ is one-half of this value at $T/\Theta_{\text{vib}} = 0.34$.

[Figure: graph of $\overline{C}_{\text{v,vib}}/R$ versus $T/\Theta_{\text{vib}}$, y-axis labeled 0.0, 0.50, 1.00; x-axis labeled 0, 0.50, 1.00, 1.50, 2.00; S-shaped curve rising from 0 and approaching 1.00 asymptotically]

**FIGURE 18.3**
The vibrational contribution to the molar heat capacity of an ideal diatomic gas as a function of the reduced temperature, $T/\Theta_{\text{vib}}$.

---

**EXAMPLE 18–2**

Calculate the vibrational contribution to the molar heat capacity of $\text{N}_2(\text{g})$ at $1000\ \text{K}$. The experimental value is $3.43\ \text{J}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}$.

**S****OLUTION**: We use Equation 18.26 with $\Theta_{\text{vib}} = 3374$ (Table 18.2). Thus, $\Theta_{\text{vib}}/T = 3.374$ and

$$\frac{\overline{C}_{\text{v,vib}}}{R} = (3.374)^2 \frac{e^{-3.374}}{\left(1 - e^{-3.374}\right)^2} = 0.418$$

or

$$\overline{C}_{\text{v,vib}} = (0.418)(8.314\ \text{J}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}) = 3.48\ \text{J}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}$$

The agreement with the experimental value is quite good.

---

--- 
### [n18p · page-12]

742 Chapter 18 / Partition Functions and Ideal Gases

An interesting quantity to calculate is the fraction of molecules in various vibrational states. The fraction of molecules in the $v$th vibrational state is

$$f_v = \frac{e^{-\beta h\nu(v+\frac{1}{2})}}{q_{\text{vib}}} \qquad (18.27)$$

If we substitute Equation 18.23 into this equation, we obtain

$$f_v = \left(1 - e^{-\beta h\nu}\right)e^{-\beta h\nu v} = \left(1 - e^{-\Theta_{\text{vib}}/T}\right)e^{-v\Theta_{\text{vib}}/T} \qquad (18.28)$$

The following example illustrates the use of this equation.

[Boxed example]

**EXAMPLE 18–3**
Use Equation 18.28 to calculate the fraction of $\text{N}_2(\text{g})$ molecules in the $v = 0$ and $v = 1$ vibrational states at 300 K.

SOLUTION: We first calculate $\exp(-\Theta_{\text{vib}}/T)$ for 300 K:

$$e^{-\Theta_{\text{vib}}/T} = e^{-3374\,\text{K}/300\,\text{K}} = e^{-11.25} = 1.31 \times 10^{-5}$$

Therefore,

$$f_0 = 1 - e^{-\Theta_{\text{vib}}/T} \approx 1$$

and

$$f_1 = \left(1 - e^{-\Theta_{\text{vib}}/T}\right)e^{-\Theta_{\text{vib}}/T} \approx 1.31 \times 10^{-5}$$

Notice that essentially all the nitrogen molecules are in the ground vibrational state at 300 K.

[End of box]

Figure 18.4 shows the population of vibrational levels of $\text{Br}_2(\text{g})$ at 300 K. Notice that most molecules are in the ground vibrational state and that the population of the higher vibrational states decreases exponentially. Bromine has a smaller force constant and a larger mass (and hence a smaller value of $\Theta_{\text{vib}}$) than most diatomic molecules, however (cf. Table 18.2), so the population of excited vibrational states of $\text{Br}_2(\text{g})$ at a given temperature is greater than most other molecules.

We can use Equation 18.28 to calculate the fraction of molecules in all excited vibrational states. This quantity is given by $\sum_{v=1}^{\infty} f_v$ but because $\sum_{v=0}^{\infty} f_v = 1$, we can write

$$f_{v>0} = \sum_{v=1}^{\infty} f_v = 1 - f_0 = 1 - \left(1 - e^{-\Theta_{\text{vib}}/T}\right)$$

or simply

$$f_{v>0} = e^{-\Theta_{\text{vib}}/T} = e^{-\beta h\nu} \qquad (18.29)$$

--- 
### [n18p · page-13]

743

[Figure: bar/stem plot with × markers; y-axis labeled $f_v$ from 0.0 to 1.0, x-axis labeled $v$ from 0 to 4; tall stem at $v=0$ (~0.85), small stem at $v=1$ (~0.13), tiny marks near $v=2,3,4$]

**FIGURE 18.4**
The population of the vibrational levels of Br₂(g) at 300 K.

Table 18.3 gives the fraction of molecules in excited vibrational states for several diatomic molecules.

**TABLE 18.3**
The fraction of molecules in excited vibrational states at 300 K and 1000 K.

| Gas | $\Theta_{\text{vib}}$/K | $f_{v>0}$ (T = 300 K) | $f_{v>0}$ (T = 1000 K) |
|-----|------------------------|----------------------|------------------------|
| H₂ | 6215 | $1.01 \times 10^{-9}$ | $2.00 \times 10^{-3}$ |
| HCl | 4227 | $7.59 \times 10^{-7}$ | $1.46 \times 10^{-2}$ |
| N₂ | 3374 | $1.30 \times 10^{-5}$ | $3.43 \times 10^{-2}$ |
| CO | 3103 | $3.22 \times 10^{-5}$ | $4.49 \times 10^{-2}$ |
| Cl₂ | 805 | $6.82 \times 10^{-2}$ | $4.47 \times 10^{-1}$ |
| I₂ | 308 | $3.58 \times 10^{-1}$ | $7.35 \times 10^{-1}$ |

**18–5. Most Molecules Are in Excited Rotational States**
**at Ordinary Temperatures**

The energy levels of a rigid rotator are given by (Section 5–8)

$$\varepsilon_J = \frac{\hbar^2 J(J+1)}{2I} \qquad J = 0,\ 1,\ 2,\ \dots \tag{18.30a}$$

where $I$ is the moment of inertia of the rotator. Each energy level has a degeneracy of

$$g_J = 2J + 1 \tag{18.30b}$$

--- 
### [n18p · page-14]

744  Chapter 18 / Partition Functions and Ideal Gases

Using Equations 18.30a and 18.30b, we can write the rotational partition function of a rigid rotator as

$$q_{\mathrm{rot}}(T) = \sum_{J=0}^{\infty} (2J+1)\, e^{-\beta \hbar^2 J(J+1)/2I} \tag{18.31}$$

where we sum over levels rather than states by including the degeneracy explicitly. For convenience, we introduce a quantity that has units of temperature and is called the *rotational temperature*, $\Theta_{\mathrm{rot}}$:

$$\Theta_{\mathrm{rot}} = \frac{\hbar^2}{2Ik_{\mathrm{B}}} = \frac{hB}{k_{\mathrm{B}}} \tag{18.32}$$

where $B = h/8\pi^2 I$ (Equation 5.62). Substituting Equation 18.32 into Equation 18.31 gives

$$q_{\mathrm{rot}}(T) = \sum_{J=0}^{\infty} (2J+1)\, e^{-\Theta_{\mathrm{rot}} J(J+1)/T} \tag{18.33}$$

Unlike the harmonic-oscillator partition function, the summation in Equation 18.33 cannot be written in closed form. However, the data in Table 18.2 will verify, the value of $\Theta_{\mathrm{rot}}/T$ is quite small at ordinary temperatures for diatomic molecules that do not contain hydrogen atoms. For example, $\Theta_{\mathrm{rot}}$ for CO(g) is 2.77 K, so $\Theta_{\mathrm{rot}}/T$ is about $10^{-2}$ at room temperature. Just as we were able to approximate the summation in Equation 18.4 very well by an integral because $\alpha = \beta\hbar^2/8ma^2$ is typically small at normal temperatures, we are able to approximate the summation in Equation 18.33 by an integral because $\Theta_{\mathrm{rot}}/T$ is small for most molecules at ordinary temperatures. Therefore, it is an excellent approximation to write $q_{\mathrm{rot}}(T)$ as

$$q_{\mathrm{rot}}(T) = \int_0^{\infty} (2J+1)\, e^{-\Theta_{\mathrm{rot}} J(J+1)/T}\, dJ$$

This integral is easy to evaluate because if we let $x = J(J+1)$, then $dx = (2J+1)\,dJ$ and $q_{\mathrm{rot}}(T)$ becomes

$$q_{\mathrm{rot}}(T) = \int_0^{\infty} e^{-\Theta_{\mathrm{rot}} x/T}\, dx$$

$$= \frac{T}{\Theta_{\mathrm{rot}}} = \frac{8\pi^2 Ik_{\mathrm{B}} T}{h^2} \qquad \Theta_{\mathrm{rot}} \ll T \tag{18.34}$$

Note that this is the rotational term encountered in Example 17–2, which presented the partition function for the rigid rotor–harmonic oscillator model of an ideal diatomic gas. This approximation improves as the temperature increases and is called the high-temperature limit. For low temperatures or for molecules with large values of $\Theta_{\mathrm{rot}}$, say H$_2$(g) with $\Theta_{\mathrm{rot}} = 85.3$ K, we can use Equation 18.33 directly. For example, the first four terms of Equation 18.33 are sufficient to calculate $q_{\mathrm{rot}}(T)$ to within 0.1%

--- 
### [n18p · page-15]

18-5. Most Molecules Are in Excited Rotational States at Ordinary Temperatures — 745

for $T < \Theta_{\text{rot}}$. For simplicity, we will use only the high-temperature limit, because $\Theta_{\text{rot}} \ll T$ for most molecules at room temperature. (See Table 18.2.)

The average rotational energy is

$$\langle E_{\text{rot}} \rangle = N k_{\mathrm{B}} T^2 \left( \frac{d \ln q_{\text{rot}}}{dT} \right) = N k_{\mathrm{B}} T$$

and the rotational contribution to the molar heat capacity is

$$\overline{C}_{V,\text{rot}} = R$$

A diatomic molecule has two rotational degrees of freedom, and each one contributes $R/2$ to $\overline{C}_{V,\text{rot}}$.

We can also calculate the fraction of molecules in the $J^{\text{th}}$ rotational level:

$$f_J = \frac{(2J+1)e^{-\Theta_{\text{rot}} J(J+1)/T}}{q_{\text{rot}}} = (2J+1)(\Theta_{\text{rot}}/T)e^{-\Theta_{\text{rot}} J(J+1)/T} \qquad (18.35)$$

---

**EXAMPLE 18–4**

Use Equation 18.35 to calculate the population of the rotational levels of CO at 300 K.

**SOLUTION:** Using $\Theta_{\text{rot}} = 2.77\,\mathrm{K}$ from Table 18.2, we have that $\Theta_{\text{rot}}/T = 0.00923$ at 300 K. Therefore,

$$f_J = (2J+1)(0.00923)e^{-0.00923\,J(J+1)}$$

We can present our results in the form of a table:

| $J$ | $f_J$ |
|-----|-------|
| 0   | 0.00923 |
| 2   | 0.0437 |
| 4   | 0.0691 |
| 6   | 0.0814 |
| 8   | 0.0807 |
| 10  | 0.0702 |
| 12  | 0.0547 |
| 16  | 0.0247 |
| 18  | 0.0145 |

These results are plotted in Figure 18.5.

---

[The Example section is enclosed in a rectangular box frame; the table is bounded by horizontal rules above and below]

--- 
### [n18p · page-16]

746

[Stem plot: $f_J$ versus $J$, points marked with ×, rising from ~0 at $J=0$ to a maximum around $J=7–8$ (~0.09) then decreasing to near 0 at $J=20$; y-axis labeled 0.00, 0.05, 0.10; x-axis labeled 0, 4, 8, 12, 16, 20]

FIGURE 18.5
The fraction of molecules in the $J$th rotational level for CO at 300 K.

Contrary to the case for vibrational levels, most molecules are in the excited rotational levels at ordinary temperatures. We can estimate the most probable value of $J$ by treating Equation 18.35 as if $J$ were continuous and by setting the derivative with respect to $J$ equal to zero to obtain (Problem 18–18)

$$J_{\text{mp}} \approx \left(\frac{T}{2\Theta_{\text{rot}}}\right)^{1/2} - \frac{1}{2} \tag{18.36}$$

This equation gives a value of 7 for CO at 300 K (in agreement with Figure 18.5).

We can also use Equation 18.35 to rationalize the observed intensities of the lines in the $P$ and $R$ branches of the vibrational-rotational spectrum of a diatomic molecule (Figure 13.2). Note that the envelope of the lines in Figure 18.5 is similar to the lines in the $P$ and $R$ branches in Figure 13.2. The reason the two figures are similar is that the intensities of the rotational lines are proportional to the number of molecules in the rotational level from which the transition occurs. Thus, we see that the shape of the $P$ and $R$ branches reflects the thermal population of rotational energy levels.

**18–6. Rotational Partition Functions Contain a Symmetry Number**

Although it is not apparent from our derivation of $q_{\text{rot}}(T)$, Equations 18.33 and 18.34 apply only to heteronuclear diatomic molecules. The underlying reason is that the wave function of a homonuclear diatomic molecule must possess a certain symmetry with respect to the interchange of the two identical nuclei in the molecule. In particular, if the two nuclei have integral spins (bosons), the molecular wave function must be symmetric with respect to an interchange of the two nuclei; if the nuclei have half odd integer spin (fermions), the molecular wave function must be antisymmetric. This symmetry requirement has a profound effect on the population of the rotational energy levels of

--- 
### [n18p · page-17]

18–6. Rotational Partition Functions Contain a Symmetry Number　　　　　　　　　747

a homonuclear diatomic molecule, which can be understood only by a careful analysis of the general symmetry properties of the wave function of a diatomic molecule. This analysis is somewhat involved and will not be done here, but we need the final result. At temperatures such that $\Theta_{\text{rot}} \ll T$, which we have seen applies to most molecules at ordinary temperatures, $q_{\text{rot}}$ for a homonuclear diatomic molecule is

$$q_{\text{rot}}(T) = \frac{T}{2\Theta_{\text{rot}}} \tag{18.37}$$

Note that this equation is the same as Equation 18.34 for a heteronuclear diatomic molecule except for the factor of 2 in the denominator. This factor comes from the additional symmetry of the homonuclear diatomic molecule; in particular, a homonuclear diatomic molecule has two indistinguishable orientations. There is a two-fold axis of symmetry perpendicular to the internuclear axis.

Equations 18.34 and 18.37 can be written as one equation by writing $q_{\text{rot}}$ as

$$q_{\text{rot}}(T) = \frac{T}{\sigma\,\Theta_{\text{rot}}} \tag{18.38}$$

where $\sigma = 1$ for a heteronuclear diatomic molecule and 2 for a homonuclear diatomic molecule. The factor $\sigma$ is called the *symmetry number* of the molecule and represents the number of indistinguishable orientations of the molecule.

Having studied each contribution to the molecular partition function of a diatomic molecule, we can now include the rigid rotor–harmonic oscillator approximation in the partition function of a diatomic molecule to obtain

$$q(V, T) = q_{\text{trans}}\,q_{\text{rot}}\,q_{\text{vib}}\,q_{\text{elec}}$$
$$= \left(\frac{2\pi M k_{\text{B}} T}{h^2}\right)^{3/2} V \cdot \frac{T}{\sigma\,\Theta_{\text{rot}}} \cdot \frac{e^{-\Theta_{\text{vib}}/2T}}{1 - e^{-\Theta_{\text{vib}}/T}} \cdot g_{v1} e^{D_0/k_{\text{B}} T} \tag{18.39}$$

Remember that this expression requires that $\Theta_{\text{rot}} \ll T$, that only the ground electronic state is populated, that the zero of the electronic energy is taken to be the separated atoms at rest in their ground electronic states, and that the zero of energy for the vibrational energy is that at the bottom of the internuclear potential well of the lowest electronic state. Note that only $q_{\text{trans}}$ is a function of $V$, and that this function is of the form $f(T)V$, which, as we have seen before, is responsible for the ideal-gas equation of state.

---

**EXAMPLE 18–5**

Derive an expression for the molar energy $\overline{U}$ of a diatomic ideal gas from Equation 18.39. Identify each of the terms.

SOLUTION: We start with

$$Q(N, V, T) = \frac{[q(V, T)]^N}{N!}$$

--- 
### [n18p · page-18]

748 Chapter 18 / Partition Functions and Ideal Gases

and

$$U = k_{\mathrm{B}} T^2 \left( \frac{\partial \ln Q}{\partial T} \right)_{N,V} = N k_{\mathrm{B}} T^2 \left( \frac{\partial \ln q}{\partial T} \right)_V$$

Using Equation 18.39 for $q(V,T)$, we have

$$\ln q = \frac{3}{2} \ln T + \ln T - \frac{\Theta_{\mathrm{vib}}}{2T} - \ln(1 - e^{-\Theta_{\mathrm{vib}}/T}) + \frac{D_e}{k_{\mathrm{B}} T}$$
$$+ \text{terms not containing } T$$

Therefore,

$$\left( \frac{\partial \ln q}{\partial T} \right)_V = \frac{3}{2T} + \frac{1}{T} + \frac{\Theta_{\mathrm{vib}}}{2T^2} + \frac{(\Theta_{\mathrm{vib}}/T^2) e^{-\Theta_{\mathrm{vib}}/T}}{1 - e^{-\Theta_{\mathrm{vib}}/T}} - \frac{D_e}{k_{\mathrm{B}} T^2}$$

and letting $N = N_A$ and $N_A k_{\mathrm{B}} = R$ for one mole,

$$\overline{U} = \frac{3}{2} RT + RT + R\frac{\Theta_{\mathrm{vib}}}{2} + R\frac{\Theta_{\mathrm{vib}} e^{-\Theta_{\mathrm{vib}}/T}}{1 - e^{-\Theta_{\mathrm{vib}}/T}} - N_A D_e \tag{18.40}$$

The first term represents the average translational energy ($RT/2$ for each of the three translational degrees of freedom), the second term represents the average rotational energy ($RT/2$ for each of the two rotational degrees of freedom), the third term represents the zero-point vibrational energy, the fourth term represents the average vibrational energy in excess of the zero-point vibrational energy, and the last term reflects the electronic energy relative to the zero of electronic energy that we have chosen, namely the two separated atoms at rest in their ground electronic states.

[horizontal line separating the above boxed/bracketed paragraph]

The heat capacity is obtained by differentiating Equation 18.40 with respect to $T$:

$$\overline{C}_V = \frac{5}{2} R + \left( \frac{\Theta_{\mathrm{vib}}}{T} \right)^2 \frac{e^{-\Theta_{\mathrm{vib}}/T}}{(1 - e^{-\Theta_{\mathrm{vib}}/T})^2} \tag{18.41}$$

Figure 17.3 presents a comparison of Equation 18.41 with experimental data for oxygen. The agreement is good and is typical of that found for other properties. The agreement can be improved considerably by including the first corrections to the rigid rotator-harmonic oscillator model. These include effects such as centrifugal distortion and anharmonicity. The consideration of these effects introduces a new set of molecular constants, all of which can be determined spectroscopically and are well tabulated. The use of such additional parameters from spectroscopic data can give calculated values of the heat capacity that are actually more accurate than calorimetric ones.

--- 
### [n18p · page-19]

749

**18–7. The Vibrational Partition Function of a Polyatomic Molecule Is a Product of Harmonic Oscillator Partition Functions for Each Normal Coordinate**

The discussion in Section 18–3 for diatomic molecules applies equally well to polyatomic molecules, and so

$$Q(N, V, T) = \frac{[q(V, T)]^N}{N!}$$

As before, the number of translational energy states alone is sufficient to guarantee that the number of energy states available to any molecule is much greater than the number of molecules in the system.

As for diatomic molecules, we use a rigid rotator–harmonic oscillator approximation. This allows us to separate the rotational motion from the vibrational motion of the molecule, so that we can treat each one separately. Both problems are somewhat more complicated for polyatomic molecules than for diatomic molecules. Nevertheless, we can write the polyatomic analog of Equation 18.19:

$$Q(N, V, T) = \frac{(q_{\text{trans}} q_{\text{rot}} q_{\text{vib}} q_{\text{elec}})^N}{N!} \tag{18.42}$$

In Equation 18.42, $q_{\text{trans}}$ is given by

$$q_{\text{trans}}(V, T) = \left[\frac{2\pi M k_B T}{h^2}\right]^{3/2} V \tag{18.43}$$

where $M$ is the total mass of the molecule. We choose as the zero of energy the $n$ atoms completely separated in their ground electronic states. Thus, the energy of the ground electronic state is $-D_e$, and then the electronic partition function is

$$q_{\text{elec}} = g_1 e^{D_e/h_B T} + \cdots \tag{18.44}$$

To calculate $Q(N, V, T)$ we must investigate $q_{\text{rot}}$ and $q_{\text{vib}}$.

We learned in Section 13–9 that the vibrational motion of a polyatomic molecule can be expressed in terms of normal coordinates. By introducing normal coordinates, the vibrational motion of a polyatomic molecule can be expressed as a set of *independent* harmonic oscillators. Consequently, the vibrational energy of a polyatomic molecule can be written as

$$\varepsilon_{\text{vib}} = \sum_{j=1}^{\alpha} \left(v_j + \frac{1}{2}\right) h\nu_j \qquad v_j = 0,\ 1,\ 2,\ \ldots \tag{18.45}$$

where $v_j$ is the vibrational frequency associated with the $j$th normal mode and $\alpha$ is the number of vibrational degrees of freedom ($3n - 5$ for a linear molecule and $3n - 6$ for

--- 
### [n18p · page-20]

750 | Chapter 18 / Partition Functions and Ideal Gases

a nonlinear molecule, where $n$ is the number of atoms in the molecule). Because the normal modes are independent,

$$q_\text{vib} = \prod_{j=1}^{n} \frac{e^{-\Theta_\text{vib,j}/2T}}{\left(1 - e^{-\Theta_\text{vib,j}/T}\right)} \tag{18.46}$$

$$E_\text{vib} = N k_\text{B} \sum_{j=1}^{n} \left( \frac{\Theta_\text{vib,j}}{2} + \frac{\Theta_\text{vib,j} e^{-\Theta_\text{vib,j}/T}}{1 - e^{-\Theta_\text{vib,j}/T}} \right) \tag{18.47}$$

and

$$C_{V,\text{vib}} = N k_\text{B} \sum_{j=1}^{n} \left[ \left(\frac{\Theta_\text{vib,j}}{T}\right)^2 \frac{e^{-\Theta_\text{vib,j}/T}}{\left(1 - e^{-\Theta_\text{vib,j}/T}\right)^2} \right] \tag{18.48}$$

where $\Theta_\text{vib,j}$ is a characteristic vibrational temperature defined by

$$\Theta_\text{vib,j} = \frac{h\nu_j}{k_\text{B}} \tag{18.49}$$

Table 18.4 contains values of $\Theta_\text{vib,j}$ for several polyatomic molecules.

**TABLE 18.4**
Values of the characteristic rotational temperatures, the characteristic vibrational temperatures, $D_0$ for the ground state, and the symmetry number, $\sigma$, for some polyatomic molecules. The numbers in parentheses indicate the degeneracy of that mode.

| Molecule | $\Theta_\text{rot}$/K | $\Theta_\text{vib}$/K | $D_0$/kJ·mol⁻¹ | $\sigma$ |
|---|---|---|---|---|
| CO₂ | 0.561 | 3360, 954(2), 1890 | 1596 | 2 |
| H₂O | 40.1, 20.9, 13.4 | 5360, 5160, 2290 | 917.6 | 2 |
| NH₃ | 13.6, 13.6, 8.92 | 4800, 1360, 4880(2), 2330(2) | 1158 | 3 |
| ClO₂ | 2.50, 0.478, 0.400 | 1360, 640, 1600 | 378 | 2 |
| SO₂ | 2.92, 0.495, 0.422 | 1660, 750, 1960 | 1063 | 2 |
| N₂O | 0.603 | 3200, 850(2), 1840 | 1104 | 2 |
| NO₂ | 11.5, 0.624, 0.590 | 1900, 1080, 2330 | 928.0 | 2 |
| CH₄ | 7.54, 7.54, 7.54 | 4170, 2180(2), 4320(3), 1870(3) | 1642 | 12 |
| CH₃Cl | 7.32, 0.637, 0.637 | 4270, 1950, 1050, 4380(2) 2140(2), 1460(2) | 1551 | 3 |
| CCl₄ | 0.0823, 0.0823, 0.0823 | 660, 310(2), 1120(3), 450(3) | 1292 | 12 |

---

**EXAMPLE 18-6**
Calculate the contribution of each normal mode to the vibrational heat capacity of CO₂ at 400 K.

--- 
### [n18p · page-21]

18–7. The Vibrational Partition Function of a Polyatomic Molecule — 751

SOLUTION: The values of $\Theta_{vib,j}$ are given in Table 18.4. Note that the $\Theta_{vib} = 954\text{ K}$ mode (bending mode) is doubly degerate. For $\Theta_{vib,j} = 954\text{ K}$ (the doubly degerate bending mode),

$$\frac{\overline{C}_{V,j}}{R} = \left(\frac{954}{400}\right)^2 \frac{e^{-954/400}}{\left(1 - e^{-954/400}\right)^2} = 0.635$$

For $\Theta_{vib,j} = 1890\text{ K}$ (the asymmetric stretch),

$$\frac{\overline{C}_{V,j}}{R} = \left(\frac{1890}{400}\right)^2 \frac{e^{-1890/400}}{\left(1 - e^{-1890/400}\right)^2} = 0.202$$

For $\Theta_{vib,j} = 3360\text{ K}$ (the symmetric stretch),

$$\frac{\overline{C}_{V,j}}{R} = \left(\frac{3360}{400}\right)^2 \frac{e^{-3360/400}}{\left(1 - e^{-3360/400}\right)^2} = 0.016$$

The total vibrational heat capacity at 400 K is

$$\frac{\overline{C}_{V,\text{vib}}}{R} = 2(0.635) + 0.202 + 0.016 = 1.488$$

Note that the contribution from each mode decreases as $\Theta_{vib,j}$ increases. Because $\Theta_{vib,j}$ is proportional to the frequency of the mode, it requires higher temperatures to excite modes with larger values of $\Theta_{vib,j}$. The molar vibrational heat capacity from 200 K to 2000 K contributed by each mode is shown in Figure 18.6.

[Figure: a plot of $\overline{C}_{V,\text{vib}}/R$ versus $T/\text{K}$, y-axis from 0.0 to 1.0, x-axis from 200 to 1800; three S-shaped curves marked with triangles (highest), squares (middle), and circles (lowest)]

FIGURE 18.6
The contribution of each normal mode to the molar vibrational heat capacity of CO₂. The curve indicated by triangles corresponds to $\Theta_{vib,j} = 954\text{ K}$; the curve indicated by squares to $\Theta_{vib,j} = 1890\text{ K}$; and the curve indicated by circles to $\Theta_{vib,j} = 3360\text{ K}$. Note that modes with smaller values of $\Theta_{vib,j}$ or $v_j$, contribute more at a given temperature.

--- 
### [n18p · page-22]

752

**18–8. The Form of the Rotational Partition Function of a Polyatomic Molecule Depends Upon the Shape of the Molecule**

In this section, we will discuss the rotational partition functions of polyatomic molecules. Let's consider a linear polyatomic molecule first. In the rigid-rotator approximation, the energies and degeneracies of a linear polyatomic molecule are the same as for a diatomic molecule, $\epsilon_j = J(J+1)\hbar^2/8\pi^2 I$ with $J = 0, 1, 2, \dots$ and $g_j = 2J+1$. In this case, the moment of inertia $I$ is

$$I = \sum_{j=1}^{n} m_j d_j^2$$

where $d_j$ is the distance of the $j$th nucleus from the center of mass of the molecule. Consequently, the rotational partition function of a linear polyatomic molecule is the same as that of a diatomic molecule, namely,

$$q_{\text{rot}} = \frac{8\pi^2 I k_{\text{B}} T}{\sigma h^2} = \frac{T}{\sigma \,\Theta_{\text{rot}}} \tag{18.50}$$

As before, we have introduced a symmetry number, which is unity for unsymmetrical molecules such as N₂O and COS and equal to two for symmetrical molecules such as CO₂ and C₂H₂. Recall that the symmetry number is the number of different ways the molecule can be rotated into a configuration indistinguishable from the original.

---

**EXAMPLE 18–7**

What is the symmetry number of ammonia, NH₃?

**SOLUTION:** Ammonia is a trigonal pyramidal molecule and has the three indistinguishable orientations shown below looking down the three-fold axis of symmetry.

[Three diagrams showing an N atom with three H atoms labeled Hₐ, H_b, H_c arranged around it, in three different rotational orientations: first with Hₐ at top, H_b and H_c at bottom; second with H_c at top, H_b and Hₐ at bottom; third with H_b at top, Hₐ and H_c at bottom]

Therefore, the symmetry number is three.

---

In Chapter 13, we learned that the rotational properties of nonlinear polyatomic molecules depend upon the relative magnitudes of their principal moments of inertia. If all three principal moments of inertia are equal, the molecule is called a *spherical top*. If two of the three are equal, the molecule is called a *symmetric top*. If all three are different, the molecule is called an *asymmetric top*. Just as we defined a characteristic rotational temperature of a diatomic molecule by Equation 18.32, $\Theta_{\text{rot}} = \hbar^2/2Ik_{\text{B}}$,

--- 
### [n18p · page-23]

18-8. The Form of the Rotational Partition Function of a Polyatomic Molecule 753

we define three characteristic rotational temperatures in terms of the three principal moments of inertia according to

$$\Theta_{\text{rot},j} = \frac{\hbar^2}{2I_j k_{\text{B}}} \qquad j = \text{A, B, C} \qquad (18.51)$$

Thus, we have the various cases

$$\Theta_{\text{rot,A}} = \Theta_{\text{rot,B}} = \Theta_{\text{rot,C}} \qquad \text{spherical top}$$

$$\Theta_{\text{rot,A}} = \Theta_{\text{rot,B}} \neq \Theta_{\text{rot,C}} \qquad \text{symmetric top}$$

$$\Theta_{\text{rot,A}} \neq \Theta_{\text{rot,B}} \neq \Theta_{\text{rot,C}} \qquad \text{asymmetric top}$$

The quantum-mechanical problem of a spherical top can be solved exactly to give

$$\varepsilon_J = \frac{J(J+1)\hbar^2}{2I}$$
$$g_J = (2J+1)^2 \qquad J = 0,\ 1,\ 2,\ \dots \qquad (18.52)$$

The rotational partition function is

$$q_{\text{rot}}(T) = \sum_{J=0}^{\infty} (2J+1)^2 e^{-\hbar^2 J(J+1)/2I k_{\text{B}} T} \qquad (18.53)$$

For almost all spherical top molecules $\Theta_{\text{rot}} \ll T$ at ordinary temperatures, so we convert the sum in Equation 18.53 to an integral:

$$q_{\text{rot}}(T) = \frac{1}{\sigma} \int_0^{\infty} (2J+1)^2 e^{-\Theta_{\text{rot}} J(J+1)/T} \, dJ$$

Note that we have included the symmetry number $\sigma$. For $\Theta_{\text{rot}} \ll T$, the most important values of $J$ are large (Problem 18–26), and so we may neglect 1 compared with $J$ in the integrand of the above expression for $q_{\text{rot}}$ to obtain

$$q_{\text{rot}}(T) = \frac{1}{\sigma} \int_0^{\infty} 4J^2 e^{-\Theta_{\text{rot}} J^2/T} \, dJ$$

If we let $\Theta_{\text{rot}}/T = a$, we can write

$$q_{\text{rot}}(T) = \frac{4}{\sigma} \int_0^{\infty} x^2 e^{-ax^2} \, dx$$

$$= \frac{4}{\sigma} \cdot \frac{1}{4a} \left(\frac{\pi}{a}\right)^{1/2}$$

or, upon substituting $\Theta_{\text{rot}}/T$ for $a$,

$$q_{\text{rot}}(T) = \frac{\pi^{1/2}}{\sigma} \left(\frac{T}{\Theta_{\text{rot}}}\right)^{3/2} \qquad \text{spherical top} \qquad (18.54)$$

--- 
### [n18p · page-24]

754 Chapter 18 / Partition Functions and Ideal Gases

The corresponding expressions for a symmetric top and an asymmetric top are

$$q_{\text{rot}}(T) = \frac{\pi^{1/2}}{\sigma}\left(\frac{T}{\Theta_{\text{rot,A}}}\right)\left(\frac{T}{\Theta_{\text{rot,C}}}\right)^{1/2} \quad \text{symmetric top} \tag{18.55}$$

and

$$q_{\text{rot}}(T) = \frac{\pi^{1/2}}{\sigma}\left(\frac{T^3}{\Theta_{\text{rot,A}}\Theta_{\text{rot,B}}\Theta_{\text{rot,C}}}\right)^{1/2} \quad \text{asymmetric top} \tag{18.56}$$

Notice how Equation 18.56 reduces to Equation 18.55 when $\Theta_{\text{rot,A}} = \Theta_{\text{rot,B}}$ and how both Equations 18.55 and 18.56 reduce to Equation 18.54 when $\Theta_{\text{rot,A}} = \Theta_{\text{rot,B}} = \Theta_{\text{rot,C}}$. Table 18.4 contains values of $\Theta_{\text{rot,A}}$, $\Theta_{\text{rot,B}}$, and $\Theta_{\text{rot,C}}$ for several polyatomic molecules.

The average molar rotational energy of a nonlinear polyatomic molecule is

$$\overline{U}_{\text{rot}} = N_{\text{A}} k_{\text{B}} T^2 \left(\frac{d\ln q_{\text{rot}}(T)}{dT}\right)$$

$$= RT^2\left(\frac{d\ln T^{3/2}}{dT}\right) = \frac{3RT}{2}$$

or $RT/2$ for each rotational degree of freedom, and $\overline{C}_{V,\text{rot}} = 3R/2$.

## 18–9. Calculated Molar Heat Capacities Are in Very Good Agreement with Experimental Data

We can now use the results of Sections 18–7 and 18–8 to construct $q(V,T)$ for polyatomic molecules. For an ideal gas of linear polyatomic molecules, $q(V,T)$ is the product of Equations 18.43, 18.44, 18.46, and 18.50:

$$q(V,T) = \left(\frac{2\pi Mk_{\text{B}}T}{h^2}\right)^{3/2} V \cdot \frac{T}{\sigma\Theta_{\text{rot}}} \cdot \left(\prod_{j=1}^{3n-5} \frac{e^{-\Theta_{\text{vib},j}/2T}}{1 - e^{-\Theta_{\text{vib},j}/T}}\right) \cdot g_{e1}e^{D_e/k_{\text{B}}T} \tag{18.57}$$

The energy is

$$\frac{U}{Nk_{\text{B}}T} = \frac{3}{2} + \frac{2}{2} + \sum_{j=1}^{3n-5}\left(\frac{\Theta_{\text{vib},j}}{2T} + \frac{\Theta_{\text{vib},j}/T}{e^{\Theta_{\text{vib},j}/T} - 1}\right) - \frac{D_e}{k_{\text{B}}T} \tag{18.58}$$

and the heat capacity is

$$\frac{C_V}{Nk_{\text{B}}} = \frac{3}{2} + \frac{2}{2} + \sum_{j=1}^{3n-5}\left(\frac{\Theta_{\text{vib},j}}{T}\right)^2 \frac{e^{-\Theta_{\text{vib},j}/T}}{(1 - e^{-\Theta_{\text{vib},j}/T})^2} \tag{18.59}$$

--- 
### [n18p · page-25]

18-9. Calculated Molar Heat Capacities Are in Very Good Agreement with Experimental Data    755

For an ideal gas of nonlinear polyatomic molecules,

$$q(V,T) = \left(\frac{2\pi M k_{\mathrm{B}}T}{h^2}\right)^{3/2} V \cdot \frac{\pi^{1/2}}{\sigma}\left(\frac{T^3}{\Theta_{\mathrm{rot,A}}\ \Theta_{\mathrm{rot,B}}\ \Theta_{\mathrm{rot,C}}}\right)^{1/2}$$
$$\times \left[\prod_{j=1}^{3n-6} \frac{e^{-\Theta_{\mathrm{vib},j}/2T}}{1-e^{-\Theta_{\mathrm{vib},j}/T}}\right] \cdot g_{e_1} e^{D_e/k_{\mathrm{B}}T} \tag{18.60}$$

$$\frac{U}{Nk_{\mathrm{B}}T} = \frac{3}{2} + \frac{3}{2} + \sum_{j=1}^{3n-6}\left(\frac{\Theta_{\mathrm{vib},j}}{2T} + \frac{\Theta_{\mathrm{vib},j}/T}{e^{\Theta_{\mathrm{vib},j}/T}-1}\right) - \frac{D_e}{k_{\mathrm{B}}T} \tag{18.61}$$

and

$$\frac{C_V}{Nk_{\mathrm{B}}} = \frac{3}{2} + \frac{3}{2} + \sum_{j=1}^{3n-6}\left(\frac{\Theta_{\mathrm{vib},j}}{T}\right)^2 \frac{e^{-\Theta_{\mathrm{vib},j}/T}}{(1-e^{-\Theta_{\mathrm{vib},j}/T})^2} \tag{18.62}$$

---

**EXAMPLE 18-8**

Calculate the molar heat capacity of gaseous water at 300 K.

SOLUTION: We use Equation 18.62 with $\Theta_{\mathrm{vib}} = 2290$ K, 5160 K, and 5360 K (Table 18.4). For $\Theta_{\mathrm{vib},j} = 2290$ K,

$$\frac{\overline{C}_{V,j}}{R} = \left(\frac{2290}{300}\right)^2 \frac{e^{2290/300}}{(e^{2290/300}-1)^2} = 0.0282$$

Similarly $\overline{C}_{V,j}/R = 1.00\times10^{-3}$ for $\Theta_{\mathrm{vib},j} = 5160$ K and $5.56\times10^{-6}$ for $\Theta_{\mathrm{vib},j} = 5360$ K. The total molar heat capacity of water at 300 K is

$$\frac{\overline{C}_v}{R} = 3.000 + 0.0282 + 1.00\times10^{-3} + 5.56\times10^{-6} = 3.028$$

The experimental value is 3.011. Notice that the vibrational degrees of freedom contribute very little to the heat capacity of water at 300 K. The calculated and experimental values at 1000 K are 3.948 and 3.952, respectively. Figure 18.7 shows the molar heat capacity of water from 300 K to 1200 K.

---

Table 18.5 gives the vibrational contribution to the molar heat capacity at 300 K for a variety of molecules of different shapes. It can be seen that the vibrational contributions are far from their high-temperature limits and that the agreement between the calculated and experimental values of $\overline{C}_v/R$ is good. A calculation for more complicated molecules would show similar agreement between the calculated values and the experimental data.

--- 
### [n18p · page-26]

756 Chapter 18 / Partition Functions and Ideal Gases

[Graph: plot of $\bar{C}_{v,\text{vib}}/R$ (y-axis, from 3.0 to 4.2) vs $T/\text{K}$ (x-axis, from 300 to 1100), showing a smooth rising curve with experimental data points (circles) slightly above the curve.]

FIGURE 18.7
A comparison of the molar heat capacity of water vapor calculated from Equation 18.62 and the experimental value. The experimental data are indicated by the circles.

TABLE 18.5
Vibrational contributions to the molar heat capacity of some polyatomic molecules at 300 K.

| Molecule | $\Theta_{\text{vib}}$/K | Degeneracy | Vibrational Contribution to $\bar{C}_v$ | $\bar{C}_{v,\text{vib}}/R$ | Total $\bar{C}_v/R$ (calc) | Total $\bar{C}_v/R$ (exptl) |
|---|---|---|---|---|---|---|
| CO$_2$ | 1890 | 1 | 0.073 | 0.99 | 3.49 | 3.46 |
| | 3360 | 1 | 0.000 | | | |
| | 954 | 2 | 0.458 | | | |
| N$_2$O | 1840 | 1 | 0.082 | 1.15 | 2.65 | |
| | 3200 | 1 | 0.003 | | | |
| | 850 | 2 | 0.533 | | | |
| NH$_3$ | 4800 | 1 | 0.000 | 0.28 | 3.28 | |
| | 1360 | 1 | 0.226 | | | |
| | 4880 | 2 | 0.000 | | | |
| | 2330 | 2 | 0.026 | | | |
| CH$_4$ | 4170 | 1 | 0.000 | 0.30 | 3.30 | 3.29 |
| | 2180 | 2 | 0.037 | | | |
| | 4320 | 3 | 0.000 | | | |
| | 1870 | 3 | 0.077 | | | |
| H$_2$O | 2290 | 1 | 0.028 | 0.03 | 3.03 | 3.01 |
| | 5160 | 1 | 0.000 | | | |
| | 5360 | 1 | 0.000 | | | |

--- 
### [n18p · page-27]

757

# Problems

**18–1.** Equation 18.7 shows that $\langle\varepsilon_{\text{trans}}\rangle = \frac{3}{2}k_B T$ in three dimensions, and Problem 18–3 shows that $\langle\varepsilon_{\text{trans}}\rangle = \frac{1}{2}k_B T$ in one dimension and $\frac{2}{2}k_B T$ in two dimensions. Show that typical values of translational quantum numbers at room temperature are $O(10^6)$ for $m = 10^{-26}$ kg, $a = 1$ dm, and $T = 300$ K.

**18–2.** Show that the difference between the successive terms in the summation in Equation 18.4 is very small for $m = 10^{-26}$ kg, $a = 1$ dm, and $T = 300$ K. Recall from Problem 18–1 that typical values of $n$ are $O(10^6)$.

**18–3.** Show that

$$q_{\text{trans}}(a, T) = \left(\frac{2\pi m k_B T}{h^2}\right)^{1/2} a$$

in one dimension and that

$$q_{\text{trans}}(a, T) = \left(\frac{2\pi m k_B T}{h^2}\right) a^2$$

in two dimensions. Use these results to show that $\langle\varepsilon_{\text{trans}}\rangle$ has a contribution of $k_B T/2$ to its total value for each dimension.

**18–4.** Using the data in Table 8.6, calculate the fraction of sodium atoms in the first excited state at 300 K, 1000 K, and 2000 K.

**18–5.** Using the data in Table 18.1, evaluate the fraction of lithium atoms in the first excited state at 300 K, 1000 K, and 2000 K.

**18–6.** Show that each dimension contributes $R/2$ to the molar translational heat capacity.

**18–7.** Using the values of $\Theta_{\text{vib}}$ and $D_0$ in Table 18.2, calculate the values of $D_e$ for CO, NO, and K₂.

**18–8.** Calculate the characteristic vibrational temperature $\Theta_{\text{vib}}$ for H₂(g) and D₂(g) ($\tilde{\nu}_{\text{H}_2} = 4320\text{ cm}^{-1}$ and $\tilde{\nu}_{\text{D}_2} = 3054\text{ cm}^{-1}$).

**18–9.** Plot the vibrational contribution to the molar heat capacity of Cl₂(g) from 250 K to 1000 K.

**18–10.** Plot the fraction of HCl(g) molecules in the first few vibrational states at 300 K and 1000 K.

**18–11.** Calculate the fraction of molecules in the ground vibrational state and in all the excited states at 300 K for each of the molecules in Table 18.2.

**18–12.** Calculate the value of the characteristic rotational temperature $\Theta_{\text{rot}}$ for H₂(g) and D₂(g). (The bond lengths of H₂ and D₂ are 74.16 pm.) The atomic mass of deuterium is 2.014.

**18–13.** The average rotational energy of a diatomic molecule is $RT$. Show that typical values of $J$ are given by $J(J+1) = T/\Theta_{\text{rot}}$. What are typical values of $J$ for N₂(g) at 300 K?

--- 
### [n18p · page-28]

758 Chapter 18 / Partition Functions and Ideal Gases

**18–14.** There is a mathematical procedure to calculate the error in replacing a summation by an integral as we do for the translational and rotational partition functions. The formula is called the Euler-Maclaurin summation formula and goes as follows:

$$\sum_{n=a}^{b} f(n) = \int_a^b f(n)\,dn + \frac{1}{2}\bigl(f(b)+f(a)\bigr) - \frac{1}{12}\left[\left.\frac{df}{dn}\right|_{n=b} - \left.\frac{df}{dn}\right|_{n=b}\right]$$

$$+\frac{1}{720}\left\{\left.\frac{d^3 f}{dn^3}\right|_{n=b} - \left.\frac{d^3 f}{dn^3}\right|_{n=b}\right\} + \cdots$$

Apply this formula to Equation 18.33 to obtain

$$q_{\mathrm{rot}}(T) = \frac{T}{\Theta_{\mathrm{rot}}}\left\{1 + \frac{1}{3}\left(\frac{\Theta_{\mathrm{rot}}}{T}\right) + \frac{1}{15}\left(\frac{\Theta_{\mathrm{rot}}}{T}\right)^2 + O\left[\left(\frac{\Theta_{\mathrm{rot}}}{T}\right)^3\right]\right\}$$

Calculate the correction to replacing Equation 18.33 by an integral for $\mathrm{N_2(g)}$ at $300\ \mathrm{K}$; $\mathrm{H_2(g)}$ at $300\ \mathrm{K}$ (being so light, $\mathrm{H_2}$ is an extreme example).

**18–15.** Apply the Euler-Maclaurin summation formula (Problem 18–14) to the one-dimensional version of Equation 18.4 to obtain

$$q_{\mathrm{trans}}(a,T) = \left(\frac{2\pi m k_{\mathrm{B}}T}{h^2}\right)^{1/2} a + \left[\frac{1}{2} + \frac{h^2}{48ma^2 k_{\mathrm{B}}T}\right] e^{-h^2/8ma^2 k_{\mathrm{B}}T}$$

Show that the correction amounts to about $10^{-8}\%$ for $m = 10^{-26}\ \mathrm{kg}$, $a = 1\ \mathrm{dm}$, and $T = 300\ \mathrm{K}$.

**18–16.** We were able to evaluate the vibrational partition function for a harmonic oscillator exactly by recognizing the summation as a geometric series. Apply the Euler-Maclaurin summation formula (Problem 18–14) to this case and show that

$$\sum_{v=0}^{\infty} e^{-\beta(v+1/2)h\nu} = e^{-\Theta_{\mathrm{vib}}/2T}\sum_{v=0}^{\infty} e^{-v\Theta_{\mathrm{vib}}/T}$$

$$= e^{-\Theta_{\mathrm{vib}}/2T}\left[\frac{T}{\Theta_{\mathrm{vib}}} + \frac{1}{2} + \frac{\Theta_{\mathrm{vib}}}{12T} + \cdots\right]$$

Show that the corrections to replacing the summation by an integration are very large for $\mathrm{O_2(g)}$ at $300\ \mathrm{K}$. Fortunately, we don't need to replace the summation by an integration in this case.

**18–17.** Plot the fraction of $\mathrm{NO(g)}$ molecules in the various rotational levels at $300\ \mathrm{K}$ and at $1000\ \mathrm{K}$.

**18–18.** Show that the values of $J$ at the maximum of a plot of $f_J$ versus $J$ (Equation 18.35) is given by

$$J_{\mathrm{max}} \approx \left(\frac{T}{2\Theta_{\mathrm{rot}}}\right)^{1/2} - \frac{1}{2}$$

*Hint*: Treat $J$ as a continuous variable. Use this result to verify the values of $J$ at the maxima in the plots in Problem 18–17.

--- 
### [n18p · page-29]

**Problems** — 759

**18-19.** The experimental heat capacity of N₂(g) can be fit to the empirical formula
$$\overline{C}_V(T)/R = 2.283 + (6.291 \times 10^{-4}\ \text{K}^{-1})T - (5.0 \times 10^{-10}\ \text{K}^{-2})T^2$$
over the temperature range $300\ \text{K} < T < 1500\ \text{K}$. Plot $\overline{C}_V(T)/R$ versus $T$ over this range using Equation 18.41, and compare your results with the experimental curve.

**18-20.** The experimental heat capacity of CO(g) can be fit to the empirical formula
$$\overline{C}_V(T)/R = 2.192 + (9.240 \times 10^{-4}\ \text{K}^{-1})T - (1.41 \times 10^{-7}\ \text{K}^{-2})T^2$$
over the temperature range $300\ \text{K} < T < 1500\ \text{K}$. Plot $\overline{C}_V(T)/R$ versus $T$ over this range using Equation 18.41, and compare your results with the experimental curve.

**18-21.** Calculate the contribution of each normal mode to the molar vibrational heat capacity of H₂O(g) at 600 K.

**18-22.** In analogy to the characteristic vibrational temperature, we can define a characteristic electronic temperature by
$$\Theta_{\text{elec},j} = \frac{\varepsilon_j}{k_{\text{B}}}$$
where $\varepsilon_j$ is the energy of the $j$th excited electronic level relative to the ground state. Show that if we define the ground state to be the zero of energy, then
$$q_{\text{elec}} = g_0 + g_1 e^{-\Theta_{\text{elec},1}/T} + g_2 e^{-\Theta_{\text{elec},2}/T} + \cdots$$
The first and second excited electronic states of O(g) lie 158.2 cm⁻¹ and 226.5 cm⁻¹ above the ground electronic state. Given $g_0 = 5$, $g_1 = 3$, and $g_2 = 1$, calculate the values of $\Theta_{\text{elec},1}$, $\Theta_{\text{elec},2}$, and $q_{\text{elec}}$ (ignoring any higher states) for O(g) at 5000 K.

**18-23.** Determine the symmetry numbers for H₂O, HOD, CH₄, SF₆, C₂H₂, and C₂H₄.

**18-24.** The HCN(g) molecule is a linear molecule, and the constants are determined spectroscopically are $I = 18.816 \times 10^{-47}\ \text{kg·m}^2$, $\tilde{\nu}_1 = 2096.7\ \text{cm}^{-1}$ (HC–N stretch), $\tilde{\nu}_2 = 713.46\ \text{cm}^{-1}$ (H–C–N bend, two-fold degeneracy), and $\tilde{\nu}_3 = 3311.47\ \text{cm}^{-1}$ (H–C stretch). Calculate the values of $\Theta_{\text{rot}}$ and $\Theta_{\text{vib}}$ and $\overline{C}_V$ at 3000 K.

**18-25.** The acetylene molecule is linear; the C≡C bond length is 120.3 pm, and the C–H bond length is 106.0 pm. What is the symmetry number of acetylene? Determine the moment of inertia (Section 13–8) of acetylene and calculate the value of $\Theta_{\text{rot}}$. The fundamental frequencies of the normal modes are $\tilde{\nu}_1 = 1975\ \text{cm}^{-1}$, $\tilde{\nu}_2 = 3370\ \text{cm}^{-1}$, $\tilde{\nu}_3 = 3277\ \text{cm}^{-1}$, $\tilde{\nu}_4 = 729\ \text{cm}^{-1}$, and $\tilde{\nu}_5 = 600\ \text{cm}^{-1}$. The normal modes $\tilde{\nu}_4$ and $\tilde{\nu}_5$ are doubly degenerate. All the other modes are nondegenerate. Calculate $\Theta_{\text{vib},j}$ and $\overline{C}_V$ at 300 K.

**18-26.** Plot the summand in Equation 18.53 versus $J$, and show that the most important values of $J$ are large for $T \gg \Theta_{\text{rot}}$. We use this fact in going from Equation 18.53 to Equation 18.54.

**18-27.** Use the Euler–Maclaurin summation formula (Problem 18–14) to show that
$$q_{\text{rot}}(T) = \frac{\pi^{1/2}}{\sigma}\left(\frac{T}{\Theta_{\text{rot}}}\right)^{3/2} + \frac{1}{6} + O\left(\frac{\Theta_{\text{rot}}}{T}\right)$$

--- 
### [n18p · page-30]

760 Chapter 18 / Partition Functions and Ideal Gases

for a spherical top molecule. Show that the correction to replacing Equation 18.53 by an integral is about 1% for CH₄ and 0.001% for CCl₄ at 300 K.

**18-28.** The N–N and N–O bond lengths in the (linear) molecule N₂O are 109.8 pm and 121.8 pm, respectively. Calculate the center of mass and the moment of inertia of ¹⁴N¹⁴N¹⁶O. Compare your answer with the value obtained from $\Theta_{\text{rot}}$ in Table 18.4.

**18-29.** NO₂(g) is a bent triatomic molecule. The following data determine the spectroscopic measurements are $\tilde{\nu}_1 = 1319.8\ \text{cm}^{-1}$, $\tilde{\nu}_2 = 749.8\ \text{cm}^{-1}$, $\tilde{\nu}_3 = 1617.75\ \text{cm}^{-1}$, $\tilde{A}_o = 8.0012\ \text{cm}^{-1}$, $\tilde{B}_o = 0.43304\ \text{cm}^{-1}$, and $\tilde{C}_o = 0.41040\ \text{cm}^{-1}$. Determine the three characteristic vibrational temperatures and the characteristic rotational temperatures for each of the principal axes of NO₂(g) at 1000 K. Calculate the value of $\overline{C}_v$ at 1000 K.

**18-30.** The experimental heat capacity of NH₃(g) can be fit to the empirical formula

$$\overline{C}_v(T)/R = 2.115 + (3.919 \times 10^{-3}\ \text{K}^{-1})T - (3.66 \times 10^{-7}\ \text{K}^{-2})T^2$$

over the temperature range 300 K < T < 1500 K. Plot $\overline{C}_v(T)/R$ versus T over this range using Equation 18.62 and the molecular parameters in Table 18.4, and compare your results with the experimental curve.

**18-31.** The experimental heat capacity of SO₂(g) can be fit to the empirical formula

$$\overline{C}_v(T)/R = 6.8711 - \frac{1454.62\ \text{K}}{T} + \frac{160.351\ \text{K}^2}{T^2}$$

over the temperature range 300 K < T < 1500 K. Plot $\overline{C}_v(T)/R$ versus T over this range using Equation 18.62 and the molecular parameters in Table 18.4, and compare your results with the experimental curve.

**18-32.** The experimental heat capacity of CH₄(g) can be fit to the empirical formula

$$\overline{C}_v(T)/R = 1.099 + (7.27 \times 10^{-3}\ \text{K}^{-1})T + (1.34 \times 10^{-7}\ \text{K}^{-2})T^2$$
$$- (8.67 \times 10^{-10}\ \text{K}^{-3})T^3$$

over the temperature range 300 K < T < 1500 K. Plot $\overline{C}_v(T)/R$ versus T over this range using Equation 18.62 and the molecular parameters in Table 18.4, and compare your results with the experimental curve.

**18-33.** Show that the moment of inertia of a diatomic molecule is $\mu R_e^2$, where $\mu$ is the reduced mass, and $R_e$ is the equilibrium bond length.

**18-34.** Given that the values of $\Theta_{\text{vib}}$ and $\Theta_{\text{rib}}$ for H₂ are 85.3 K and 6215 K, respectively, calculate these quantities for HD and D₂. *Hint:* Use the Born–Oppenheimer approximation.

**18-35.** Using the result for $q_{\text{rot}}(T)$ obtained in Problem 18–14, derive corrections to the expressions $\langle E_{\text{rot}}\rangle = RT$ and $C_{v,\text{rot}} = R$ given in Section 18–5. Express your result in terms of powers of $\Theta_{\text{rot}}/T$.

**18-36.** Show that the thermodynamic quantities P and C_v are independent of the choice of a zero of energy.

--- 
### [n18p · page-31]

Problems — 761

**18-37.** Molecular nitrogen is heated in an electric arc. The spectroscopically determined relative populations of excited vibrational levels are listed below.

| $v$ | 0 | 1 | 2 | 3 | 4 | $\cdots$ |
|---|---|---|---|---|---|---|
| $\dfrac{f_v}{f_0}$ | 1.000 | 0.200 | 0.040 | 0.008 | 0.002 | $\cdots$ |

Is the nitrogen in thermodynamic equilibrium with respect to vibrational energy? What is the vibrational temperature of the gas? Is this value necessarily the same as the translational temperature? Why or why not?

**18-38.** Consider a system of independent diatomic molecules constrained to move in a plane, that is, a two-dimensional ideal diatomic gas. How many degrees of freedom does a two-dimensional diatomic molecule have? Given that the energy eigenvalues of a two-dimensional rigid rotator are

$$\varepsilon_J = \frac{\hbar^2 J^2}{2I} \qquad J = 0,\ 1,\ 2,\ \ldots$$

(where $I$ is the moment of inertia of the molecule) with a degeneracy $g_J = 2$ for all $J$ except $J = 0$, derive an expression for the rotational partition function. The vibrational partition function is the same as for a three-dimensional diatomic gas. Write out

$$q(T) = q_{\text{trans}}(T)\, q_{\text{rot}}(T)\, q_{\text{vib}}(T)$$

and derive an expression for the average energy of this two-dimensional ideal diatomic gas.

**18-39.** What molar constant-volume heat capacities would you expect under classical conditions for the following gases: (a) Ne, (b) O$_2$, (c) H$_2$O, (d) CO$_2$, and (e) CHCl$_3$?

**18-40.** In Chapter 13, we learned that the harmonic-oscillator model can be corrected to include anharmonicity. The energy of an anharmonic oscillator was given as (Equation 13.21)

$$\tilde{\varepsilon}_v = \left(v + \tfrac{1}{2}\right)\tilde{\nu}_e - \tilde{x}_e\tilde{\nu}_e\left(v + \tfrac{1}{2}\right)^2 + \cdots$$

where the frequency $\tilde{\nu}_e$ is expressed in cm$^{-1}$. Substitute this expression for $\tilde{\varepsilon}_v$ into the summation for the vibrational partition function to obtain

$$q_{\text{vib}}(T) = \sum_{v=0}^{\infty} e^{-\beta\tilde{\nu}_e(v+\frac{1}{2})} e^{\beta\tilde{x}_e\tilde{\nu}_e(v+\frac{1}{2})^2}$$

Now expand the second factor in the summation, keeping only the linear term in $\tilde{x}_e\tilde{\nu}_e$, to obtain

$$q_{\text{vib}}(T) = \frac{e^{-\Theta_{\text{vib}}/2T}}{1 - e^{-\Theta_{\text{vib}}/T}} + \beta\tilde{x}_e\tilde{\nu}_e e^{-\Theta_{\text{vib}}/2T} \sum_{v=0}^{\infty} \left(v + \tfrac{1}{2}\right)^2 e^{-\Theta_{\text{vib}}v/T} + \cdots$$

where $\Theta_{\text{vib}}/T = \beta\tilde{\nu}_e$. Given that (Problem 1–15)

$$\sum_{v=0}^{\infty} v x^v = \frac{x}{(1-x)^2}$$

--- 
### [n18p · page-32]

762 Chapter 18 / Partition Functions and Ideal Gases

and

$$\sum_{n=0}^{\infty} v^2 x^v = \frac{x^2 + x}{(1-x)^3}$$

show that

$$q_{\text{vib}}(T) = q_{\text{vib,ho}}(T)\left[1 + \beta \tilde{x}_v \tilde{\varepsilon}_v\left(\tfrac{1}{2} + 2\sigma^2_{\text{vib,ho}}(T)\right) + \cdots\right]$$

where $q_{\text{vib,ho}}(T)$ is the harmonic-oscillator partition function. Estimate the magnitude of the correction for $\text{Cl}_2(\text{g})$ at 300 K, for which $\Theta_{\text{vib}} = 805\,\text{K}$ and $\tilde{x}_v\tilde{\varepsilon}_v = 2.675\,\text{cm}^{-1}$.

**18-41.** Prove that

$$\int_0^{\infty} e^{-\alpha n^2} dn \approx \int_1^{\infty} e^{-\alpha n^2} dn$$

if $\alpha$ is very small. *Hint:* Prove that

$$\int_0^1 e^{-\alpha n^2} dn \ll \int_0^{\infty} e^{-\alpha n^2} dn$$

by expanding the exponential in the first integral.

**18-42.** In this problem, we will derive an expression for the number of translational energy states with (translational) energy between $\varepsilon$ and $\varepsilon + d\varepsilon$. This expression is essentially the degeneracy of the state whose energy is

$$\varepsilon_{n_x n_y n_z} = \frac{h^2}{8ma^2}(n_x^2 + n_y^2 + n_z^2) \quad n_x,\ n_y,\ n_z = 1,\ 2,\ 3,\ \ldots \tag{1}$$

The degeneracy is given by the number of ways the integer $M = 8ma^2\varepsilon/h^2$ can be written as the sum of the squares of three positive integers. In general, this is an erratic and discontinuous function of $M$ (the number of ways will be zero for many values of $M$), but it becomes smooth for large $M$, and we can derive a simple expression for it. Consider a three-dimensional space spanned by $n_x$, $n_y$, and $n_z$. There is a one-to-one correspondence between energy states given by Equation 1 and the points in this $n_x$, $n_y$, $n_z$ space with coordinates given by positive integers. Figure 18.8 shows a two-dimensional version of this space. Equation 1 is an equation for a sphere of radius $R = (8ma^2\varepsilon/h^2)^{1/2}$ in this space

$$n_x^2 + n_y^2 + n_z^2 = \frac{8ma^2\varepsilon}{h^2} = R^2$$

We want to calculate the number of lattice points that lie at some fixed distance from the origin in this space. In general, this is very difficult, but for large $R$ we can proceed as follows. We treat $R$, or $\varepsilon$, as a continuous variable and ask for the number of lattice points between $\varepsilon$ and $\varepsilon + \Delta\varepsilon$. To calculate this quantity, it is convenient to first calculate the number of lattice points consistent with an energy $\leq \varepsilon$. For large $\varepsilon$, an excellent approximation can be made by equating the number of lattice points consistent with an energy $\leq \varepsilon$ with the volume of one octant of a sphere of radius $R$. We take only one octant because $n_x$, $n_y$, and

--- 
### [n18p · page-33]

763

[Figure: a quarter-circle arc in the $(n_x, n_z)$ plane; axes labeled $n_z$ (vertical) and $n_x$ (horizontal); the first quadrant is filled with a grid of dots representing quantum states; a radius vector labeled $R$ is drawn from the origin to a point on the arc]

**FIGURE 18.8**
A two-dimensional version of the $(n_x, n_y, n_z)$ space, the space with the quantum numbers $n_x$, $n_y$, and $n_z$ as axes. Each point corresponds to an energy of a particle in a (two-dimensional) box.

$n_x$ are restricted to be positive integers. If we denote the number of such states by $\Phi(\varepsilon)$, we can write

$$\Phi(\varepsilon) = \frac{1}{8}\left(\frac{4\pi R^3}{3}\right) = \frac{\pi}{6}\left(\frac{8ma^2\varepsilon}{h^2}\right)^{3/2}$$

The number of states with energy between $\varepsilon$ and $\varepsilon + \Delta\varepsilon$ ($\Delta\varepsilon/\varepsilon \ll 1$) is

$$\omega(\varepsilon, \Delta\varepsilon) = \Phi(\varepsilon + \Delta\varepsilon) - \Phi(\varepsilon)$$

Show that

$$\omega(\varepsilon, \Delta\varepsilon) = \frac{\pi}{4}\left(\frac{8ma^2}{h^2}\right)^{3/2}\varepsilon^{1/2}\Delta\varepsilon + O[(\Delta\varepsilon)^2]$$

Show that if we take $\varepsilon = 3k_{\text{B}}T/2$, $T = 300$ K, $m = 10^{-25}$ kg, $a = 1$ dm, and $\Delta\varepsilon$ to be 0.010$\varepsilon$ (in other words 1% of $\varepsilon$), then $\omega(\varepsilon, \Delta\varepsilon)$ is $O(10^{30})$. So, even for a system as simple as a single particle in a box, the degeneracy can be very large at room temperature.

**18-43.** The translational partition function can be written as a single integral over the energy $\varepsilon$ if we include the degeneracy

$$q_{\text{trans}}(V, T) = \int_0^\infty \omega(\varepsilon)e^{-\varepsilon/k_{\text{B}}T} d\varepsilon$$

where $\omega(\varepsilon)d\varepsilon$ is the number of states with energy between $\varepsilon$ and $\varepsilon + d\varepsilon$. Using the result from the previous problem, show that $q_{\text{trans}}(V, T)$ is the same as that given by Equation 18.6.
