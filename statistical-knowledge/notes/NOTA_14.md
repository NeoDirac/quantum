# NOTA 14 — Some Statistical Concepts (Algunos conceptos estadísticos)

**Lote de recepción:** 1 · **Archivo origen:** `14 Some statistical concepts.pdf` (11 págs.) · **Fecha de clase:** 25-3-2025 · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L1-N14.md`

## A. Identificación

- Número original de Nota: **14** (fechada 25-3-2025, entre la Nota 13 del 20-3 y la 15 del 26-3).
- Título: **Some Statistical Concepts** (subrayado).
- Temas que contiene: la relación microstates↔macrostates; el conteo de microestados por macroestado ($\Omega=N!/\prod n_i!$); la hipótesis de Boltzmann $S=k\ln\Omega$; la forma de Gibbs $S=-k\sum n_i\ln(n_i/N)$ y su forma diferencial; y la maximización de S con restricciones que produce la **función de partición** y la distribución de equilibrio.
- Es la nota teórica central del bloque: define el objeto «distribución $\{n_i\}$» y monta la maquinaria de maximización que reaparece en las Notas 16, 17 y 18.

## B. Objetivo pedagógico

- Punto de partida: «How to relate microstates to macrostates — Number of distinct microstates belonging to a macrostate».
- Conocimiento previo: combinatoria básica; la Nota 13 (S=k ln Ω ya anunciada); Termodinámica (equilibrio, aislamiento).
- Qué quiere construir: (i) la tabla 4 partículas × 2 niveles (16 microestados, 5 macroestados) como ancla completa; (ii) la generalización a N partículas en r niveles: $\Omega=N!/\prod n_i!$; (iii) el puente con S=k ln Ω + Stirling → entropía de Gibbs de una distribución; (iv) la forma diferencial dS y la maximización con 2 restricciones (dN=0, dU=0) → condiciones de equilibrio → aparición natural de la función de partición.
- Resultado al que llega: $P_i=\frac{e^{-\varepsilon_i/kT}}{Z}$ (recuadrado en rojo, pág. 11) — la distribución de Boltzmann; y la función de partición $\mathcal Z=\sum e^{\beta\varepsilon_i/k}$ con $\mu=kT\ln\mathcal Z$.
- Propósito: que el estudiante vea que TODA la estadística de equilibrium sale de maximizar S con restricciones — el patrón del curso entero.

## C. Reconstrucción del contenido académico

### C.1. Microstates vs macrostates — la tabla ancla (págs. 1–2)
- Sistema de 4 partículas $a,b,c,d$ que pueden estar en dos estados $\varepsilon_1,\varepsilon_2$.
- **Tabla completa de los 16 microestados** (A…P): cada columna ε₁/ε₂ lista qué partículas están en cada nivel — A: {abcd|—}, B: {abc|d}, …, P: {—|abcd}.
- **Tabla de macroestados (pág. 2):**

| Macroestado | # en ε₁ | # en ε₂ | Microestados | Ω | Probabilidad |
|---|---|---|---|---|---|
| I | 4 | 0 | A | 1 | 1/16 |
| II | 3 | 1 | B,C,D,E | 4 | 4/16 |
| III | 2 | 2 | F,G,H,I,J,K | 6 | 6/16 |
| IV | 1 | 3 | L,M,N,O | 4 | 4/16 |
| V | 0 | 4 | P | 1 | 1/16 |

- Conteo de control: 4 partículas, 2 niveles → $2^4=16$ microestados; «The particles are assumed to be physically identical» (subrayado).
- Definición clave: **para especificar el MACROESTADO basta indicar cuántas partículas hay en cada estado disponible**; se asume que cada microestado tiene la misma probabilidad.

### C.2. La distribución {n_i} (pág. 2)
- Un macroestado particular se describe por:
  $$\{\varepsilon_1,\varepsilon_2,\ldots,\varepsilon_r\}\ \text{con ocupaciones}\ \{n_1,n_2,\ldots,n_r\}$$
- «The set of numbers $\{n_1\ldots n_r\}$ is a **distribution function** that specifies how the particles are distributed over the available states (energy levels)».

### C.3. Escalas y fórmula multinomial (pág. 3)
- Ejemplo III (2,2): 6 microestados (F–K).
- Para 10 partículas y 3 niveles: $N_{ms}=3^{10}=59.049$ microestatos; macroestados distinguibles: 60 (combinaciones con repetición).
- «Real Thermodynamics deals with $10^{23}$ particles and $10^{15}$ energy levels» — la escala real.
- Pregunta motora: ¿cuántos microestados corresponden a un macroestado $(n_1,\ldots,n_r)$? «In how many different ways N balls can be arranged in r boxes such that there are $n_1$ in the first box…» ⇒ **(ec. (1), recuadrada):**
  $$\Omega=\frac{N!}{n_1!\,n_2!\cdots n_r!}$$
- Verificación con la tabla (pág. 4): $\Omega_I=\frac{4!}{4!0!}=1$, $\Omega_{II}=\frac{4!}{3!1!}=4$, $\Omega_{III}=\frac{4!}{2!2!}=6$, $\Omega_{IV}=4$, $\Omega_V=1$ (con las factoriales expandidas numéricamente: $\frac{4\cdot3\cdot2\cdot1}{3\cdot2\cdot1\times1}$ — multiplicando a mano).

### C.4. Probabilidad y el pico (pág. 4)
- **(ec. (2) recuadrada):** $P_J=\frac{\Omega_J}{r^N}=\frac{N!}{\prod_{i=1}^r n_i!}\cdot\frac1{r^N}$
- Gráfica: $\ln\Omega_J$ vs $J$ con pico estrecho en $\tilde n$ («Most probable macrostat»).
- (pág. 5): el macroestado más probable = mayor número de microestados = máxima probabilidad de aparecer en cualquier instante. Para sistemas con muchas partículas, $P_J$ y $\Omega_J$ tienen un pico EXTREMADAMENTE agudo; macroestados ligeramente distintos del máximo tienen probabilidad despreciable.
- **(recuadro, pág. 5):** «The maximum macrostate corresponds to the equilibrium state of a system».

### C.5. Entropía de Boltzmann y de Gibbs (págs. 5–7)
- **La hipótesis de Boltzmann (recuadrada, pág. 5):** $S=k\ln\Omega$ (2') — con «Ω definida en términos de las variables que definen el número de microestados de un macrostate» + las restricciones sobre $N,\{n_1\ldots n_r\}$.
- Ejemplo (pág. 6): $S=k\ln\left(\frac{N!}{n_1!\cdots n_r!}\right)$; $N,\{n_i\}$ son números muy grandes ⇒ **Stirling** $\ln x!=x\ln x-x$ (subrayado), con el control numérico del profesor: para $x=100$: $\ln 100!\approx364$ vs $100\ln100-100=361$ — «For very large x, the approximation is very accurate».
- Cadena algebraica (págs. 6–7):
  $$S=k[\ln N!-\sum_i\ln(n_i!)]=k[(N\ln N-N)-\sum_i(n_i\ln n_i-n_i)]$$
  usando $\sum_i n_i=N$ (los $-N$ y $+N$ se cancelan):
  $$S=k[N\ln N-\sum_i n_i\ln n_i]=k\sum_i n_i\ln\frac{N}{n_i}$$
  ⇒ **(recuadrada, ec. 6'''):**
  $$\boxed{S=-k\sum_{i=1}^r n_i\ln\frac{n_i}{N}}\qquad\left(=-Nk\sum_i\frac{n_i}{N}\ln\frac{n_i}{N}\right)$$
  — la entropía de Gibbs de la distribución.

### C.6. Forma diferencial dS (págs. 7–8)
- Derivación completa del diferencial:
  $$dS=-k\sum_i d\left\{n_i\ln\frac{n_i}{N}\right\}=-k\sum_i\left[\ln n_i\,dn_i+n_i\frac{dn_i}{n_i}-\ln N\,dn_i-n_i\frac{dN}{N}\right]$$
  usando $dN=\sum dn_i$ y $\sum\frac{n_i}{N}=1$, los términos extra se cancelan ⇒ **(ec. (3) recuadrada, pág. 8):**
  $$\boxed{dS=-k\sum_{i=1}^r\ln\!\left(\frac{n_i}{N}\right)dn_i}$$
- «This expression describes the change in entropy for any process through which the system may be taken when no restriction is imposed on the nature of the redistribution of the particles over their accessible states».

### C.7. Energía interna, restricciones y maximización (pág. 8)
- $U=\sum_{i=1}^r n_i\varepsilon_i$ (εᵢ = energía del subsistema).
- **Sistema aislado:** $N=\text{ct}$, $U=\text{ct}$. Las redistribuciones están sujetas a:
  $$dU=\sum\varepsilon_i\,dn_i=0\;(4)\qquad dN=\sum dn_i=0\;(5)$$
- En el equilibrio S es máxima: $dS=0$; pero como hay DOS restricciones, se suman multiplicadores:
  $$\alpha\,dN=\alpha\sum dn_i=0\qquad\beta\,dU=\beta\sum\varepsilon_i\,dn_i=0$$

### C.8. Maximización → función de partición (pág. 9)
- $$dS+\alpha\,dN+\beta\,dU=0$$
- Sustituyendo dS de la ec. (3):
  $$-k\sum_i\ln\!\left(\frac{n_i}{N}\right)dn_i+\alpha\sum_i dn_i+\beta\sum_i\varepsilon_i\,dn_i=0$$
  ⇒ «Collecting terms»: $\sum_i[-k\ln(n_i/N)+\alpha+\beta\varepsilon_i]dn_i=0$ ⇒ «Each term must be zero»:
  $$-k\ln\frac{n_i}{N}+\alpha+\beta\varepsilon_i=0\Rightarrow\frac{n_i}{N}=e^{\alpha/k}e^{\beta\varepsilon_i/k}$$
  «These are the conditions for equilibrium».

### C.9. Evaluación de los parámetros (págs. 9–10)
- Normalización: $\sum\frac{n_i}{N}=1=e^{\alpha/k}\sum e^{\beta\varepsilon_i/k}$ ⇒
  $$e^{\alpha/k}=\frac1{\sum_{i=1}^r e^{\beta\varepsilon_i/k}}$$
- «This quantity plays a very important role in statistical mechanics; it is called the **partition function**» (pág. 9) ⇒
  $$\mathcal Z=\sum_{i=1}^r e^{\beta\mathcal E_i/k}$$
- De la otra condición (pág. 10): $\frac{n_i}{N}=\frac{e^{\beta\mathcal E_i/k}}{\mathcal Z}$.
- Cálculo de dS con la distribución de equilibrio:
  $$dS=-k\sum\ln\frac{e^{\beta\mathcal E_i/k}}{\mathcal Z}dn_i=-\beta\sum\mathcal E_i\,dn_i+k\ln\mathcal Z\sum dn_i=-\beta\,dU+k\ln\mathcal Z\,dN$$
- Comparación con la 1.ª ley $dU=T\,dS-p\,dV+\mu\,dN$ ⇒ $dS=\frac{dU}T+\frac pT dV-\frac\mu T dN$:
  $$\beta=-\frac1T\qquad\mu=kT\ln\mathcal Z$$
- **Resultado final (pág. 11, recuadrado en rojo):**
  $$\boxed{P_i=\frac{e^{-\varepsilon_i/kT}}{Z}}$$
  — la distribución de Maxwell-Boltzmann.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 13 (S=k ln Ω, equiprobabilidad — la pág. 5 la llama «Boltzmann hypothesis"); combinatoria.
- **Habilita (directamente):**
  - → **Nota 14p:** el ejemplo de la tabla (con $\varepsilon_1=1,\varepsilon_2=2$) se reutiliza para calcular la media $\bar{\mathcal E}_T=6$ — continuación literal.
  - → **Nota 15:** aplica la maquinaria al gas ideal.
  - → **Nota 16:** la MISMA maximización repetida a nivel de ensembles (W(a)); la comparación micro/canónica.
  - → **Nota 17:** con una restricción más (N variable) → gran canónico.
  - → **Nota 18:** las tres estadísticas como variación del tema de los pesos g.
- **El puente con el examen conceptual:** β=-1/T se identifica comparando con la 1.ª ley — misma física que McQuarrie (17.16: β=1/k_BT con signo según convención; el profesor usa $\beta<0$ en su derivación, ver erratas).
- Duplicaciones: el bloque Ω=N!/∏nᵢ! de la pág. 3 coincide con W(a) de la Nota 16 pág. 4 (objeto distinto: niveles vs réplicas) y con g^MB de la Nota 18 pág. 7 — el profesor explicita la recurrencia (patrón, no redundancia).

## E. Metodología del profesor (aportes de ESTA nota)

- **La tabla 4×2 completa como ancla del curso:** escribe los 16 microestados A–P COMPLETOS antes de abstraer — conteo tocable antes de fórmula (misma didáctica que el ejemplo E=5 de la Nota 13).
- **Verificación numérica de las aproximaciones:** controla Stirling con x=100 (364 vs 361) — el hábito de comprobar la exactitud de las herramientas.
- **Convención de numeración propia:** ec. (1), (2), (3), (4), (5), (2'), (6''') — sistema mixto de etiquetas manuscritas (se conservan en el análisis).
- **«Each term of this equation must be zero»:** el argumento de independencia de los dnᵢ como paso con nombre (la técnica de Lagrange sin llamarla «multiplicadores» hasta la pág. 8).
- **La frase puente del curso:** «This quantity plays a very important role… it is called the partition function» — las definiciones nuevas siempre con su motivación.
- **Recuadros progresivos:** S=k ln Ω (5), S=-k∑nᵢln(nᵢ/N) (7), dS (8), Pᵢ final (11, en ROJO) — jerarquía visual de resultados.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** cómo se pasa de «contar microestados» a «predecir la distribución de equilibrio»: la entropía de una distribución, su maximización bajo restricciones, y la aparición inevitable de la función de partición y la distribución de Boltzmann.

**Lagunas didácticas detectadas:**
1. **Distinguible vs idéntico:** «The particles are assumed to be physically identical» (pág. 2) pero la tabla los etiqueta a,b,c,d — la aparente contradicción (idénticos físicamente, distinguibles para el conteo) es EL matiz de Maxwell-Boltzmann; la web debe explicitarla (y anticipar la paradoja de Gibbs).
2. **Stirling:** demostrada solo numéricamente (x=100); la web necesita la demostración integral (o al menos la idea) + gráfica del error relativo.
3. **La maximización:** el paso «each term must be zero» asume dnᵢ independientes — pero hay restricciones; el argumento correcto (multiplicadores de Lagrange) el apunte lo introduce informalmente; la web debe presentarlo bien (es LA técnica del curso).
4. **β=-1/kT (convención del profesor):** el apunte saca $\beta=-1/T$ de comparar dS con la 1.ª ley — con signo negativo porque su $e^{\beta\varepsilon_i/k}$ lleva β<0; McQuarrie usa β>0 con $e^{-\beta E_j}$. La web DEBE unificar la convención (elegir $e^{-\varepsilon/kT}$, mostrando la equivalencia) — conflicto de notación detectado entre el profesor y McQuarrie (ver erratas).
5. **La ec. (2) $P_J=\Omega_J/r^N$:** supone equiprobabilidad de microestados (postulado de la Nota 13) — recordarlo explícitamente como hipótesis.
6. **El salto 10²³:** «Real Thermodynamics deals with 10²³ particles and 10¹⁵ levels» — la web debe mostrar por qué el pico se aguda con N (conexión con 14p: anchura relativa 1/√N).

**Ejercicios representativos a preparar:**
1. La tabla 4×2 completa como ejercicio interactivo (enumerar los 16 microestados, agrupar por macroestado, verificar Ω=4!/∏nᵢ!).
2. Repetir con 3 niveles y 4 partículas (27 microestados, 15 macroestados).
3. Derivar S=-k∑nᵢln(nᵢ/N) con Stirling paso a paso (con controles).
4. La maximización completa con Lagrange (reproduciendo págs. 8–10) y la identificación de β, μ.
5. Verificar la distribución de equilibrio numéricamente para el sistema 4×2 (el macroestado II con pᵢ = e^{-εᵢ/kT}/Z).

**Conceptos que requerarán desarrollo progresivo:** multiplicadores de Lagrange (formalización), Stirling (demostración), la convención de signos β (unificación con McQuarrie), el límite termodinámico y el pico agudo, la distinción «idéntico vs distinguible» (anticipa la paradoja de Gibbs de la Nota 15/18).
