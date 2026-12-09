# Transcripción VLM — Midterm resuelto (Daniela López) (Lote Final)
**Origen:** PDF · 5 páginas · MD5: 4dc91acb6f79693b0e2274f6fb1150d0 · Archivo: `SP Midterm Daniela López .pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX · (nombre de archivo normalizado NFC; contenido byte-idéntico al recibido)

--- 
### [midterm · page-01]

# Transcription

**[Logo: YACHAY TECH]**

# UNIVERSIDAD DE INVESTIGACIÓN DE TECNOLOGÍA EXPERIMENTAL "YACHAY TECH"
Período Académico sem2 - 2025

---

## MIDTERM

| | | | |
|---|---|---|---|
| **ASIGNATURA** | FISICA ESTADISTICA | **DOCENTE** | : EDUARDO V LUDENA |
| **PROGRAMA** | FISICA | **PARALELOS** | : ECFN 1008 |
| **APELLIDO Y NOMBRE DEL ESTUDIANTE** | : López Daniela | | |

**No. ESTUDIANTES** : 10

**FECHA RECEPCIÓN**: 7-10-2025

---

## INSTRUCTIONS TO START

1. Fill in the information with clear letters and pen.
2. Remember not to commit acts of academic dishonesty, since they will be sanctioned according to what is stipulated in the LOES.
3. Carry out a final review of the exam and sign it before submitting it to the evaluating teacher.
4. You have 90 minutes to solve the present evaluation, counted from the start order given by the teacher
5. Score: 20 points total value of the exam.

---

## QUESTIONNAIRE

**Student signature:** [handwritten signature: "Daniela ..."]

---

1.- (5 points) Consider two identical blocks 1 and 2 which are initially at temperatures T₁= 400K and T₂ = 298K, respectively.

a) Calculate the final temperature T_f attained when they are brought together and reach equilibrium and show that this process of thermal equilibration is spontaneous by calculating the change of entropy for this process showing that ΔS > 0, with ΔE=0.
b) Calculate the final temperature T_f when they are brought together in a reversible fashion where ΔS=0 with ΔE=0.
c) What is the work done in the reversible process?

---

## a) Energy Conservation → ΔE = 0

$$U_T = \not{T_1} + \not{c T_2}$$

$$\not{c\,T_1} + \not{c\,T_2} = \not{c\,T_f} + \not{c\,T_f}$$

$$T_1 + T_2 = 2\,T_f$$

$$T_f = \frac{T_1 + T_2}{2} = \frac{400 + 298}{2}$$

[boxed: $T_f = 349\,K$]

$$\Delta S = \; C \ln\frac{T_f}{T_1} + C \ln\frac{T_f}{T_2} \;=\; C \ln\left(\frac{T_f^2}{T_1 T_2}\right) \;=\; C \ln\left(\frac{0.02}{400 \times 298}\right)$$

$$\Delta S = C \times (0.02) > 0$$

[boxed: $\Delta S > 0$] → Spontaneous

[boxed: $\Delta E = 0$]

---

## b) ΔS = 0 , ΔE = 0

Reversible (carnot)

$$\frac{dT_C}{T_C} = -\frac{dT_H}{T_H} \quad \text{Integrating}$$

$$\ln\frac{T_f}{T_2} = -\ln\frac{T_f}{T_1} \;\Rightarrow\; e^{\ln\left(\frac{T_f^2}{T_2 T_1}\right)} = e^0$$

$$T_f^2 = T_2\,T_1$$

$$T_f = \sqrt{400 \times 298}$$

[boxed: $T_f = 345.3\,K$]

$$\Delta S = C \ln\left(\frac{T_f^2}{T_1\,T_2}\right) = 0$$

$$\ln\left(\frac{\not{400 \times 298}}{400 \times 298}\right) \;\Rightarrow\; \ln(1) = 0$$

[boxed: $\Delta S = 0$]
[boxed: $\Delta E = 0$]

---

## c)

$$W = -\Delta U$$

$$W = C\,(T_1 + T_2 - 2\,T_f)\;, \quad T_f = \sqrt{T_1 T_2}$$

$$W = C\,(400 + 298 - 2\sqrt{400 \times 298})$$

[boxed: $W = 7.48\; C_o\; J$]

---

**1** [page number]

--- 
### [midterm · page-02]

# UNIVERSIDAD DE INVESTIGACIÓN DE TECNOLOGÍA EXPERIMENTAL "YACHAY TECH"
## Periodo Académico sem2 - 2025

[Yachay Tech logo]

---

2.- (5 points) Consider the following chemical reaction

$$\text{N2 (g) + 3 H2 (g) = 2 NH3 (g)}$$

At 298K and 1 atm the standard Gibbs free energy of formation is $\Delta G^\circ_r$ [NH3 (g)] = - 16.45 kJ/mol and the standard enthalpy of formation is $\Delta H^\circ_r$ [NH3 (g)] = - 46.11. kJ/mol.

a) Using the Gibbs Helmholtz equation

$$\left(\frac{\partial (\Delta G/T)}{\partial T}\right)_p = -\frac{\Delta H}{T^2}$$

Calculate the $\Delta G_r$ [NH3 (g)] for the <u>chemical reaction</u> given above at 700K and 1 atm. (Hint, integtate the Gibbs-Helmholtz equation)

---

[Handwritten solution:]

$$\Delta G^\circ_r (298) = 2 \times (-16.45) = -32.90 \text{ kJ}$$

$$\Delta H^\circ_r (298) = 2 \times (-49.11) = -92.22 \text{ kJ}$$

[Note: in the handwritten line above, the number appears as "298" written as "2q8"]

a) $\left(\frac{\partial (\Delta G^\circ/T)}{\partial T}\right)_p = -\frac{\Delta H^\circ}{T^2}$

$$\int_{T_1}^{T_2} d\left(\frac{\Delta G^\circ}{T}\right) = -\Delta H^\circ \int_{T_1}^{T_2} \frac{1}{T^2} \, dT$$

$$\frac{\Delta G^\circ (T_2)}{T_2} - \frac{\Delta G^\circ (T_1)}{T_1} = \Delta H^\circ \left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

$$\frac{\Delta G^\circ (700)}{700} - \frac{-32.9}{298} = (-92.22)\left(\frac{1}{700} - \frac{1}{298}\right)$$

$$\Delta G^\circ (700) = \left((-92.22)\left(\frac{1}{700} - \frac{1}{298}\right) - \frac{32.9}{298}\right) 700$$

[boxed equation]: $\Delta G^\circ (700) = 47.12 \text{ kJ}$

---

2

--- 
### [midterm · page-03]

# UNIVERSIDAD DE INVESTIGACIÓN DE TECNOLOGÍA EXPERIMENTAL
## "YACHAY TECH"
Periodo Académico sem2 - 2025

[Yachay Tech logo]

---

**3.- (5 points)** The number of states contained in a volume with energy less than or equal to a given energy E is given by w(E,V,N) which is defined by

$$\omega(E,V,N) = \int_{H(q_\nu, P_\nu) \leq E} d^{3N}q \; d^{3N}p$$

For an ideal gas, (a gas formed by non-interacting particles which only have kinetic energy)

$$\omega(E,V,N) = \frac{\pi^{3N/2} \; R^{3N} \; V^N}{\frac{3N}{2} \; \Gamma\left(\frac{3N}{2}\right)}$$

Where $R = (2mE)^{1/2}$. The number of microstates having an energy between E and E +$\Delta$E can be related to the volume of the shell

$$\Delta \omega = \omega(E+\Delta E) - \omega(E)$$

In the limit when $\Delta E \Rightarrow 0$, the volume of this shell becomes a surface defined by $\sigma(E)$

$$\lim_{\Delta E \to 0} \frac{\Delta \omega}{\Delta E} = \sigma(E) = \frac{d\omega}{dE}$$

This surface is proportional to the number of states with a given energy defined by

$$\Omega = \frac{\sigma}{\sigma_o}$$

a) Justify the choice of $\Omega$ to define the entropy of a system as

$$S = k \ln \Omega$$

b) From the definition of w(E,V,N) given above for an ideal gas, obtain the expression for the entropy of an ideal gas. Use the approximation

$$\ln \Gamma(n) = n \ln n - n$$

---

[circled: a)]

$$\omega(E,V,N) \qquad\quad \text{Energy} \leq E$$

$$\Omega(E,V,N):$$

$$\Omega(E) = \frac{\partial \omega}{\partial E}$$
[underlined: Lo fixed Energy]  $\qquad$ # Microstates with energy $[E, E+dE]$

Entropy measures the # of accessible microstates of a system

If the system is in $\Omega$ different microstates

the relation of entropy and $\Omega$:

$S \rightarrow$ increase with $\Omega$

Should be additive for independent systems

Function that allows this is the logaritm

$$\ln(\Omega_A \Omega_B) = \ln \Omega_A + \ln \Omega_B$$

$$\Rightarrow \; S = k \ln \Omega$$   [page mark: 3]

[underlined: Lo] Boltzman Constant  (converts entropy into thermodynamic units)

--- 
### [midterm · page-04]

[Header: logo YACHAY TECH] UNIVERSIDAD DE INVESTIGACIÓN DE TECNOLOGÍA EXPERIMENTAL "YACHAY TECH" — Periodo Académico sem2 - 2025

[circled: b)] Ideal Gas

$$\omega(E, V, N) = \frac{\pi^{3N/2}\, V^N (2mE)^{3N/2}}{\frac{3N}{2}\ \Gamma\left(\frac{3N}{2}\right)} \ , \qquad R = (2mE)^{1/2}$$

$$\Omega(E) = \frac{\partial \omega}{\partial E}$$

$$\frac{\partial}{\partial E}\left[E^{3N/2}\right] = \frac{3N}{2}\ E^{3N/2 - 1}$$

then:

$$\Omega(E) = \frac{\pi^{3N/2}}{\cancel{\frac{3N}{2}}\ \Gamma\left(\frac{3N}{2}\right)}\ (2m)^{3N/2}\, V^N \cdot \cancel{\frac{3N}{2}}\ E^{3N/2-1}$$

$$\Omega(E) = \frac{\pi^{3N/2}}{\Gamma\left(\frac{3N}{2}\right)}\ (2m)^{3N/2}\, V^N\, E^{3N/2-1}$$

$S = \ln \Omega(E)$

$$S = \kappa\left[\ \frac{3N}{2}\ln \pi - \ln \Gamma\left(\frac{3N}{2}\right) + \frac{3N}{2}\ln(2m) + N\ln V + \left(\frac{3N}{2} - 1\right)\ln E\right]$$

using the aproximation $\ln \Gamma(n) \approx n \ln n - n$

Now for $n = \frac{3N}{2}$

$$\ln \Gamma\left(\frac{3N}{2}\right) \approx \frac{3N}{2}\ln \frac{3N}{2} - \frac{3N}{2}$$

⇒

$$S = \kappa\left[\ \cancel{\frac{3N}{2}}\ln \pi - \cancel{\frac{3N}{2}}\ln \frac{3N}{2} + \cancel{\frac{3N}{2}} + \cancel{\frac{3N}{2}}\ln(2m) + N\ln V + \cancel{\frac{3N}{2}}\ln E - \ln E\right]$$

$$N\ln V + \frac{3N}{2}\left[\ \underbrace{\ln \pi} + 1 + \underbrace{\ln(2m)} + \underbrace{\ln E} - \ln \frac{3N}{2}\right] - \ln E$$

[arrow/brace pointing to the underlined terms:] $\ln(2\pi m E) - \ln\left(\frac{3N}{2}\right)$

$$\frac{3N}{2}\left[\ln\left(\frac{4\pi m E}{3N}\right) + 1\right] + N\ln V - \ln E$$

$$S \approx \kappa\left[\ \frac{3N}{2}\ln\left(\frac{4\pi m E}{3N}\right) + \frac{3N}{2} + N\ln V - \cancel{\ln E}\right]$$

if $N \gg 1$  $\ln(E)$ is despreciable , $E = \frac{3}{2}N\kappa T$

[boxed, pink background:]

$$S(E, V, N) = N\kappa \ln\left[\frac{V}{N}\left(\frac{4\pi m E}{3N}\right)^{3/2}\right] + \frac{5}{2}N\kappa$$

--- 
### [midterm · page-05]

# UNIVERSIDAD DE INVESTIGACIÓN DE TECNOLOGÍA EXPERIMENTAL
## "YACHAY TECH"
### Periodo Académico sem2 - 2025

[Yachay Tech logo]

---

4.- (5 points) Cosider a system having 3 distinguishable particles and 2 energy levels $\epsilon_1$ and $\epsilon_2$

a) Indicate how many microstates can be generated.
b) Make a Table for the distribution of these particles in the energy states and indicate the macrostates formed and how many microstates correspond to each macrostate
c) Indicate the probability of each <u>macrostate</u>.

---

a) We have 3 particles ( A, B, C )

2 Energy levels

$$\Rightarrow \ 2^3 = \text{[boxed: 8 microstates]}$$

b) Posible Macrostal s

$$(3 \ , \ 0)$$
$$(2 \ , \ 1)$$
$$(1 \ , \ 2)$$
$$(0 \ , \ 3)$$
$$\overline{E_1 \quad E_2}$$

| | |
|---|---|
| • $(3,0)$ with $E_1$, $E_2$ | • $(2,1)$ with $E_1$, $E_2$ |
| A, B, C en E1 | A, B en E1 , C en E2 |
| | A, C en E1 , B en E2 |
| | B, C en E1 , A en E2 |
| 1 microstate | 3 Microstates |
| • $(1,2)$ with $E_1$, $E_2$ | • $(0,3)$ |
| A → E1 , B, C → E2 | A, B, C → E2 |
| B → E1 , A, C → E2 | |
| C → E1 , A, B → E2 | |
| 3 Microstates | 1 Microstate |

---

| Macrostate $(n_1, n_2)$ | # microstates $\Omega$ | Microstates $E_1$ | $E_2$ |
|---|---|---|---|
| (3,0) | 1 | {A, B, C} | { } |
| (2,1) | 3 | {A, B} {A, C} {B, C} | {C} {B} {A} |
| (1,2) | 3 | { A } { B } { C } | {B, C} {A, C} {A, B} |
| (0,3) | 1 | { } | {A, B, C} |

[total below table: 8 underlined]

---

c) Total microstates = 8

Probability of each microstate: [boxed: $\dfrac{1}{8}$]

---

5

[page number]
