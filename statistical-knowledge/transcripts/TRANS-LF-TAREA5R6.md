# Transcripción VLM — Tarea 5 resuelta — extracto (6) (Lote Final)
**Origen:** PDF · 20 páginas · MD5: 92618b469b49100b35e0ee3b1a20d1b7 · Archivo: `Páginas desdeTarea5_Resuelta (6).pdf` · Modelo: z-ai vision · Transcripción fiel con LaTeX

--- 
### [tarea5-r6 · page-01]

Yachay Tech University

# Tarea 5: Soluciones
# y Explicaciones

Gas de Fermi Ideal, Gas de Bose Ideal y Condensación de Bose–Einstein

| | |
|---|---|
| Curso: | Statistical Physics — ECFN 1008 |
| Profesor: | Eduardo V. Ludeña |
| Periodo: | II SEM 2026 |
| Tarea: | Homework 5 (Hand-in: 26 de noviembre) |

--- 
### [tarea5-r6 · page-02]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# Parte I. La caja de herramientas: todo el cálculo que necesitas

Antes de tocar un solo problema, seamos honestos: esta tarea usa SEIS operaciones matemáticas, una y otra vez, en distinto disfraz. Si las dominas aquí, el resto del documento se lee casi como un periódico. Cada herramienta viene con su enunciado en palabras, un ejemplo de uso real de la tarea, y la señal de "aquí la vas a necesitar". Están ordenadas de la más amigable a la más exótica. Tómate veinte minutos con esta parte y luego los problemas se vuelven mucho más llevaderos.

> **Concepto: Herramienta 1 — Cambiar una integral a esferas (coordenadas polares)**
>
> ¿Para qué? Las partículas tienen un momento p con tres componentes (pₓ, p_y, p_z), y casi todas las integrales de la tarea son sobre "todos los momentos posibles". Pero como la energía solo depende del MÓDULO p (la longitud del vector, no su dirección), no necesitamos distinguir direcciones: sumamos por capas esféricas. La capa entre p y p+dp es una cáscara esférica de volumen 4πp²dp. La receta: d³p → 4πp²dp, y la bola completa p ≤ p_F se integra de 0 a p_F.

$$\int_{\text{esfera}} d^3 p = \int_0^{p_F} 4\pi\, p^2\, dp = \frac{4\pi\, p_F^3}{3}$$

El 4πp² es el área de la cáscara; el dp su grosor. ¿La reconoces? Es el mismo truco de calcular el volumen de una esfera por cáscaras de cebolla: $4\pi^2 dr = 4\pi R^3/3$. Aquí la usas en el Problema 1 (llenar la bola de Fermi) y en el Problema 9 (la energía de los bosones). No hay más misterio.

> **Concepto: Herramienta 2 — La serie geométrica infinita**
>
> ¿Para qué? En el Problema 6 hay que sumar 1 + x + x² + x³ + ⋯ hasta el infinito, donde x es un número entre 0 y 1 (cada término es más chico que el anterior, por eso la suma no explota). El resultado cerrado es la fórmula más útil de la escuela:

$$\sum_{n=0}^{\infty} x^n = 1 + x + x^2 + x^3 + \cdots = \frac{1}{1-x} \qquad (|x| < 1)$$

¿Por qué es cierto? Multiplica la suma S por x: xS = x + x² + x³ + ⋯ = S − 1 (todo se corre un casillero). Entonces xS = S − 1, y despejando: S = 1/(1−x). ¿Dónde la vas a usar? En

2

--- 
### [tarea5-r6 · page-03]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

el Problema 6: la función de partición de cada nivel de un gas de bosones ES literalmente esa suma (porque un nivel puede tener 0, 1, 2, ... ocupantes, y el peso de cada configuración es una potencia de x). De ahí sale la distribución de Bose entera en cuatro líneas.

> **Concepto: Herramienta 3 — El cambio de variable x = βp²/2m**
>
> ¿Para qué? Las integrales de la parte de Bose traen un denominador e^(βp²/2m) − 1 que no se puede integrar tal cual en la variable p. El truco de la tarea es bautizar todo el exponente con una letra sola, x = βp²/2m, y convertir el integrando en una función estándar de x. Es un simple cambio de ropa:

$$x \equiv \frac{\beta p^2}{2m} \quad \Rightarrow \quad p = \sqrt{2mk_{\mathrm{B}}T\,x}\,, \qquad p^2\, dp = \frac{(2mk_{\mathrm{B}}T)^{3/2}}{2}\, x^{1/2}\, dx$$

Fíjate cómo el factor p²dp se convierte en (constante)·x^(1/2)dx: la constante $(2mk_{BT})^{3/2}/2$ sale de la regla de la cadena al derivar p = √(2mk_BT·x). La parte variable queda x^(1/2)dx, que es la que conocemos. Este cambio lo usas en los Problemas 7, 9 y 10 — de hecho es LA razón por la que aparecen los números ζ(3/2) y ζ(5/2): salen de evaluar las integrales estándar resultantes (Herramienta 5).

> **Concepto: Herramienta 4 — El binomio de Newton de primer orden**
>
> ¿Para qué? En el Problema 4 hay que despejar μ de una ecuación donde μ aparece elevado a una potencia fraccionaria. El truco estándar de la física cuando algo está "cerca de 1": levantar (1 + cosita) a una potencia ≈ 1 + (potencia)·(cosita), si la cosita es chiquita:

$$(1+x)^{\alpha} \approx 1 + \alpha\, x \qquad (|x| \ll 1)$$

Ejemplo concreto de la tarea: $(1 + t^2)^{3/2} \approx 1 + (3/2)t^2$ cuando t = k_BT/E_F es pequeño (frío). Es la versión de dos líneas del " cortar la serie de Taylor en el primer término". Con esto despejas μ(T) en el Problema 4 sin sudar. Nota: el exponente puede ser fracción, como 3/2 o 2/3; la regla es la misma, solo multiplica.

> **Concepto: Herramienta 5 — Las integrales de Bose (la familia Γ·ζ)**
>
> ¿Para qué? Después del cambio de variable de la Herramienta 3, TODAS las integrales de la mitad de Bose tienen la misma forma: el numerador es una potencia de x y el denominador es e^x − 1. La fórmula cerrada de esa familia es un resultado matemático clásico:

3

--- 
### [tarea5-r6 · page-04]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

$$\int_0^{\infty} \frac{x^{\nu-1}}{e^x - 1}\, dx = \Gamma(\nu)\,\zeta(\nu) \qquad (\nu > 1)$$

Γ (gamma de Euler) y ζ (zeta de Riemann) son simplemente los nombres de dos colecciones de números especiales; tú solo los consultas. Los que usa esta tarea son Γ(3/2) = √π/2, Γ(5/2) = (3/4)√π, ζ(3/2) = 2.612 y ζ(5/2) = 1.341. Por ejemplo, la integral con $x^{1/2}$ da Γ(3/2)ζ(3/2) = (√π/2)·2.612 (esa aparece en el Problema 7) y la de $x^{3/2}$ da Γ(5/2)ζ(5/2) = (3/4)√π·1.341 (esa en el Problema 9). Lo único que NO hay que hacer es derivar estas fórmulas: son de la caja.

[boxed text]
**Concepto: Herramienta 6 — Leer la fórmula de ocupación con calma**

¿Para qué? Toda la tarea gira alrededor de UNA fórmula, la ocupación media $\bar{\mathrm{n}}(\varepsilon)$ de un nivel de energía ε. Viene del ensamble gran canónico (Problema 6, y el anexo). Dicen que es "difícil"; en realidad se lee en voz alta así: "cuántas partículas viven en promedio en el asiento de energía ε, si la temperatura es T y el potencial químico es μ". Solo cambia el signo del final según el carácter de la partícula:
[/boxed text]

$$\bar{n}^{\,B}\big(\varepsilon\big) = \frac{1}{e^{\beta(\varepsilon\ -\ \mu)} - 1} \qquad \bar{n}^{\,F}\big(\varepsilon\big) = \frac{1}{e^{\beta(\varepsilon\ -\ \mu)} + 1}$$

Léelas juntas y compáralas: para bosones (−1) la fracción puede ser mayor que 1 (amontonarse permitido) y de hecho explota cuando ε = μ; para fermiones (+1) la fracción NUNCA pasa de 1 (Pauli: máximo un ocupante, o dos contando los dos espines). Ese pequeño signo es literalmente toda la diferencia entre la primera y la segunda mitad de tu tarea. Cuando una de estas dos fórmulas aparezca en un problema, no hay nada nuevo que entender: solo se está reciclando.

**Cómo estudiar este documento (plan de 3 pasos).** Primero, lee la Parte I completa una vez sin lápiz: son solo seis herramientas. Segundo, por cada problema copia el bloque SOLUTION en inglés (es lo que entregas) y luego lee su EXPLICACIÓN con calma, ecuación por ecuación, usando las Herramientas como diccionario. Tercero, responde la autopueba de cada problema sin mirar; si fallas dos, vuelve a leer solo esa explicación. Las preguntas de las autopuebas están elegidas para sonar como las del profesor.

4

--- 
### [tarea5-r6 · page-05]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# Parte II. Los conceptos físicos, desde cero

La Parte I te dio el cómo (matemática). Esta te da el qué (física). Son los seis conceptos que cualquiera que no haya visto nunca mecánica cuántica ni estadística necesita, explicados con analogías de la vida diaria, cada uno con la ecuación mínima que lo acompaña y la señal de dónde reaparece en la tarea. Si algo de aquí ya te lo sabes, salta sin culpa. Y a mitad de camino, una sección aparte demuestra de dónde sale la celda $(2\pi\hbar)^3/V$ — el único ingrediente que hasta ahora tenías que aceptar por fe.

> **Concepto: Nivel de energía: la escalera de la caja**
>
> Una pelota en una cancha puede moverse con cualquier velocidad; una partícula CUÁNTICA encerrada en una caja de lado L no: la mecánica cuántica la obliga a moverse en "modos de vibración" permitidos, como una cuerda de guitarra que solo vibra a sus frecuencias propias. Cada modo permitido es un nivel de energía. Para una caja 3D, cada nivel se etiqueta con tres enteros positivos (uno por eje) y su energía es:

$$\varepsilon = \frac{\hbar^2 k^2}{2m}, \qquad k = \frac{2\pi}{L}\, n_x \quad (n_x = 1, 2, 3,\ \dots)$$

Nada más. k es el número de onda (a cuántas oscilaciones por metro "vibra" el modo) y ħ la constante de Planck dividida para 2π, el tornillo de conversión entre vibración y energía. Punto CLAVE para toda la tarea: niveles con etiquetas distintas pueden tener la MISMA energía (por ejemplo (1,2,3) y (3,2,1)): eso se llama degeneración y significa "más de un asiento al mismo precio". Y un punto aún más importante: como p = ħk, cada nivel es un punto de la malla en el espacio de momentos. Contar partículas y contar puntos de la malla es EL MISMO problema en toda la tarea.

> **Concepto: Estado cuántico: la etiqueta completa de un asiento**
>
> Un "estado cuántico" es la descripción COMPLETA de cómo está una partícula: su tripleta (nₓ, n_y, n_z) MÁS la orientación de su espín. Dos partículas en el mismo asiento espacial pero con espín distinto siguen estando en estados distintos. La densidad de asientos es lo que va a contar todo:

$$\Delta^3 k = \left(\frac{2\pi}{L}\right)^3 = \frac{(2\pi)^3}{V} \quad \text{(un estado por celda.)}$$

Léela así: en el espacio de momentos, cada estado ocupa una celdita de volumen $(2\pi\hbar)^3$/V. Caja más grande (V grande) → celdas más chicas → MÁS asientos disponibles por

5

--- 
### [tarea5-r6 · page-06]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

unidad de volumen de momento. Y la suma sobre estados se vuelve integral cuando la caja es macroscópica (los escalones están pegadísimos). Ese movimiento — sumar → integrar — lo hacen el Problema 1 (Fermi) y el 7 (Bose):

$$\sum_i f_i \;\rightarrow\; g_s \frac{V}{(2\pi)^3} \int f(\mathbf{k})\; d^3k$$

El prefactor gₛ es el número de orientaciones de espín (2 para espín 1/2). Está afuera de la integral porque no depende del momento. ¿Y de dónde sale la celdita $(2\pi\hbar)^3$/V? No es magia: la sección "¿De dónde sale la celda?" — justo después de los conceptos — la deduce desde De Broglie en tres pasos.

# | EXPLICACIÓN — el por qué, paso a paso (español)

La ecuación eq₂ es la única de toda la Parte II que hasta ahora te he pedido aceptar por fe: "cada estado ocupa $(2\pi\hbar)^3$/V". Nada de magia — sale de juntar dos ideas de mecánica cuántica: la dualidad onda-partícula de De Broglie y las condiciones de frontera de la caja. Vale la pena hacerlo una vez con calma, porque este mismo $(2\pi\hbar)^3$ reaparece en el Problema 1 (el radio del mar de Fermi), en el 7 (la T꜀ del condensado) y en cualquier texto de física estadística que abras.

**Paso 1 — la partícula es una onda.** De Broglie propuso que toda partícula lleva una onda asociada con momento p = ħ/λ. Como el número de onda se define k = 2π/λ y ħ = h/2π, el paquete completo se comprime en una sola línea:

$$p = \frac{h}{\lambda} \qquad k = \frac{2\pi}{\lambda} \qquad \Rightarrow \qquad p = \hbar\, k$$

**Paso 2 — la onda vive en una caja con paredes de papel tapiz.** Aquí está el truco que usa el apunte 26 (pág. 9): en vez de exigir que la onda muera en las paredes (paredes rígidas), se imaginan infinitas COPIAS de la caja pegadas lado a lado, como un patrón de papel tapiz que se repite. Para que la onda encaje sin costuras entre copia y copia, al recorrer la caja completa L debe volver al mismo valor: $\mathrm{e}^{\mathrm{i}\mathbf{k}\cdot\mathbf{L}} = \mathrm{e}^{\mathrm{i}\mathbf{k}\cdot 0} = 1$. Solo es posible si caben números ENTEROS de longitudes de onda por caja:

$$\mathrm{e}^{\mathrm{i}k_x L} = \mathrm{e}^{\mathrm{i}k_x \cdot 0} \qquad \Rightarrow \qquad k_x L = 2\pi\, n_x \qquad \Rightarrow \qquad k_x = \frac{2\pi}{L}\, n_x$$

Con p = ħk esto cuantiza el momento — y eq₃ es literalmente la fórmula que el enunciado del Problema 1 trae de regalo:

6

--- 
### [tarea5-r6 · page-07]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

$$p_x = \hbar\, k_x = \frac{2\pi\hbar}{L}\, n_x \qquad n_x = 0,\ \pm 1,\ \pm 2,\ \ldots$$

[Two-panel figure. Left panel: sinusoidal wave plot, y-axis labeled "$e^{ik_x x}$ (parte real)" with values from -1.5 to 1.5, x-axis labeled "posición $x$" from 0 to 6. Title above: "La onda debe repetirse tras $L$:" and "n longitudes de onda por caja → $k_x = 2\pi n_x/L$". A brown double-arrow labeled "$\lambda = L/n$" spanning the first wavelength; shaded region covering the first period. Dashed vertical lines at 2, 4, 6 with labels below: "copia 1", "copia 2", "copia 3". Right panel: row of dots along horizontal axis labeled "momento $p_x$" from -20 to 20. Title above: "Estados permitidos en el eje $p_x$:" and "un asiento cada $2\pi\hbar/L$". A red double-arrow labeled "$\Delta p_x = 2\pi\hbar/L$"; one dot at 0 circled in red, labeled "$n_x = 0$, $n_x = 1$" (in red); leftmost dots labeled "$n_x = -4$ ...".]

*Figura 1. Izquierda: la onda de De Broglie encajando en copias de la caja (condiciones periódicas — el "papel tapiz" del apunte 26, pág. 9); caben n longitudes de onda enteras por copia. Derecha: la consecuencia en el eje del momento p_x — un asiento cada 2πħ/L, con n_x = 0, ±1, ±2, ...*

**Paso 3 — el tamaño del cajón.** Entre un estado y el vecino (n_x → n_x + 1) el momento cambia exactamente un paso:

$$\Delta p_x = \frac{2\pi\hbar}{L}\,(n_x + 1) - \frac{2\pi\hbar}{L}\, n_x = \frac{2\pi\hbar}{L}$$

En 3D cada estado es una cajita cúbica de lados $\Delta p_x$, $\Delta p_y$, $\Delta p_z$ (todos iguales), y con V = L³ el volumen del cajón queda listo. Su inverso es EXACTAMENTE la eq_c2 que usé sin probar:

$$V_{\text{celda}} = \Delta p_x\, \Delta p_y\, \Delta p_z = \left(\frac{2\pi\hbar}{L}\right)^3 = \frac{(2\pi\hbar)^3}{V} \qquad \Longrightarrow \qquad \frac{1}{V_{\text{celda}}} = \frac{V}{(2\pi\hbar)^3}$$

**Paredes rígidas vs. papel tapiz — ¿y si el profesor usa la otra?** Con paredes rígidas de verdad (V = ∞, la onda muere en los bordes) caben medias ondas: k = πn/L con n = 1, 2, 3… y solo el octante positivo. La celda mide (π/L)³ — ocho veces más chica que la del papel tapiz — pero al contar solo 1/8 del espacio de momentos el total de asientos por unidad de volumen de k es el MISMO: es un 1/8 por 8, no un "factor de 2 que se compensa" (ese error es fácil: en 1D sí es 2, pero en 3D es 8). Lo verifiqué contando estados exactos en una bola k_F·L = 126 (script scripts/check_cell_volume.py): rígidas y periódicas dan las mismas 33 500 celdas de la fórmula continua, con errores de −5.7 % y +0.3 % respectivamente (la rígida pierde en la cáscara, corrección de superficie que muere cuando L → ∞).

7

--- 
### [tarea5-r6 · page-08]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

Y un hallazgo que te puede salvar en el oral: el apunte 26 MEZCLA las dos convenciones. En la pág. 8 impresa declara el potencial de paredes rígidas — "V(x,y,z) = 0 dentro de la caja, ∞ otherwise", con su cubo dibujado — pero luego escribe la cuantización del papel tapiz: $\mathrm{k_x = (2\pi/L)n_x}$, con $\mathrm{\epsilon_x = 4\pi^2\hbar^2 n_x'^2/2mL^2}$ (el espectro periódico; el de paredes rígidas llevaría $\pi^2$ en vez de $4\pi^2$), y en la pág. 9 convierte la suma con $(2\pi)^3$. Es una inconsistencia inofensiva y comunísima en notas de física estadística — la densidad de estados sale igual, como acaba de demostrar el conteo — pero si te preguntan "¿de dónde sale el $2\pi$?", la respuesta defendible es condiciones periódicas, y conviene saber que el potencial de tu propio apunte dice otra cosa. Páginas para contrastarlas tú: "26 The Ideal Fermi Gas.pdf", impresas 8 y 9 (1ª y 2ª del PDF).

Bonus que conecta con tu mitad de Bose: solo la convención del papel tapiz tiene el estado n = 0 (p = 0, ε = 0). Con paredes rígidas el piso sería n = 1 con ε > 0. Ese asiento del piso — el momento exactamente cero — es el que se vuelve macroscópico en el BEC (el $\mathrm{N_0}$ = z/(1−z) del apunte 30, pág. 6): los problemas de Bose viven cómodos en el papel tapiz precisamente por eso. Con la celda demostrada, sigue el concepto que le faltaba: cuántos electrones caben por celda.

[boxed text]
**Concepto: Espín: la etiqueta de fábrica**

El espín es una propiedad interna que algunas partículas traen de fábrica, como el color de un caramelo. No se elige ni se apaga. Viene en valores fijos: los electrones, protones y neutrones traen s = 1/2; los fotones s = 1; los átomos de rubidio-87 (los del Nobel de Cornell y Wieman que verás en el Problema 7) traen s = 0 en su estado base... y curiosamente se comportan como bosones pesados. La regla de asientos que importa es la degeneración de espín:
[/boxed text]

$$g_s = 2s + 1 = 2 \qquad \left(s = \tfrac{1}{2}\right)$$

Para s = 1/2 son 2 asientos (↑ y ↓), y cada asiento obedece Pauli por separado: por eso en cada "celda" de momento caben exactamente 2 electrones. Ese 2 aparece una sola vez en toda la tarea (Problema 1) y no hay que pensar más en él: ya está contado.

[boxed text]
**Concepto: Principio de exclusión de Pauli: la regla de convivencia**

Es la única regla de convivencia de esta tarea, y decide TODO: los FERMIONES (espín semientero, como el electrón) no pueden compartir estado — dos electrones idénticos jamás tienen la misma tripleta Y el mismo espín. Los BOSONES (espín entero) no
[/boxed text]

8

--- 
### [tarea5-r6 · page-09]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[texbox]
tienen ninguna prohibición: pueden amontonarse en un solo asiento todos los que quieran. Consecuencias gemelas: llenar la escalera escalón por escalón (fermiones → Problemas 1–5, el mar de Fermi y la presión de degeneración) o dejar que caigan todos al escalón más bajo cuando hace frío (bosones → Problemas 6–10, la condensación). Sugerencia de memoria: F de Fermi = F de fila obligatoria; B de Bose = B de bailarina amontonada.
[/texbox]

**Concepto: Ensamble: el truco estadístico de Gibbs**

[boxed section]
¿Para qué sirve un ensamble? Para promediar. Queremos predecir lo que MIDE un termómetro (un promedio en el tiempo), pero calcular trayectorias exactas de $10^{23}$ partículas es imposible. Gibbs propuso: imagina un millón de copias idénticas del sistema en las mismas condiciones; el promedio que quieres es el promedio sobre ese millón de copias (ensamble), y la estadística te dice qué fracción de copias está en cada estado. Los tres ensambles clásicos (microcanónico, canónico, gran canónico) se desarrollan en el Anexo; para los problemas solo necesitas su producto estrella, la ocupación media de un nivel:
[/boxed section]

$$\bar{n}_i^{\mathrm{B}} = \frac{1}{e^{\beta(\varepsilon_i - \mu)} - 1} \qquad \bar{n}_i^{\mathrm{F}} = \frac{1}{e^{\beta(\varepsilon_i - \mu)} + 1}$$

Las dos fórmulas de la Herramienta 6: la de arriba (−1) cuenta bosones, la de abajo (+1) fermiones. El Problema 6 la deduce desde cero para bosones; el resto de la tarea la usa.

**Concepto: Los símbolos que van a llover**

[boxed section]
β = 1/(k_B T): la temperatura invertida, siempre en los exponentes (β chico = caliente). μ (potencial químico): el "precio de admisión" por partícula; se ajusta hasta que el número de partículas dé el que quieres (más μ → más partículas). z = e^{βμ} (fugacidad): la misma μ pero en versión conveniente que usa el profesor, siempre 0 < z < 1 en esta tarea. λ_T (longitud de onda térmica): el tamaño del borrón cuántico de cada partícula a temperatura T — cuando los borrones se solapan (nλ_T³ ~ 1) el gas ya no es clásico. ζ y Γ: números de la caja matemática (Herramienta 5):
[/boxed section]

$$\beta = \frac{1}{k_{\mathrm{B}}T}, \qquad z = e^{\beta\mu}, \qquad \lambda_T = \frac{h}{\sqrt{2\pi m k_{\mathrm{B}}T}} = \sqrt{\frac{2\pi\hbar^2}{m k_{\mathrm{B}}T}}$$

$$\zeta(3/2) = 2.612 \qquad \zeta(5/2) = 1.341 \qquad \Gamma(3/2) = \frac{\sqrt{\pi}}{2}$$

9

--- 
### [tarea5-r6 · page-10]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

Con las Herramientas de la Parte I y estos seis conceptos, ya puedes leer TODA la tarea. El Anexo desarrolla los ensambles completos; léelo al final, no antes.

## Problema 1. Fermi Energy at T = 0

[boxed text]
*Considerar un gas ideal de fermiones no relativistas de espín 1/2 confinado en un volumen V. (a) Mostrar que a temperatura cero $N = 2 \cdot V/(2\pi)^3 \cdot \int d^3p$ con $|p| \leq p_F$. (b) Deducir $E_F = \hbar^2/(2m) \cdot (3\pi^2 n)^{2/3}$, con $n = N/V$.*
[/boxed text]

## SOLUTION — write this on your homework (English)

(a) At T = 0 the Fermi–Dirac occupation is a step function: it equals 1 for $\varepsilon < E_F$ and 0 above, so every state inside the Fermi sphere is filled and every state outside is empty. In the momentum-space lattice each quantum state occupies a cell of volume $(2\pi\hbar)^3$/V, and the spin degeneracy $g_s$ = 2 provides two particles per cell (spin up and spin down). Therefore the number of particles is twice the number of lattice cells inside a sphere of radius $p_F$:

$$N = 2\,\frac{V}{(2\pi\hbar)^3}\int_{p\,\leq\,p_F} d^3p \qquad (\|\mathbf{p}\| \equiv p)$$

The integrand is constant on the sphere, so the integral equals the sphere volume (Tool 1), giving

$$N = 2\,\frac{V}{(2\pi\hbar)^3}\,\frac{4\pi p_F^3}{3} = \frac{V\,p_F^3}{3\pi^2\hbar^3}$$

(b) Solving for the density n = N/V (chain of powers of ten shown below for the numerical check):

$$n = \frac{p_F^3}{3\pi^2\hbar^3} \qquad \Rightarrow \qquad p_F = \hbar\,(3\pi^2 n)^{1/3}$$

$$p_F^3 = 3\pi^2\hbar^3\,n \qquad \Rightarrow \qquad p_F = \hbar\,(3\pi^2 n)^{1/3}$$

The Fermi energy is the kinetic energy of the last filled state, so with ε = p²/2m:

$$E_F = \frac{p_F^2}{2m} = \frac{\hbar^2}{2m}\,(3\pi^2 n)^{2/3}$$

10

--- 
### [tarea5-r6 · page-11]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# EXPLICACIÓN — el por qué, paso a paso (español)

Primero, para despejar la confusión: "gas de Fermi" no es ningún gas raro; es solo un montón de partículas que obedecen Pauli (por ejemplo, los electrones de un metal) y que no se molestan entre sí (eso significa "ideal"). La imagen mental correcta es la de la escalera de la Parte II: llega el momento de acomodar N electrones en ella. Por Pauli, cada asiento admite solo 2 electrones (espín ↑ y ↓: son dos estados distintos); el asiento siguiente, otros 2; y así. Los electrones van llenando pisos ascendentes hasta agotarse. El último piso ocupado es $\mathrm{E}_F$, y en el espacio de momentos los asientos ocupados forman una bola de radio $\mathrm{p}_F$: el "mar de Fermi". La Figura 2 lo muestra como rebanada 2D.

[Figure: plot titled "Rebanada del espacio de momentos: la esfera de Fermi (cada punto = un estado; Pauli: 2 electrones por punto)". Axes labeled $p_x$ (horizontal, -4 to 4) and $p_y$ (vertical, -4 to 4). Grid of points: filled dark blue dots inside a red circle, open light blue circles outside. A red arrow labeled $p_F$ points from the origin to a circled red dot on the circle boundary. Labels inside the plot: "mar de Fermi (ocupado: ≤ $p_F$)", "último ocupado = 2 electrones (↑ ↓): el "escalón" llega aquí" [with arrow pointing to the circled red dot], "estados vacíos".]

*Figura 2. La esfera de Fermi, en rebanada del espacio de momentos. Cada punto es un estado; los azules (dentro de la esfera de radio p_F) están ocupados con 2 electrones cada uno (↑↓); los de afuera, vacíos. El estado marcado en rojo es el último ocupado.*

Precisión de fuente para cuando vayas a revisar: en el apunte "26 The Ideal Fermi Gas.pdf", pág. 14 impresa (la 7ª página del PDF), el profesor define el mar de Fermi en TEXTO, sin dibujo: "All states with $|\mathbf{k}| \leq \mathbf{k}_F$ form the 'Fermi sea' or the 'Fermi sphere'; the

11

--- 
### [tarea5-r6 · page-12]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

states with $|k| = k_F$ lie on the Fermi surface". La Figura 2 es un remake mío de esa definición (rebanada 2D porque el papel es plano). El gráfico a mano que sí trae la pág. 13 de ese apunte es el escalón $n_{FD}(\epsilon)$ a T = 0, que verás pegado en el Problema 4.

**Lectura simbólica de la ecuación (a).** N = 2·V/(2πħ)³ · ∫d³p se lee de derecha a izquierda: "toma TODOS los puntos del espacio de momentos dentro de la bola de radio $p_F$ (la integral), multiplícalos por la densidad de asientos V/(2πħ)³ (cuántas celditas caben por unidad de volumen de momento — eq₂), y duplica por los dos espines (el 2 de la eq₃)". Cada símbolo es literalmente un asiento siendo contado. La integral no se toca: el integrando vale 1 en toda la bola (ocupación llena) y 0 afuera (vacía), así que la cuenta de puntos es el volumen de la bola: la Herramienta 1 la convierte en $4\pi p_F{}^3/3$.

**El álgebra de (b), paso entero (sin saltos).** De (a): N = 2·V·4πp_F³/(3·(2π)³ħ³) = V·p_F³/(3π²ħ³) — el 2 y el 4π se combinaron con $(2\pi)^3 = 8\pi^3$ en 4π/4π³ = 1/π². Divide por V: n = p_F³/(3π²ħ³). Despeja $p_F{}^3 = 3\pi^2\hbar^3 n$, toma raíz cúbica: $p_F = \hbar(3\pi^2 n)^{1/3}$ (eq_{p1x}). Ahora eleva al cuadrado y divide entre 2m para pasar a energía (ε = p²/2m): $E_F = \hbar^2(3\pi^2 n)^{2/3}/2m$ (eq_{p1d}). Listo: dos líneas de despeje y una raíz cúbica; no hay ningún paso que no puedas repetir con lápiz.

Sanity check gratis que puedes hacer mentalmente: si duplicas la densidad n (mismo metal, comprimido al doble de denso), la bola de Fermi crece como $2^{1/3} \approx 1.26$ en radio, y $E_F$ como $2^{2/3} \approx 1.59$ (verificado numéricamente). Tiene sentido: más gente en la misma escalera → el piso más alto ocupado queda más arriba, pero SUB-linealmente porque la bola engorda en 3D.

> **¿Entendiste? — autoprueba antes de seguir**
>
> **1.** ¿Por qué la integral de (a) no depende de la forma de la función de ocupación, solo de su valor 0 o 1?
>
> → ***Respuesta:** Porque dentro de la bola TODA ocupación vale 1 y afuera 0 (escalón a T = 0): el integrando es constante en la región, y la integral de una constante es la constante por el volumen de la región.
>
> **2.** ¿De dónde sale el factor 2 y por qué NO aparece en la mitad de Bose de la tarea?
>
> → ***Respuesta:** Es la degeneración de espín g_s = 2 (↑/↓) de partículas de espín 1/2. En los problemas de Bose no aparece porque los átomos de la tarea se toman sin degeneración de espín (g_s = 1).
>
> **3.** Si n se cuadruplica (×4), ¿cuánto crece E_F?
>
> → ***Respuesta:** $E_F \propto n^{2/3}$, así que crece $4^{2/3} = (2^2)^{2/3} = 2^{4/3} \approx 2.52$, no ×4.

12

--- 
### [tarea5-r6 · page-13]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# Problema 2. Ground-State Energy of the Fermi Gas

[boxed text] *Usando el resultado del Problema 1, mostrar que $U_0 = (3/5)\,N\!\cdot\! E_F$.*

## | SOLUTION — write this on your homework (English)

The ground-state energy is the sum of the kinetic energies of all filled states. Using the same counting as in Problem 1 (factor 2 for spin, one state per cell (2πħ)³/V), each particle at momentum p carries p²/2m, and Tool 1 turns the volume integral into a radial one:

$$U_0 = 2\,\frac{V}{(2\pi\hbar)^3}\int_{p\ \leq\ p_F} \frac{p^2}{2m}\,d^3p = \frac{V}{\pi^2\hbar^3}\int_0^{p_F} \frac{p^4}{2m}\,dp$$

The p⁴ integral gives p⁵/5, so

$$U_0 = \frac{V p_F^5}{10\pi^2 m\hbar^3} \qquad\Rightarrow\qquad \frac{U_0}{N} = \frac{3}{5}\,\frac{p_F^2}{2m} = \frac{3}{5}\,E_F$$

and therefore

$$U_0 = \frac{3}{5}\,NE_F$$

## | EXPLICACIÓN — el por qué, paso a paso (español)

La pregunta es “¿cuánta energía total tiene la escalera llena?”. Cada asiento p lleva energía cinética p²/2m; entonces la energía total es sumar p²/2m sobre todos los asientos ocupados. Fíjate que la única diferencia con el Problema 1 es el peso: antes contabas asientos (integral de d³p, cada asiento valía 1) y ahora ponderas cada asiento por su energía (integral de p²d³p, cada asiento vale p²/2m). Misma bola, misma Herramienta 1 para pasar a radiales: queda ∫p⁴dp/(2m), que da p_F⁵/(5·2m).

**El paso algebraico que suelen saltar (aquí, entero).** U₀ = V·p_F⁵/(10π²mħ³) (llévalo con lápiz: 2·4π/(2π)³ = 1/π² y el 1/2m se quedó adentro). Divide entre N = V·p_F³/(3π²ħ³) del Problema 1: los V y los π²ħ³ se cancelan (eq_{p₃ₓ}) y queda U₀/N = (3/10)·(p_F²/m) = (3/5)·(p_F²/2m) = (3/5)E_F. La cancelación vale la pena: comprueba que el 3 de arriba es el del 3π² del conteo y el 5 de abajo el del p_F⁵/5 de la integral.

¿Por qué 3/5 y no 1/2 (la mitad de la escalera, que suena justo)? Porque los asientos no valen todos igual: en la bola, el número de asientos entre p y p+dp crece como p²dp — hay MÁS asientos cerca de la superficie que cerca del centro. El promedio de p² sobre la bola

13

--- 
### [tarea5-r6 · page-14]

# Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

queda sesgado hacia arriba: $\langle p^2\rangle = (3/5)p_F^2$. Es la misma geometría que aparece al promediar $r^2$ sobre una esfera sólida (por eso una esfera de masa uniforme tiene momento de inercia $(2/5)mr^2$: pura geometría, misma canción). Con $E_F$ = 6.77 eV del Problema 3, la energía media por electrón es $(3/5)\cdot 6.77$ = 4.06 eV (verificado).

---

**¿Entendiste? — autoprueba antes de seguir**

**1.** ¿Qué cambia EXACTAMENTE entre el conteo del Problema 1 y el del Problema 2?

→ **Respuesta:** Solo el peso del integrando: $d^3p$ (contar asientos) se vuelve $(p^2/2m)d^3p$ (sumar la energía de cada asiento). La región de integración y la densidad de asientos son las mismas.

**2.** ¿Por qué la energía media es $(3/5)E_F$ y no $E_F/2$?

→ **Respuesta:** Porque la densidad de asientos crece con $p^2$: cerca de la superficie hay más asientos que cerca del centro, así que el promedio de $p^2$ queda por encima de $p_F^2/2$. $\langle p^2\rangle = (3/5)p_F^2$.

**3.** El condensado del Problema 8 tiene TODA su gente en $\varepsilon = 0$. ¿Cuál sería su $U_0/N$?

→ **Respuesta:** Cero: todas las partículas en el asiento de energía nula → energía total nula. El contraste con $(3/5)E_F$ muestra lo DRAMÁTICO que es tener o no tener a Pauli encima.

---

## Problema 3. Degeneracy Temperature

> *Para electrones en un metal con densidad* $n = 8\times 10^{28}\ m^{-3}$, *estimar la temperatura de Fermi.*

**| SOLUTION — write this on your homework (English)**

The Fermi temperature is just the Fermi energy expressed in temperature units (professor's notes 26, p. 15):

$$T_F \equiv \frac{E_F}{k_{\mathrm{B}}} = \frac{\hbar^2}{2mk_{\mathrm{B}}}\left(3\pi^2 n\right)^{2/3}$$

Substituting n = 8×10²⁸ m⁻³ and the electron mass m = 9.109×10⁻³¹ kg (numerically verified with CODATA constants):

$$E_F = (6.10\times 10^{-39})(1.78\times 10^{20})\ \text{J} = 1.08\times 10^{-19}\ \text{J}$$

$$E_F = 1.085\times 10^{-19}\ \text{J} \approx 6.77\ \text{eV} \qquad \Rightarrow \qquad T_F \approx 7.9\times 10^{4}\ \text{K}$$

So the Fermi temperature is of the order of 10⁵ K — about 80 000 K.

---

14

--- 
### [tarea5-r6 · page-15]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

# EXPLICACIÓN — el por qué, paso a paso (español)

Aquí casi no hay física nueva: es un cambio de unidades con dramatismo. $E_F$ es una energía (en julios o eV); $T_F$ responde “¿a cuántos grados equivale esa energía?”, usando el tornillo de conversión $E = k_B T$ con $k_B$ la constante de Boltzmann ($1.38\times10^{-23}$ J/K). El profesor lo define exactamente así en el apunte 26, pág. 15. Lo que el problema entrena es el músculo de “estimar órdenes de magnitud con potencias de diez”, que en el examen vale oro.

**La cadena de potencias de diez, escrita como se hace en la hoja de examen.** Empieza separando las constantes de los datos: $\hbar^2/2m = (1.055\times10^{-34})^2/(2\cdot9.11\times10^{-31}) = 6.10\times10^{-39}$ J·m² (elevar al cuadrado duplica el exponente: $10^{-34} \rightarrow 10^{-68}$, y dividir por $10^{-31}$ lo sube a $10^{-37}$; ahí está el salto que casi todos tienen mal). Luego $(3\pi^2 n)^{2/3}$: $3\pi^2 \approx 30$, así que $3\pi^2 n \approx 2.4\times10^{30}$ m⁻², y elevado a la 2/3 da $1.78\times10^{20}$ m$^{4/3}$. Multiplica las dos piezas (eq$_{p3x}$): $6.10\times10^{-39} \times 1.78\times10^{20} = 1.08\times10^{-19}$ J. En eV (divide entre $1.602\times10^{-19}$): 6.77 eV — el valor típico que citan los libros para los electrones de un metal simple a esa densidad. Finalmente $T_F = E_F/k_B = 1.08\times10^{-19}/1.38\times10^{-23} = 7.9\times10^4$ K. Cada eslabón es solo “multiplico/resto exponentes”.

El punto pedagógico es el más importante de los tres primeros problemas: 80 000 K es una temperatura absurda. La superficie del Sol está a 5 800 K; el filamento de una bomba vieja, a ~3 000 K. A temperatura ambiente (300 K) la razón $T/T_F$ es $300/79\,000 \approx 4\times10^{-3}$: para los electrones del metal estamos a temperatura “cero”. Incluso al rojo vivo el metal mantiene a sus electrones helados ($3\,000/79\,000 \approx 0.038$, verificado). Consecuencia: los electrones de un metal viven SIEMPRE como un gas de Fermi casi degenerado, y por eso el Problema 4 describe metales que tocas a diario, no una excentricidad de laboratorio.

> **¿Entendiste? — autopruueba antes de seguir**
>
> **1.** ¿Qué significa físicamente “$T_F$ = 80 000 K” si el metal está a 300 K?
>
> → ***Respuesta:*** Que la escala natural de energía de los electrones ($E_F$) equivale a una temperatura gigantesca: a 300 K la ocupación es prácticamente el escalón de T = 0. El gas es “degenerado”: su física la manda Pauli, no la temperatura.
>
> **2.** ¿Por qué se puede decir que a 300 K los electrones del metal están “a temperatura cero”?
>
> → ***Respuesta:*** Porque el criterio es comparativo: $T/T_F \approx 4\times10^{-3} \ll 1$. Las correcciones térmicas entran como potencias de ese numerito (Problema 4), o sea de milésimas.
>
> **3.** Si $E_F$ = 6.77 eV, ¿cuánto vale $E_F$ en julios?

15

--- 
### [tarea5-r6 · page-16]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

> → **Respuesta:** Multiplica por la carga del electrón: $6.77 \times 1.602\times10^{-19} \approx 1.08\times10^{-19}$ J (la eq**3b**).

# Problema 4. Low-Temperature Heat Capacity of a Fermi Gas

[boxed text] *Mostrar que para $T \ll T_F$: $C_V = (\pi^2/2)\cdot N\,k_B\,(T/T_F)$. (Sugerencia: usar la expansión de Sommerfeld.)*

## SOLUTION — write this on your homework (English)

Step 0 — the density of states, derived (not quoted). From Problem 1 the number of states below energy $\varepsilon$ is $N(\varepsilon) = V(2m\varepsilon)^{3/2}/3\pi^2\hbar^3$. The density of states is its derivative — differentiate the 3/2 power (the exponent 3/2 comes down, and $\varepsilon^{3/2-1} = \varepsilon^{1/2}$):

$$g(\varepsilon) = \frac{dN}{d\varepsilon} = \frac{d}{d\varepsilon}\left[\frac{V(2m)^{3/2}}{3\pi^2\hbar^3}\,\varepsilon^{3/2}\right] = \frac{V(2m)^{3/2}}{2\pi^2\hbar^3}\,\varepsilon^{1/2}$$

Check the normalization: integrating g from 0 to $E_F$ must return N at T = 0, and that fixes the prefactor in terms of N and $E_F$ (this is why g can be written without V, m and $\hbar$):

$$N = \int_0^{E_F} g(\varepsilon)\, d\varepsilon = \frac{V(2mE_F)^{3/2}}{3\pi^2\hbar^3} \qquad \Rightarrow \qquad \frac{V(2m)^{3/2}}{2\pi^2\hbar^3} = \frac{3N}{2\,E_F^{3/2}}$$

Step 1 — keep N fixed: apply Sommerfeld to N. The number of particles is the integral of the occupation n(ε) against g(ε). Sommerfeld (eq**4b**) with $\varphi = g \propto \varepsilon^{1/2}$ gives the hard part $\int_0{}^\wedge\mu = (2/3)g(\mu)\mu$, plus the curvature term $(\pi^2/6)(k_B T)^2 g'(\mu)$ — and $g'(\mu) = g(\mu)/2\mu$ because $g \propto \varepsilon^{1/2}$:

$$N(T) = \int_0^\infty \frac{g(\varepsilon)}{e^{\beta(\varepsilon - \mu)} + 1}\, d\varepsilon \;\overset{\text{Somm.}}{=}\; \frac{2}{3}\, g(\mu)\,\mu + \frac{\pi^2}{6}\left(k_B T\right)^2 g'(\mu) + \cdots$$

Insert the prefactor $(3N/2E_F^{3/2})$ from Step 0, divide both sides by N, and write everything in units of $E_F$ with $t \equiv k_BT/E_F$ — the condition $N(T) = N$ becomes:

$$N = \frac{3N}{2E_F^{3/2}}\left[\mu^{3/2} + \tfrac{\pi^2}{8}(k_B T)^2\,\mu^{-1/2} + \cdots\right] \qquad \Rightarrow \qquad 1 = \left(\tfrac{\mu}{E_F}\right)^{3/2} + \tfrac{\pi^2}{8}\, t^2 \left(\tfrac{\mu}{E_F}\right)^{-1/2} \;\;\; (t \equiv k_BT/E_F)$$

Now solve for μ. Name x = μ/E_F; multiply both sides of $1 = x^{3/2} + (\pi^2/8)t^2 x^{-1/2}$ by $x^{1/2}$ to clear the negative exponent:

$$x \equiv \mu/E_F:\quad 1 = x^{3/2} + \tfrac{\pi^2}{8}\, t^2\, x^{-1/2} \qquad \Rightarrow \qquad x^{3/2} = 1 - \tfrac{\pi^2}{8}\, t^2\, x^{-1/2}$$

16

--- 
### [tarea5-r6 · page-17]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

so $\mathrm{x}^{3/2}(1 + (\pi^2/8)t^2\mathrm{x}^{-3/2}) = \mathrm{x}^{1/2}$, and dividing by $\mathrm{x}^{1/2}$: $\mathrm{x}(1 + (\pi^2/8)t^2\mathrm{x}^{-3/2}) = 1$. To order t² the correction inside can be evaluated at x = 1 (errors are O(t⁴)), so:

$$x^{3/2}\left(1 + \frac{\pi^2}{8}\, t^2\, x^{-3/2}\right) \quad\Rightarrow\quad x = \left(1 + \frac{\pi^2}{8} t^2\right)^{-2/3} \quad \text{(tras multiplicar por } x^{3/2}\text{)}$$

Expand with the first-order binomial (Tool 4), $(1+\mathrm{u})^{-2/3} \approx 1 - (2/3)\mathrm{u}$ — the exponent multiplies the small thing:

$$x = \left(1 + \frac{\pi^2}{8} t^2\right)^{-2/3} \approx 1 - \frac{2}{3}\frac{\pi^2}{8} t^2 = 1 - \frac{\pi^2}{12} t^2 \qquad \text{(binomial : } (1+u)^{-2/3} \approx 1 - \frac{2}{3}u\text{)}$$

$$\mu(T) = E_F\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right]$$

Step 2 — the internal energy. Same recipe with φ = εg ∝ ε^{3/2}: Sommerfeld gives the hard part (2/5)g(μ)μ² plus the curvature term, where (εg)' = (3/2)ε^{1/2}·(3N/2E_F^{3/2}) evaluated at μ:

$$U(T) = \int_0^\infty \frac{\varepsilon\, g(\varepsilon)}{e^{\beta(\varepsilon - \mu)} + 1}\, d\varepsilon = \frac{2}{5}\, g(\mu)\, \mu^2 + \frac{\pi^2}{6}(k_{\mathrm{B}} T)^2\,[\varepsilon g(\varepsilon)]\varphi_\mu + \cdots$$

Insert the prefactor and collect powers of μ (2/5 + π²/8 = 5π²/12·(μ/E_F)^{1/2}… factor out (3/5)NE_F):

$$U = \frac{3N}{2\,E_F^{3/2}}\left[\frac{2}{5}\mu^{5/2} + \frac{\pi^2}{4}(k_{\mathrm{B}} T)^2\, \mu^{1/2} + \cdots\right] = \frac{3}{5}NE_F\left(\frac{\mu}{E_F}\right)^{1/2}\left[\left(\frac{\mu}{E_F}\right)^2 + \frac{5\pi^2}{12} t^2\right]$$

Finally substitute μ(T) from Step 1: each factor of (μ/E_F)^{1/2} contributes $1 - (\pi^2/24)t^2$ via the binomial (exponent 1/2 → coefficient 1/2 × π²/12), and keeping only O(t²):

$$\left(\frac{\mu}{E_F}\right)^{1/2}\!\left[\left(\frac{\mu}{E_F}\right)^2 + \frac{5\pi^2}{12} t^2\right] \approx \left(1 - \frac{\pi^2}{24} t^2\right)\left(1 + \frac{5\pi^2}{12} t^2\right) \approx 1 + \frac{5\pi^2}{12} t^2 - \frac{\pi^2}{24} t^2 = 1 + \frac{3\pi^2}{8} t^2$$

$$U(T) = \frac{3}{5}\, NE_F\left[1 + \frac{5\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right]$$

Step 3 — differentiate with respect to T:

$$C_V = \left(\frac{\partial U}{\partial T}\right)_V = \frac{\pi^2}{2}\, Nk_{\mathrm{B}}\, \frac{T}{T_F}$$

# EXPLICACIÓN — el por qué, paso a paso (español)

Este es el problema más denso de la mitad de Fermi, así que lo tomo con calma extra. La pregunta es: si caliento un gas de Fermi, ¿cuánta energía absorbe? Pensemos con la escalera. A T = 0 está llena hasta E_F. Al subir T un poquito, los electrones cercanos a la frontera E_F pueden saltar a asientos vacíos un poco más arriba (los de arriba de E_F, que están vacíos).

17

--- 
### [tarea5-r6 · page-18]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

¿Quiénes NO pueden moverse? Los del fondo: su asiento de arriba está ocupado y Pauli lo prohíbe. Conclusión física: solo la franja delgada de ancho ~k_B​T alrededor de E_F participa del calentamiento. La Figura 3 muestra exactamente eso: el escalón a T = 0 se redondea solo en una franja.

[Gráfica: título "Distribucion de Fermi-Dirac: solo se 'derrama' cerca de $E_F$"; eje vertical $n(\varepsilon)$ de 0.0 a 1.0; eje horizontal $\varepsilon/E_F$ de 0.0 a 3.0; línea vertical punteada marcada $E_F$ en x = 1.0; curvas: escalón azul a T = 0, curva suavizada naranja, curva más extendida roja]

Leyenda:
- $T = 0$ (escalon)
- $k_B T = 0.10\,E_F$
- $k_B T = 0.25\,E_F$

*Figura 3. Distribución de Fermi–Dirac para k_BT = 0 (escalón), 0.10 E_F y 0.25 E_F. Solo la franja alrededor de E_F se "derrama"; el resto del mar de Fermi está congelado.*

[Dibujo a mano: eje vertical marcado $n_{FD}(\varepsilon)$, eje horizontal marcado $\varepsilon$; curva escalón que vale 1 hasta un punto marcado en el eje vertical con "1", luego cae a 0; en el eje horizontal el punto de caída está marcado como "$\epsilon = \mu$"; flechas horizontales indicando los niveles 1 y 0]

*Figura 4. El ORIGINAL del profesor: su dibujo a mano del escalón n_FD(ε) a T = 0, recortado del apunte "26 The Ideal Fermi Gas.pdf", pág. 13 impresa (6ª página del PDF). Es la misma curva negra de la Figura 3 antes de redondearla: 1 para ε < μ, 0 después.*

De ahí la cuenta esperada: participan ~N·(T/T_F) electrones, cada uno gana ~k_B​T, así que la energía extra ~ Nk_B²T²/E_F y C_V = dU/dT ~ Nk_B(T/T_F): lineal en T, con el prefactor exacto por calcular. Ese prefactor π²/2 sale de la herramienta que pide el enunciado.

18

--- 
### [tarea5-r6 · page-19]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

**¿Qué es la expansión de Sommerfeld, realmente?** Es una receta matemática para integrales con el escalón redondeado de Fermi (eq$_{\text{B4b}}$): "la integral ≈ la integral con frontera dura (hasta μ) + una corrección de curvatura ∝ (k$_{\text{BT}}$)²·φ′(μ)/6". El primer término es el mundo a T = 0; el segundo es el "borrón" de la frontera de ancho k$_{\text{BT}}$. ¿De dónde sale el π²/6? De integrar x²eˣ/(eˣ+1)² sobre la franja — otra integral de la familia de la Herramienta 5, que da π²/6. No hay que memorizarlo: la receta lo trae incorporado.

**Cómo se usa la receta, en las dos aplicaciones del problema.** Aplicación 1 — sobre N (para hallar μ(T)): con φ = g ∝ ε¹ᐟ², la parte dura da (2/3)g(μ)·μ... y escrita en unidades de E$_{\text{F}}$ queda la eq$_{\text{B4c}}$: 1 = (μ/E$_{\text{F}}$)³ᐟ² − (π²/8)t²(μ/E$_{\text{F}}$)⁻¹ᐟ². Aquí entra la Herramienta 4 (binomio): (μ/E$_{\text{F}}$) = (1 + (π²/8)t²)²ᐟ³ ≈ 1 + (π²/12)t² (eq$_{\text{B4g}}$): μ baja cuadráticamente al calentar — tiene sentido, porque ahora hay electrones arriba de E$_{\text{F}}$ y para conservar N hay que vaciar un poquito la cúspide. Aplicación 2 — sobre U: con φ = εg ∝ ε³ᐟ², la misma receta + el μ(T) recién hallado produce la eq$_{\text{B4e}}$: U = (3/5)NE$_{\text{F}}$[1 + (5π²/12)(T/T$_{\text{F}}$)²]. Fíjate el hermoso eco: (3/5)NE$_{\text{F}}$ es el U₀ del Problema 2, y el corchete es la corrección térmica. Step 3 es derivar: C$_{\text{V}}$ = dU/dT = (3/5)NE$_{\text{F}}$·(5π²/12)·2T/T$_{\text{F}}$² = (π²/2)Nk$_{\text{B}}$·T/T$_{\text{F}}$ — los 3, 5 y 12 se cancelan solos y dejan la fórmula pedida. Puedes repetir la cadena completa con lápiz en diez minutos.

**Verificación numérica.** Evaluando la integral exacta de Fermi (con μ ajustada para N constante): C$_{\text{V}}$/(Nk$_{\text{B}}$) = 0.0986 en T/T$_{\text{F}}$ = 0.02 y 0.2449 en T/T$_{\text{F}}$ = 0.05, frente a 0.0987 y 0.2467 de Sommerfeld: acuerdo mejor que 1% (script scripts/verify$_{\text{hw5}}$.py). La Figura 5 compara ambos en un rango amplio.

19

--- 
### [tarea5-r6 · page-20]

Statistical Physics ECFN-1008 — Tarea 5: soluciones y explicaciones

[Gráfica: "Calor especifico del gas de Fermi: lineal para $T \ll T_F$"; eje x: $T/T_F$ de 0.0 a 1.0; eje y: $C_V/(Nk_B)$ de 0.0 a 1.6; leyenda: "Sommerfeld: $\frac{\pi^2}{2}\frac{T}{T_F}$" (línea discontinua), "resultado exacto (numerico)" (línea continua); la curva exacta sube linealmente hasta $T/T_F \approx 0.1$ y luego cae a cero bruscamente; la línea de Sommerfeld continúa subiendo linealmente]

*Figura 5. C_V/(Nk_B) exacto (continua) vs Sommerfeld (discontinua): indistinguibles para $T/T_F \lesssim 0.1$.*

**Por qué importa (el punchline histórico).** A temperatura ambiente T/T_F ~ 4×10⁻³, así que C_V electrónico ≈ (π²/2)(4×10⁻³) ≈ 0.02·Nk_B, apenas ~1% del valor clásico (3/2)Nk_B. Esto resolvió un escándalo de 1900: si los electrones de un metal fueran partículas clásicas, el calor específico de los metales debería ser ~50% mayor de lo medido (los electrones aportarían 3/2 Nk_B extra). Pauli+Fermi lo explican: solo la esquinita T/T_F del mar se entibia. Es el argumento del apunte 27 del profesor (calor especifico de metales), y el motivo por el que el modelo de electrones libres funciona TAN bien a temperatura ambiente.

**¿Entendiste? — autoprueba antes de seguir**

**1.** ¿Por qué solo los electrones cerca de E_F absorben calor, y no los del fondo del mar?

→ **Respuesta:** Porque para ganar energía un electrón necesita un asiento DESOCUPADO arriba; cerca del fondo, todos los asientos superiores están ocupados (Pauli). Solo la franja ~k_BT bajo E_F tiene asientos libres al alcance.

**2.** ¿De dónde sale físicamente el signo −(π²/12)(T/T_F)² de μ(T)?

→ **Respuesta:** N debe seguir valiendo lo mismo. Al calentar, la franja superior se puebla, así que la cúspide del mar debe BAJAR un poco para que el total no cambie: eso es μ(T) < E_F.

**3.** Duplicar la temperatura (siguiendo frío, T ≪ T_F): ¿cuánto crece C_V?

20
