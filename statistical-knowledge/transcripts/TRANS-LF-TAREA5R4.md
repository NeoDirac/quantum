# Transcripción VLM — Tarea 5 resuelta — extracto (4) (Lote Final)
**Origen:** PDF · 23 páginas · MD5: 85776baa246ce24572e600d0eb7198d2 · Archivo: `Páginas desdeTarea5_Resuelta (4).pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [tarea5-r4 · page-01]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# Problema 2. Ground-State Energy of the Fermi Gas

> [boxed text] *Usando el resultado del Problema 1, mostrar que $U_0 = (3/5)\,N\,E_F$.*

## | SOLUTION — write this on your homework (English)

The ground-state energy is the sum of the kinetic energies of all filled states. Using the same counting as in Problem 1 (factor 2 for spin, one state per cell $(2\pi\hbar)^3$/V), each particle at momentum p carries p²/2m, and Tool 1 turns the volume integral into a radial one:

$$U_0 = 2\,\frac{V}{(2\pi\hbar)^3}\int_{p\,\leq\,p_F} \frac{p^2}{2m}\,d^3p = \frac{V}{\pi^2\hbar^3}\int_0^{p_F} \frac{p^4}{2m}\,dp$$

The p⁴ integral gives p⁵/5, so

$$U_0 = \frac{V p_F^5}{10\pi^2 m\hbar^3} \qquad \Rightarrow \qquad \frac{U_0}{N} = \frac{3}{5}\,\frac{p_F^2}{2m} = \frac{3}{5}\,E_F$$

and therefore

$$U_0 = \frac{3}{5}\,N E_F$$

## | EXPLICACIÓN — el por qué, paso a paso (español)

La pregunta es “¿cuánta energía total tiene la escalera llena?”. Cada asiento p lleva energía cinética p²/2m; entonces la energía total es sumar p²/2m sobre todos los asientos ocupados. Fíjate que la única diferencia con el Problema 1 es el peso: antes contabas asientos (integral de d³p, cada asiento valía 1) y ahora ponderas cada asiento por su energía (integral de p²d³p, cada asiento vale p²/2m). Misma bola, misma Herramienta 1 para pasar a radiales: queda ∫p⁴dp/(2m), que da p_F⁵/(5·2m).

**El paso algebraico que suelen saltar (aquí, entero).** $U_0$ = V·p_F⁵/(10π²mℏ³) (llévalo con lápiz: 2·4π/(2π)³ = 1/π² y el 1/2m se quedó adentro). Divide entre N = V·p_F³/(3π²ℏ³) del Problema 1: los V y los π²ℏ³ se cancelan (e_q[?]_{p_F}) y queda $U_0$/N = (3/10)·(p_F²/m) = (3/5)·(p_F²/2m) = (3/5)E_F. La cancelación vale la pena: comprueba que el 3 de arriba es el del 3π² del conteo y el 5 de abajo el del p_F⁵/5 de la integral.

¿Por qué 3/5 y no 1/2 (la mitad de la escalera, que suena justo)? Porque los asientos no valen todos igual: en la bola, el número de asientos entre p y p+dp crece como p²dp — hay MÁS asientos cerca de la superficie que cerca del centro. El promedio de p² sobre la bola

13

--- 
### [tarea5-r4 · page-02]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

queda sesgado hacia arriba: $\langle p^2 \rangle = (3/5)p_F^2$. Es la misma geometría que aparece al promediar $r^2$ sobre una esfera sólida (por eso una esfera de masa uniforme tiene momento de inercia $(2/5)mr^2$: pura geometría, misma canción). Con $E_F = 6.77$ eV del Problema 3, la energía media por electrón es $(3/5)\cdot 6.77 = 4.06$ eV (verificado).

> **¿Entendiste? — autoprueba antes de seguir**
>
> **1.** ¿Qué cambia EXACTAMENTE entre el conteo del Problema 1 y el del Problema 2?
>
> → ***Respuesta:*** Solo el peso del integrando: $d^3p$ (contar asientos) se vuelve $(p^2/2m)d^3p$ (sumar la energía de cada asiento). La región de integración y la densidad de asientos son las mismas.
>
> **2.** ¿Por qué la energía media es $(3/5)E_F$ y no $E_F/2$?
>
> → ***Respuesta:*** Porque la densidad de asientos crece con $p^2$: cerca de la superficie hay más asientos que cerca del centro, así que el promedio de $p^2$ queda por encima de $p_F^2/2$. $\langle p^2 \rangle = (3/5)p_F^2$.
>
> **3.** El condensado del Problema 8 tiene TODA su gente en $\varepsilon = 0$. ¿Cuál sería su $U_0/N$?
>
> → ***Respuesta:*** Cero: todas las partículas en el asiento de energía nula → energía total nula. El contraste con $(3/5)E_F$ muestra lo DRAMÁTICO que es tener o no tener a Pauli encima.

# Problema 3. Degeneracy Temperature

> *Para electrones en un metal con densidad $n = 8\times 10^{28}\ m^{-3}$, estimar la temperatura de Fermi.*

## | SOLUTION — write this on your homework (English)

The Fermi temperature is just the Fermi energy expressed in temperature units (professor's notes 26, p. 15):

$$T_F \equiv \frac{E_F}{k_{\rm B}} = \frac{\hbar^2}{2mk_{\rm B}}\left(3\pi^2 n\right)^{2/3}$$

Substituting $n = 8\times 10^{28}\ m^{-3}$ and the electron mass $m = 9.109\times 10^{-31}$ kg (numerically verified with CODATA constants):

$$E_F = (6.10 \times 10^{-39})(1.78 \times 10^{20})\ {\rm J} = 1.08 \times 10^{-19}\ {\rm J}$$

$$E_F = 1.085 \times 10^{-19}\ {\rm J} \approx 6.77\ {\rm eV} \qquad \Rightarrow \qquad T_F \approx 7.9 \times 10^{4}\ {\rm K}$$

So the Fermi temperature is of the order of $10^5$ K — about 80 000 K.

14

--- 
### [tarea5-r4 · page-03]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# EXPLICACIÓN — el por qué, paso a paso (español)

Aquí casi no hay física nueva: es un cambio de unidades con dramatismo. E_F es una energía (en julios o eV); T_F responde “¿a cuántos grados equivale esa energía?”, usando el tornillo de conversión $E = k_B T$ con $k_B$ la constante de Boltzmann ($1.38\times10^{-23}$ J/K). El profesor lo define exactamente así en el apunte 26, pág. 15. Lo que el problema entrena es el músculo de “estimar órdenes de magnitud con potencias de diez”, que en el examen vale oro.

**La cadena de potencias de diez, escrita como se hace en la hoja de examen.** Empieza separando las constantes de los datos: ħ²/2m = $(1.055\times10^{-34})^2/(2\cdot9.11\times10^{-31}) = 6.10\times10^{-39}$ J·m² (elevar al cuadrado duplica el exponente: $10^{-34} \rightarrow 10^{-68}$, y dividir por $10^{-31}$ lo sube a $10^{-37}$; ahí está el salto que casi todos tienen mal). Luego $(3\pi^2 n)^{2/3}$: $3\pi^2 \approx 30$, así que $3\pi^2 n \approx 2.4\times10^{30}$ m⁻², y elevado a la 2/3 da $1.78\times10^{20}$ m⁻⁴ᐟ³. Multiplica las dos piezas (eq_p3x): $6.10\times10^{-39} \times 1.78\times10^{20} = 1.08\times10^{-19}$ J. En eV (divide entre $1.602\times10^{-19}$): 6.77 eV — el valor típico que citan los libros para los electrones de un metal simple a esa densidad. Finalmente $T_F = E_F/k_B = 1.08\times10^{-19}/1.38\times10^{-23} = 7.9\times10^4$ K. Cada eslabón es solo “multiplico/resto exponentes”.

El punto pedagógico es el más importante de los tres primeros problemas: 80 000 K es una temperatura absurda. La superficie del Sol está a 5 800 K; el filamento de una bomba vieja, a ~3 000 K. A temperatura ambiente (300 K) la razón $T/T_F$ es $300/79\,000 \approx 4\times10^{-3}$: para los electrones del metal estamos a temperatura “cero”. Incluso al rojo vivo el metal mantiene a sus electrones helados ($3\,000/79\,000 \approx 0.038$, verificado). Consecuencia: los electrones de un metal viven SIEMPRE como un gas de Fermi casi degenerado, y por eso el Problema 4 describe metales que tocas a diario, no una excentricidad de laboratorio.

---

[boxed text begins]
**¿Entendiste? — autoprueba antes de seguir**

**1.** ¿Qué significa físicamente “T_F = 80 000 K” si el metal está a 300 K?

→ **Respuesta:** Que la escala natural de energía de los electrones (E_F) equivale a una temperatura gigantesca: a 300 K la ocupación es prácticamente el escalón de T = 0. El gas es “degenerado”: su física la manda Pauli, no la temperatura.

**2.** ¿Por qué se puede decir que a 300 K los electrones del metal están “a temperatura cero”?

→ **Respuesta:** Porque el criterio es comparativo: $T/T_F \approx 4\times10^{-3} \ll 1$. Las correcciones térmicas entran como potencias de ese numerito (Problema 4), o sea de milésimas.

**3.** Si E_F = 6.77 eV, ¿cuánto vale E_F en julios?
[boxed text continues, cut off at bottom of page]

15

--- 
### [tarea5-r4 · page-04]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[box with light background]
→ **Respuesta:** Multiplica por la carga del electrón: $6.77 \times 1.602\times10^{-19} \approx 1.08\times10^{-19}$ J (la eq₃b).
[end box]

# Problema 4. Low-Temperature Heat Capacity of a Fermi Gas

[box with statement]
*Mostrar que para $T \ll T_F$: $C_V = (\pi^2/2)\cdot N\cdot k_B\,(T/T_F)$. (Sugerencia: usar la expansión de Sommerfeld.)*
[end box]

## | SOLUTION — write this on your homework (English)

The number of states below energy ε is $N(\varepsilon) = V(2m\varepsilon)^{3/2}/3\pi^2\hbar^3$ (from Problem 1), so the density of states is $g(\varepsilon) = dN/d\varepsilon = (3N/2)\cdot\varepsilon^{1/2}/E_F^{3/2}$. The Sommerfeld expansion of a Fermi integral for any smooth φ(ε) is

$$\int_0^\infty \frac{\varphi(\varepsilon)}{e^{\beta(\varepsilon-\mu)}+1}\, d\varepsilon = \int_0^\mu \varphi(\varepsilon)\, d\varepsilon + \frac{\pi^2}{6}(k_B T)^2 \varphi'(\mu) + \cdots$$

Step 1 — keep N fixed. Applying it to $N = \int g(\varepsilon)\, n(\varepsilon)\, d\varepsilon$ with $\varphi = g \propto \varepsilon^{1/2}$, and writing $t = k_B T/E_F$:

$$1 = \left(\frac{\mu}{E_F}\right)^{3/2} - \frac{\pi^2}{8}\, t^2 \left(\frac{\mu}{E_F}\right)^{-1/2}, \qquad t \equiv \frac{k_B T}{E_F}$$

Solving to order t² with the binomial tool (Tool 4):

$$\frac{\mu}{E_F} = \left(1 + \frac{\pi^2}{8} t^2\right)^{2/3} \approx 1 + \frac{\pi^2}{12} t^2 \qquad \text{(binomial, } t \ll 1\text{)}$$

$$\mu(T) = E_F\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right]$$

Step 2 — the internal energy. Applying Sommerfeld to $U = \int \varepsilon\, g(\varepsilon)\, n(\varepsilon)\, d\varepsilon$ with $\varphi = \varepsilon g \propto \varepsilon^{3/2}$ and the μ(T) found above:

$$U(T) = \frac{3}{5}\, N E_F\left[1 + \frac{5\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right]$$

Step 3 — differentiate with respect to T:

$$C_V = \left(\frac{\partial U}{\partial T}\right)_V = \frac{\pi^2}{2}\, N k_B\, \frac{T}{T_F}$$

---

16

--- 
### [tarea5-r4 · page-05]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# EXPLICACIÓN — el por qué, paso a paso (español)

Este es el problema más denso de la mitad de Fermi, así que lo tomo con calma extra. La pregunta es: si caliento un gas de Fermi, ¿cuánta energía absorbe? Pensemos con la escalera. A T = 0 está llena hasta $E_F$. Al subir T un poquito, los electrones cercanos a la frontera $E_F$ pueden saltar a asientos vacíos un poco más arriba (los de arriba de $E_F$, que están vacíos). ¿Quiénes NO pueden moverse? Los del fondo: su asiento de arriba está ocupado y Pauli lo prohíbe. Conclusión física: solo la franja delgada de ancho ~$k_{BT}$ alrededor de $E_F$ participa del calentamiento. La Figura 3 muestra exactamente eso: el escalón a T = 0 se redondea solo en una franja.

[Drawing of a plot titled "Distribucion de Fermi-Dirac: solo se 'derrama' cerca de $E_F$". A dashed vertical line marks $E_F$ at $\varepsilon/E_F = 1.0$. Y-axis: $\bar{n}(\varepsilon)$ from 0.0 to 1.0; X-axis: $\varepsilon / E_F$ from 0.0 to 3.0. Legend: $T=0$ (escalon); $k_BT=0.10\,E_F$; $k_BT=0.25\,E_F$.]

*Figura 3. Distribución de Fermi–Dirac para $k\,BT$ = 0 (escalón), 0.10 E_F y 0.25 E_F. Solo la franja alrededor de E_F se "derrama"; el resto del mar de Fermi está congelado.*

17

--- 
### [tarea5-r4 · page-06]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[drawing: hand-drawn sketch of the Fermi-Dirac step function; vertical axis labeled $n_{FD}(\varepsilon)$ with value 1 marked, horizontal axis labeled $\varepsilon$; the curve is 1 for $\varepsilon < \mu$ and drops to 0 after; the step location is labeled $\varepsilon = \mu$; origin marked 0]

*Figura 4. El ORIGINAL del profesor: su dibujo a mano del escalón $n\_FD(\varepsilon)$ a $T = 0$, recortado del apunte "26 The Ideal Fermi Gas.pdf", pág. 13 impresa (6° página del PDF). Es la misma curva negra de la Figura 3 antes de redondearla: 1 para $\varepsilon < \mu$, 0 después.*

De ahí la cuenta esperada: participan ~N·(T/T$_F$) electrones, cada uno gana ~k$_{BT}$, así que la energía extra ~ Nk$_B$²T²/E$_F$ y C$_V$ = dU/dT ~ Nk$_B$(T/T$_F$): lineal en T, con el prefactor exacto por calcular. Ese prefactor π²/2 sale de la herramienta que pide el enunciado.

**¿Qué es la expansión de Sommerfeld, realmente?** Es una receta matemática para integrales con el escalón redondeado de Fermi (eq$_{p4b}$): "la integral ≈ la integral con frontera dura (hasta μ) + una corrección de curvatura ∝ (k$_{BT}$)²·φ′(μ)/6". El primer término es el mundo a T = 0; el segundo es el "borrón" de la frontera de ancho k$_{BT}$. ¿De dónde sale el π²/6? De integrar x²eˣ/(eˣ⁺¹)² sobre la franja — otra integral de la familia de la Herramienta 5, que da π²/6. No hay que memorizarlo: la receta lo trae incorporado.

**Cómo se usa la receta, en las dos aplicaciones del problema.** Aplicación 1 — sobre N (para hallar μ(T)): con φ = g ∝ ε¹ᐟ², la parte dura da (2/3)g(μ)·μ… y escrita en unidades de E$_F$ queda la eq$_{p4c}$: 1 = (μ/E$_F$)³ᐟ² − (π²/8)t²(μ/E$_F$)⁻¹ᐟ². Aquí entra la Herramienta 4 (binomio): (μ/E$_F$) = (1 + (π²/8)t²)²ᐟ³ ≈ 1 + (π²/12)t² (eq$_{p4g}$): μ baja cuadráticamente al calentar — tiene sentido, porque ahora hay electrones arriba de E$_F$ y para conservar N hay que vaciar un poquito la cúspide. Aplicación 2 — sobre U: con φ = εg ∝ ε³ᐟ², la misma receta + el μ(T) recién hallado produce la eq$_{p4e}$: U = (3/5)NE$_F$[1 + (5π²/12)(T/T$_F$)²]. Fíjate el hermoso eco: (3/5)NE$_F$ es el U₀ del Problema 2, y el corchete es la corrección térmica. Step 3 es derivar: C$_V$ = dU/dT = (3/5)NE$_F$·(5π²/12)·2T/T$_F$² = (π²/2)Nk$_B$·T/T$_F$ — los 3, 5 y 12 se cancelan solos y dejan la fórmula pedida. Puedes repetir la cadena completa con lápiz en diez minutos.

**Verificación numérica.** Evaluando la integral exacta de Fermi (con μ ajustada para N constante): C$_V$/(Nk$_B$) = 0.0986 en T/T$_F$ = 0.02 y 0.2449 en T/T$_F$ = 0.05, frente a 0.0987 y 0.2467 de Sommerfeld: acuerdo mejor que 1% (script scripts/verify$_{hw5}$.py). La Figura 5 compara ambos en un rango amplio.

18

--- 
### [tarea5-r4 · page-07]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[Gráfica: "Calor especifico del gas de Fermi: lineal para $T \ll T_F$"; eje y: $C_V/(Nk_B)$ de 0.0 a 1.6; eje x: $T/T_F$ de 0.0 a 1.0; leyenda: "Sommerfeld: $\frac{\pi^2}{2}\frac{T}{T_F}$" (línea discontinua marrón), "resultado exacto (numerico)" (línea continua azul); la curva exacta crece hasta ~0.28 en $T/T_F \approx 0.1$ y luego cae a 0; la línea de Sommerfeld sale del origen y excede la gráfica]

*Figura 5. C_V/(Nk_B) exacto (continua) vs Sommerfeld (discontinua): indistinguibles para $T/T_F \lesssim$ 0.1.*

**Por qué importa (el punchline histórico).** A temperatura ambiente T/T_F ~ 4×10⁻³, así que C_V electrónico ≈ (π²/2)(4×10⁻³) ≈ 0.02·Nk_B, apenas ~1% del valor clásico (3/2)Nk_B. Esto resolvió un escándalo de 1900: si los electrones de un metal fueran partículas clásicas, el calor específico de los metales debería ser ~50% mayor de lo medido (los electrones aportarían 3/2 Nk_B extra). Pauli+Fermi lo explican: solo la esquisinita T/T_F del mar se entibia. Es el argumento del apunte 27 del profesor (calor específico de metales), y el motivo por el que el modelo de electrones libres funciona TAN bien a temperatura ambiente.

---

**¿Entendiste? — autoprueba antes de seguir**

**1.** ¿Por qué solo los electrones cerca de E_F absorben calor, y no los del fondo del mar?

→ **Respuesta:** Porque para ganar energía un electrón necesita un asiento DESOCUPADO arriba; cerca del fondo, todos los asientos superiores están ocupados (Pauli). Solo la franja ~k_BT bajo E_F tiene asientos libres al alcance.

**2.** ¿De dónde sale físicamente el signo −(π²/12)(T/T_F)² de μ(T)?

→ **Respuesta:** N debe seguir valiendo lo mismo. Al calentar, la franja superior se puebla, así que la cúspide del mar debe BAJAR un poco para que el total no cambie: eso es μ(T) < E_F.

**3.** Duplicar la temperatura (siguiendo frío, T ≪ T_F): ¿cuánto crece C_V?

---

19

--- 
### [tarea5-r4 · page-08]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[box with arrow] → **Respuesta**: $\mathrm{C_V} \propto$ T, así que se duplica exactamente. (Linealidad en T es LA firma del gas de Fermi; los bosones del Problema 9 crecen como $\mathrm{T^{3/2}}$.)

# Problema 5. Pressure of the Zero-Temperature Fermi Gas

[boxed, italic] *Mostrar que* $P = (2/5) \cdot n \cdot E_F$.

## | SOLUTION — write this on your homework (English)

For any ideal gas of free particles with ε = p²/2m (classical or quantum alike), the pressure is the momentum flux on the walls, and the universal identity is P = (1/3)nm⟨v²⟩ = (2/3)(U/V); the professor derives PV = (2/3)E exactly this way in notes 29, p. 3. At T = 0, Problem 2 gives $U_0 = (3/5)NE_F$, so

$$P = \frac{1}{3}\, n\, m\, \left\langle v^2 \right\rangle = \frac{2}{3}\, \frac{U}{V}$$

$$P = \frac{2}{3} \cdot \frac{3}{5}\, n E_F = \frac{2}{5}\, n E_F$$

## | EXPLICACIÓN — el por qué, paso a paso (español)

La presión es lluvia de partículas contra la pared. Cada partícula que rebota transfiere momento; promediando sobre todas las direcciones (un factor 1/3: solo la componente perpendicular a cada pared empuja — las otras dos componentes promedian a cero contra esa pared) sale la identidad P = (2/3)(U/V) para partículas con energía cinética ∝ p². Esa identidad no sabe de estadísticas: vale para el gas ideal de termodinámica I y para el gas de Fermi igual. Solo hay que insertar la energía total correcta, que a T = 0 es la del Problema 2. El álgebra es de dos líneas: (2/3)·(3/5) = 2/5.

**Lo conceptualmente nuevo: presión sin temperatura.** P = (2/5)nE_F a T = 0 exacto: el gas empuja la pared aunque esté a temperatura nula. En el mundo clásico P = nk_BT se anula a T = 0 y todos felices; aquí NO se anula. ¿Quién empuja? El principio de Pauli: como los fermiones no pueden amontonarse en el escalón más bajo, están forzados a ocupar momentos altos, y momento alto = empuje. Se llama presión de degeneración. Para n = 8×10²⁸ m⁻³ y E_F = 1.08×10⁻¹⁹ J (Problemas 1 y 3) da P = (2/5)(8×10²⁸)(1.08×10⁻¹⁹) ≈ 3.5×10¹⁰ Pa (eq_p5x), unas 3.4×10⁵ atmósferas (verificado numéricamente: 3.47×10¹⁰ Pa). Una presión brutal contenida por la atracción de los iones del metal — si no, el metal explotaría.

$$P = \frac{2}{5} \times \left(8 \times 10^{28}\right) \times \left(1.08 \times 10^{-19}\right)\,\mathrm{Pa} \approx 3.5 \times 10^{10}\,\mathrm{Pa} \approx 3.4 \times 10^{5}\,\mathrm{atm}$$

20

--- 
### [tarea5-r4 · page-09]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

En escala astronómica es literalmente la presión que sostiene a las enanas blancas contra su propia gravedad: cuando el combustible nuclear se apaga, el remanente de electrones degenerados no se deja comprimir más, y esa resistencia es exactamente (2/5)nE_F escalada a densidades astronómicas (el límite de Chandrasekhar sale de pedirle a la relatividad que también se respete en el empuje). Mismo mecanismo del Problema 1, escala distinta. Y una nota de examen: NO hay que derivar P = (2/3)(U/V) desde cero en esta tarea; el profesor lo da en el apunte 29 pág. 3 — lo que hay que saber es INSERTAR el U₀ correcto.

[box]
**¿Entendiste? — autoprueba antes de seguir**

**1.** ¿Por qué la identidad P = (2/3)(U/V) funciona igual para el gas clásico y el cuántico?

→ ***Respuesta:*** Porque solo usa geometría de rebotes: energía ∝ p² y promedio de direcciones (factor 1/3). No menciona estadística alguna — la estadística entra al elegir qué U total ponerle.

**2.** El gas clásico a T = 0 tiene P = 0. ¿Por qué el gas de Fermi no?

→ ***Respuesta:*** Porque a T = 0 los fermiones siguen ocupando momentos altos (Pauli los obliga a subir por la escalera), y momento contra la pared = presión. Es la presión de degeneración.

**3.** Con n = 8×10²⁸ m⁻³ y E_F = 6.77 eV, ¿el orden de magnitud de P?

→ ***Respuesta:*** ~10¹⁰ Pa ≈ 10⁵ atmósferas: (2/5)·8×10²⁸·1.08×10⁻¹⁹ ≈ 3.5×10¹⁰ Pa (eq_p5x).
[/box]

## Problema 6. Bose–Einstein Distribution

[boxed text]
*Partiendo del ensamble gran canónico, deducir* $\bar{n}_i = 1/(e^{\beta(\varepsilon_i - \mu)} - 1)$.
[/boxed text]

### | SOLUTION — write this on your homework (English)

The grand partition function sums the Boltzmann weight $\mathrm{e}^{-\beta(\mathrm{E}-\mu\mathrm{N})}$ over all occupation configurations {n₁, n₂, …} with n_i = 0, 1, 2, … for bosons. Since E = Σ ε_i n_i and N = Σ n_i, the weight factorizes level by level, and so does the sum (professor's notes 23, pp. 3–4):

$$\Xi = \prod_i \sum_{n=0}^{\infty} e^{-\beta(\varepsilon_i - \mu)\,n}\,, \qquad n_i = 0,\,1,\,2,\ \dots$$

21

--- 
### [tarea5-r4 · page-10]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

Each factor is a geometric series in $\mathrm{x} = \mathrm{e}^{-\beta(\varepsilon_i - \mu)}$ (Tool 2), which converges because $\varepsilon_i - \mu > 0$ for a Bose gas:

$$\Xi_i = \sum_{n=0}^{\infty} x^n = \frac{1}{1-x}, \qquad x = e^{-\beta(\varepsilon_i - \mu)}$$

The mean occupation follows from the single-level probabilities $P_i(n) = (1-x)x^n$, using $\Sigma\, n\, x^n = x/(1-x)^2$:

$$\bar{n}_i = \sum_{n=0}^{\infty} n\, P_i(n) = (1-x)\sum_{n=0}^{\infty} n\, x^n = \frac{x}{1-x}$$

Substituting back $\mathrm{x = e^{-\beta(\varepsilon_i - \mu)}}$ gives the Bose–Einstein distribution:

$$\bar{n}_i = \frac{1}{e^{\beta(\varepsilon_i - \mu)} - 1}$$

# EXPLICACIÓN — el por qué, paso a paso (español)

Aquí conviene abrir el capó del ensamble gran canónico, porque el enunciado pide partir de él. "Gran canónico" significa: el número de partículas N ya no está clavado; el sistema está en contacto con un reservorio que presta y recibe partículas, y lo que queda fijo es μ (el "precio" por partícula, Parte II). La función de partición gran canónica Ξ suma el peso estadístico de CADA forma posible de acomodar partículas en asientos — el equivalente a contar todas las fotos posibles de la platea de un cine con la gente sentada de todas las maneras permitidas, cada foto con su peso de probabilidad $\mathrm{e}^{-\beta(E-\mu N)}$ (energía baja = probable; μ alto = el reservorio regala partículas y las fotos con más gente valen más).

**El paso central es la factorización — míralo despacio porque es el corazón del problema.** Una "configuración" es una lista de ocupaciones $\{n_1, n_2, ...\}$: $n_1$ partículas en el nivel 1, $n_2$ en el 2, etc. Su energía es la suma de las partes, $E = \Sigma \varepsilon_i n_i$, y su número de partículas también, $N = \Sigma n_i$. Entonces el peso $e^{-\beta(E-\mu N)} = e^{-\beta\Sigma(\varepsilon_i - \mu)n} = \Pi\ e^{-\beta(\varepsilon_i - \mu)n}$: un PRODUCTO de factores independientes, uno por nivel. Y cuando sumas sobre TODAS las configuraciones, la suma de productos se rompe en producto de sumas (distributiva): $\Xi = \Pi_i\ \Sigma_n\ e^{-\beta(\varepsilon_i - \mu)n}$ (eq$_{p6a}$). Cada nivel entra a bailar solo. Esa factorización es la razón por la que los gases cuánticos se resuelven nivel por nivel, y es exactamente lo que hace el profesor en el apunte 23.

**El resto es la Herramienta 2 pura.** En cada nivel, la suma $\Sigma_n\ e^{-\beta(\varepsilon_i - \mu)n}$ es la serie geométrica $1 + x + x^2 + \dots = 1/(1-x)$ con $\mathrm{x = e^{-\beta(\varepsilon_i - \mu)}}$ (eq$_{p6b}$): el bosón puede tener 0, 1, 2, …

22

--- 
### [tarea5-r4 · page-11]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

ocupantes porque Pauli no manda aquí. La media de ocupantes sale con la probabilidad de cada ocupación: la distribución de un solo nivel es $\mathrm{P(n)} = (1-x)x^n$ (geométrica estándar), y la media de una geométrica es $x/(1-x)$ — sale de derivar la serie, $\Sigma n x^n = x\ d/dx\ \Sigma x^n$ (eq$_{\rm{p6c}}$). Al reescribir x de vuelta en función de $\varepsilon$ y $\mu$ aparece el $-1$ del denominador: la firma de Bose (eq$_{\rm{p6d}}$).

Dos notas de examen. Primera: ¿por qué se exige $\varepsilon - \mu > 0$ (o sea $z < 1$)? Porque si $x \geq 1$ la serie diverge: el peso de meter infinitos bosones en un nivel no se apaga. Esa cota $z < 1$ es la misma que aparece en los Problemas 7–10 y es la madre de toda la física de la condensación. Segunda: la MISMA cuenta para fermiones cambia solo en que la suma se trunca en $n = 1$ (Pauli): serie $1 + x$, media $x/(1+x)$: el $+1$ de Fermi–Dirac de la eq$_{\rm{g4}}$. Un solo signo, dos universos. Si te piden la deducción de Fermi–Dirac en un examen, es este mismo guion con la serie truncada.

---

**¿Entendiste? — autoprueba antes de seguir** [boxed text]

**1.** ¿Qué significa, en palabras, la gran función de partición $\Xi$?

→ **Respuesta:** El sumatorio de pesos $\mathrm{e}^{-\beta(\mathrm{E}-\mu \mathrm{N})}$ sobre TODAS las configuraciones de ocupación posibles: la "colección completa de fotos" del sistema, cada una con su probabilidad.

**2.** ¿Por qué $\Xi$ se factoriza en un producto de sumas, una por nivel?

→ **Respuesta:** Porque E y N son sumas lineales de las ocupaciones $\mathrm{n_i}$; el peso $\mathrm{e}^{-\beta(\mathrm{E}-\mu \mathrm{N})}$ se parte en factores independientes $\mathrm{e}^{-\beta(\varepsilon_{\rm i} - \mu)\mathrm{n_i}}$, uno por nivel, y la suma total de productos se rompe en producto de sumas por distributiva.

**3.** ¿Dónde exactamente del argumento entra que sean bosones y no fermiones?

→ **Respuesta:** En el rango de la suma de cada nivel: $n = 0, 1, 2, ...$ (infinito) para bosones; $n = 0, 1$ solamente para fermiones. Cambia $1/(1-x)$ por $1+x$, y de ahí el $-1$ vs $+1$.

---

# Problema 7. Critical Temperature for Bose–Einstein Condensation

*Deducir $T_c = (2\pi\hbar^2/m \cdot k_B) \cdot (n/\zeta(3/2))^{2/3}$.*

---

23

--- 
### [tarea5-r4 · page-12]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# SOLUTION — write this on your homework (English)

The number of bosons in the excited states is the sum of the mean occupations of Problem 6 over all levels, with the fugacity z = e^{βμ} (professor's notes 29–30):

$$N = \frac{V}{(2\pi\hbar)^3}\, 4\pi \int_0^\infty \frac{p^2\, dp}{z^{-1} e^{\beta p^2/2m} - 1} \qquad (z \to 1 \;\Rightarrow\; \mu \to 0 \text{ at } T = T_c)$$

Changing variables to x = βp²/2m (Tool 3) turns the momentum integral into the Bose integral:

$$p = \sqrt{2 m k_{\mathrm{B}} T x} \qquad \Rightarrow \qquad p^2\, dp = \frac{(2 m k_{\mathrm{B}} T)^{3/2}}{2}\, x^{1/2}\, dx$$

whose value at z = 1 is the Riemann zeta function (Tool 5, notes 30, p. 5):

$$\int_0^\infty \frac{x^{1/2}}{e^x - 1}\, dx = \Gamma(3/2)\, \zeta(3/2) = \frac{\sqrt{\pi}}{2}\, \zeta(3/2)$$

Writing the result in terms of the thermal wavelength, the excited-state population saturates at

$$N = V \left( \frac{m k_{\mathrm{B}} T}{2\pi\hbar^2} \right)^{3/2} \zeta(3/2) = \frac{V}{\lambda_T^3}\, \zeta(3/2)$$

$$\lambda_T = \sqrt{\frac{2\pi\hbar^2}{m k_{\mathrm{B}} T}}$$

As T is lowered at fixed n, z grows toward 1 and this integral reaches its maximum nλ_T³ = ζ(3/2) at the lowest T where all particles still fit in the excited states. That temperature is T_c; solving for T (raise to the 3/2 power and isolate):

$$T_c^{3/2} = \frac{m\, k_{\mathrm{B}}}{2\pi\hbar^2}\, \frac{n}{\zeta(3/2)} \qquad \Rightarrow \qquad T_c = \frac{2\pi\hbar^2}{m\, k_{\mathrm{B}}} \left( \frac{n}{\zeta(3/2)} \right)^{2/3}$$

$$T_c = \frac{2\pi\hbar^2}{m\, k_{\mathrm{B}}} \left( \frac{n}{\zeta(3/2)} \right)^{2/3}$$

# EXPLICACIÓN — el por qué, paso a paso (español)

Este problema es la bisagra de la segunda mitad, y su lógica es una pregunta de capacidad: “¿cuántos bosones caben en los asientos EXCITADOS (energía > 0)?”. La respuesta depende de T: hace frío → los bosones prefieren asientos bajos → la población de excitados se llena. El límite de capacidad se alcanza cuando la fugacidad z llega a 1 (μ llega a

24

--- 
### [tarea5-r4 · page-13]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

0 desde abajo). ¿Por qué z no puede pasarse de 1? Porque la ocupación del asiento base $\varepsilon_0 = 0$ sería $1/(z^{-1} - 1)$: si $z > 1$ el denominador se vuelve negativo, absurdo (una ocupación negativa). O sea, el "tanque de asientos excitados" tiene tapa en $z = 1$. Este argumento de saturación es EXACTAMENTE el que el profesor desarrolla en los apuntes 29–30.

**Lectura simbólica de la ecuación de N (eqₚ₇ₐᵥ2), pieza por pieza.** El $V/(2\pi\hbar)^3 \cdot 4\pi\,\mathrm{f}$ es el conteo de asientos de la eq_c3 con la Herramienta 1 (cáscara esférica); el denominador $z^{-1}e^{\beta\gamma^2/2m} - 1$ es la distribución de Bose del Problema 6 con μ entrando por z; el "z → 1 en T = T_c" entre paréntesis es la condición de tapa. O sea: "asientos × ocupación media", sumado en capas esféricas. No hay nada en esa integral que no hayas visto ya.

**El cambio de variable y la integral estándar (Herramientas 3 y 5 en acción).** Con $x = \beta p^2/2m$, el factor $p^2\mathrm{d}p$ se vuelve $(2mk_{B\mathrm{T}})^{3/2}x^{1/2}\mathrm{d}x/2$ (eq_p7b) y TODA la temperatura del problema queda en ese prefactor: el resto es $\int x^{1/2}/(e^x - 1)\,\mathrm{d}x$, que a $z = 1$ es $\Gamma(3/2)\zeta(3/2) = (\sqrt{\pi}/2) \cdot 2.612$ (eq_p7c). Reuniendo todo: $N_{\mathrm{exc}} = V(mk_{B\mathrm{T}}/2\pi\hbar^2)^{3/2}\zeta(3/2)$ (eq_p7d), que con la definición de $\lambda_{\mathrm{T}}$ (eq_p7e) se escribe bonito como $N_{\mathrm{exc}} = V\zeta(3/2)/\lambda_{\mathrm{T}}{}^3$. Fíjate en la estructura del resultado: "número de asientos excitados" = (volumen por borrón térmico) × $\zeta(3/2)$. $\lambda_{\mathrm{T}}$ crece al enfriar ($\lambda_{\mathrm{T}} \propto T^{-1/2}$), así que $V/\lambda_{\mathrm{T}}{}^3$ ENCIENDE al enfriar... espera, no: al ENFRIAR $\lambda_{\mathrm{T}}$ crece y $V/\lambda_{\mathrm{T}}{}^3$ SE ENCÓGE — el aforo baja. De ahí la palabra "saturación".

**El despeje final de T_c, sin saltos (eq_p7x).** En $T = T_c$ ocurre el apretón: $n\lambda_{Tc}{}^3 = \zeta(3/2)$. Eleva todo a... mejor al revés: escribe $\lambda_{Tc}{}^3 = \zeta(3/2)/n$, usa $\lambda_{\mathrm{T}}{}^3 = 2\pi\hbar^2/(mk_{B\mathrm{T}})$ elevado al cubo... el camino limpio es el de la eq_p7x: $n = \zeta(3/2)(mk_{B\mathrm{T}c}/2\pi\hbar^2)^{3/2} \rightarrow T_c{}^{3/2} = (2\pi\hbar^2/mk_B)(n/\zeta(3/2)) \rightarrow T_c = (2\pi\hbar^2/mk_B)(n/\zeta(3/2))^{2/3}$. Tres líneas de despeje. La clave física de la última: MÁS denso (n grande) o MÁS liviana (m chica) → T_c más ALTA y alcanzable. Por eso los experimentos reales usan átomos pesados y densidades modestas, y aún así necesitan microkelvin.

**La traducción física preciosa y el ejemplo real.** $n\lambda_{\mathrm{T}}{}^3 = \zeta(3/2) \approx 2.6$ dice que la condensación empieza cuando la longitud de onda térmica $\lambda_{\mathrm{T}}$ (el tamaño del borrón cuántico, eq_c4) se hace comparable a la separación media entre partículas $n^{-1/3}$: los borrones empiezan a solaparse y las identidades individuales se pierden. Para el rubidio-87 real de Cornell–Wieman ($m = 1.443\times10^{-25}$ kg, $n \sim 2.5\times10^{20}$ m⁻³), la fórmula da $T_c \approx 7.3\times10^{-7}$ K (verificado numéricamente): la escala real de los experimentos del Nobel 2001 que el profesor cita en el apunte 30, pág. 8. La eq_c6 trae los números ζ que usan los problemas 8–9.

> **¿Entendiste? — autoprueba antes de seguir**
>
> **1.** ¿Por qué la fugacidad z no puede pasar de 1 en un gas de Bose?

25

--- 
### [tarea5-r4 · page-14]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

> → **Respuesta:** Porque la ocupación del nivel base, $1/(z^{-1} - 1)$, sería negativa si $z > 1$: absurdo. La tapa $z = 1$ es la madre del argumento de saturación.
>
> **2.** Al enfriar a n fija, ¿el aforo de asientos excitados crece o se encoge?
>
> → **Respuesta:** Se encoge: $N_{\mathrm{exc}} = V\zeta(3/2)/\lambda_T^3$ y $\lambda_T \propto T^{-1/2}$, así que $N_{\mathrm{exc}} \propto T^{3/2}$ baja al enfriar.
>
> **3.** ¿Por qué los experimentos de BEC necesitan microkelvin y no basta con helio líquido a 2 K?
>
> → **Respuesta:** $T_c \propto n^{2/3}/m$: los átomos de álcali son MUY pesados frente al Helio-4 y las densidades de trampa son bajas; con Rb-87 a $n \sim 10^{20}\ \mathrm{m}^{-3}$ sale $T_c \sim 10^{-7}$–$10^{-6}$ K (calculado arriba). El He-4 sí se condensa a 2.17 K pero es un líquido interactuante, no el gas ideal de la tarea.

## Problema 8. Condensate Fraction

[boxed text] *Mostrar que para $T < T_c$: $\quad N_0/N = 1 - (T/T_c)^{3/2}$.*

### | SOLUTION — write this on your homework (English)

Below $T_c$ the excited states are saturated: the most they can hold is $N_{\mathrm{exc}}(T) = V\zeta(3/2)/\lambda_T^3$, because z is pinned at 1 and cannot grow further. Evaluating this capacity at T and comparing with its value at $T_c$ (same formula, different temperature):

$$N_{\mathrm{exc}}(T) = \frac{V}{\lambda_T^3}\ \zeta(3/2) = N\left(\frac{T}{T_c}\right)^{3/2}$$

The surplus particles must sit in the ground state, $N_0 = N - N_{\mathrm{exc}}$, so dividing by N:

$$N_0 = N - N_{\mathrm{exc}} \qquad \Rightarrow \qquad \frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^{3/2}$$

### | EXPLICACIÓN — el por qué, paso a paso (español)

Piensa en una discoteca (los asientos excitados) con aforo limitado y un antro paralelo (el asiento base, $\varepsilon = 0$) de capacidad ilimitada. Arriba de $T_c$, toda la gente cabe en la discoteca. Al enfriar, el aforo de la discoteca se ENCIENDE... se encoge ($\lambda_T$ crece al bajar T y $N_{\mathrm{exc}} = V\zeta(3/2)/\lambda_T^3$ baja como $T^{3/2}$). ¿A dónde va la gente que ya no cabe? Al antro del asiento base: ahí no hay límite (los bosones pueden amontonarse, Parte II). Esa población macroscópica del asiento base ES el condensado. La fórmula $N_0/N = 1 - (T/T_c)^{3/2}$ solo resta el aforo: qué fracción de la gente sigue en la discoteca ($(T/T_c)^{3/2}$), y qué fracción tuvo que pasarse al antro.

26

--- 
### [tarea5-r4 · page-15]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

**La comparación de aforos (eq$_{p8a}$), paso a paso.** Aforo a T: $N_{exc}(T) = V\zeta(3/2)/\lambda_T(T)^3$. Aforo a $T_c$ (por definición de $T_c$, justo el total N): $N = V\zeta(3/2)/\lambda_T(T_c)^3$. Divide la primera entre la segunda: los V y los ζ se cancelan y queda $N_{exc}/N = \lambda_T(T_c)^3/\lambda_T(T)^3$. Ahora usa $\lambda_T \propto T^{-1/2}$ dos veces: $\lambda^3 \propto T^{-3/2}$, así que el cociente es $(T/T_c)^{3/2}$ al derecho. Eso es la eq$_{p8a}$ en una línea: no hay más álgebra. El resto es conservación de gente: $N_0 = N - N_{exc}$ (eq$_{p8b}$).

Un detalle fino que el profesor comenta (apunte 30, págs. 6–7): la ocupación del asiento base es $n(0) = z/(1-z)$. Para que sea macroscópica ($N_0 \sim 10^{23}$), z tiene que estar pegadísima a 1: $z = 1 - 1/N$ aprox. La diferencia es despreciable para la integral de excitados (por eso podemos usar $z = 1$ allí) pero es justamente lo que concentra $N_0$ partículas abajo. Un límite de este tipo (algo infinitesimal que carga un número macroscópico) es el sello matemático de una transición de fase. Y el 3/2 del exponente NO es negociable: viene de $\lambda_T \propto T^{-1/2}$ elevado al cubo — si te preguntan de dónde sale, esa es la cadena.

[Figure: graph titled "Fraccion de particulas en el condensado (region sombreada)"; y-axis $N_0/N$ from 0.0 to 1.0; x-axis $T/T_c$ from 0.0 to 1.0; decreasing curve from 1.0 at $T/T_c=0$ to 0 at $T/T_c=1$; shaded region below curve; dotted vertical line at $T/T_c = 1$ labeled $T = T_c$; annotation on plot:]

$$\frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^{3/2}$$

Figura 6. *Fracción de condensado $N_0/N = 1 - (T/T_c)^{3/2}$: a $T = T_c/2$ ya hay ~65% de las partículas en el estado fundamental (verificado: $1 - (1/2)^{3/2} = 0.646$).*

**¿Entendiste? — autoprueba antes de seguir**

**1.** ¿Por qué $N_0/N = 1 - (T/T_c)^{3/2}$ y no con exponente 1 o 2?

→ ***Respuesta:** Porque el aforo de excitados es $V\zeta(3/2)/\lambda_T^3$ y $\lambda_T^3 \propto T^{-3/2}$: la capacidad de la "discoteca" baja como $T^{3/2}$. El 3/2 nace de elevar al cubo el $T^{-1/2}$ de la longitud de onda térmica.

27

--- 
### [tarea5-r4 · page-16]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[box:]
2. Si z está clavada en 1 bajo T_c, ¿cómo cambia N cuando cambia T?
→ **Respuesta:** N total no cambia (es fijo del problema); lo que cambia es el REPARTO: N_exc(T) baja como T^{3/2} y el sobrante cae al condensado N_0 = N − N_exc.
3. A T = T_c/2, ¿qué fracción está condensada?
→ **Respuesta:** $1 - (1/2)^{3/2} \approx 0.646$: casi dos tercios de las partículas ya están en el estado fundamental.
[end box]

## Problema 9. Internal Energy of the Bose Gas Below T_c

[boxed:] *Mostrar que* $U = (3/2)\,N k_{\mathrm{B}} T \cdot [\zeta(5/2)/\zeta(3/2)] \cdot (T/T_c)^{3/2}$.

## SOLUTION — write this on your homework (English)

Below T_c, μ = 0 (z pinned at 1), so the occupation of the excited states is fixed and the internal energy is the average of ε over them:

$$U = \frac{V}{(2\pi\hbar)^3} \int \frac{p^2}{2m}\, \frac{d^3 p}{e^{\beta p^2/2m} - 1} \qquad (\mu = 0)$$

The same substitution x = βp²/2m as in Problem 7 reduces the angular integral to g_{5/2}(1) = ζ(5/2) = 1.341 (Tool 5), giving the energy per excited particle and then, inserting N_exc = N(T/T_c)^{3/2} from Problem 8:

$$\int_0^\infty \frac{x^{3/2}}{e^x - 1}\, dx = \Gamma(5/2)\,\zeta(5/2) = \frac{3\sqrt{\pi}}{4}\,\zeta(5/2)$$

$$U = \frac{3}{2}\, N_{\mathrm{exc}}\, k_{\mathrm{B}} T \frac{\zeta(5/2)}{\zeta(3/2)}$$

$$U = \frac{3}{2}\, N k_{\mathrm{B}} T \frac{\zeta(5/2)}{\zeta(3/2)} \left(\frac{T}{T_c}\right)^{3/2}$$

## EXPLICACIÓN — el por qué, paso a paso (español)

La sorpresa pedagógica: el condensado NO aporta a la energía. Las partículas del asiento base tienen ε = 0 (para un gas en una caja con el cero de energía en el nivel base): acumular gente ahí no cuesta nada energéticamente. Toda la energía interna la lleva la gente que quedó en la discoteca (excitados), y esa gente son N(T/T_c)^{3/2} con temperatura media ~k_BT por cabeza. De ahí la estructura del resultado: U = (número de excitados) × (energía media por excitado). Si entiendes esa frase, ya entiendes el problema; lo demás es contabilidad.

28

--- 
### [tarea5-r4 · page-17]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

**La contabilidad entera.** Parte 1 — energía media por excitado: la integral de la eq₉ₐ es la misma del Problema 7 pero con el peso extra p²/2m. Tras el cambio x = βp²/2m (Herramienta 3), el numerador gana un x adicional: queda ∫x^{3/2}/(e^x−1)dx = Γ(5/2)ζ(5/2) = (3√π/4)·1.341 (eq₉ₓ). Comparada con la integral de cuenta (Γ(3/2)ζ(3/2) = (√π/2)·2.612), la energía media por excitado resulta (3/2)k_BT·ζ(5/2)/ζ(3/2) (eq₉ᵦ). El prefactor ζ(5/2)/ζ(3/2) = 1.341/2.612 = 0.513 es solo la proporción entre las dos integrales de Bose (Herramienta 5); verificado: (3/2)·0.513 = 0.770. Parte 2 — cuántos excitados hay: N_exc = N(T/T_c)^{3/2} del Problema 8. Multiplica: U = N_exc × ⟨ε⟩ = (3/2)Nk_BT·[ζ(5/2)/ζ(3/2)](T/T_c)^{3/2} (eq₉c). Dos piezas ya calculadas, una multiplicación.

La consecuencia estrella al derivar: C_V ∝ T^{3/2} bajo T_c (cae a cero al enfriar: así se cumple el tercer principio de la termodinámica, que exige C_V → 0 cuando T → 0). En T_c la energía interna y C_V son continuas pero la PENDIENTE de C_V salta: es una transición de segundo orden, sin calor latente (la gráfica que el profesor dibuja en el apunte 30, pág. 6). El número completo: C_V máx bajo T_c es (15/4)·[ζ(5/2)/ζ(3/2)]·Nk_B ≈ 1.93 Nk_B en T_c — mayor que el clásico 1.5, porque justo antes de condensar el gas de Bose absorbe más que uno clásico (verificado). La Figura 5 de Fermi y esta historia de Bose son la respuesta cuántica gemela al mismo experimento de calentar: los fermiones crecen lineales (π²/2)(T/T_F), los bosones como T^{3/2} con su prefactor 0.770. En el examen, esa comparación en una frase es oro.

[box]
**¿Entendiste? — autoprueba antes de seguir**

**1.** ¿Por qué el condensado no aporta a U?

→ ***Respuesta:*** Porque sus partículas están en el nivel de energía nula (ε = 0, el cero de energía del problema): habrá las que haya, su energía suma cero.

**2.** ¿De dónde sale el prefactor ζ(5/2)/ζ(3/2) ≈ 0.51?

→ ***Respuesta:*** De dividir la integral de Bose con peso x^{3/2} (energía) entre la de x^{1/2} (conteo): Γ(5/2)ζ(5/2) / Γ(3/2)ζ(3/2) = (3√π/4·1.341)/(√π/2·2.612) ≈ 0.513.

**3.** ¿C_V del gas de Bose bajo T_c crece o decrece con T, y con qué potencia?

→ ***Respuesta:*** Crece como T^{3/2} (deriva la eq₉c); vale 0 en T = 0 (cumple el tercer principio) y ≈1.93Nk_B en T_c.
[/box]

29

--- 
### [tarea5-r4 · page-18]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# Problema 10. Why BEC Does Not Occur in an Ideal Uniform 2D Gas

[boxed text] *Mostrar que la condensación de Bose–Einstein no puede ocurrir en un gas ideal bidimensional homogéneo.*

## SOLUTION — write this on your homework (English)

Repeat the counting of Problem 7 in two dimensions (area A; the measure is now p dp — no Tool 1 shell factor, just a ring — and g₁(z) is the Bose function of order 1):

$$N_{\mathrm{exc}} = \frac{A}{(2\pi\hbar)^2}\, 2\pi \int_0^{\infty} \frac{p\, dp}{z^{-1} e^{\beta p^2/2m} - 1} = \frac{A\, m\, k_{\mathrm{B}} T}{2\pi\hbar^2}\, g_1(z)$$

The order-1 Bose function is available in closed form, and it diverges as z → 1:

$$g_1(z) = \int_0^{\infty} \frac{dx}{z^{-1} e^x - 1} = \sum_{\ell=1}^{\infty} \frac{z^{\ell}}{\ell} = -\ln(1-z)\ \to\ \infty \quad (z \to 1^-)$$

Hence the excited-state population at any fugacity

$$N_{\mathrm{exc}}(z) = -\frac{A\, m\, k_{\mathrm{B}} T}{2\pi\hbar^2} \ln(1-z)\ \to\ \infty \qquad (z \to 1^-)$$

Since $N_{\mathrm{exc}}(z)$ grows without bound as z → 1⁻, for any given N there is always a z < 1 that accommodates ALL particles in the excited states: the saturation argument of Problem 7 never sets in, no matter how low T is. Therefore there is no finite critical temperature and no macroscopic occupation of the ground state: no Bose–Einstein condensation in a homogeneous 2D ideal gas.

## EXPLICACIÓN — el por qué, paso a paso (español)

Compara despacio este problema con el 7, porque es el mismo argumento con final opuesto. En 3D preguntamos “¿cuánta gente cabe en los asientos excitados?” y la respuesta era UN NÚMERO FINITO ζ(3/2)·V/λᵣ³: al enfriar, la capacidad bajaba y en T꜀ la gente empezaba a caer al asiento base (condensación). En 2D la misma pregunta da “INFINITO”. La capacidad de asientos excitados nunca se agota: siempre hay hueco arriba, por mucha gente que tengas. Entonces jamás se fuerza el amontonamiento en el asiento base. Sin saturación no hay condensación: no existe T꜀ finita.

30

--- 
### [tarea5-r4 · page-19]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

**¿Y por qué el 2D es tan generoso en asientos? La geometría de la densidad de estados.** En 3D el número de asientos entre p y p+dp pesa $p^2 dp$ (cáscara esférica, Herramienta 1): cerca de p = 0 ese peso se APAGA ($p^2 \to 0$), y la integral $\int x^{1/2} dx / (e^x - 1)$ converge. En 2D el peso es $p\, dp$ (anillo circular: el área del anillo entre p y p+dp es $2\pi p \cdot dp$ — un factor menos de p). Tras el cambio $x = \beta p^2/2m$ (Herramienta 3, aquí $p \cdot dp = m k_{BT} \cdot dx$, eq$_{p10x}$), el integrando queda $dx/(e^x - 1)$ y en la zona de bajísima energía se vuelve $\int dx/x$ cerca de x = 0: el LOGARITMO, que diverge lentamente pero diverge (eq$_{p10bv2}$). El asiento base está rodeado de una corteza infinitamente ancha de asientos casi gratuitos, que absorben cualquier N. Por eso el $-\ln(1-z)$ del resultado (eq$_{p10cv2}$): el logaritmo crece lo que haga falta para acomodar a todos sin tocar z = 1.

El mismo idioma de la discoteca: en 2D el antro de asientos excitados tiene aforo INFINITO — la condición $\bar{n}\Lambda_{T^2} \sim$ constante de saturación nunca se alcanza porque el logaritmo siempre puede acomodar más. La transición de saturación del Problema 7 necesita que la integral de aforo sea FINITA ($\zeta(3/2)$); en 2D es infinita (el $\int dx/x$) y el argumento se desarma. Nota de rigor para el examen: la divergencia es LOGARÍTMICA — lenta — y por eso en un gas real 2D con interacción débil sí hay una transición de Berezinskii-Kosterlitz-Thouless a T distinta; pero ESA no es una condensación BEC y no es lo que pregunta la tarea.

**Nota final honesta (por si el profesor sondea).** La condensación SÍ ocurre en 2D si rompes la homogeneidad: en una trampa armónica (como las trampas magneto-ópticas de los experimentos reales) la densidad de estados decae y la integral de aforo vuelve a ser finita: sí hay $T_c$ y es el régimen de los experimentos con átomos fríos en discos planos. Pero el problema pregunta por el gas ideal HOMOGÉNEO en 2D, y ahí la respuesta es no: la densidad de estados 2D constante ($g(\varepsilon) \propto \varepsilon^0$) hace que la suma $\zeta(1)$ diverja y mate la transición. Si quieres una frase-resumen para el examen: "en 2D la suma de asientos excitados diverge como $-\ln(1-z)$, luego nunca se satura, luego no hay $T_c$".

> **¿Entendiste? — autoprueba antes de seguir**
>
> **1.** ¿Qué cambia de la Herramienta 1 al pasar de 3D a 2D, y por qué es letal?
>
> → **Respuesta:** El peso de asientos pasa de $p^2 dp$ (cáscara) a $p\, dp$ (anillo): un factor p menos cerca de p = 0, y ese factor era el que amortiguaba el integrando en el origen. Sin él, la integral de bajísima energía es $\int dx/x$: divergente.
>
> **2.** ¿Dónde exactamente falla el argumento del Problema 7 en 2D?

31

--- 
### [tarea5-r4 · page-20]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[boxed text]

→ **Respuesta:** En el paso “la integral de aforo a $z = 1$ es FINITA ($\zeta(3/2)$)”. En 2D es infinita ($-\ln(1-z)$), así que nunca hay saturación y nunca se define $T_c$.

**3.** ¿Un gas 2D en trampa armónica también se niega a condensar?

→ **Respuesta:** No: la trampa cambia la densidad de estados (decae en vez de ser constante), la integral vuelve a ser finita y SÍ hay condensación. El “no” de este problema es exclusivo del gas ideal homogéneo.

[/boxed text]

32

--- 
### [tarea5-r4 · page-21]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# Anexo: los tres ensambles, desarrollados

Este anexo es la respuesta extendida a tu "a duras penas entendí lo que es un ensamble". Léelo al final, cuando ya hayas hecho los problemas: les va a dar contexto. La idea madre es que en física estadística nunca seguimos partícula por partícula: hacemos estadística sobre estados. Y para hacer estadística necesitas un conjunto sobre el cual promediar: ese conjunto imaginario de copias es el ensamble. El promedio sobre el ensamble reemplaza el promedio en el tiempo (hipótesis ergódica), que sería incalculable.

**Microcanónico (N, V, E fijos).** El sistema está completamente aislado: su energía E es exacta (ni una migaja entra o sale). El postulado fundamental de Boltzmann dice que todos los microestados compatibles con (N, V, E) son igual de probables, P = 1/Ω. Toda la termodinámica sale de contar Ω: la entropía de Boltzmann S = k_B ln Ω conecta el conteo con la termodinámica clásica (igualdad de temperaturas = igualdad de derivadas de S). Es el ensamble fundacional, pero contar Ω exacto es terrible y un sistema real rara vez vive con energía exacta. Por eso se inventan los siguientes dos, que son aproximaciones prácticas al mismo presupuesto:

$$S = k_{\mathrm{B}} \ln \Omega$$

**Canónico (N, V, T fijos).** El sistema está en contacto con un baño térmico a temperatura T: intercambia energía, no partículas. Al maximizar la entropía total (sistema + baño) bajo esa condición aparece el factor de Boltzmann $\mathrm{e}^{-\beta\mathrm{E}_i}$ y la función de partición canónica Z (Q en la notación del profesor). El promedio canónico de cualquier observable es ⟨A⟩ = Σ PᵢAᵢ, y de Z salen gratis N̄, Ū y hasta la ecuación de estado por derivadas. En una frase: canónico = energía fluctuante, partículas fijas, temperatura fija. La conexión con el microcanónico es que el baño es un microcanónico gigante; en el límite de baño enorme, ambos ensambles dan los mismos promedios (equivalencia de ensambles).

$$P_i = \frac{e^{-\beta E_i}}{Z}, \qquad Z = \sum_i e^{-\beta E_i}, \qquad \beta = \frac{1}{k_{\mathrm{B}}T}$$

**Gran canónico (V, T, μ fijos).** Además de energía, el sistema intercambia PARTÍCULAS con un reservorio que fija μ. La función de partición gran canónica Ξ(V,T,μ) suma sobre N = 0, 1, 2, ... y sobre todos los estados de cada N. Su milagro es la factorización nivel por nivel (la que usaste en el Problema 6): la estadística de cada nivel se resuelve independientemente, y solo al final se fija μ ajustando N̄ = (1/β)∂lnΞ/∂μ al valor deseado.

33

--- 
### [tarea5-r4 · page-22]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

Para gases cuánticos (donde el conteo de permutaciones importa) este ensamble es EL estándar de trabajo: la distribución de Bose y la de Fermi viven aquí. En el mundo clásico (Maxwell–Boltzmann), ambas se recuperan como el límite de ocupaciones $\ll 1$ de la misma fórmula.

$$\Xi = \sum_{N=0}^{\infty} \sum_i e^{-\beta\left(E_i^{(N)} - \mu N\right)}, \qquad \bar{N} = \frac{1}{\beta}\frac{\partial \ln \Xi}{\partial \mu}$$

De $\Xi$ salen gratis los promedios: $\bar{\mathrm{N}} = (1/\beta)\partial \ln \Xi/\partial \mu$, $\bar{\mathrm{U}} = -\partial \ln \Xi/\partial \beta + \mu \bar{\mathrm{N}}$, y la ocupación media de cada nivel es la distribución de Bose o de Fermi según el signo (eq$_{gs}$). La Figura 7 muestra las tres estadísticas de ocupación que viven dentro de este ensamble, incluida la clásica como puente.

[Gráfica: título "Las tres estadísticas de ocupacion (misma T y $\mu = 0$)". Eje vertical: $\bar{n}(\varepsilon)$ con marcas 0.00, 0.25, 0.50, 0.75, 1.00, 1.25, 1.50, 1.75, 2.00. Eje horizontal: $\varepsilon / k_{\mathrm{B}}T$ con marcas 0 a 5. Tres curvas decrecientes: una sólida roja que arranca por encima de 2.00 (Bose-Einstein), una discontinua naranja que arranca cerca de 1.00 (Maxwell-Boltzmann), y una sólida azul que arranca cerca de 0.50 (Fermi-Dirac); las tres convergen a cero. Leyenda: Bose-Einstein (línea sólida roja), Maxwell-Boltzmann (línea discontinua naranja), Fermi-Dirac (línea sólida azul).]

*Figura 7. Ocupación media de un nivel de energía $\varepsilon$ según la estadística: bosones (BE, arriba), Maxwell–Boltzmann (MB, discontinua) y fermiones (FD, abajo), misma $T$ y $\mu = 0$. En el límite clásico (ocupaciones $\ll 1$) las tres coinciden: BE y FD se vuelven MB.*

Un último mapa mental para atar toda la tarea: la mitad de Fermi (P1–P5) es "llenar la escalera con Pauli y contar"; la mitad de Bose (P6–P10) es "misma escalera, sin Pauli, ¿se saturara?". El puente entre ambas es el ensamble gran canónico: la misma maquinaria $\Xi$ factorizada produce las dos distribuciones cambiando un signo. El profesor lo dice así en el apunte 23: $\Xi_{\text{BE/FD}}$ con el $\pm$. Si algún día te preguntan por qué la estadística cuántica se

34

--- 
### [tarea5-r4 · page-23]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

estudia en el gran canónico, la respuesta está en el Problema 6: porque ahí la factorización hace el trabajo sucio gratis.

35
