# Transcripción VLM — Nota 13 — Number of Microstates and Entropy (Lote 1)
**Origen:** PDF escaneado (RICOH) · 11 páginas · Modelo: glm-5.3-flash · Transcripción fiel con LaTeX

--- 
### [n13 · page-01]

**Statistical Mechanics** — 20-3-2025 — ①

**Number of Microstates and Entropy** (underlined)

- **Background** (underlined)

  Thermodynamics deals with macroscopic quantities

  These quantities result from taking average values of <u>microscopic</u> properties

  <u>The pressure of a gas</u> is the average of the pressures that all molecules of a system exert on a wall (collisions of molecules with a surface) Each molecule exerts its own pressure

  P ~ average value of individual p <u>distributions</u>

  <u>The energy of a gas</u> — average value of the distribution of energies

  The equations of state connect macroscopic variables — often they are empirically constructed (ex: real gas equs, etc)

  **Statististrical Mechanics** (underlined)

  - Describe from microscopic entities the possibility of taken average values to determine macroscopic entities.

  - Set up the mathematical procedures to take

--- 
### [n13 · page-02]

Top right: "SM" with a circled "2" in pen.

mean values
- Make explicit the assumption necessary to
  take mean values (Ergodic hypothesis)

- Existence of microstates

  - For example: entropy is connected to the number
    of possible microstates of a system

<u>Important concepts</u>  – Microstate
  - Number of microstates of a system
  - Ensemble
    - Probability densities
    — Phase space

<u>Phase-Space</u>
Definition  $q \equiv (x, y, z)$   [the components $x$, $y$, $z$ written over struck-through letters]  $q \in R^3$  with handwritten note above: "position coordinates"
   [struck-through word]    [struck-through word] ~ velocity
For a particular particle $i$,

$$q_i = \text{[struck-through: }(x_i, y_i, z_i)\text{]}, \quad q_i = (x_i, y_i, z_i)$$  [left part struck through]

If we have $N$ particles  $(\vec{q}_1 \cdots \vec{q}_N)$  ["If" with a struck-through word above it]
$$R^{3N} = R^3(q_1) \otimes R^3(q_2) \times \cdots \times R^3(q_N)$$  [subscripts partially struck through]

Momentum  $P = (P_x, P_y, P_z)$   $P = m v$
for $i$  $\vec{P}_i = (\vec{P}_{x_i}, P_{y_i}, P_{z_i})$   $P \in \mathbb{R}^3$
$(P_1, \cdots P_N) \in \mathbb{R}^{3N}$

--- 
### [n13 · page-03]

# Nota 13 — Number of Microstates and Entropy — Page 3

[Page number "3" circled in top right corner]

Each particle $(\vec{q}_i, \vec{P}_i) \in \mathbb{R}^6$

$(q_1 P_1 - - q_N P_N) \in \mathbb{R}^{6N}$

How do these $q_i, P_i$ evolve in time ?

Every system has an Hamiltonian (associated) from which we can derive the dynamical variables

$$H = H(q_1 P_1, - - q_N, P_N)$$

Ve assum the $q_i = q_i(t)$, $P_i = P_i(t)$

They change with time

$$\dot{q}_i = \frac{dq_i}{dt} = \frac{\partial H(q_1, \ldots, p_N)}{\partial P_i}$$

$$\frac{dP_i}{dt} = \frac{-\partial H(\quad)}{\partial q_i}$$

For example, for a Harmonic oscillator formed by 1 particle

$$H = \frac{P^2}{2m} + \frac{1}{2}\overset{K}{(m\omega^2)} q^2$$

$H(p, q)$

For a given $E(p,q)$

then can be

$$H(p,q) = E_{constant}$$

[Diagram: axes with vertical axis labeled $p$ and horizontal axis labeled $q$; an ellipse (circle-like closed curve) drawn around the origin, labeled $E_0$]

There are values of $p$ and $q$ which satisfy this condition , Example

$$\frac{P^2}{2m} = \frac{1}{2\overset{\rightharpoonup}{m\omega^2}}(E - \frac{1}{2}\overset{K}{(m\omega^2)} q^2)$$

$$P = \sqrt{2m \left(E - \frac{1}{2}\overset{K}{(m\omega^2)} q^2\right)}$$

Take $m = 1$    $K = 1$

--- 
### [n13 · page-04]

[Page number "4" circled, top right]

$$A = A(q_1, p_1, \ldots, q_{3\text{N}}, p_{3\text{N}}, t) \quad q_i, p_i \text{ are functions of } t$$

$$dA = \frac{\partial A}{\partial q_1}\,dq_1 + \frac{\partial A}{\partial p_1}\,dp_1 + \cdots + \frac{\partial A}{\partial p_{3\text{N}}}\,dp_{3\text{N}} \cdots + \frac{\partial A}{\partial t}\,dt$$

How does A change with time?

$$\frac{dA}{dt} = \frac{\partial A}{\partial q_1}\,\dot{q}_1 + \frac{\partial A}{\partial p_1}\,\dot{p}_1 + \cdots + \frac{\partial A}{\partial t}\,\frac{dt}{dt}$$

$$\frac{dA}{dt} = \frac{\partial A}{\partial t} + \sum_{i=1}^{3N}\left(\frac{\partial A}{\partial q_i}\frac{\partial H}{\partial p_i} - \frac{\partial A}{\partial p_i}\frac{\partial H}{\partial q_i}\right)$$

$$= \frac{\partial A}{\partial t} + [A, H] \qquad \text{Sum includes}$$

When $A = H$ — underlined — "Phase-space cell"

$$[H, H] = 0 \qquad H$$

$$d^3q_i\, d^3p_i \cdots d^3q_{3\text{N}}\, d^3p_{3\text{N}}$$

$$d^3q_i \equiv dx_i\,dy_i\,dz_i \quad \text{[small sketch of a cube]}$$

$$d^3p_i = dp_{x_i}\, dp_{y_i}\, dp_{z_i}$$

$$d^3q\, d^3p \equiv d\omega$$

Relate $d\omega$ to a volume in phase-space with characteristic

$$E \leq H(p,q) \leq E + \Delta E \quad (\text{\Delta E underlined})$$

$$\Delta \omega = \int_{E \leq H(p,q) \leq E + \Delta E} d\omega$$

--- 
### [n13 · page-05]

[Page number circled at top right: 5, in blue]

$d\sigma \quad \text{area}$

$$\sigma(E) = \int_{E=H(p,q)} d\sigma$$

$$\Omega(E,V,N) \equiv \frac{\sigma(E,V,N)}{\sigma_0}$$

$$\sigma(E,V,N) = \int_{E=H(p,q)} d\sigma$$

A volume is a definite number

A surface also is a definite number, although it may contain a non-denumberable set of points

No need to fix $\sigma_0$ because what we want is the relative value of entropies

$$\frac{\Omega_1}{\Omega_2} = \frac{\sigma_1/\sigma_0}{\sigma_2/\sigma_0} = \frac{\sigma_1}{\sigma_2}$$

--- 
### [n13 · page-06]

(6)

But the calculation of a surface, subject
to the characteristics of constant energy
is very difficult. A better option is
the volume (Cavalier's principle)

$$\omega(E,V,N) = \int_{H(q,p) \leq E} d^{3N}p \, d^{3N}q$$

The condition is now that all energies
smaller than $E$ contribute to the volume

$$\Delta\omega = \omega(E+\Delta E) - \omega(E) = \left.\frac{\partial\omega}{\partial E}\right)_{V,N} \Delta E$$

The volume between two surfaces
with area $\sigma(E)$ and when the distance
between these two surfaces is $\Delta E$

$$\frac{\Delta\omega}{\Delta E} = \sigma(E) \quad \Rightarrow \quad \Delta\omega = \sigma(E)\,\Delta E$$

$$\sigma(E) = \frac{\partial\omega}{\partial E}$$

Example: Sphere Volume $\omega$

⇒ $\omega(R) = \dfrac{4\pi}{3}R^3$

$$\sigma(R) = \frac{\partial\omega(R)}{\partial R} = 4\pi R^2$$

$$\Omega(E,V,N) = \frac{\sigma(E,V,N)}{\sigma_0} = \frac{1}{\sigma_0}\,\frac{\partial\omega}{\partial E}$$

--- 
### [n13 · page-07]

# Page 7

(7) [circled page number, top right]

<u>Statistical definition of entropy</u>

In thermodynamic equilibrium the most probable macroscopic state is the one which corresponds to the largest number of microstates

<u>Postulate</u>: All microstates with the same total energy have the same probability

Example

[Diagram: axes with horizontal axis labeled $\varepsilon_1^0$ pointing to $\varepsilon_1$, vertical axis labeled $\varepsilon_2^0$ pointing down to $\varepsilon_2$, origin marked "o"]

$0 < \varepsilon_1$

Total energy
$$E = \varepsilon_1^0 + \varepsilon_2^0$$

$$5 \; E = 0 + 5 \quad 0.1 + 4.9$$
$$= 1 + 4 \quad 0.2 + 4.8$$
$$= 2 + 3$$
$$= 3 + 2$$
$$= 4 + 1$$
$$= 5 + 0$$

$$E = E_1 + E_2 = \text{ct} \qquad dE_1 = -dE_2$$

$$V = V_1 + V_2 = \text{ct} \qquad dV_1 = -dV_2$$

$$N = N_1 + N_2 = \text{ct} \qquad dN_1 = -dN_2$$

[Table/diagram: a box divided into two columns, left column labeled $E_1$, $V_1$, $N_1$; right column labeled $E_2$, $V_2$, $N_2$; caption below: "closed system"]

$$\Omega(E, V, N) = \Omega_1(E_1, V_1, N_1)\,\Omega_2(E_2, V_2, N_2)$$

The equilibrium is attained when the largest number of microstates has been attained ~~au~~ $\Omega = \Omega_{max} \quad d\Omega_{max} = 0$ [word crossed out]

--- 
### [n13 · page-08]

[Page number circled in top right corner: 8]

$$d\Omega = \Omega_1\, d\Omega_2 + \Omega_2\, d\Omega_1$$

$$\frac{d\Omega}{\Omega} = \frac{d\Omega_1}{\Omega_1} + \frac{d\Omega_2}{\Omega_2}$$

$$d \ln \Omega = d \ln \Omega_1 + d \ln \Omega_2$$

$d \ln \Omega = 0$ — this means that $\ln \Omega = \ln \Omega_{max}$
For a closed system

$$S(E, V, N) = S_1(E_1, V_1, N_1) + S_2(E_2, V_2, N_2)$$

$$dS = dS_1 + dS_2$$

$$dS = 0 \;\Rightarrow\; S_{max}$$

$S$ and $\ln \Omega$ must be proportional

[Boxed, underlined:]
$$S = k \ln \Omega$$

$k = $ Boltzmann constant, const. of proportionality

Fundamental eqn. for statistical mechanics
As we saw in Thermodynamics this
variable (state function) is fundamental

$$\left.\frac{\partial S}{\partial E}\right)_{V,N} = \frac{1}{T} \qquad \left.\frac{\partial S}{\partial V}\right)_{E,N} = \frac{P}{T} \qquad \left.\frac{\partial S}{\partial N}\right)_{E,V} = -\frac{\mu}{T}$$

--- 
### [n13 · page-09]

$d^3q = dx\,dy\,dz$   [small cube diagram]

$d^3p = dp_x\,dp_y\,dp_z$   [small cube diagram]

Heisenberg's uncertainty principle

$\Delta x$   $\Delta p_x$
(underlined)   (underlined)

uncertainty of position of the particle   uncertainty of the momentum of a particle

$$\Delta x\,\Delta p \geq h$$

Planck's constant
very, very small

$\Delta^3 q = \Delta x\,\Delta y\,\Delta z$   $\Delta^3 p = \Delta p_x\,\Delta p_y\,\Delta p_z$

$$\Delta^3 q\,\Delta^3 p \geq h^3$$

In general   $\Delta^3 q\,\Delta^3 p \geq h^{3N}$

The quantum mechanical phase-space consists of cells of magnitude $\boxed{h^{3N}}$

The cells have a finite volume and the total volume can be decomposed in a finite number of cells.

Hence, we can have a finite number of microstates (each in one cell).

[Page number "9" circled in top right corner]

--- 
### [n13 · page-10]

[Page number "10" circled at top right]

When all cells have, for example, zero energy,
there is only 1 micro state formed.
The entropy depends on the number of micro states

$$\Omega = 1 \qquad \ln \Omega = 0 \qquad S = 0$$

When can we have [crossed out: "no energies"] energy equal to zero ? at $T=0$

So, we have an interpretation for $S_0$ [double underlined]
When $T=0$ the system can [crossed out word] have only $\underline{1}$ [crossed out] micro state . Hence at $T=0$  $S=0$
"Third law of thermodynamics"

---

Statistical calculation of the entropy

---

of an ideal gas

$$H(\varphi_i, P_0) = \sum_{i=1}^{N} \frac{p_i^2}{2m} = \sum_{\nu=1}^{3N} \frac{p_\nu^2}{2m}$$

$P_i = (P_{x_i}, P_{y_i}, P_{z_i})$   Y runs over $i$ and $x,y,z$

[In red, right margin:] $d^3q = dx\,dy\,dz = dv$
[Red curved arrow/bracket pointing to the "x, y, z" text and to the red "H(...)" below]

$$\omega(E,V,N) = \int_{H(q_\nu, p_\nu) \leq E} d^{3N}q\, d^{3N}p = \int d^{3N}q \int d^{3N}p$$
[In red below last integral:] $H(q_\nu, p_\nu) \leq E$

Since the Hamiltonian does not depend on the position

$$\omega(E,V,N) = V^N \int_{H(p) \leq E} d^3 p$$

--- 
### [n13 · page-11]

$$\sum_{\nu=1}^{3N} p_\nu^2 \leq \left(\sqrt{2mE}\right)^2$$

(margin, top right, circled page number) (11)

(margin annotations, right side, blue):
$\frac{\sum p_\nu^2}{2m} \leq 2m$? [partially ilegible]
$p_\nu^2 \leq \frac{2m E}{3N}$ (over $\frac{2m}{3N}$?)
$\sum p_\nu^2 = \frac{\sum\limits_{\nu=1}^{3N}}{3N \cdot 2m} E$? [partially ilegible]
$\sum_\nu p_\nu^2 = \frac{2m}{3N} N E$ ("2m" crossed out/rewritten)

(over "ob" — written above the condition line)

This condition is satisfied
by all points in momentum space
which are located at the
interior of a sphere of
radius $R = \sqrt{2mE}$

If we define ~~$x_i$~~ $= R\, y_i$

$P_{x_i}, P_{y_i}, P_{r_i} \longrightarrow P_{r_i}, P_{\theta_i}, P_{\varphi_i} \longrightarrow P_{r_i}$ only one radial coordinate

Gerver

[crossed out text] $P_{r_i} = R\, y_i$ ... $P_{r_i} = R\, y_i$

$$V_N(R) = R^N \int_{\sum_i y_i^2 < 1} dP_{r_1} \cdots dP_{r_N} = R^N C_N$$

$$C_N = \int_{\sum\limits_i y_i^2 < 1} dy_1 \cdots dy_N$$

Using the tricke that $\int_{-a}^{+\infty} e^{-x^2} dx = \sqrt{\pi}$

$$\int_{-\infty}^{+\infty} dx_1 \cdots \int_{-\infty}^{+\infty} dx_N \; e^{-(x_1^2 + \cdots x_N^2)} = \pi^{N/2}$$

$$dx_1 \cdots dx_N = d\left(V_N(R)\big|_{\text{shell}}\right) = \frac{\partial V_N(R)}{\partial R}\, dR$$

$$\frac{d\left(R^N C_N\right)}{dR}\, dR$$

$$= N R^{N-1} C_N \; dR$$
