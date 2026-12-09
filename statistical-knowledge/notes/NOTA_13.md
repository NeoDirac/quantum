# NOTA 13 — Number of Microstates and Entropy (Número de microestados y entropía)

**Lote de recepción:** 1 · **Archivo origen:** `13 Number of Microstates and Entropy.pdf` (11 págs.) · **Fecha de clase:** 20-3-2025 · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L1-N13.md`

## A. Identificación

- Número original de Nota: **13** (cabecera manuscrita «Statistical Mechanics — 20-3-2025 — ①»; el margen superior derecho lleva marcas «SM» con un 2 circulado — serie «Statistical Mechanics»).
- Título: **Number of Microstates and Entropy** (subrayado).
- Temas que contiene: uno solo — el número de microestados como puente micro→macro y la definición estadística de la entropía (S = k ln Ω).
- Es la nota inaugural del curso de Física Estadística del profesor: arranca con el contraste Termodinámica ↔ Mecánica Estadística y construye el espacio de fases desde cero.

## B. Objetivo pedagógico

- Punto de partida: la Termodinámica maneja cantidades macroscópicas (presión, energía) que en realidad son promedios de propiedades microscópicas; sus ecuaciones de estado suelen construirse empíricamente. El «problema motor» es: ¿cómo calcular esos promedios desde las entidades microscópicas?
- Conocimiento previo que utiliza: mecánica clásica (Hamiltoniano, ecuaciones de Hamilton), nociones de Termodinámica (S como función de estado, ∂S/∂E = 1/T), y — al final — el principio de incertidumbre de Heisenberg para discretizar el espacio de fases.
- Qué quiere introducir o demostrar: (i) el formalismo del espacio de fases Γ de 6N dimensiones; (ii) que el número de microestados Ω(E,V,N) es una cantidad calculable (superficie σ(E) o volumen ω(E) — principio de Cavalieri); (iii) que la entropía es proporcional a ln Ω, deduciéndolo del carácter extensivo y del máximo en el equilibrio; (iv) que la tercera ley (S→0 en T→0) queda interpretada como Ω=1 en el estado fundamental.
- Resultado al que pretende llegar: **S = k ln Ω** (recuadrado y subrayado — pág. 8), llamada «fundamental eqn. for statistical mechanics», con las tres derivadas termodinámicas asociadas. La nota TERMINA arrancando el cálculo explícito de S para el gas ideal (que continúa en la Nota 15).
- Propósito de los procedimientos matemáticos: pasar de «la entropía existe» a «la entropía se puede CONTAR»: celdas de h^{3N}, volumen de la hipersfera de energía, conteo de microestados.

## C. Reconstrucción del contenido académico

### C.1. Background: de lo macro a lo micro (pág. 1)
- Termodinámica = cantidades macroscópicas = valores promedio de propiedades microscópicas:
  - La presión de un gas = promedio de las presiones que todas las moléculas ejercen sobre una pared (colisiones); cada molécula ejerce «su propia» presión.
  - La energía de un gas = valor promedio de la distribución de energías.
- Las ecuaciones de estado conectan variables macroscópicas y a menudo se construyen empíricamente (ej.: ecuaciones de gas real).
- Definición operativa de la asignatura (Mecánica Estadística): describir desde las entidades microscópicas la posibilidad de tomar valores promedio que determinen las entidades macroscópicas + montar los procedimientos matemáticos para tomar valores medios.

### C.2. Hipótesis del ergodicismo y conceptos clave (págs. 1–2)
- Para tomar valores medios hay que hacer explícita la suposición necesaria: **hipótesis ergódica** (mención explícita, pág. 2).
- «Existence of microstates» — y el ejemplo-ancla del curso: **la entropía está conectada al número de posibles microestados del sistema** (pág. 2; el ejemplo del título se hace realidad en §C.5).
- Lista de conceptos importantes declarada por el profesor (pág. 2): **Microstate · Number of microstates · Ensemble · Probability densities · Phase space** — este es el índice de temas que el curso va desarrollando (Nota 16 desarrolla «ensemble»).

### C.3. Espacio de fases (págs. 2–3)
- Definición: $q \equiv (x,y,z)$ «position coordinates», $q\in\mathbb R^3$; para la partícula $i$: $\vec q_i=(x_i,y_i,z_i)$; $N$ partículas: $(\vec q_1,\ldots,\vec q_N)\in\mathbb R^{3N}$ (producto tensorial $\mathbb R^3(q_1)\otimes\cdots\otimes\mathbb R^3(q_N)$).
- Momento: $P=(P_x,P_y,P_z)$, $P=mv$; $(\vec P_1,\ldots,\vec P_N)\in\mathbb R^{3N}$.
- Cada partícula: $(\vec q_i,\vec P_i)\in\mathbb R^6$; el sistema completo: $(q_1P_1,\ldots,q_NP_N)\in\mathbb R^{6N}$ — **el espacio de fases es de dimensión 6N**.
- Evolución temporal: todo sistema tiene un Hamiltoniano $H=H(q_1P_1,\ldots,q_NP_N)$ del que se derivan las variables dinámicas. Suponiendo $q_i=q_i(t)$, $P_i=P_i(t)$:
  $$\dot q_i=\frac{dq_i}{dt}=\frac{\partial H}{\partial P_i},\qquad \frac{dP_i}{dt}=-\frac{\partial H}{\partial q_i}$$
  (ecuaciones de Hamilton; escritas por el profesor sin nombre propio).
- **Ejemplo del oscilador armónico** (1 partícula): $H=\frac{P^2}{2m}+\frac12(m\omega^2)q^2$ (escribe $K$ sobre $m\omega^2$ — constante de resorte). Para energía dada: $H(p,q)=E_{\text{const}}$; diagrama: elipse en el plano $(q,p)$ etiquetada $E_0$; los valores de $p,q$ que satisfacen la condición: $p=\sqrt{2m(E-\frac12 m\omega^2q^2)}$; normaliza $m=1,K=1$ (sin concluir el ejemplo numérico).

### C.4. Observables, corchete de Poisson y celda de fase (pág. 4)
- Cualquier observable $A=A(q_1,p_1,\ldots,q_{3N},p_{3N},t)$; diferencial total $dA$; evolución:
  $$\frac{dA}{dt}=\frac{\partial A}{\partial t}+\sum_{i=1}^{3N}\left(\frac{\partial A}{\partial q_i}\frac{\partial H}{\partial p_i}-\frac{\partial A}{\partial p_i}\frac{\partial H}{\partial q_i}\right)=\frac{\partial A}{\partial t}+[A,H]$$
  — el profesor lo escribe como $[A,H]$ (corchete de Poisson, sin nombrarlo «Poisson» en la transcripción).
- Caso $A=H$: $[H,H]=0$ ⇒ $dH/dt=0$ — conservación de la energía (hecho que justifica que el sistema viva sobre la superficie $H=E$).
- **Celda de fase (phase-space cell):** $d^3q_i\,d^3p_i\cdots$ con $d^3q_i\equiv dx_i\,dy_i\,dz_i$ (dibujito de cubo), $d^3p_i=dp_{x_i}dp_{y_i}dp_{z_i}$; define $d\omega\equiv d^3q\,d^3p$ — elemento de volumen de fase.
- Volumen contenido en la capa energética: condición $E\le H(p,q)\le E+\Delta E$ ($\Delta E$ subrayado) y
  $$\Delta\omega=\int_{E\le H(p,q)\le E+\Delta E}d\omega$$

### C.5. Superficie σ(E) y el número de microestados Ω (págs. 5–6)
- Superficie de energía constante: $d\sigma$ (elemento de área); $\sigma(E,V,N)=\int_{E=H(p,q)}d\sigma$.
- **Número de microestados:** $\Omega(E,V,N)\equiv\sigma(E,V,N)/\sigma_0$ — dividir entre un área elemental $\sigma_0$ hace adimensional el conteo.
- Argumento de por qué NO hay que fijar $\sigma_0$ (pág. 5): lo que se busca son valores relativos de entropías: $\Omega_1/\Omega_2=\sigma_1/\sigma_2$.
- Contraste físico (pág. 5): un volumen es un número definido; una superficie también es un número definido aunque contenga un conjunto no numerable de puntos.
- **Dificultad práctica y alternativa del volumen (pág. 6):** calcular la superficie sujeta a $E=\text{const}$ es muy difícil; mejor el VOLUMEN («principio de Cavalieri» — cita explícita):
  $$\omega(E,V,N)=\int_{H(q,p)\le E}d^{3N}p\,d^{3N}q$$
  — todas las energías menores que E contribuyen al volumen.
- Capa delgada: $\Delta\omega=\omega(E+\Delta E)-\omega(E)=\left(\frac{\partial\omega}{\partial E}\right)_{V,N}\Delta E$; el volumen entre dos superficies de área $\sigma(E)$ separadas $\Delta E$: $\frac{\Delta\omega}{\Delta E}=\sigma(E)\Rightarrow\Delta\omega=\sigma(E)\Delta E$ ⇒
  $$\sigma(E)=\frac{\partial\omega}{\partial E}$$
- **Analogía con la esfera ordinaria (pág. 6):** $\omega(R)=\frac{4\pi}{3}R^3$ ⇒ $\sigma(R)=\frac{\partial\omega}{\partial R}=4\pi R^2$ — el área es la derivada del volumen (este patrón reaparece en la Nota 13p con la N-esfera).
- Resultado: $\Omega(E,V,N)=\frac{\sigma}{\sigma_0}=\frac{1}{\sigma_0}\frac{\partial\omega}{\partial E}$.

### C.6. Definición estadística de la entropía (págs. 7–8)
- Principio (pág. 7): en el equilibrio termodinámico, el estado macroscópico más probable es el que corresponde al MAYOR número de microestados.
- **Postulado** (subrayado): todos los microestados con la misma energía total tienen la misma probabilidad (equiprobabilidad a priori).
- Ejemplo concreto de conteo (pág. 7): dos subsistemas con $E=\varepsilon_1^0+\varepsilon_2^0$; con $E=5$: enumeración $(0+5,\,0.1+4.9,\,1+4,\,0.2+4.8,\,2+3,\,3+2,\,4+1,\,5+0)$ — el número de maneras de repartir E entre dos partes.
- Sistema cerrado con dos subsistemas (recuadro/dibujo «closed system», pág. 7): $E=E_1+E_2=\text{ct}\Rightarrow dE_1=-dE_2$; ídem $V$ y $N$.
- El número de microestados del compuesto es el PRODUCTO: $\Omega(E,V,N)=\Omega_1(E_1,V_1,N_1)\,\Omega_2(E_2,V_2,N_2)$.
- Equilibrio = máximo: $\Omega=\Omega_{\max}$, $d\Omega_{\max}=0$.
- Cadena deductiva (pág. 8): $d\Omega=\Omega_1d\Omega_2+\Omega_2d\Omega_1$ ⇒ $\frac{d\Omega}{\Omega}=\frac{d\Omega_1}{\Omega_1}+\frac{d\Omega_2}{\Omega_2}$ ⇒ $d\ln\Omega=d\ln\Omega_1+d\ln\Omega_2$; en el máximo $d\ln\Omega=0$.
- En paralelo, la Termodinámica: $S=S_1+S_2$ (extensiva), $dS=0\Rightarrow S_{\max}$ en el equilibrio.
- Conclusión estructural: $S$ y $\ln\Omega$ se maximizan juntas y son ambas aditivas ⇒ **deben ser proporcionales**:
  $$\boxed{S=k\ln\Omega}$$
  (recuadrado y subrayado, pág. 8) — k = constante de Boltzmann, «const. of proportionality»; «Fundamental eqn. for statistical mechanics».
- Recuperación del edificio termodinámico (pág. 8):
  $$\left.\frac{\partial S}{\partial E}\right)_{V,N}=\frac1T,\qquad\left.\frac{\partial S}{\partial V}\right)_{E,N}=\frac PT,\qquad\left.\frac{\partial S}{\partial N}\right)_{E,V}=-\frac\mu T$$

### C.7. Celdas cuánticas: h^(3N) y microestados finitos (pág. 9)
- Principio de incertidumbre de Heisenberg: $\Delta x\,\Delta p\ge h$ (escribe ≥ h; la forma usual es ≥ ħ/2 — ver erratas) «Planck's constant — very, very small».
- $\Delta^3q\,\Delta^3p\ge h^3$; en general para N partículas: $\Delta^3q\,\Delta^3p\ge h^{3N}$.
- **Conclusión (recuadrado, pág. 9): el espacio de fases cuántico consiste en celdas de magnitud $h^{3N}$**; las celdas tienen volumen finito y el volumen total se descompone en un número finito de celdas ⇒ hay un número FINITO de microestados (uno por celda). — Este es el paso que convierte «superficie/volumen continuo» en «conteo».

### C.8. Tercera ley como Ω=1 (pág. 10)
- Si todas las celdas tienen energía cero: solo se forma 1 microestado; $\Omega=1\Rightarrow\ln\Omega=0\Rightarrow S=0$.
- ¿Cuándo puede ser cero la energía? En $T=0$. ⇒ Interpretación de $S_0$ (doble subrayado): en $T=0$ el sistema puede tener un único microestado ⇒ $S=0$ — «Third law of thermodynamics».

### C.9. Arranque del cálculo para el gas ideal (págs. 10–11; continúa en Nota 15)
- Hamiltoniano del gas ideal: $H=\sum_{i=1}^N\frac{p_i^2}{2m}=\sum_{\nu=1}^{3N}\frac{p_\nu^2}{2m}$.
- $\omega(E,V,N)=\int_{H\le E}d^{3N}q\,d^{3N}p$; como el H no depende de las posiciones, la integral espacial da $V^N$: $\omega(E,V,N)=V^N\int_{H(p)\le E}d^{3N}p$.
- Condición en el espacio de momentos: $\sum_{\nu=1}^{3N}p_\nu^2\le(\sqrt{2mE})^2$ — «interior de una esfera de radio $R=\sqrt{2mE}$» (en el espacio de 3N momentos).
- Reescalado $x_i=R\,y_i$ (con tachones de una primera tentativa en coordenadas $P_{r_i},P_{\theta_i},P_{\varphi_i}$ → «only one radial coordinate»): $V_N(R)=R^N C_N$, con $C_N=\int_{\sum y_i^2<1}dy_1\cdots dy_N$.
- El truco gaussiano (pág. 11): $\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$ ⇒ $\int\cdots\int e^{-(x_1^2+\cdots+x_N^2)}=\pi^{N/2}$; $dx_1\cdots dx_N=d\left(V_N(R)\big|_{\text{shell}}\right)=\frac{\partial V_N}{\partial R}dR$; con $V_N=R^NC_N$: $\frac{d(R^NC_N)}{dR}dR=NR^{N-1}C_N\,dR$ — la derivada del volumen da la cáscara. — **La derivación completa del volumen de la N-esfera se hace en la Nota 13p; la función Γ se hace en la Nota 13pp.**

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Hamiltoniano/equaciones de Hamilton (mecánica clásica), Termodinámica básica (S, T, P, μ), principio de incertidumbre (QM del usuario — NO es contenido de esta asignatura, solo se cita).
- **Habilita:**
  - → **Nota 13p** (Number of States with Less than a given E): el conteo explícito de estados de una partícula en caja 3D y el volumen de la N-esfera, que la Nota 13 deja en el arranque (págs. 10–11).
  - → **Nota 13pp** (The Gamma Function): herramienta matemática usada por 13p para el volumen de la N-esfera.
  - → **Nota 15** (Statistical Calculation of the Entropy of an Ideal Gas): la frase de transición «Statistical calculation of the entropy of an ideal gas» ya está ESCRITA al final de la pág. 10 de la Nota 13 — continuidad literal.
  - → **Nota 16** (The Concept of an Ensemble): el concepto «Ensemble» ya aparece en la lista de conceptos importantes de la pág. 2.
- Duplicaciones/continuaciones: ninguna en este lote; la parte de gas ideal (págs. 10–11) es el inicio literal de la Nota 15.
- La nota también conecta hacia adelante con la discusión de $\sigma_0$ (división por celda) que reaparece con $h^{3N}$ en la pág. 9.

## E. Metodología del profesor (aportes de ESTA nota)

- **Arranque dual micro/macro:** abre el curso con el contraste Termodinámica (empírica, macroscópica) ↔ Mecánica Estadística (microscópica, deductiva) — páginas 1–2; misma estructura motivadora que usa al presentar cada tema grande.
- **Lista de conceptos declarada por adelantado** (pág. 2): Microstate · Number of microstates · Ensemble · Probability densities · Phase space — anticipa el índice del curso.
- **Postulados explícitos y etiquetados:** escribe «Postulate:» (pág. 7) y «Ergodic hypothesis» (pág. 2) — marca qué es suposición y qué es derivación.
- **Ejemplo numérico ancla:** enumeración de repartos de E=5 entre dos subsistemas (pág. 7) — el conteo abstracto se hace tocable antes de la fórmula.
- **Diagramas geométricos como andamio:** elipse del oscilador (pág. 3), cubos para $d^3q$ (págs. 4, 9), caja «closed system» (pág. 7), esfera en el espacio de momentos (pág. 11).
- **Recuadros y subrayados para resultados clave:** $S=k\ln\Omega$ (pág. 8), $h^{3N}$ (pág. 9), $\Gamma(1)=1$ estilo (en 13pp) — el código visual de «esto es resultado que hay que memorizar».
- **Autocorrecciones visibles (tachones):** en págs. 2, 3, 10, 11 (tentativa de coordenadas esféricas tachada en la 11) — piensa en vivo.
- **Analogía clásica para justificar técnica nueva:** el área de la esfera como derivada del volumen (pág. 6) antes de usarla en 6N dimensiones.
- **Bilingüe:** títulos/términos técnicos en inglés (number of microstates, phase space, closed system, third law), desarrollo en inglés con estructura de apunte europeo (ct. = constante).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el puente entre la descripción microscópica (N partículas con posiciones y momentos) y las cantidades macroscópicas; el concepto de microestado; cómo CONTAR microestados con la energía; la entropía como logaritmo de ese conteo.

**Lagunas didácticas detectadas (qué habrá que desarrollar en la web):**
1. **Por qué R^{6N}:** el apunte da la cuenta de dimensiones muy rápido; conviene una explicación visual (cada partícula aporta 6 números; N partículas → 6N) y el contraste: 1 mol ≈ 10²³ partículas → ~10²³·6 dimensiones — magnitud del espacio.
2. **Ecuaciones de Hamilton:** se usan sin nombre y sin motivación; el material didáctico debería mostrar de dónde salen (o al menos qué dicen físicamente: «el flujo en el espacio de fases»).
3. **Corchete [A,H]:** el apunte lo introduce sin nombre («Poisson»); explicar que es la forma clásica del commutator y que $[H,H]=0$ = conservación.
4. **La elección superficie vs volumen (Cavalieri):** el paso «calcular σ(E) es difícil, mejor ω(E)» merece una figura explicando la capa $E\to E+\Delta E$ y por qué $\sigma=\partial\omega/\partial E$ — con la analogía de la esfera 3D que el profesor ya insinúa (¡reutilizable tal cual!).
5. **La deducción S ∝ ln Ω:** el argumento «ambas se maximizan y ambas son extensivas ⇒ proporcionales» es comprimido; en la web conviene desarrollarlo en pasos: aditividad de Ω (multiplicación) → aditividad de ln Ω → paralelismo con S → S = k ln Ω con k fijada por acuerdo con la Termodinámica (qué mide k).
6. **El papel de $\sigma_0$ y luego $h^{3N}$:** el apunte dice «no hace falta fijar σ₀» y después resuelve con celdas cuánticas; la web debería unificar la historia: al final la celda ES $h^{3N}$ (por qué Heisenberg fija el tamaño mínimo).
7. **La forma de la tercera ley:** interpretar S(T=0)=0 requiere el supuesto «solo hay UN estado fundamental» (degeneración); el apunte lo da por obvio — matiz didáctico importante (sistemas con degeneración residual: S residual).
8. **Notación:** $d\omega$ vs $\omega(E)$ vs $W$-like symbols: cuidado con la colisión de símbolos en la implementación (usar LaTeX coherente).

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Contar microestados de un sistema pequeño (2 partículas × 2 niveles discretos) con energía fija — versión «tocable» del ejemplo E=5 del profesor.
2. Para el oscilador armónico 1D: dibujar la elipse de energía en el plano (q,p); computar el área encerrado $\oint p\,dq = E/\nu$ (apuntando a que el área/celda cuantifica estados — puente hacia h).
3. Verificar con la esfera ordinaria: dado $\omega(R)=4\pi R^3/3$, recuperar $\sigma(R)$; luego aplicar el mismo patrón a la N-esfera (enlaza con 13p).
4. Argumento de maximización: dos sistemas con $\Omega_1,\Omega_2$: demostrar que el equilibrio ($d\ln\Omega=0$) requiere $d\ln\Omega_1=-d\ln\Omega_2$ e interpretar (embrión de temperatura común — puente hacia Nota 16/17).

**Conceptos que requerán desarrollo progresivo adicional:** espacio de fases, hipótesis ergódica (solo nombrada), ensamble (solo listada), significado físico de la constante de Boltzmann.
