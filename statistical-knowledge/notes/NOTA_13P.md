# NOTA 13p — Number of States with Less than a given E (Número de estados con energía menor que E dada)

**Lote de recepción:** 1 · **Archivo origen:** `13 p Number of States with Less than a given E.pdf` (8 págs.) · **Fecha de clase:** Sept 2025 · **Analizada:** 2026-12-09
**Estado:** completa (con erratas de transcripción marcadas en §C y §E) · **Transcripción VLM:** `transcripts/TRANS-L1-N13P.md`

## A. Identificación

- Número original de Nota: **13p** (el profesor la marca como «13'» — prima de la 13; cabecera «Statistical Physics — Sept-2025»).
- Título: **Number of States with Less than a given Energy** (subrayado).
- Tema único: el conteo EXPLÍCITO de microestados — primero para una partícula en caja 3D (geometría del octante), luego para N partículas (volumen de la N-esfera con el truco gaussiano y la función Γ).
- Es la materialización del programa dejado abierto al final de la Nota 13 (págs. 10–11): contar estados con $H\le E$.

## B. Objetivo pedagógico

- Punto de partida: el resultado de Mecánica Cuántica para una partícula en caja (espectro $E_n$) — el profesor lo invoca como dato de entrada, sin re-derivación.
- Conocimiento previo: Nota 13 (espacio de fases, $\omega(E)$, $\Phi$ como conteo); la función Γ se desarrolla en la Nota 13pp (paralela matemática).
- Qué quiere demostrar: (i) que el número de estados cuánticos $\le E$ de una partícula en caja es, para E grande, el volumen del octante de una esfera en el espacio de números cuánticos $(n_x,n_y,n_z)$; (ii) que la banda $[E,E+\Delta E]$ se obtiene por diferencia (binomio de Newton); (iii) que el caso de N partículas exige el volumen de la N-esfera, que se obtiene con el truco gaussiano + función Γ; (iv) órdenes de magnitud del conteo.
- Resultado al que llega: $\Phi(E)$ para 1 partícula (fórmula del octante), $w(E,\Delta E)\approx10^{28}$ (número que impresiona), y para N partículas la fórmula con $\Gamma(N+1)\,\Gamma(3N/2+1)$ (Problem 1-24 McQuarrie, cita explícita) — dejando el volumen de la N-esfera como la pieza a completar (págs. 5–8).
- Propósito de los procedimientos: pasar del «$\Omega=\sigma/\sigma_0$» abstracto de la Nota 13 a números concretos contables con herramientas matemáticas generalizables a 3N dimensiones.

## C. Reconstrucción del contenido académico

### C.1. Espectro de la partícula en caja (pág. 1)
- Usa el resultado de QM: $\hat H=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x)$ con $V=0$ dentro de la caja, $\infty$ fuera (la transcripción «$a<x<a$» es errata evidente del original o del VLM — debe ser $0<x<a$).
- $\Psi_n=\sqrt{2/a}\,\text{sen}\left(\frac{n\pi}{a}x\right)$ — **el profesor escribe «sen»** (grafía española/latina de sin), $E_n=\frac{\hbar^2 n^2}{8ma^2}$ (⚠ forma con $8ma^2$ — la convención estándar es $E_n=\frac{h^2n^2}{8ma^2}=\frac{\pi^2\hbar^2n^2}{2ma^2}$; ver erratas §E — en el original probablemente $h$, el VLM transcribe $\hbar$; la estructura del argumento no cambia).
- Caja 3D: $E_{n_xn_yn_z}=\frac{\hbar^2}{8ma^2}(n_x^2+n_y^2+n_z^2)$ (mismas reservas h/ħ); $n_x,n_y,n_z=1,2,3,\dots$
- **$M=n_x^2+n_y^2+n_z^2$ es un entero** — tabla de degeneración (pág. 1):

| $(n_x,n_y,n_z)$ | M | degeneración |
|---|---|---|
| (1,1,1) | 3 | 1 |
| permutaciones de (2,1,1) | 6 | 3 |
| permutaciones de (2,2,1) | 9 | 3 |
| (1,1,2),(1,2,1),(2,1,1)… | 7 | — (7 no tiene 3 representaciones; el profesor lo indica con llaves) |

  (la tabla original lista explícitamente: M=3 con deg 1; M=6 con deg 3; M=9 con deg 3; M=4,5,7,8 marcados «0»/trazos — cuenta de representaciones como suma de 3 cuadrados).

### C.2. El espacio de números cuánticos y el octante (pág. 2)
- El entero $M=\frac{8ma^2E}{\hbar^2}$ (sic transcripción; ver erratas) está relacionado con la energía.
- Construcción geométrica: espacio 3D con ejes $n_x,n_y,n_z$; la condición energética es la esfera:
  $$n_x^2+n_y^2+n_z^2=\frac{8ma^2E}{\hbar^2}=R^2,\qquad R=\sqrt{\frac{8ma^2E}{\hbar^2}}$$
- **Restricción al octante:** como $n_x,n_y,n_z>0$ (enteros positivos), solo cuenta el octante positivo — diagrama doble (pág. 2): esfera 3D con retícula + cuadrante 2D con puntos de retícula sombreados.
- «Tratamos R y E como variables continuas» — aproximación continua (válida para E grande).
- Meta declarada: número de puntos de retícula entre E y E+ΔE; se calcula primero el número de puntos con energía $\le E$.

### C.3. Φ(E) para una partícula (pág. 3)
- $\Phi(E)\equiv$ número de estados con energía $\le E$ (circulado ①).
- Para E grande, igualar al volumen del octante de la esfera de radio R:
  $$\Phi(E)=\frac18\left(\frac{4\pi}{3}R^3\right)=\frac{\pi}{6}\left(\frac{8ma^2E}{\hbar^2}\right)^{3/2}$$
- Banda de energía: número de estados entre E y E+ΔE con $\frac{\Delta E}{E}<1$.
- **Números del ejemplo (pág. 3):** $E=\frac32 kT$ con $T=300$ K, $m=10^{-22}$ g, $a=10$ cm, $\Delta E=0.01E$ (banda del 1%).
- $w(E,\Delta E)=\Phi(E+\Delta E)-\Phi(E)$; expansión del binomio (la escribe explícita):
  $$(a+b)^n=a^n+n\,a^{n-1}b+\frac{n(n-1)}2a^{n-2}b^2+\cdots$$
  con $a=1$, $b=\Delta E/E$, $n=3/2$:
  $$(E+\Delta E)^{3/2}=E^{3/2}\left(1+\frac32\frac{\Delta E}{E}+\cdots\right)=E^{3/2}+\frac32E^{1/2}\Delta E+\cdots$$

### C.4. Resultado y orden de magnitud (pág. 4)
- $w(E,\Delta E)=\frac32\,\Delta E\,E^{1/2}\cdot\frac\pi6\left(\frac{8ma^2}{\pi^2}\right)^{3/2}$ ⇒
  $$w(E,\Delta E)=\frac{\pi}{4}\left(\frac{8ma^2}{\pi^2}\right)^{3/2}E^{1/2}\,\Delta E$$
  (⚠ la transcripción mezcla $\hbar^2/\pi^2$ — ver erratas; forma estándar con h: $w(E,\Delta E)=\frac{\pi}{4}\left(\frac{8ma^2}{h^2}\right)^{3/2}E^{1/2}\Delta E$).
- Constantes escritas: $k=1.38\times10^{-23}$, $h=6.626\times10^{-34}$, $\hbar=1.054\times10^{-34}$.
- **Resultado numérico: $w(E,\Delta E)\approx10^{28}$** — el número ancla didáctico de la nota.
- Sistema de N partículas ($N\approx10^{22}$):
  $$E=\frac{\pi^2}{8ma^2}\sum_{j=1}^{N}(n_x^2+n_y^2+n_z^2)=\frac{\pi^2}{8ma^2}\sum_{j=1}^{3N}s_j^2$$
  (nota: aquí aparece $\pi^2/8ma^2$ — la forma $\hbar^2$ con $\pi^2$; las dos grafías del mismo espectro conviven en el original).
- Referencia explícita: **«Problem 1-24 McQuarrie Stat. Phys»** — el conteo de microestados bajo una energía dada para N partículas.
- El resultado que se necesita (y que se justifica en págs. 5–8):
  $$\Phi(E)=\frac{1}{\Gamma(N+1)\,\Gamma\!\left(\frac{3N}{2}+1\right)}\left(\frac{2\pi m a^2}{\pi^2}E\right)^{3N/2}$$
  (⚠ transcripción parcial — el original completo al estilo McQuarrie lleva $(2\pi ma^2E/\pi^2\hbar^2)^{3N/2}$ con la correspondiente V^N; ver erratas y pendiente de verificación contra McQuarrie cuando el usuario lo autorice).

### C.5. El truco gaussiano para el volumen de la N-esfera (págs. 5–8)
- El «trick» (palabra del profesor, pág. 5): considerar
  $$I=\int_{-\infty}^{+\infty}dx_1\cdots\int dx_N\;e^{-(x_1^2+x_2^2+\cdots+x_N^2)}= \pi^{N/2}$$
  (demostrado por factorización para N=2 en pág. 6: $\int\int e^{-(x^2+y^2)}dxdy=\int_0^\infty\int_0^{2\pi}e^{-r^2}r\,dr\,d\theta$; con $u=r^2,du=2rdr$: $=\frac12\cdot2\pi[-e^{-u}]_0^\infty=\pi$; e N=3: $\iiint e^{-(x^2+y^2+z^2)}=\int e^{-r^2}r^2dr\int\sin\theta\,d\theta\int d\varphi=\pi^{3/2}$).
- Transformación a coordenadas hiperesféricas: $dx_1\cdots dx_N\to r^{N-1}S_N\,dr$, donde $S_N$ es el factor que surge al integrar los ángulos («$S_N$ is the factor that arises upon integration over the angles», pág. 5).
- Casos concretos (pág. 7): $S_2=2\pi$; $S_3=4\pi$ ($\int\int\sin\theta\,d\theta\,d\varphi$).
- Igualando las dos formas de I:
  $$I=\int_0^\infty e^{-r^2}r^{N-1}S_N\,dr=S_N\cdot\underbrace{\int_0^\infty e^{-r^2}r^{N-1}dr}_{\frac12\Gamma(N/2)}\qquad\Rightarrow\qquad S_N\,\frac12\,\Gamma\!\left(\frac N2\right)=\pi^{N/2}$$
- **Resultado central (pág. 8):**
  $$S_N=\frac{2\,\pi^{N/2}}{\Gamma(N/2)}$$
- Volumen de la N-esfera de radio a:
  $$V_N=S_N\int_0^a r^{N-1}dr=S_N\,\frac{a^N}{N}=\frac{2\pi^{N/2}}{\Gamma(N/2)}\cdot\frac{a^N}{N}=\frac{\pi^{N/2}a^N}{\Gamma(N/2)\cdot N/2}$$
  — equivalente a $\pi^{N/2}a^N/\Gamma(\frac N2+1)$.
- Con esto queda montada la maquinaria que la fórmula de Φ(E) para N partículas necesita (la constante $C_N$ de la Nota 13 pág. 11).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 13 (págs. 10–11: esfera en el espacio de momentos, reescalado $x_i=Ry_i$, $C_N$) — esta nota es su continuación DIRECTA; espectro de partícula en caja (QM, se cita como dato).
- **Habilita:** → **Nota 15** (Statistical Calculation of the Entropy of an Ideal Gas): Φ(E)/ω(E) para el gas ideal es exactamente el cálculo de 13p aplicado a las 3N coordenadas de momentos.
- **Herramienta paralela:** → **Nota 13pp** (The Gamma Function): define Γ(z), Γ(n+1)=n!, Γ(1/2)=√π — sin ella, la fórmula de $S_N$ y de $\Phi(E)$ con N grande no se puede evaluar.
- **Referencia bibliográfica detectada:** McQuarrie, *Statistical Mechanics* (o Stat. Phys.), Problem 1-24 — primera cita de libro de esta asignatura (NO es Griffiths; no confundir con el libro de QM).
- Duplicaciones: el truco gaussiano de la pág. 5 aquí repite (y desarrolla) el que quedó esbozado al final de la Nota 13 (pág. 11) — continuidad, no duplicado a limpiar.
- Inconsistencias detectadas: convivencia de formas $E_n=\frac{\hbar^2n^2}{8ma^2}$ (pág. 1) y $E=\frac{\pi^2}{8ma^2}\sum s_j^2$ (pág. 4) — el mismo espectro escrito con h y con ħ; señalada en erratas.

## E. Metodología del profesor (aportes de ESTA nota)

- **Cita bibliográfica explícita del curso:** «Problem 1-24 McQuarrie Stat. Phys» (pág. 4) — primera referencia detectada al libro de la asignatura; el profesor ancla los cálculos largos en problemas del McQuarrie.
- **Anclas numéricas que impresionan:** $w(E,\Delta E)\approx10^{28}$ (pág. 4), $N\approx10^{22}$ — números redondos como recurso retórico.
- **Lenguaje: «the trick»** (pág. 5): llama así a la técnica de evaluar la misma integral de dos maneras (gaussiana directa y en hiperesféricas) — el mismo «tricke» de la Nota 13 pág. 11.
- **Casos pequeños antes del caso general:** N=2 y N=3 explícitos (págs. 6–7) antes de la N-esfera general — razonar por casos controlables.
- **Grafía «sen» por sin:** conservada (origen español/latino del profesor).
- **Diagramas de apoyo:** esfera 3D con retícula + cuadrante 2D con puntos (pág. 2) — la geometría antes que la fórmula.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** cómo se CUENTAN físicamente los estados cuánticos por debajo de una energía — la conexión entre el espectro discreto de la caja 3D y la geometría del retículo de números cuánticos; y la generalización a N partículas con la N-esfera.

**Lagunas didácticas detectadas:**
1. **Del espectro al retículo:** el salto «los tripletes $(n_x,n_y,n_z)$ son puntos de una retícula» merece visualización interactiva (para N grande la densidad de puntos → continuo).
2. **Por qué el octante:** justificar pictóricamente que $n_i\ge1$ (no hay estado n=0 en la caja con paredes duras) recorta la esfera a 1/8.
3. **Aproximación Φ ≈ volumen:** para qué valores de E vale (E grande); dar el número de puntos bajo la curva vs el área — idea de densidad de estados.
4. **El binomio de Newton como herramienta del físico:** el apunte lo despliega completo — en la web conviene un repaso interactivo del mismo.
5. **Densidad de estados g(E):** $w(E,\Delta E)$ es esencialmente $g(E)\Delta E$ — el apunte no usa el nombre «density of states»; la web debería nombrarlo y conectarlo (mismo objeto que reaparece en Nota 18a con McQuarrie).
6. **El truco gaussiano:** motivarlo («calculemos la misma integral de dos maneras») — es EL patrón de demostración del volumen de la N-esfera; merece paso a paso con las dos evaluaciones lado a lado.
7. **La función Γ:** el apunte la usa; 13pp la deriva. En la web conviene el orden pedagógico 13pp → 13p (primero la herramienta, luego la aplicación) aunque el profesor las dio como pareja.
8. **Órdenes de magnitud:** $10^{28}$ estados en una banda del 1% para UNA partícula, $N\approx10^{22}$ — este tipo de cifras ancla del profesor deben conservarse como destacados.

**Ejercicios representativos a preparar:**
1. Contar degeneraciones de M=3..12 para la caja cúbica (tabla del profesor como ejercicio guiado con verificación).
2. Derivar $\Phi(E)$ del octante paso a paso y evaluar $w(E,\Delta E)$ numéricamente con los datos del profesor (T=300K, m=10⁻²²g, a=10cm) → verificar el ≈10²⁸.
3. Demostrar $S_N=\frac{2\pi^{N/2}}{\Gamma(N/2)}$ reproduciendo el truco gaussiano (con N=2,3 verificación explícita).
4. Evaluar $\Phi(E)$ para N partículas y estimar la degeneración del gas ideal (conecta con Nota 15: Ω del gas ideal).

**Conceptos que requerarán desarrollo progresivo:** densidad de estados (nombre), la validez del límite continuo, relación exacta entre cuántico (retículo) y clásico (volumen) — puente Weyl/semiclásico que el apunte no toca (marcar como "complemento didáctico, no contenido del profesor").

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)


1. **h vs ħ en el espectro:** pág. 1 transcribe $E_n=\frac{\hbar^2n^2}{8ma^2}$; la forma con denominador $8ma^2$ estándar es $\frac{h^2n^2}{8ma^2}$; en pág. 4 aparece $\frac{\pi^2}{8ma^2}\sum s_j^2$ (equivalente a $\frac{\hbar^2\pi^2}{2ma^2}\sum$, forma ħ). El original manuscrito mezcla ambas grafías o el VLM las homogeneizó mal — **dejar constancia y re-verificar contra McQuarrie 1-24 cuando proceda**; la ESTRUCTURA (octante, diferencia de Φ, binomio) es idéntica en cualquier convención.
2. **$V(x)=0$ para $a<x<a$** (pág. 1): imposible — debe ser $0<x<a$.
3. **$E_{n_xn_yn_z}$ con $n_1^2$** en la transcripción (pág. 1): leer $n_z^2$.
4. **«$n_x\gg n_y,n_z$»** (pág. 1): probablemente «$n_x,n_y,n_z\in\mathbb N$» garbled.
5. **$S_2=\pi$** (pág. 5): con tachón previo; la pág. 7 concluye $S_2=2\pi$ — valor correcto del ángulo completo en 2D.
6. **$r^{N-2}$ vs $r^{N-1}$** (pág. 7, primera línea): la segunda escritura y el resultado usan $r^{N-1}$ — correcto.
7. **$(2\pi ma^2/\pi^2)E$ sin el ħ² y sin $V^N$** (pág. 4): transcripción parcial de la fórmula de Φ(E); pendiente de verificación bibliográfica (Problem 1-24 McQuarrie) — NO se completa aquí para no inventar la forma exacta.
8. **«sen»** por sin — grafía del profesor, conservada.
9. Pág. 1: la casilla de degeneración para M=7 marcada «0» — el número 7 SÍ tiene representaciones (1+1+5→ no, 7=1+2+2? 1+4+4=9, 1+1+5=7 sí: (1,1,5)... — de hecho 7 = 4+1+2? =7 sí (2,1,2)? 4+1+4=9... 7=1+1+5=7 ✓ y 7=1+5+1, 5+1+1, 7=2+2+1?=7? 4+4+... no. Hmm: 7 = 5+1+1 únicamente? también 7=4+1+2? =7 ✓ (4,2,1)... sí! 4+1+2=7. Entonces (5,1,1),(1,5,1),(1,1,5),(4,2,1),(4,1,2),(2,4,1),(2,1,4),(1,4,2),(1,2,4) → deg 9? Hmm, 7 tiene varias. La marca «0» del profesor puede referirse a que esa fila quedó sin completar en clase — **pendiente de verificación; no se corrige el original**.
