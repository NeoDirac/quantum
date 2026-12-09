# Transcripción VLM — Nota 18a — McQuarrie Ch 17 — Boltzmann Factor and Partition Functions (Lote 1)
**Origen:** PDF escaneado (RICOH) · 30 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n18a · page-01]

CHAPTER **17**

# The Boltzmann Factor and Partition Functions

In previous chapters, we learned that the energy states of atoms and molecules, and for all systems in fact, are quantized. These allowed energy states are found by solving the Schrödinger equation. A practical question that arises is how the molecules are distributed over these energy states at a given temperature. For example, we may ask what fraction of the molecules are to be found in the ground vibrational state, the first excited vibrational state, and so on. You may have an intuitive feel that the populations of excited states increase with increasing temperature, and we will see in this chapter that this is the case. Two central themes of this chapter are the Boltzmann factor and the partition function. The Boltzmann factor is one of the most fundamental and useful quantities of physical chemistry. The Boltzmann factor tells us that if a system has states with energies $E_1$, $E_2$, $E_3$, $\ldots$, the probability $p_j$ that the system will be in the state with energy $E_j$ depends exponentially on the energy of that state, or

$$p_j \propto e^{-E_j/k_\text{B}T}$$

where $k_\text{B}$ is the Boltzmann constant and $T$ is the kelvin temperature. We will derive this result in Section 17–2 and then discuss its implications and applications in the remainder of the chapter.

The sum of the probabilities must equal 1, so the normalization constant for the above probability is $1/Q$ where

$$Q = \sum_j e^{-E_j/k_\text{B}T}$$

The quantity $Q$ is called a partition function, and we will see that partition functions play a central role in calculating the properties of any system. For example, we will show that we can calculate the energy, heat capacity, and pressure of a system in terms of $Q$. In Chapter 18, we will use partition functions to calculate the heat capacities of monatomic and polyatomic ideal gases.

693

--- 
### [n18a · page-02]

694

**17–1. The Boltzmann Factor Is One of the Most Important Quantities in the Physical Sciences**

Consider some macroscopic system such as a liter of gas, a liter of water, or a kilogram of some solid. From a mechanical point of view, such a system can be described by specifying the number of particles, $N$, the volume, $V$, and the forces between the particles. Even though the system contains on the order of Avogadro's number of particles, we can still consider its Hamiltonian operator and its associated wave functions, which will depend upon the coordinates of all the particles. The Schrödinger equation for this $N$-body system is

$$\hat{H}_N \Psi_j = E_j \Psi_j \qquad j = 1,\ 2,\ 3,\ \ldots \tag{17.1}$$

where the energies depend upon both $N$ and $V$, which we will emphasize by writing $E_j(N, V)$.

For the special case of an ideal gas, the total energy $E_j(N, V)$ will simply be a sum of the individual molecular energies,

$$E_j(N, V) = \epsilon_1 + \epsilon_2 + \cdots + \epsilon_N \tag{17.2}$$

because the molecules of an ideal gas are independent of each other. For example, for a monatomic ideal gas in a cubic container with sides of length $a$, if we ignore the electronic states and focus only on the translational states, then the $\epsilon_j$s are just the translational energies given by (Equation 3.60)

$$\epsilon_{n_x n_y n_z} = \frac{h^2}{8ma^2}\left(n_x^2 + n_y^2 + n_z^2\right) \tag{17.3}$$

Note that $E_j(N, V)$ depends upon $N$ through the number of terms in Equation 17.2 and upon $V$ through the fact that $a = V^{1/3}$ in Equation 17.3.

For a more general system in which the particles interact with each other, the $E_j(N, V)$ cannot be written as a sum of individual particle energies, but we can still consider the set of allowed macroscopic energies $\{E_j(N, V)\}$, at least in principle.

What we want to do now is determine the probability that a system will be in the state $j$ with energy $E_j(N, V)$. To do this, we consider a huge collection of such systems in thermal contact with an essentially infinite heat bath (called a heat reservoir) at a temperature $T$. Each system has the same values of $N$, $V$, and $T$ but is likely to be in a different quantum state, consistent with the values of $N$ and $V$. Such a collection of systems is called an *ensemble* (Figure 17.1). We will denote the number of systems in the state $j$ with energy $E_j(N, V)$ by $a_j$ and the total number of systems in the ensemble by $\mathcal{A}$.

We now ask for the relative number of systems of the ensemble that would be found in each state. As an example, let's focus on two particular states, 1 and 2, with

--- 
### [n18a · page-03]

695

[System / Thermal reservoir / Thermal insulation labels on left]

[Diagram: a hatched (shaded) rectangular block labeled "Thermal insulation" containing a white inner region labeled "Thermal reservoir" holding a grid of 3 rows × 4 small dark filled squares (one marked with Δ symbol); the top-left small square is labeled "System" with a pointer line]

**FIGURE 17.1**
An ensemble, or collection, of (macroscopic) systems in thermal equilibrium with a heat reservoir. The number of systems in the state $j$ [with energy $E_j(N, V)$] is $a_j$, and the total number of systems in the ensemble is $\mathcal{A}$. Because the ensemble is a conceptual construction, we may consider $\mathcal{A}$ to be as large as we want.

energies $E_1(N, V)$ and $E_2(N, V)$. The relative number of systems in the states with energies $E_1$ and $E_2$ must depend upon $E_1$ and $E_2$, so we write

$$\frac{a_2}{a_1} = f(E_1, E_2) \tag{17.4}$$

where $a_1$ and $a_2$ are the number of systems in the ensemble in states 1 and 2 and where the functional form of $f$ is to be determined. Now, because energy is a quantity that must always be referred to a zero of energy, the dependence on $E_1$ and $E_2$ in Equation 17.4 must be of the form

$$f(E_1, E_2) = f(E_1 - E_2) \tag{17.5}$$

In this way, any arbitrary zero of energy associated with $E_1$ and $E_2$ will cancel. Thus, we have so far

$$\frac{a_2}{a_1} = f(E_1 - E_2) \tag{17.6}$$

Equation 17.6 must be true for any two energy states, so we can also write

$$\frac{a_2}{a_2} = f(E_2 - E_3) \quad \text{and} \quad \frac{a_3}{a_1} = f(E_1 - E_3) \tag{17.7}$$

But

$$\frac{a_3}{a_1} = \frac{a_2}{a_1} \cdot \frac{a_3}{a_2}$$

so using Equations 17.6 and 17.7, we find that the function $f$ must satisfy

$$f(E_1 - E_3) = f(E_1 - E_2)\, f(E_2 - E_3) \tag{17.8}$$

--- 
### [n18a · page-04]

---

**Nota 18a — McQuarrie Ch 17 — Boltzmann Factor and Partition Functions**

(page 4 of 30)

---

696 — Chapter 17 / The Boltzmann Factor and Partition Functions

The form of the function $f$ that satisfies this equation may not be obvious as first sight, but if you remember that

$$e^{x+y} = e^x e^y$$

then we can see that

$$f(E) = e^{\beta E}$$

where $\beta$ is an arbitrary constant (see also Problem 17–2). To verify that this form for $f$ does indeed satisfy Equation 17.8, we substitute this functional form of $f(E)$ into Equation 17.8:

$$e^{\beta(E_1 - E_2)} = e^{\beta(E_2 - E_3)} e^{\beta(E_2 - E_3)} = e^{\beta(E_1 - E_3)}$$

Thus, we find from Equation 17.6 that

$$\frac{a_2}{a_1} = e^{\beta(E_1 - E_2)} \qquad (17.9)$$

There is nothing special about the states 1 and 2, so we can write Equation 17.9 more generally as

$$\frac{a_n}{a_m} = e^{\beta(E_m - E_n)} \qquad (17.10)$$

The form of this equation implies that both $a_m$ and $a_n$ are given by

$$a_j = Ce^{-\beta E_j} \qquad (17.11)$$

where $j$ represents either state $m$ or $n$ and $C$ is a constant.

**17–2. The Probability That a System in an Ensemble Is in the State $j$ with Energy $E_j(N, V)$ Is Proportional to $e^{-E_j(N,V)/k_B T}$**

Equation 17.11 has two quantities, $C$ and $\beta$, that we must determine. Determining $C$ is fairly easy. We sum both sides of Equation 17.11 over $j$ to obtain

$$\sum_j a_j = C \sum_j e^{-\beta E_j}$$

But the summation over $a_j$ must equal $\mathcal{A}$, the total number of systems in the ensemble. Therefore, we have

$$C = \frac{\sum_j a_j}{\sum_j e^{-\beta E_j}} = \frac{\mathcal{A}}{\sum_j e^{-\beta E_j}}$$

--- 
### [n18a · page-05]

17–2. The Probability That a System in an Ensemble Is in the State *j* — 697

If we substitute this result back into Equation 17.11, we obtain

$$\frac{a_j}{A} = \frac{e^{-\beta E_j}}{\sum_j e^{-\beta E_j}} \qquad (17.12)$$

[handwritten annotation near left of equation 17.12: small mark "/", looks like "j?" — handwritten scratch mark, possibly [ilegible]]

The ratio $a_j/A$ is the fraction of systems in our ensemble that will be found in the state $j$ with energy $E_j$. In the limit of large $A$, which we are certainly able to take because we can make our ensemble as large as we want, $a_j/A$ becomes a probability (MathChapter B), so Equation 17.12 can be written as

$$p_j = \frac{e^{-\beta E_j}}{\sum_j e^{-\beta E_j}} \qquad (17.13)$$

where $p_j$ is the probability that a randomly chosen system will be in state $j$ with energy $E_j(N, \vec{V})$.

Equation 17.13 is a central result of physical chemistry. We customarily let the denominator in this expression be denoted by $Q$, and if we specifically include the dependence of $E_j$ on $\tilde{N}$ and $V$, then we write

$$Q(N, V, \beta) = \sum_j e^{-\beta E_j(N, V)} \qquad (17.14)$$

Equation 17.13 becomes

$$p_j(N, V, \beta) = \frac{e^{-\beta E_j(N, V)}}{Q(N, V, \beta)} \qquad (17.15)$$

We are not quite ready to determine $\beta$ at this point, but later we will present several different arguments to show that

$$\beta = \frac{1}{k_{\mathrm{B}} T} \qquad (17.16)$$

where $k_{\mathrm{B}}$ is the Boltzmann constant and $T$ is the kelvin temperature. Thus, we can write Equation 17.15 as

$$p_j(N, V, T) = \frac{e^{-E_j(N, V)/k_{\mathrm{B}} T}}{Q(N, V, T)} \qquad (17.17)$$

We will use Equations 17.15 and 17.17 interchangeably. Equation 17.15 is just as acceptable as Equation 17.17. From a theoretical point of view, $\beta$, or $1/k_{\mathrm{B}}T$, often happens to be a more convenient quantity to use than $T$ itself.

The quantity $Q(N, V, \beta)$, or $Q(N, V, T)$, is called the *partition function* of the system, and we will see in the next few chapters that we can express all the macroscopic properties of a system in terms of $Q(N, V, \beta)$. At this point, it may not seem possible to determine all the energy states $\{E_j(N, V)\}$ never mind $Q(N, V, \beta)$, but you will learn that we can determine $Q(N, V, \beta)$ for a number of interesting and important systems.

--- 
### [n18a · page-06]

698

**17–3. We Postulate That the Average Ensemble Energy Is Equal to the Observed Energy of a System**

Using Equation 17.15, we can calculate the average energy of a system in an ensemble of systems. If we denote the average energy by $\langle E \rangle$, then (see MathChapter B)

$$\langle E \rangle = \sum_j p_j(N, V, \beta) E_j(N, V) = \sum_j \frac{E_j(N, V) e^{-\beta E_j(N, V)}}{Q(N, V, \beta)} \tag{17.18}$$

Note that $\langle E \rangle$ is a function of $N$, $V$, and $\beta$. We can express Equation 17.18 entirely in terms of $Q(N, V, \beta)$. First we differentiate $\ln Q(N, V, \beta)$ with respect to $\beta$, with $N$ and $V$ held constant:

$$\left( \frac{\partial \ln Q(N, V, \beta)}{\partial \beta} \right)_{N,V} = \frac{1}{Q(N, V, \beta)} \left( \frac{\partial \sum_j e^{-\beta E_j(N,V)}}{\partial \beta} \right)_{N,V}$$

$$= \frac{1}{Q(N, V, \beta)} \sum_j [-E_j(N, V)] e^{-\beta E_j(N,V)}$$

$$= -\sum_j \frac{E_j(N, V) e^{-\beta E_j(N,V)}}{Q(N, V, \beta)} \tag{17.19}$$

If we compare Equation 17.19 with 17.18, we see that

$$\langle E \rangle = -\left( \frac{\partial \ln Q}{\partial \beta} \right)_{N,V} \tag{17.20}$$

We can also express Equation 17.20 as a temperature derivative rather than a $\beta$ derivative. If we use the chain rule of differentiation, we can write for any function $f$ that

$$\frac{\partial f}{\partial T} = \frac{\partial f}{\partial \beta} \cdot \frac{\partial \beta}{\partial T} = \frac{\partial f}{\partial \beta} \cdot \frac{d(1/k_{\mathrm{B}}T)}{dT} = -\frac{1}{k_{\mathrm{B}} T^2} \frac{\partial f}{\partial \beta}$$

or

$$\frac{\partial f}{\partial \beta} = -k_{\mathrm{B}} T^2 \frac{\partial f}{\partial T}$$

Applying this result to Equation 17.20 with $f = \ln Q$ gives us the alternate form

$$\langle E \rangle = k_{\mathrm{B}} T^2 \left( \frac{\partial \ln Q}{\partial T} \right)_{N,V} \tag{17.21}$$

Equation 17.20 is often the easier one to use, however.

--- 
### [n18a · page-07]

17–3. We Postulate That the Average Ensemble Energy Is Equal to the Observed Energy of a System　　　　699

---

**EXAMPLE 17–1**

Derive an equation for $\langle E \rangle$ for the simple system of a (bare) proton in a magnetic field $B_z$.

SOLUTION: According to Equation 14.16, the energy can take on one of the two values

$$E_{\pm\frac{1}{2}} = \pm\frac{1}{2}\hbar\gamma B_z$$

where $\gamma$ is the magnetogyric ratio. The partition function consists of just two terms:

$$Q(T, B_z) = e^{\beta\hbar\gamma B_z/2} + e^{-\beta\hbar\gamma B_z/2}$$
$$= e^{\hbar\gamma B_z/2k_B T} + e^{-\hbar\gamma B_z/2k_B T}$$

The average energy is obtained from either Equation 17.20 or 17.21:

$$\langle E \rangle = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{B_z} = -\frac{1}{Q(\beta, B_z)}\left(\frac{\partial Q}{\partial \beta}\right)_{B_z}$$

$$= -\frac{\hbar\gamma B_z}{2}\frac{e^{\beta\hbar\gamma B_z/2} - e^{-\beta\hbar\gamma B_z/2}}{e^{\beta\hbar\gamma B_z/2} + e^{-\beta\hbar\gamma B_z/2}}$$

$$= -\frac{\hbar\gamma B_z}{2}\left(\frac{e^{\hbar\gamma B_z/2k_B T} - e^{-\hbar\gamma B_z/2k_B T}}{e^{\hbar\gamma B_z/2k_B T} + e^{-\hbar\gamma B_z/2k_B T}}\right)$$

This expression for $\langle E \rangle$ (in units of $\hbar\gamma B_z/2$) is plotted against $T$ (in units of $\hbar\gamma B_z/2k_B$) in Figure 17.2. Note that $\langle E \rangle \to -\hbar\gamma B_z/2$ as $T \to 0$ and that $\langle E \rangle \to 0$ as $T \to \infty$. As $T \to 0$, there is no thermal energy, so the proton orients itself parallel to the magnetic field with certainty. As $T \to \infty$, however, the thermal energy of the proton increases to such an extent that the proton is equally likely to point in either direction.

---

[Graph: plot of $\langle E \rangle / (\hbar\gamma B_z/2)$ versus $T/(\hbar\gamma B_z/2k_B)$; top axis labeled $T/(\hbar\gamma B_z/2k_B)$ with values 0, 25, 50; y-axis values 0, −0.4, −0.8; curve starts very negative near $T=0$ and rises smoothly approaching 0 as $T$ increases]

**FIGURE 17.2**
The average energy of a (bare) proton in a magnetic field plotted against the temperature (see Example 17–1).

--- 
### [n18a · page-08]

700　　　　　　　　Chapter 17 / The Boltzmann Factor and Partition Functions

We will learn in Chapter 18 that for a monatomic ideal gas,

$$Q(N, V, \beta) = \frac{[q(V, \beta)]^N}{N!} \tag{17.22}$$

where

$$q(V, \beta) = \left( \frac{2\pi m}{h^2 \beta} \right)^{3/2} V \tag{17.23}$$

For a monatomic ideal gas in its electronic ground state, the energy of the system is only in the translational degrees of freedom. Before we substitute Equation 17.22 into Equation 17.20, we write $\ln Q$ for convenience as a sum of terms that involve $\beta$ and terms that are independent of $\beta$:

$$\ln Q = N \ln q - \ln N!$$
$$= -\frac{3N}{2} \ln \beta + \frac{3N}{2} \ln \left( \frac{2\pi m}{h^2} \right) + N \ln V - \ln N!$$
$$= -\frac{3N}{2} \ln \beta + \text{terms involving only } N \text{ and } V$$

Now we can see more easily that

$$\left( \frac{\partial \ln Q}{\partial \beta} \right)_{N,V} = -\frac{3N}{2} \frac{d \ln \beta}{d\beta} = -\frac{3N}{2\beta} = -\frac{3}{2} N k_{\mathrm{B}} T$$

and that (Equation 17.20)

$$\langle E \rangle = \tfrac{3}{2} N k_{\mathrm{B}} T$$

For $n$ moles, $N = n N_{\mathrm{A}}$ and $k_{\mathrm{B}} N_{\mathrm{A}} = R$, so

$$\langle E \rangle = \tfrac{3}{2} n R T$$

We will arrive at this same result when we study the kinetic theory of gases in Chapter 25. This observation leads us to a fundamental postulate of physical chemistry that the ensemble average of any quantity, as calculated using the probability distribution of Equation 17.17, is the same as the experimentally observed value of that quantity. If we let the experimentally observed energy of a system be denoted by $U$, then we have

$$\overline{U} = \langle \overline{E} \rangle = \tfrac{3}{2} R T$$

for one mole of a monatomic ideal gas. (We indicate a molar quantity by an overbar.)

--- 
### [n18a · page-09]

17–3. We Postulate That the Average Ensemble Energy Is Equal to the Observed Energy of a System — **701**

---

**EXAMPLE 17–2**

We will learn in the next chapter that for the rigid rotator-harmonic oscillator model of an ideal diatomic gas, the partition function is given by

$$Q(N, V, \beta) = \frac{[q(V, \beta)]^N}{N!}$$

where

$$q(V, \beta) = \left(\frac{2\pi m}{h^2\beta}\right)^{3/2} V \cdot \frac{8\pi^2 I}{h^2\beta} \cdot \frac{e^{-\beta h\nu/2}}{1 - e^{-\beta h\nu}}$$

In this expression, $I$ is the moment of inertia and $\nu$ is the fundamental vibrational frequency of the diatomic molecule. Note that $q(V, \beta)$ for a diatomic molecule is the same as the expression for $q(V, \beta)$ for a monoatomic gas (Equation 17.23, a translational term), except that it is multiplied by a rotational term, $8\pi^2 I / h^2\beta$, and a vibrational term, $e^{-\beta h\nu/2}/(1 - e^{-\beta h\nu})$. The reason for this difference will become apparent in Section 17–8. Use this partition function to calculate the average energy of one mole of a diatomic ideal gas.

SOLUTION: Once again, for convinence we write $\ln Q$ as the sum of terms that involve $\beta$ and terms that are independent of $\beta$.

$$\ln Q = N \ln q - \ln N!$$
$$= -\frac{3N}{2} \ln\beta - N \ln\beta - \frac{N\beta h\nu}{2} - N \ln(1 - e^{-\beta h\nu})$$
$$+ \text{terms not involving } \beta$$

Now

$$\left(\frac{\partial \ln Q}{\partial \beta}\right)_{N,V} = -\frac{3N}{2} \frac{d \ln\beta}{d\beta} - N \frac{d \ln\beta}{d\beta} - \frac{Nh\nu}{2} - N \frac{d \ln(1 - e^{-\beta h\nu})}{d\beta}$$

$$= -\frac{3N}{2\beta} - \frac{N}{\beta} - \frac{Nh\nu}{2} - \frac{Nh\nu e^{-\beta h\nu}}{1 - e^{-\beta h\nu}}$$

or

$$U = \langle E \rangle = \frac{3}{2} N k_B T + N k_B T + \frac{Nh\nu}{2} + \frac{Nh\nu e^{-\beta h\nu}}{1 - e^{-\beta h\nu}}$$

For one mole, $N = N_A$ and $N_A k_B = R$, so

$$\overline{U} = \frac{3}{2} RT + RT + \frac{N_A h\nu}{2} + \frac{N_A h\nu e^{-\beta h\nu}}{1 - e^{-\beta h\nu}} \qquad (17.24)$$

---

Equation 17.24 has a nice physical interpretation. The first term represents the average translational energy, the second term represents the average rotational energy, the third term represents the zero-point vibrational energy, and the fourth term represents the average vibrational energy. The fourth term is negligible at low temperatures for most gases but increases with increasing temperature as the excited vibrational states become populated.

--- 
### [n18a · page-10]

702

**17–4. The Heat Capacity at Constant Volume Is the Temperature Derivative of the Average Energy**

The constant-volume heat capacity, $C_V$, of a system is defined as

$$C_V = \left(\frac{\partial \langle E \rangle}{\partial T}\right)_{N,V} = \left(\frac{\partial U}{\partial T}\right)_{N,V} \qquad (17.25)$$

The heat capacity $C_V$ is then a measure of how the energy of the system changes with temperature at constant amount and volume. Consequently, $C_V$ can be expressed in terms of $Q(N, V, T)$ through Equation 17.21. We have seen that $\overline{U} = 3RT/2$ for one mole of a monatomic ideal gas, so

$$\overline{C}_V = \tfrac{3}{2}R \qquad \begin{pmatrix} \text{monatomic} \\ \text{ideal gas} \end{pmatrix} \qquad (17.26)$$

For a diatomic ideal gas, we obtain from Equation 17.24

$$\overline{C}_V = \frac{5}{2}R + N_{\text{A}} h \nu \frac{\partial}{\partial T} \left( \frac{e^{-\beta h \nu}}{1 - e^{-\beta h \nu}} \right)$$

$$= \frac{5}{2}R - \frac{N_{\text{A}} h \nu}{k_{\text{B}} T^2} \frac{\partial}{\partial \beta} \left( \frac{e^{-\beta h \nu}}{1 - e^{-\beta h \nu}} \right)$$

$$= \frac{5}{2}R + R \left( \frac{h \nu}{k_{\text{B}} T} \right)^2 \frac{e^{-h \nu / k_{\text{B}} T}}{(1 - e^{-h \nu / k_{\text{B}} T})^2} \qquad \begin{pmatrix} \text{diatomic} \\ \text{ideal gas} \end{pmatrix} \quad (17.27)$$

Figure 17.3 shows the theoretical (Equation 17.27) versus the experimental molar heat capacity of $\text{O}_2\text{(g)}$ as a function of temperature. The agreement between the two is seen to be excellent.

[Diagram: a plot of $C_V / R$ versus $T / \text{K}$, y-axis from 2.6 to 3.2, x-axis from 400 to 1000 K, showing a solid curve rising smoothly from about 2.55 at low temperature to about 3.15 near 1000 K, with a dashed curve nearly coincident with the solid curve]

**FIGURE 17.3**
The experimental and theoretical (Equation 17.27) molar heat capacity of $\text{O}_2\text{(g)}$ from 300 K to 1000 K. The theoretical curve (solid curve) is calculated using $h\nu/k = 2240$ K.

--- 
### [n18a · page-11]

703

---

**EXAMPLE 17–3**

In 1905, Einstein proposed a simple model for an atomic crystal that can be used to calculate the molar heat capacity. He pictured an atomic crystal as $N$ atoms situated at lattice sites, with each atom vibrating as a three-dimensional harmonic oscillator. Because all the lattice sites are identical, he further assumed that each atom vibrated with the same frequency. The partition function associated with this model is (Problem 17–20)

$$Q = e^{-\beta U_0}\left(\frac{e^{-\beta h\nu/2}}{1-e^{-\beta h\nu}}\right)^{3N} \qquad (17.28)$$

where $\nu$, which is characteristic of the particular crystal, is the frequency with which the atoms vibrate about their lattice positions and $U_0$ is the sublimation energy at 0 K, or the energy needed to separate all the atoms from one another at 0 K. Calculate the molar heat capacity of an atomic crystal from this partition function.

SOLUTION: The average energy is given by (Equation 17.20)

$$U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{N,V}$$

$$= -\left(\frac{\partial}{\partial \beta}\left[-\beta U_0 - \frac{3N}{2}\beta h\nu - 3N\ln(1-e^{-\beta h\nu})\right]\right)_{N,V}$$

$$= U_0 + \frac{3Nh\nu}{2} + \frac{3Nh\nu e^{-\beta h\nu}}{1-e^{-\beta h\nu}}$$

Note that $U$ consists of three terms: $U_0$, the sublimation energy at 0 K; $3Nh\nu/2$, the zero-point energy of $N$ three-dimensional harmonic oscillators; and a term that represents the increase in vibrational energy as the temperature increases.

The heat capacity at constant volume is given by

$$C_V = \left(\frac{\partial U}{\partial T}\right)_{N,V} = -\frac{1}{k_{\mathrm{B}}T^2}\left(\frac{\partial U}{\partial \beta}\right)_{N,V}$$

$$= -\frac{3Nh\nu}{k_{\mathrm{B}}T^2}\left[\frac{h\nu e^{-\beta h\nu}}{1-e^{-\beta h\nu}} - \frac{h\nu e^{-2\beta h\nu}}{(1-e^{-\beta h\nu})^2}\right]$$

or

$$\overline{C}_v = 3R\left(\frac{h\nu}{k_{\mathrm{B}}T}\right)^2 \frac{e^{-h\nu/k_{\mathrm{B}}T}}{(1-e^{-h\nu/k_{\mathrm{B}}T})^2} \qquad (17.29)$$

where we have used the fact that $N = N_{\mathrm{A}}$ and $N_{\mathrm{A}}k_{\mathrm{B}} = R$ for one mole.

---

Equation 17.29 contains one adjustable parameter, the vibrational frequency $\nu$. Figure 17.4 shows the molar heat capacity of diamond as a function of temperature calculated with $\nu = 2.75 \times 10^{13}\ \mathrm{s}^{-1}$. The agreement with experiment is seen to be fairly good considering the simplicity of the model.

--- 
### [n18a · page-12]

704

[Figure: plot of $C_V/R$ vs $T/\text{K}$ from 0 to 2000 K, axis labels 0.0 to 3.0, curve rising from near 0 toward a dashed asymptote at 3.0, with experimental data circles plotted along the curve]

**FIGURE 17.4**
The observed and theoretical (Einstein model) molar heat capacity of diamond as a function of temperature. The solid curve is calculated using Equation 17.29, and the circles represent experimental data.

It is interesting to look at the high-temperature limit of Equation 17.29. At high temperatures, $h\nu/k_{\text{B}}T$ is small, so we can use the fact that $e^x \approx 1 + x$ for small $x$ (MathChapter I). Thus, Equation 17.29 becomes

$$\overline{C}_V \approx 3R\left(\frac{h\nu}{k_{\text{B}}T}\right)^2 \frac{1 - \dfrac{h\nu}{k_{\text{B}}T} + \cdots}{\left(1 - 1 + \dfrac{h\nu}{k_{\text{B}}T} + \cdots\right)^2}$$

$$\approx 3R\left(\frac{h\nu}{k_{\text{B}}T}\right)^2 \frac{1}{\left(\dfrac{h\nu}{k_{\text{B}}T}\right)^2} = 3R$$

This result predicts that the molar heat capacities of atomic crystals should level off at a value of $3R = 24.9\ \text{J K}^{-1}\text{mol}^{-1}$ at high temperatures. This prediction is known as the law of Dulong and Petit, which played an important role in the determination of atomic masses in the 1800s. This prediction is in good agreement with the data shown in Figure 17.4.

**17–5. We Can Express the Pressure in Terms of a Partition Function**

We will show in Section 19–6 that the pressure of a macroscopic system is given by

$$P_j(N, V) = -\left(\frac{\partial E_j}{\partial V}\right)_N \tag{17.30}$$

--- 
### [n18a · page-13]

17–5. We Can Express the Pressure in Terms of a Partition Function    705

Using the fact that the average pressure is given by

$$\langle P \rangle = \sum_j p_j(N, V, \beta) P_j(N, V)$$

we can write

$$\langle P \rangle = \sum_j p_j(N, V, \beta) \left( -\frac{\partial E_j}{\partial V} \right)_N = \sum_j \left( -\frac{\partial E_j}{\partial V} \right)_N \frac{e^{-\beta E_j(N,V)}}{Q(N, V, \beta)} \qquad (17.31)$$

This expression can be written in a more compact form. Let's start with

$$Q(N, V, \beta) = \sum_j e^{-\beta E_j(N,V)}$$

and differentiate it with respect to $V$ keeping $N$ and $\beta$ fixed:

$$\left( \frac{\partial Q}{\partial V} \right)_{N,\beta} = -\beta \sum_j \left( \frac{\partial E_j}{\partial V} \right)_N e^{-\beta E_j(N,V)}$$

Comparing this result with the second equality of Equation 17.31 shows that

$$\langle P \rangle = \frac{k_B T}{Q(N, V, \beta)} \left( \frac{\partial Q}{\partial V} \right)_{N,\beta}$$

or equivalently,

$$\langle P \rangle = k_B T \left( \frac{\partial \ln Q}{\partial V} \right)_{N,\beta} \qquad (17.32)$$

Just as we equated the ensemble average of the energy with the observed energy, we equate the ensemble average pressure with the observed pressure, $P = \langle P \rangle$. Thus, we see that we can calculate the observed pressure if we know $Q(N, V, \beta)$.

We can use this result to derive the ideal-gas equation of state. First, consider a monatomic ideal gas. Recall from Equation 17.22 that $Q(N, V, \beta)$ for a monatomic ideal gas is given by

$$Q(N, V, \beta) = \frac{[q(V, \beta)]^N}{N!}$$

where

$$q(V, \beta) = \left( \frac{2\pi m}{h^2 \beta} \right)^{3/2} V$$

Let's use this result to calculate the pressure of a monatomic ideal gas. To evaluate Equation 17.32, we write out $\ln Q$ first for convenience:

$$\ln Q = N \ln q - \ln N!$$
$$= -\frac{3N}{2} \ln \left( \frac{2\pi m}{h^2 \beta} \right) + N \ln V - \ln N!$$

--- 
### [n18a · page-14]

706 Chapter 17 / The Boltzmann Factor and Partition Functions

Because $N$ and $\beta$ are fixed in Equation 17.32, we write $\ln Q$ as

$$\ln Q = N \ln V + \text{terms in } N \text{ and } \beta \text{ only}$$

Therefore,

$$\left( \frac{\partial \ln Q}{\partial V} \right)_{N,\beta} = \frac{N}{V}$$

and substituting this result into Equation 17.32 gives us

$$P = \frac{N k_{\mathrm{B}} T}{V}$$

as you might have expected.

Notice that the ideal-gas equation results from the fact that $\ln Q = N \ln V +$ terms in $N$ and $\beta$, which comes from the fact that $q(V, T)$ is directly proportional to $V$ in Equation 17.22. Example 17–2 shows that $q(V, T)$ is directly proportional to $V$ for a diatomic ideal gas also, and so $PV = N k_{\mathrm{B}} T$ for a diatomic ideal gas. This is the case for a polyatomic ideal gas as well, so the ideal-gas equation of state results for any ideal gas, monatomic, diatomic, or polyatomic.

---

**EXAMPLE 17–4**

Calculate the equation of state associated with the partition function

$$Q(N, V, \beta) = \frac{1}{N!} \left( \frac{2\pi m}{h^2 \beta} \right)^{3N/2} (V - Nb)^N e^{\beta a N^2 / V}$$

where $a$ and $b$ are constants. Can you identify the resulting equation of state?

**SOLUTION:** We use Equation 17.32 to calculate the equation of state. First, we evaluate $\ln Q$, which gives

$$\ln Q = N \ln (V - Nb) + \frac{\beta a N^2}{V} + \text{terms in } N \text{ and } \beta \text{ only}$$

We now differentiate with respect to $V$, keeping $N$ and $\beta$ constant, to get

$$\left( \frac{\partial \ln Q}{\partial V} \right)_{N,\beta} = \frac{N}{V - Nb} - \frac{\beta a N^2}{V^2}$$

and so

$$P = \frac{N k_{\mathrm{B}} T}{V - Nb} - \frac{a N^2}{V^2}$$

Bringing the last term to the left side and multiplying by $V - Nb$ gives us

$$\left( P + \frac{aN^2}{V^2} \right) (V - Nb) = N k_{\mathrm{B}} T$$

which is the van der Waals equation.

---

--- 
### [n18a · page-15]

707

**17–6. The Partition Function of a System of Independent, Distinguishable Molecules Is the Product of Molecular Partition Functions**

The general results we have derived up to now are valid for arbitrary systems. To apply these equations, we need to have the set of eigenvalues $\{E_j(N, V)\}$ for the $N$-body Schrödinger equation. In general, this is an impossible task. For many important physical systems, however, writing the total energy of the system as a sum of individual energies is a good approximation. (See Section 3–9.) This procedure leads to a great simplification of the partition function and allows us to apply the results with relative ease.

First, let's consider a system that consists of independent, distinguishable particles. Although atoms and molecules are certainly not distinguishable in general, they can be treated as such in a number of cases. An excellent example is that of a perfect crystal. In a perfect crystal, each atom is confined to one and only one lattice site, which we could, at least in principle, identify by a set of three coordinates. Because each particle, then, is confined to a lattice site and the lattice sites are distinguishable, the particles themselves are distinguishable. We can treat the vibration of each particle about its lattice site as independent to a fairly good approximation, just as we did for normal modes of polyatomic molecules.

We will denote the individual particle energies by $\{\varepsilon_j^a\}$, where the superscript denotes the particle (they are distinguishable), and the subscript denotes the energy state of the particle. In this case, the total energy of the system $E_j(N, V)$ can be written as

$$E_j(N, V) = \underbrace{\varepsilon_j^a(V) + \varepsilon_j^b(V) + \varepsilon_j^c(V) + \cdots}_{N \text{ terms}}$$

and the system partition function becomes

$$Q(N, V, T) = \sum_j e^{-\beta E_j} = \sum_{i,j,k,\ldots} e^{-\beta(\varepsilon_j^a + \varepsilon_k^b + \varepsilon_i^c + \cdots)}$$

Because the particles are distinguishable and independent, we can sum over $i$, $j$, $k$, ... independently, in which case $Q(N, V, T)$ can be written as a product of individual summations (Problem 17–21):

$$Q(N, V, T) = \sum_i e^{-\beta\varepsilon_i^a} \sum_j e^{-\beta\varepsilon_j^b} \sum_k e^{-\beta\varepsilon_k^c} \cdots$$
$$= q_a(V, T) q_b(V, T) q_c(V, T) \cdots \tag{17.33}$$

where each of the $q(V, T)$ is given by

$$q(V, T) = \sum_j e^{-\beta\varepsilon_j} = \sum_j e^{-\varepsilon_j/k_{\mathrm{B}}T} \tag{17.34}$$

--- 
### [n18a · page-16]

708 | Chapter 17 / The Boltzmann Factor and Partition Functions

In many cases, the $\{\varepsilon_j\}$ is a set of molecular energies; thus $q(V, T)$ is called a *molecular partition function*.

Equation 17.33 is an important result. It shows that if we can write the total energy as a sum of individual, independent terms, and if the atoms or molecules are *distinguishable*, then the system partition function $Q(N, V, T)$ reduces to a product of molecular partition functions $q(V, T)$. Because $q(V, T)$ requires a knowledge of the allowed energies of only individual atoms or molecules, its evaluation is often feasible, as we will see for a number of cases in Chapter 18.

If the energy states of all the atoms or molecules are the same (as for a monatomic crystal), then Equation 17.33 becomes

$$Q(N, V, T) = [q(V, T)]^N \quad \binom{\text{independent, distinguishable}}{\text{atoms or molecules}} \qquad (17.35)$$

where

$$q(V, T) = \sum_j e^{-\varepsilon_j/k_B T}$$

The Einstein model of atomic crystals (Example 17-3) considers the atoms to be fixed at lattice sites, so Equation 17.35 should be applicable to that model. Notice that the partition function of that model (Equation 17.28) can be written in the form of Equation 17.35 if we let $u_0 = U_0/N$ be the sublimation energy per atom at 0 K, in which case we have

$$Q = \left[ e^{-\beta u_0} \left( \frac{e^{-\beta h\nu/2}}{1 - e^{-\beta h\nu}} \right)^3 \right]^N \qquad (17.36)$$

**17–7. The Partition Function of a System of Independent, Indistinguishable Atoms or Molecules Can Usually Be Written as $[q(V, T)]^N / N!$**

Equation 17.35 is an attractive result, but atoms and molecules are, in general, not distinguishable; thus the utility of Equation 17.35 is severely limited. The reduction of a system partition function $Q(N, V, T)$ to molecular partition functions $q(V, T)$ becomes somewhat more complicated when the inherent indistinguishability of atoms and molecules cannot be ignored. For indistinguishable particles, the total energy is

$$E_{ijk\ldots} = \underbrace{\varepsilon_i + \varepsilon_j + \varepsilon_k + \cdots}_{N \text{ terms}}$$

--- 
### [n18a · page-17]

17–7. The Partition Function of a System of Independent, Indistinguishable Atoms or Molecules — 709

(note the lack of distinguishing superscripts, as in Equation 17.33) and the system partition function is

$$Q(N, V, T) = \sum_{i,j,k,\ldots} e^{-\beta(\epsilon_i + \epsilon_j + \epsilon_k + \cdots)} \qquad (17.37)$$

Because the particles are indistinguishable, we cannot sum over $i$, $j$, $k$, $\ldots$ separately as we did in Equation 17.33. To see why, we must consider a fundamental property of all particles.

We learned in Chapter 8 that a consequence of the Pauli Exclusion Principle is that electronic wave functions must be antisymmetric under the interchange of two electrons and that no two electrons in an atom or a molecule can occupy the same energy state. The Pauli Exclusion Principle, as we have applied it to electrons, is part of a more general principle of nature that applies to all particles. All known particles fall into one of two classes: those whose wave functions must be symmetric under the interchange of two identical particles, and those whose wave functions must be antisymmetric under such an interchange. Particles of the first type are called *bosons*, and particles of the second type are called *fermions*. Experimentally, particles of integer spin are bosons and particles of half-integer spin are fermions. Thus, electrons, which have spin 1/2, behave as fermions and their wave functions must satisfy the antisymmetry requirement. Other examples of fermions are protons (spin 1/2) and neutrons (spin 1/2). Examples of bosons are photons (spin 1) and deuterons (spin 0). Although no two identical fermions can occupy the same single-particle energy state, there is no such restriction on bosons. These restrictions are important to recognize when we attempt to carry out the summation in Equation 17.37.

Let's go back now to the summation in Equation 17.37 for the case of fermions. Because no two identical fermions can occupy the same single-particle energy state, terms in which two or more indices are the same cannot be included in the summation. Therefore, the indices $i$, $j$, $k$, $\ldots$ are *not* independent of one another, so a direct evaluation of $Q(N, V, T)$ by means of Equation 17.37 poses problems for fermions.

---

**EXAMPLE 17–5**

Consider a system of two noninteracting identical fermions, each of which has states with energies $\epsilon_1, \epsilon_2, \epsilon_3$, and $\epsilon_4$. Enumerate the allowed total energies in the summation in Equation 17.37.

SOLUTION: For this system

$$Q(2, V, T) = \sum_{i,j=1}^{4} e^{-\beta(\epsilon_i + \epsilon_j)}$$

--- 
### [n18a · page-18]

710 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chapter 17 / The Boltzmann Factor and Partition Functions

Of the 16 terms that would occur in an unrestricted evaluation of $Q$, only six are allowed for two identical fermions; these are the terms with energies

$$\varepsilon_1 + \varepsilon_2 \qquad \varepsilon_2 + \varepsilon_3$$
$$\varepsilon_1 + \varepsilon_3 \qquad \varepsilon_2 + \varepsilon_4$$
$$\varepsilon_1 + \varepsilon_4 \qquad \varepsilon_3 + \varepsilon_4$$

The six terms in which the $\varepsilon_j$ are written in reverse order are the same as those above (because the particles are indistinguishable), and the four terms in which the $\varepsilon_j$ are the same are not allowed (because the particles are fermions).

---

Bosons do not have the restriction that no two of the same type can occupy the same single-particle state, but the summation in Equation 17.37 is still complicated. To see why, consider a term in Equation 17.37 in which all the indices are the same except for one; for example, a term like

$$E = \underbrace{\varepsilon_5 + \varepsilon_{10} + \varepsilon_{10} + \varepsilon_{10} + \cdots + \varepsilon_{10}}_{N\ \text{particles},\ N\ \text{terms}}$$

(in reality, these indices might be enormous numbers). Because the particles are indistinguishable, the position of the term $\varepsilon_2$ is not important, and we could just as easily have $\varepsilon_{10} + \varepsilon_2 + \varepsilon_{10} + \varepsilon_{10} + \cdots + \varepsilon_{10}$ or $\varepsilon_{10} + \varepsilon_{10} + \varepsilon_2 + \varepsilon_{10} + \cdots + \varepsilon_{10}$ and so on. Because these terms all represent the same state, such a state should be included only once in Equation 17.37, but an unrestricted summation over all the indices (summing over $i$, $j$, $k$, … independently) in Equation 17.37 would produce $N$ terms of this type (the $\varepsilon_2$ can be located in any of the $N$ positions).

Now consider the other extreme in which all the $N$ particles are in different molecular states; that is, for example, a system energy of $\varepsilon_1 + \varepsilon_2 + \varepsilon_3 + \varepsilon_4 + \cdots + \varepsilon_N$. Because the particles are indistinguishable, all $N!$ arrangements obtained by permuting these $N$ terms are identical and should occur only once in Equation 17.37. Yet such terms will appear $N!$ times in an unrestricted summation. Consequently, a direct evaluation of $Q(N, V, T)$ by means of Equation 17.37 poses problems for bosons as well as fermions.

---

**EXAMPLE 17—6**

Redo Example 17–5 for bosons instead of fermions.

SOLUTION: In this case there are 10 allowed terms: the six that are allowed in Example 17–5 and the four in which the $\varepsilon_j$ are the same (bosons do not have the restriction that no two can occupy the same state).

---

Note that in every case, the terms in Equation 17.37 that cause difficulty are those in which two or more indices are the same. If it were not for such terms, we could carry out the summation in Equation 17.37 in an unrestricted manner (obtaining $[q(V, T)]^N$

--- 
### [n18a · page-19]

17–7. The Partition Function of a System of Independent, Indistinguishable Atoms or Molecules — **711**

as in Section 17–6) and then divide by $N!$ (to obtain $[q(V,T)]^N/N!$) to account for the over-counting. For example, if we could ignore terms like $\varepsilon_1 + \varepsilon_1, \varepsilon_2 + \varepsilon_2$, etc. in the evaluation of $Q(2, V, T)$, there would be a total of 12 terms, the six enumerated in Example 17–5 and the six in which the energies are written in reverse order. By dividing by $2!$, we would obtain the correct number allowed terms.

Certainly, if the number of quantum states available to any particle is much greater than the number of particles, it would be unlikely for any two particles to be in the same state. Although most of the quantum-mechanical systems we have studied have an infinite number of energy states, at any given temperature many of these will not be readily accessible because the energies of these states are much larger than $k_B T$, which is roughly the average energy of a molecule. If, however, the number of quantum states with energies less than roughly $k_B T$ is much larger than the number of particles, then essentially all the terms in Equation 17.37 will contain $\varepsilon$'s with different indices, and so we can evaluate $Q(N, V, T)$ to a good approximation by summing over $i, \; j, \; k, \dots$ independently in Equation 17.37 and then dividing by $N!$ to get

$$Q(N, V, T) = \frac{[q(V, T)]^N}{N!} \quad \left( \begin{array}{c} \text{independent, indistinguishable} \\ \text{atoms or molecules} \end{array} \right) \qquad (17.38)$$

where

$$q(V, T) = \sum_j e^{-\varepsilon_j / k_B T} \qquad (17.39)$$

The number of translational states alone is usually sufficient to guarantee that the number of energy states available to any atom or molecule is greater than the number of particles in the system. Therefore, this procedure yields an excellent approximation in many cases. The criterion that the number of available states exceeds the number of particles so that Equation 17.38 can be used is

$$\frac{N}{V} \left( \frac{h^2}{8mk_B T} \right)^{3/2} \ll 1 \qquad (17.40)$$

Notice that this criterion is favored by large particle mass, high temperature, and low density.

Although our discussion at this point is limited to ideal gases (independent, indistinguishable particles), we show the values of $(N/V)(h^2/8mk_B T)^{3/2}$ in Table 17.1 even for some liquids at their boiling points, just to show that Inequality 17.40 is easily satisfied in most cases. Note that the exceptional systems include liquid helium and liquid hydrogen (because of their small masses and low temperatures) and electrons in metals (because of their small mass). These systems are the prototype examples of quantum systems that must be treated by special methods (which we will not discuss).

When Equation 17.38 is valid, that is, when the number of available molecular states is much greater than the number of particles, we say that the particles obey *Boltzmann statistics*. As Inequality 17.40 indicates, Boltzmann statistics becomes increasingly

--- 
### [n18a · page-20]

712

**TABLE 17.1**
The quantity $(N/V)(h^2/8mk_{\mathrm B}T)^{3/2}$ at a pressure of one bar for a number of simple systems.

| System | $T$/K | $\dfrac{N}{V}\left(\dfrac{h^2}{8mk_{\mathrm B}T}\right)^{3/2}$ |
|---|---|---|
| Liquid helium | 4 | 1.5 |
| Gaseous helium | 4 | 0.11 |
| Gaseous helium | 20 | $1.8\times10^{-3}$ |
| Gaseous helium | 100 | $3.3\times10^{-5}$ |
| Liquid hydrogen | 20 | 0.29 |
| Gaseous hydrogen | 20 | $5.1\times10^{-3}$ |
| Gaseous hydrogen | 100 | $9.4\times10^{-5}$ |
| Liquid neon | 27 | $1.0\times10^{-2}$ |
| Gaseous neon | 27 | $7.8\times10^{-5}$ |
| Liquid krypton | 127 | $5.1\times10^{-5}$ |
| Electrons in metals (Na) | 300 | 1400 |

valid with increasing temperature. Let's test Inequality 17.40 for $\mathrm{N_2(g)}$ at 20°C and one bar. Under these conditions,

$$\frac{N}{V}=\frac{P}{k_{\mathrm B}T}=\frac{10^5\ \mathrm{Pa}}{(1.381\times10^{-23}\ \mathrm{J\cdot K^{-1}})(293.2\ \mathrm K)}$$
$$=2.470\times10^{25}\ \mathrm{m^{-3}}$$

and

$$\frac{h^2}{8mk_{\mathrm B}T}=\frac{(6.626\times10^{-34}\ \mathrm{J\cdot s})^2}{(8)(4.653\times10^{-26}\ \mathrm{kg})(1.381\times10^{-23}\ \mathrm{J\cdot K^{-1}})(293.2\ \mathrm K)}$$
$$=2.913\times10^{-22}\ \mathrm{m^2}$$

and so

$$\frac{N}{V}\left(\frac{h^2}{8mk_{\mathrm B}T}\right)^{3/2}=(2.470\times10^{25}\ \mathrm{m^{-3}})(2.913\times10^{-22}\ \mathrm{m^2})^{3/2}$$
$$=1.23\times10^{-7}$$

which is much less than unity.

Let's test Inequality 17.40 for liquid nitrogen at its boiling point, $-195.8$°C. Experimentally, the density of $\mathrm{N_2(l)}$ is $0.808\ \mathrm{g\cdot mL^{-1}}$ at its boiling point. Therefore,

$$\frac{N}{V}=(0.808\ \mathrm{g\cdot mL^{-1}})\left(\frac{1\ \mathrm{mol\ N_2}}{28.02\ \mathrm{g\ N_2}}\right)\left(\frac{6.022\times10^{23}}{1\ \mathrm{mol}}\right)\left(\frac{10^6\ \mathrm{mL}}{1\ \mathrm{m^3}}\right)$$
$$=1.737\times10^{28}\ \mathrm{m^{-3}}$$

--- 
### [n18a · page-21]

and

$$\frac{N}{V}\left(\frac{h^2}{8m k_B T}\right)^{3/2} = (1.737 \times 10^{28}\ \text{m}^{-3})(1.104 \times 10^{-21}\ \text{m}^2)^{3/2}$$

$$= 6.37 \times 10^{-4}$$

Thus, Equation 17.38 is valid, even for liquid nitrogen at its boiling point.

## 17–8. A Molecular Partition Function Can Be Decomposed into Partition Functions for Each Degree of Freedom

In this section, we will explore the similarity between a system partition function, Equation 17.14, and a molecular partition function, Equation 17.39. We will start by substituting Equation 17.38 into Equation 17.21:

$$\langle E \rangle = k_B T^2 \left( \frac{\partial \ln Q}{\partial T} \right)_{N,V}$$

$$= N k_B T^2 \left( \frac{\partial \ln q}{\partial T} \right)_V$$

$$= N \sum_j \varepsilon_j \frac{e^{-\varepsilon_j/k_B T}}{q(V,T)} \tag{17.41}$$

But Equation 17.38 is valid only for independent particles, so

$$\langle E \rangle = N \langle \varepsilon \rangle \tag{17.42}$$

where $\langle \varepsilon \rangle$ is the average energy of any one molecule. If we compare Equations 17.41 and 17.42, we see that

$$\langle \varepsilon \rangle = \sum_j \varepsilon_j \frac{e^{-\varepsilon_j/k_B T}}{q(V,T)} \tag{17.43}$$

We can conclude from this equation that the probability that a molecule is in its $j$th molecular energy state, $\pi_j$, is given by

$$\pi_j = \frac{e^{-\varepsilon_j/k_B T}}{q(V,T)} = \frac{e^{-\varepsilon_j/k_B T}}{\sum_j e^{-\varepsilon_j/k_B T}} \tag{17.44}$$

Note how similar this equation is to Equation 17.13.

Equation 17.44 can be reduced even further if we assume that the energy of a molecule can be written as

$$\varepsilon = \varepsilon_j^{\text{trans}} + \varepsilon_j^{\text{rot}} + \varepsilon_j^{\text{vib}} + \varepsilon_j^{\text{elec}} \tag{17.45}$$

--- 
### [n18a · page-22]

714  Chapter 17 / The Boltzmann Factor and Partition Functions

Because the various energy terms are distinguishable here, we can apply the reasoning behind Equation 17.33 and write

$$q(V,T) = q_{\text{trans}} q_{\text{rot}} q_{\text{vib}} q_{\text{elec}} \tag{17.46}$$

where, for example

$$q_{\text{trans}} = \sum_j e^{-\varepsilon_j^{\text{trans}}/k_{\mathrm{B}}T} \tag{17.47}$$

Note that the partition function for a diatomic molecule we used in Example 17–2 was expressed as

$$q(V,\beta) = q_{\text{trans}}(V,T) q_{\text{rot}}(T) q_{\text{vib}}(T)$$

where

$$q_{\text{trans}}(V,T) = \left(\frac{2\pi m}{h^2\beta}\right)^{3/2} V$$

$$q_{\text{rot}}(T) = \frac{8\pi^2 I}{h^2\beta}$$

and

$$q_{\text{vib}}(T) = \frac{e^{-\beta h\nu/2}}{1 - e^{-\beta h\nu}}$$

If we substitute Equations 17.45 and 17.46 into Equation 17.44, we obtain

$$\pi_{ijkl} = \frac{e^{-\varepsilon_i^{\text{trans}}/k_{\mathrm{B}}T} e^{-\varepsilon_j^{\text{rot}}/k_{\mathrm{B}}T} e^{-\varepsilon_k^{\text{vib}}/k_{\mathrm{B}}T} e^{-\varepsilon_l^{\text{elec}}/k_{\mathrm{B}}T}}{q_{\text{trans}} q_{\text{rot}} q_{\text{vib}} q_{\text{elec}}} \tag{17.48}$$

where $\pi_{ijkl}$ is the probability that a molecule is in the $i$th translational state, the $j$th rotational state, the $k$th vibrational state, and the $l$th electronic state. Now if we sum Equation 17.48 over $i$ (all translational states), $j$ (all rotational states), and $l$ (all electronic states), we obtain

$$\pi_k^{\text{vib}} = \sum_{i,j,l} \pi_{ijkl} = \frac{\left(\sum_i e^{-\varepsilon_i^{\text{trans}}/k_{\mathrm{B}}T}\right)\left(\sum_j e^{-\varepsilon_j^{\text{rot}}/k_{\mathrm{B}}T}\right)\left(\sum_l e^{-\varepsilon_l^{\text{elec}}/k_{\mathrm{B}}T}\right) e^{-\varepsilon_k^{\text{vib}}/k_{\mathrm{B}}T}}{q_{\text{trans}} q_{\text{rot}} q_{\text{vib}} q_{\text{elec}}}$$

$$= \frac{e^{-\varepsilon_k^{\text{vib}}/k_{\mathrm{B}}T}}{q_{\text{vib}}} = \frac{e^{-\varepsilon_k^{\text{vib}}/k_{\mathrm{B}}T}}{\sum_k e^{-\varepsilon_k^{\text{vib}}/k_{\mathrm{B}}T}} \tag{17.49}$$

--- 
### [n18a · page-23]

17–8. A Molecular Partition Function Can Be Decomposed into Partition Functions — **715**

where, as the notation suggests, $\pi_k^{\text{vib}}$ is the probability that a molecule is in its $k$th vibrational state. Furthermore, the average vibrational energy of a molecule is given by

$$\langle \varepsilon^{\text{vib}} \rangle = \sum_k \varepsilon_k^{\text{vib}} \frac{e^{-\varepsilon_k^{\text{vib}}/k_{\text{B}}T}}{q_{\text{vib}}}$$

$$= k_{\text{B}} T^2 \frac{\partial \ln q_{\text{vib}}}{\partial T} = -\frac{\partial \ln q_{\text{vib}}}{\partial \beta} \tag{17.50}$$

Again, note the similarity with Equation 17.21. Of course, we also have the relations

$$\langle \varepsilon^{\text{trans}} \rangle = k_{\text{B}} T^2 \left( \frac{\partial \ln q_{\text{trans}}}{\partial T} \right)_V = -\left( \frac{\partial \ln q_{\text{trans}}}{\partial \beta} \right)_V \tag{17.51}$$

and

$$\langle \varepsilon^{\text{rot}} \rangle = k_{\text{B}} T^2 \frac{\partial \ln q_{\text{rot}}}{\partial T} = -\frac{\partial \ln q_{\text{rot}}}{\partial \beta} \tag{17.52}$$

---

**EXAMPLE 17–7**
Use the partition function for a diatomic molecule given in Example 17–2 to calculate $\langle \varepsilon^{\text{vib}} \rangle$.

SOLUTION: According to Example 17–2, we can write

$$q_{\text{vib}}(T) = \frac{e^{\beta h\nu/2}}{1 - e^{-\beta h\nu}}$$

and so

$$\langle \varepsilon^{\text{vib}} \rangle = -\left( \frac{\partial \ln q_{\text{vib}}}{\partial \beta} \right)$$

$$= \frac{h\nu}{2} + \frac{h\nu e^{-\beta h\nu}}{1 - e^{-\beta h\nu}}$$

in agreement with Equation 17.24.

---

To this point, we have written partition functions as summations over energy *states*. Each state is represented by a wave function with an associated energy. Thus, we write

$$q(V, T) = \sum_{\text{(states)}} e^{-\varepsilon_j/k_{\text{B}} T} \tag{17.53}$$

[black ink smudge/mark below the "(states)" subscript under the summation in Eq. 17.53]

--- 
### [n18a · page-24]

716  Chapter 17 / The Boltzmann Factor and Partition Functions

We will call sets of states that have the same energy, *levels*. We can write $q(V,T)$ as a summation over levels by including the degeneracy, $g_j$, of the level:

$$q(V,T) = \sum_{\substack{j \\ (\text{levels})}} g_j e^{-\varepsilon_j/k_{\mathrm{B}}T} \tag{17.54}$$

In the notation of Equation 17.53, the terms representing a degenerate level are repeated $g_j$ times, whereas in Equation 17.54, they are written once and multiplied by $g_j$. For example, we learned in Section 5–8 (Equation 5.57) that the energy and degeneracy for a rigid rotor are

$$\varepsilon_J = \frac{\hbar^2}{2I} J(J+1)$$

and

$$g_J = 2J+1$$

Thus, we can write the rotational partition function by summing over levels:

$$q_{\mathrm{rot}}(T) = \sum_{J=0}^{\infty} (2J+1) e^{-\hbar^2 J(J+1)/2Ik_{\mathrm{B}}T} \tag{17.55}$$

Including degeneracies explicitly as in Equation 17.54 is usually more convenient, so we will use Equation 17.54 rather than Equation 17.53 in later chapters.

---

# Problems

**17-1.** How would you describe an ensemble whose systems are one-liter containers of water at 25°C?

**17-2.** Show that Equation 17.8 is equivalent to $f(x+y) = f(x)f(y)$. In this problem, we will prove that $f(x) \propto e^{\alpha x}$. First, take the logarithm of the above equation to obtain

$$\ln f(x+y) = \ln f(x) + \ln f(y)$$

Differentiate both sides with respect to $x$ (keeping $y$ fixed) to get

$$\left[\frac{\partial \ln f(x+y)}{\partial x}\right]_y = \frac{d \ln f(x+y)}{d(x+y)} \left[\frac{\partial(x+y)}{\partial x}\right]_y = \frac{d \ln f(x+y)}{d(x+y)}$$

$$= \frac{d \ln f(x)}{dx}$$

Now differentiate with respect to $y$ (keeping $x$ fixed) and show that

$$\frac{d \ln f(x)}{dx} = \frac{d \ln f(y)}{dy}$$

--- 
### [n18a · page-25]

Problems  717

For this relation to be true for all $x$ and $y$, each side must equal a constant, say $a$. Show that

$$f(x) \propto e^{ax} \qquad \text{and} \qquad f(y) \propto e^{ay}$$

**17-3.** Show that $a_i/a_1 = e^{\beta(E_1 - E_i)}$ implies that $a_j = C e^{-\beta \epsilon_j}$.

**17-4.** Prove to yourself that $\sum_j e^{-\beta \epsilon_j} = \sum_j e^{-\beta E_j}$.

**17-5.** Show that the partition function in Example 17-1 can be written as

$$Q(\beta, B_z) = 2\cosh\left(\frac{\beta\hbar\gamma B_z}{2}\right) = 2\cosh\left(\frac{\hbar\gamma B_z}{2k_\mathrm{B}T}\right)$$

Use the fact that $d\cosh x/dx = \sinh x$ to show that

$$\langle E\rangle = -\frac{\hbar\gamma B_z}{2}\tanh\frac{\beta\hbar\gamma B_z}{2} = -\frac{\hbar\gamma B_z}{2}\tanh\frac{\hbar\gamma B_z}{2k_\mathrm{B}T}$$

**17-6.** Use either the expression for $\langle E\rangle$ in Example 17-1 or the one in Problem 17-5 to show that

$$\langle E\rangle \longrightarrow -\frac{\hbar\gamma B_z}{2} \quad \text{as} \quad T \longrightarrow 0$$

and that

$$\langle E\rangle \longrightarrow 0 \quad \text{as} \quad T \longrightarrow \infty$$

**17-7.** Generalize the results of Example 17-1 to the case of a spin-1 nucleus. Determine the low-temperature and high-temperature limits of $\langle E\rangle$.

**17-8.** If $N_\uparrow$ is the number of protons aligned with a magnetic field $B_z$ and $N_\downarrow$ is the number of protons opposed to the field, show that

$$\frac{N_\uparrow}{N_\downarrow} = e^{-\hbar\gamma B_z/k_\mathrm{B}T}$$

Given that $\gamma = 26.7522 \times 10^7\ \mathrm{rad\cdot T^{-1}\cdot s^{-1}}$ for a proton, calculate $N_\uparrow/N_\downarrow$ as a function of temperature for a field strength of 5.0 T. At what temperature is $N_\uparrow = N_\downarrow$? Interpret this result physically.

**17-9.** In Section 17-3, we derived an expression for $\langle E\rangle$ for a monatomic ideal gas by applying Equation 17.20 to $Q(N, V, T)$ given by Equation 17.22. Apply Equation 17.21 to

$$Q(N, V, T) = \frac{1}{N!}\left(\frac{2\pi m k_\mathrm{B}T}{h^2}\right)^{3N/2} V^N$$

to derive the same result. Note that this expression for $Q(N, V, T)$ is simply Equation 17.22 with $\beta$ replaced by $1/k_\mathrm{B}T$.

**17-10.** A gas absorbed on a surface can sometimes be modelled as a two-dimensional ideal gas. We will learn in Chapter 18 that the partition function of a two-dimensional ideal gas is

$$Q(N, A, T) = \frac{1}{N!}\left(\frac{2\pi m k_\mathrm{B}T}{h^2}\right)^N A^N$$

--- 
### [n18a · page-26]

718

Chapter 17 / The Boltzmann Factor and Partition Functions

where $A$ is the area of the surface. Derive an expression for $\langle E\rangle$ and compare your result with the three-dimensional result.

**17–11.** Although we will not do so in this book, it is possible to derive the partition function for a monatomic van der Waals gas.

$$Q(N, V, T) = \frac{1}{N!}\left(\frac{2\pi m k_{\mathrm{B}} T}{h^2}\right)^{3N/2}(V - Nb)^N e^{aN^2/Vk_{\mathrm{B}}T}$$

where $a$ and $b$ are the van der Waals constants. Derive an expression for the energy of a monatomic van der Waals gas.

**17–12.** An approximate partition function for a gas of hard spheres can be obtained from the partition function of a monatomic gas by replacing $V$ in Equation 17.22 (and the following equation) by $V - b$, where $b$ is related to the volume of the $N$ hard spheres. Derive expressions for the energy and the pressure of this system.

**17–13.** Use the partition function in Problem 17–10 to calculate the heat capacity of a two-dimensional ideal gas.

**17–14.** Use the partition function for a monatomic van der Waals gas given in Problem 17–11 to calculate the heat capacity of a monatomic van der Waals gas. Compare your result with that of a monatomic ideal gas.

**17–15.** Using the partition function given in Example 17–2, show that the pressure of an ideal diatomic gas obeys $PV = Nk_{\mathrm{B}}T$, just as it does for a monatomic ideal gas.

**17–16.** Show that if a partition function is of the form

$$Q(N, V, T) = \frac{[q(V,T)]^N}{N!}$$

and if $q(V,T) = f(T)V$ [as it does for a monatomic ideal gas (Equation 17.22) and a diatomic ideal gas (Example 17–2)], then the ideal-gas equation of state results.

**17–17.** Use Equation 17.27 and the value of $\bar{v}$ for $\mathrm{O_2}$ given in Table 5.1 to calculate the value of the molar heat capacity of $\mathrm{O_2(g)}$ from 300 K to 1000 K (see Figure 17.3).

**17–18.** Show that the heat capacity given by Equation 17.29 in Example 17–3 obeys a law of corresponding states.

**17–19.** Consider a system of independent, distinguishable particles that have only two quantum states with energy $\epsilon_0$ (let $\epsilon_0 = 0$) and $\epsilon_1$. Show that the molar heat capacity of such a system is given by

$$\overline{C}_v = R(\beta\epsilon)^2 \frac{e^{-\beta\epsilon}}{(1 + e^{-\beta\epsilon})^2}$$

and that $\overline{C}_v$ plotted against $\beta\epsilon$ passes through a maximum value at $\beta\epsilon$, given by the solution to $\beta\epsilon/2 = \coth\beta\epsilon/2$. Use a table of values of $\coth x$ (for example, the *CRC Standard Mathematical Tables*) to show that $\beta\epsilon = 2.40$.

**17–20.** Deriving the partition function for an Einstein crystal is not difficult (see Example 17–3). Each of the $N$ atoms of the crystal is assumed to vibrate independently about its

--- 
### [n18a · page-27]

Problems 719

lattice position, so that the crystal is pictured as $N$ independent harmonic oscillators, each vibrating in three directions. The partition function of a harmonic oscillator is

$$q_{\text{vib}}(T) = \sum_{v=0}^{\infty} e^{-\beta(v + \frac{1}{2})h\nu}$$

$$= e^{-\beta h\nu/2} \sum_{v=0}^{\infty} e^{-\beta h\nu}$$

This summation is easy to evaluate if you recognize it as the so-called geometric series (MathChapter I)

$$\sum_{v=0}^{\infty} x^v = \frac{1}{1-x}$$

Show that

$$q_{\text{vib}}(T) = \frac{e^{-\beta h\nu/2}}{1-e^{-\beta h\nu}}$$

and that

$$Q = e^{-\beta U_0} \left( \frac{e^{-\beta h\nu/2}}{1-e^{-\beta h\nu}} \right)^{3N}$$

where $U_0$ simply represents the zero-of-energy, where all $N$ atoms are infinitely separated.

**17-21.** Show that

$$S = \sum_{i=1}^{2} \sum_{j=0}^{1} x^i y^j = x(1+y) + x^2(1+y) = (x+x^2)(1+y)$$

by summing over $j$ first and then over $i$. Now obtain the same result by writing $S$ as a product of two separate summations.

**17-22.** Evaluate

$$S = \sum_{i=0}^{2} \sum_{j=0}^{1} x^{i+j}$$

by summing over $j$ first and then over $i$. Now obtain the same result by writing $S$ as a product of two separate summations.

**17-23.** How many terms are there in the following summations?

a. $S = \sum_{i=1}^{3} \sum_{j=1}^{2} x^i y^j$  b. $S = \sum_{i=1}^{3} \sum_{j=2}^{2} x^i y^j$  c. $S = \sum_{i=1}^{3} \sum_{j=2}^{2} x^i y^j z^k$

**17-24.** Consider a system of two noninteracting identical fermions, each of which has states with energies $\varepsilon_1$, $\varepsilon_2$, and $\varepsilon_3$. How many terms are there in the unrestricted evaluation of $Q(2, V, T)$? Enumerate the allowed total energies in the summation in Equation 17.37 (see Example 17–5). How many terms occur in $Q(2, V, T)$ when the fermion restriction is taken into account?

**17-25.** Redo Problem 17–24 for the case of bosons instead of fermions.

--- 
### [n18a · page-28]

720 Chapter 17 / The Boltzmann Factor and Partition Functions

**17-26.** Consider a system of three noninteracting identical fermions, each of which has states with energies $\varepsilon_1$, $\varepsilon_2$, and $\varepsilon_3$. How many terms are there in the unrestricted evaluation of $Q(3, V, T)$? Enumerate the allowed total energies in the summation of Equation 17.37 (see Example 17–5). How many terms occur in $Q(3, V, T)$ when the fermion restriction is taken into account?

**17-27.** Redo Problem 17-26 for the case of bosons instead of fermions.

**17-28.** Evaluate $(N/V)(h^2/8m\mathbf{k_B}T)^{3/2}$ (see Table 17.1) for $\text{O}_2(\text{g})$ at its normal boiling point, 90.20 K. Use the ideal-gas equation of state to calculate the density of $\text{O}_2(\text{g})$ at 90.20 K.

**17-29.** Evaluate $(N/V)(h^2/8m\mathbf{k_B}T)^{3/2}$ (see Table 17.1) for He(g) at its normal boiling point 4.22 K. Use the ideal-gas equation of state to calculate the density of He(g) at 4.22 K.

**17-30.** Evaluate $(N/V)(h^2/8m\mathbf{k_B}T)^{3/2}$ for the electrons in sodium metal at 298 K. Take the density of sodium to 0.97 g·mL$^{-1}$. Compare your result with the value given in Table 17.1.

**17-31.** Evaluate $(N/V)(h^2/8m\mathbf{k_B}T)^{3/2}$ (see Table 17.1) for liquid hydrogen at its normal boiling point 20.3 K. The density of H₂(l) at its boiling point is 0.067 g·mL$^{-1}$.

**17-32.** Because the molecules in an ideal gas are independent, the partition function of a mixture of monotomic ideal gases is of the form

$$Q(N_1, N_2, V, T) = \frac{[q_1(V,T)]^{N_1}}{N_1!}\,\frac{[q_2(V,T)]^{N_2}}{N_2!}$$

where

$$q_j(V,T) = \left(\frac{2\pi m_j \mathbf{k_B} T}{h^2}\right)^{3/2}\, V \qquad j = 1, 2$$

Show that

$$\langle E \rangle = \frac{3}{2}(N_1 + N_2)\mathbf{k_B} T$$

and that

$$PV = (N_1 + N_2)\mathbf{k_B} T$$

for a mixture of monatomic ideal gases.

**17-33.** We will learn in Chapter 18 that the rotational partition function of an asymmetric top molecule is given by

$$q_{\text{rot}}(T) = \frac{\pi^{1/2}}{\sigma}\left(\frac{8\pi^2 I_A \mathbf{k_B} T}{h^2}\right)^{1/2}\left(\frac{8\pi^2 I_B \mathbf{k_B} T}{h^2}\right)^{1/2}\left(\frac{8\pi^2 I_C \mathbf{k_B} T}{h^2}\right)^{1/2}$$

where $\sigma$ is a constant and $I_A$, $I_B$, and $I_C$ are the three (distinct) moments of inertia. Show that the rotational contribution to the molar heat capacity is $\overline{C}_{V,\text{rot}} = \frac{3}{2}R$.

--- 
### [n18a · page-29]

Problems 721

**17–34.** The allowed energies of a harmonic oscillator are given by $\varepsilon_v = (v + \tfrac{1}{2})h\nu$. The corresponding partition function is given by

$$q_{\text{vib}}(T) = \sum_{v=0}^{\infty} e^{-(v+\frac{1}{2})h\nu/k_{\text{B}}T}$$

Let $x = e^{-h\nu/k_{\text{B}}T}$ and use the formula for the summation of a geometric series (Problem 17–20) to show that

$$q_{\text{vib}}(T) = \frac{e^{-h\nu/2k_{\text{B}}T}}{1 - e^{-h\nu/k_{\text{B}}T}}$$

**17–35.** Derive an expression for the probability that a harmonic oscillator will be found in the $v$th state. Calculate the probability that the first few vibrational states are occupied for HCl(g) at 300 K. (See Table 5–1 and Problem 17–34.)

**17–36.** Show that the fraction of harmonic oscillators in the ground vibrational state is given by

$$f_0 = 1 - e^{-h\nu/k_{\text{B}}T}$$

Calculate $f_0$ for N$_2$(g) at 300 K, 600 K, and 1000 K (see Table 5.1).

**17–37.** Use Equation 17.55 to show that the fraction of rigid rotators in the $J$th rotational level is given by

$$f_J = \frac{(2J+1)e^{-\tilde{B}^2 J(J+1)/2l k_{\text{B}}T}}{q_{\text{rot}}(T)}$$

Plot the fraction in the $J$th level relative to the $J = 0$ level $(f_J/f_0)$ against $J$ for HCl(g) at 300 K. Take $\tilde{B} = 10.44\ \text{cm}^{-1}$.

**17–38.** Equations 17.20 and 17.21 give the ensemble average of $E$, which we assert is the same as the experimentally observed value. In this problem, we will explore the standard deviation about $\langle E \rangle$ (MathChapter B). We start with either Equation 17.20 or 17.21:

$$\langle E \rangle = U = -\left(\frac{\partial \ln Q}{\partial \beta}\right)_{N,V} = k_{\text{B}} T^2 \left(\frac{\partial \ln Q}{\partial T}\right)_{N,V}$$

Differentiate again with respect to $\beta$ or $T$ to show that (MathChapter B)

$$\sigma_E^2 = \langle E^2 \rangle - \langle E \rangle^2 = k_{\text{B}} T^2 C_V$$

where $C_V$ is the heat capacity. To explore the relative magnitude of the spread about $\langle E \rangle$, consider

$$\frac{\sigma_E}{\langle E \rangle} = \frac{(k_{\text{B}} T C_V)^{1/2}}{\langle E \rangle}$$

To get an idea of the size of this ratio, use the values of $\langle E \rangle$ and $C_V$ for a (monatomic) ideal gas, namely, $\tfrac{3}{2}N k_{\text{B}} T$ and $\tfrac{3}{2}N k_{\text{B}}$, respectively, and show that $\sigma_E/\langle E \rangle$ goes as $N^{-1/2}$. What does this trend say about the likely observed deviations from the average macroscopic energy?

--- 
### [n18a · page-30]

722 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Chapter 17 / The Boltzmann Factor and Partition Functions

**17-39.** Following Problem 17–38, show that the variance about the average values of a *molecular* energy is given by

$$\sigma_\epsilon^2 = \langle \epsilon^2 \rangle - \langle \epsilon \rangle^2 = \frac{k_{\mathrm{B}} T^2 C_V}{N}$$

and that $\sigma_\epsilon/\langle\epsilon\rangle$ goes as order unity. What does this result say about the deviations from the average molecular energy?

**17-40.** Use the result of Problem 17–38 to show that $C_V$ is never negative.

**17-41.** The lowest electronic states of Na(g) are tabulated below:

| Term symbol | Energy/cm⁻¹ | Degeneracy |
|---|---|---|
| ²S₁/₂ | 0.000 | 2 |
| ²P₁/₂ | 16 956.183 | 2 |
| ²P₃/₂ | 16 973.379 | 4 |
| ²S₁/₂ | 25 739.86 | 2 |

Calculate the fraction of the atoms in each of these electronic states in a sample of Na(g) at 1000 K. Repeat this calculation for a temperature of 2500 K.

**17-42.** The vibrational frequency of NaCl(g) is 159.23 cm⁻¹. Calculate the molar heat capacity, $\bar{C}_V$, at 1000 K. (See Equation 17.27.)

**17-43.** The energies and degeneracies of the two lowest electronic states of atomic iodine are listed below.

| Energy/cm⁻¹ | Degeneracy |
|---|---|
| 0 | 4 |
| 7603.2 | 2 |

What temperature is required so that 2% of the atoms are in the excited state?
