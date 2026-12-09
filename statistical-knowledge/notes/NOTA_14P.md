# NOTA 14p — Mathematical Tools for Distributions and Ensembles (Herramientas matemáticas para distribuciones y ensembles)

**Lote de recepción:** 1 · **Archivo origen:** `14 p Mathematicl Tools for Distributions and Ensembles .pdf` (14 págs.) · **Fecha de clase:** posterior a la Nota 14 (Sept 2025 según VLM — coherente con el bloque) · **Analizada:** 2026-12-09
**Estado:** completa (con erratas de transcripción marcadas) · **Transcripción VLM:** `transcripts/TRANS-L1-N14P.md`

## A. Identificación

- Número original de Nota: **14p** (marcada «14'» en el original; el nombre de archivo dice «14 p»; la cabecera transcrita dice «Statistical Mechanics»).
- Título: **Mathematical Tools for Distributions and Ensembles** (título del archivo: «Mathematicl» con errata de origen).
- Temas que contiene: valores medios y momentos de distribuciones; varianza y desviación estándar; la distribución de Poisson; la distribución Gaussiana (con la regla empírica de áreas ±σ); las distribuciones binomial y multinomial; el problema del paseo aleatorio (random walk) con la binomial, sus promedios y fluctuaciones; y el límite gaussiano del random walk.
- **Es la nota-herramienta del bloque 14** (paralela a 13pp para 13): prepara el aparato de probabilidad que los ensembles y las fluctuaciones necesitan. Referencia explícita: «Reference: McQuarrie "Statistical Mechanics" ch. 1» y «(Reif ch.1)» para el random walk.

## B. Objetivo pedagógico

- Punto de partida: «Here we develop some mathematical concepts which are essential (and useful) for the understanding of distributions and ensembles in statistical mechanics» (frase del profesor, pág. 1).
- Conocimiento previo: la tabla 4 partículas/2 niveles de la Nota 14 (la reutiliza con $\varepsilon_1=1,\varepsilon_2=2$ para calcular medias).
- Qué quiere desarrollar: (i) el formalismo de promedios $\bar u=\sum u_jp(u_j)$ y momentos; (ii) varianza/σ con la identidad $\sigma^2=\overline{u^2}-\bar u^2$; (iii) las tres distribuciones de trabajo (Poisson, Gaussiana, binomial-multinomial); (iv) el random walk como modelo físico completo (W_N(n₁), P_N(m), $\bar m$, $\sigma$, anchura relativa 1/√N); (v) el límite gaussiano.
- Resultado al que llega: $W(n_1)=\frac1{\sqrt{2\pi\sigma^2}}e^{-(n_1-\bar n_1)^2/2\sigma^2}$ con $\sigma^2=Npq$ — y la cadena conceptual clave: **la anchura relativa de una distribución de N pasos cae como $1/\sqrt N$** (el argumento físico de por qué los macroestados tienen picos agudos — conexión directa con la pág. 5 de la Nota 14).

## C. Reconstrucción del contenido académico

### C.1. Promedios y momentos (págs. 1–2)
- M variables discretas $u_1\ldots u_M$ con probabilidades $p(u_j)$:
  $$\bar u=\frac{\sum_j u_j\,p(u_j)}{\sum_j p(u_j)}\;;\ \text{si}\ \sum p(u_j)=1:\ \bar u=\sum_j u_jp(u_j)$$
- **Ejemplo continuado de la Nota 14** (pág. 1): la tabla con $\varepsilon_1=1,\varepsilon_2=2$ y energías totales $E_T=4\ldots8$ con probabilidades 1/16…6/16…1/16.
- Cálculo explícito (pág. 2): $\overline{\mathcal E}_T=4\cdot\frac1{16}+5\cdot\frac4{16}+6\cdot\frac6{16}+7\cdot\frac4{16}+8\cdot\frac1{16}=6.0$ — la media de la distribución coincide con el macroestado más probable (III).
- Gráfica dibujada: $P(\varepsilon_T)$ vs $\varepsilon_T$ con campana picada en 6 (0.375) y puntos en 0.0625/0.25 — «any function satisfies» $\overline{f(u)}=\sum f(u_j)p(u_j)$.
- **Momentos (subrayado):** con $f(u_j)=u_j^m$: primero (m=1), segundo (m=2), … N-ésimo.

### C.2. Varianza y desviación estándar (pág. 3)
- «The variance (or dispersion) of a distribution»:
  $$\overline{(u-\bar u)^2}=\sum_j(u_j-\bar u)^2P(u_j)=\overline{u^2}-2\bar u^2+\bar u^2=\overline{u^2}-\bar u^2$$
  (derivación completa expandiendo el cuadrado).
- σ = raíz de la varianza: $\sigma=\sqrt{\overline{u^2}-\bar u^2}$.

### C.3. Distribución de Poisson (págs. 3–4)
- $p(m)=\frac{a^me^{-a}}{m!}$ (el profesor también la escribe $P(\alpha;m)$ — ver erratas) — «example of a distribution…» (la transcripción dice «continuous» — ver erratas: la Poisson es discreta).
- Uso físico (pág. 4): «determine the number of photons from a laser which impact a detector in a given lapse of time».
- **Media derivada completa:**
  $$\bar m=\sum_{m=0}^\infty m\,p(m)=e^{-a}\sum_{m=1}^\infty\frac{m\,a^m}{(m-1)!}=a\,e^{-a}\sum_{j=0}^\infty\frac{a^j}{j!}=a\,e^{-a}e^a=a$$
- **Normalización:** $\sum_{m=0}^\infty\frac{a^me^{-a}}{m!}=e^{-a}e^a=1$.

### C.4. Distribución Gaussiana (págs. 4–5)
- $$p(x)=\frac1{(2\pi\sigma^2)^{1/2}}e^{-\frac{(x-\bar x)^2}{2\sigma^2}}\qquad-\infty\le x\le\infty$$
- «σ is the variance. The value of the variance controls the width of the Gaussian distribution».
- (pág. 5) Notación: $\bar x=\int_{-\infty}^\infty x\,p(x)dx$ (forma continua); «Generally $\bar x\equiv\mu$».
- **La campana con las áreas empíricas (dibujada):** bandas ±σ con 68.3% central (34.1+34.1), ±2σ con 95.4%, ±3σ con 99.7% (0.1/2.1/13.6/34.1) — «The areas contain the probability accumulated between each standard deviation σ».
- Comentarios del profesor: «when σ is very small, the curve is very peaked»; la Gaussiana «describes the probability distribution for many continuous phenomena»; «In statistical mechanics the Gaussian distribution is fundamental for linking microscopic phenomena to macroscopic ones. For example, for describing equilibrium in Boltzmann-Gibbs statistics»; aparece «in the distribution of velocities, or Maxwell distribution».

### C.5. Binomial y multinomial (págs. 6–7)
- Binomial: $(x+y)^N=\sum_{N_1=0}^N\frac{N!}{N_1!(N-N_1)!}x^{N-N_1}y^{N_1}$ — el coeficiente «is the division of N distinguishable particles into two groups».
- Con $N_2=N-N_1$: $(x+y)^N=\sum_{N_1=0}^N\sum_{N_2}^{*}\frac{N!}{N_1!N_2!}x^{N_1}y^{N_2}$ — el asterisco marca que la segunda suma está RESTRINGIDA ($N_2$ depende de $N_1$).
- **Multinomial (subrayado):** distribuir N partículas distinguibles en r grupos con $N_1+\cdots+N_r=N$:
  $$(x_1+\cdots+x_r)^N=\sum^*\cdots\sum^*\frac{N!}{N_1!\cdots N_r!}x_1^{N_1}\cdots x_r^{N_r}$$
- Misma combinatoria que la ec. (1) de la Nota 14 — el «coefficient» del multinomio ES el Ω de macroestados.

### C.6. El random walk (págs. 7–10) — «(Reif ch.1)»
- Planteamiento: partícula con desplazamientos sucesivos aleatorios de longitud ℓ (derecha o izquierda); tras N desplazamientos, ¿dónde está?
- $x=m\ell$ con m entero entre −N y N (la transcripción escribe «$N\le m\le N$» — errata de signo); $N=n_1+n_2$; $m=n_1-n_2=2n_1-N$.
- Probabilidades: p = probabilidad de paso a la derecha; **p+q=1 (recuadrado)** con q=1−p; independencia de la historia.
- Probabilidad de una SECUENCIA dada: $p\times p\times\cdots=p^{n_1}$ y $q\times\cdots=q^{n_2}$; número de secuencias distintas: $\frac{N!}{n_1!n_2!}$ ⇒
  $$W_N(n_1)=\frac{N!}{n_1!n_2!}p^{n_1}q^{n_2}=\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{(N-n_1)}$$
- Cambio de variable a m: $n_1=\frac{m+N}2$, $n_2=\frac{N-m}2$ ⇒ **(recuadrado):**
  $$P_N(m)=W_N(n_1)=\frac{N!}{\left[\frac{N+m}2\right]!\left[\frac{N-m}2\right]!}p^{\frac{N+m}2}q^{\frac{N-m}2}$$
  con el comentario del profesor (✱): la probabilidad de $n_1$ pasos derecha determina la posición $m$.
- Normalización por el binomio: $(p+q)^N=\sum W_N(n_1)\Rightarrow\sum_{n_1}W_N(n_1)=1$.

### C.7. Promedios del random walk (págs. 11–12)
- **La técnica del truco de derivar (pág. 11):** $n_1p^{n_1}=p\frac{\partial(p^{n_1})}{\partial p}$ ⇒
  $$\bar n_1=\sum n_1W_N(n_1)=p\frac\partial{\partial p}\sum\frac{N!}{n_1!(N-n_1)!}p^{n_1}q^{N-n_1}=p\frac\partial{\partial p}(p+q)^N=pN(p+q)^{N-1}$$
  ⇒ **(recuadrado):** $\bar n_1=pN$; ídem $\bar n_2=qN$; $\bar n_1+\bar n_2=N$.
- Para $m=n_1-n_2$: $\bar m=\bar n_1-\bar n_2=N(p-q)$ — «if $p=q$, $\bar m=0$» (simetría).

### C.8. Varianza del random walk (págs. 12–13)
- $(\Delta n_1)^2=\overline{n_1^2}-\bar n_1^2$ con la técnica $(p\frac d{dp})^2(p^{n_1})$:
  $$\overline{n_1^2}=p\frac d{dp}\left[pN(p+q)^{N-1}\right]=p\left[N(p+q)^{N-1}+pN(N-1)(p+q)^{N-2}\right]$$
  ⇒ $\overline{n_1^2}=Np[1+p(N-1)]=(Np)^2+Npq$ (usando $p=1-q$) ⇒
  $$\overline{(\Delta n_1)^2}=Npq\qquad\sigma=(Npq)^{1/2}$$
- **Anchura relativa (el resultado conceptual de la nota):**
  $$\frac{\Delta^*n_1}{\bar n_1}=\frac{\sqrt{Npq}}{Np}=\frac1{\sqrt N}\sqrt{\frac q p}\qquad\text{y con }p=q=\tfrac12:\ \frac{\Delta^*n_1}{\bar n_1}=\frac1{\sqrt N}$$

### C.9. Límite gaussiano (págs. 13–14)
- «For N very large, the relative steps become very short and in the limit we can consider that $n_1$ is a continuous variable»:
  $$W(n_1)=(2\pi Npq)^{-1}e^{-\frac{(n_1-\bar n_1)^2}{2Npq}}\qquad\text{con }\sigma^2=Npq$$
  — la forma gaussiana estándar $\frac1{(2\pi\sigma^2)^{1/2}}e^{-(n_1-\bar n_1)^2/2\sigma^2}$.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** la tabla 4×2 de la Nota 14 (reutilizada en pág. 1); combinatoria.
- **Habilita:**
  - → **Nota 14 (pág. 5):** la justificación del «pico agudo» ($1/\sqrt N$) — aquí está la matemática que explica por qué el macroestado máximo domina.
  - → **Nota 16 (pág. 2):** «When N→∞ all properties… coincide» (equivalencia de ensembles) — la matemática de las fluctuaciones relativas está AQUÍ.
  - → **Nota 18a (McQuarrie 17-38/39):** $\sigma_\epsilon^2=k_BT^2C_V$ y $\sigma_E/\langle E\rangle\sim N^{-1/2}$ — el mismo patrón 1/√N del libro.
  - → Nota 15/18: la Maxwell distribution (mencionada pág. 5 como Gaussiana de velocidades).
- **Referencias bibliográficas explícitas:** McQuarrie *Statistical Mechanics* cap. 1 (pág. 1); **Reif** cap. 1 (random walk, pág. 7) — tercer libro citado del curso (McQuarrie, Greiner, Reif).
- Duplicaciones: la multinomial de pág. 6-7 repite la ec. (1) de la Nota 14 (la misma Ω) — el profesor explicita el vínculo herramienta↔aplicación.

## E. Metodología del profesor (aportes de ESTA nota)

- **Notas-herramienta con referencia:** abre citando «McQuarrie ch. 1» — la herramienta se ancla en el libro del curso; el random walk viene de Reif.
- **El truco de derivar respecto a p** ($n_1p^{n_1}=p\partial p^{n_1}/\partial p$) para calcular promedios sin sumar — técnica mostrada completa DOS veces (media y varianza), patrón reutilizable en examen.
- **Cálculos numéricos decimales explícitos** (0.25+1.25+2.25+1.75+0.50=6.0) — aritmética visible.
- **Diagramas dibujados:** campana con bandas ±σ y porcentajes (pág. 5), dibujo del random walk con ángulo θ (pág. 6 — la transcripción de la pág. 6 lo trae del grupo de coordenadas polares).
- **Recuadros para los hitos:** p+q=1, $\bar n_1=pN$, P_N(m).
- **Física como motivation de matemáticas:** «the Gaussian is fundamental for linking microscopic to macroscopic… appears in the Maxwell distribution» — cada herramienta termina con su uso físico.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el aparato de probabilidad del físico estadístico: promedios, fluctuaciones y las distribuciones canónicas del curso (Poisson, Gaussiana, binomial) — con el random walk como modelo físico que lo encarna todo.

**Lagunas didácticas detectadas:**
1. **Discreta vs continua:** el apunte mezcla sumas e integrales sin avisar (pag. 1 suma; pág. 5 integral) — la web debe explicitar el paso discreto→continuo (con N grande).
2. **La regla 68-95-99.7:** dibujada pero no discutida — material ideal para un visual interactivo.
3. **De dónde sale la Poisson:** aparece sin motivación (solo «example» + fotones) — la web debería derivarla como límite de la binomial (o marcarlo como complemento).
4. **El random walk y la difusión:** el apunte no conecta $m\ell$ con x(t) ni con la ley de difusión — puente didáctico natural (NO contenido del profesor; marcar como complemento).
5. **El asterisco de las sumas restringidas:** notación propia del profesor (∑*) que la web debe explicar (la restricción $N_1+\cdots+N_r=N$).
6. **El truco de derivar:** merece demostración paso a paso en la web (es la técnica de examen).
7. **La profundidad del 1/√N:** resultado central que la web debe destacar: «con 10²³ partículas, la anchura relativa es 10⁻¹¹ — por eso el equilibrio es nítido» — conecta con la Nota 14 pág. 5 y con 18a 17-38.

**Ejercicios representativos a preparar:**
1. Verificar $\bar{\mathcal E}_T=6.0$ de la tabla (copia del apunte) y calcular $\sigma$ de esa distribución.
2. Derivar $\bar m$ y $\sigma$ del random walk con el truco de derivar (guiado).
3. Simular un random walk numérico (N=100, 1000 pasos) y verificar la anchura relativa 1/√N empíricamente (visual interactivo).
4. Evaluar la Gaussiana y comparar con la binomial para N=10, 50, 100 (límite gaussiano visible).
5. Problema Poisson: fotones de láser con media a — calcular P(0), P(a).

**Conceptos que requerán desarrollo progresivo:** el paso discreto→continuo, la conexión random walk→difusión (complemento), momentos superiores, la distribución Maxwell (se menciona — llega en notas futuras del curso o McQuarrie cap. posteriores).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«each one with a corresponding probability $p(u_1)\ldots p(u_M)$» (pág. 1):** las M variables vs N índices mezclados — el original probablemente usa M consistente.
2. **«is an example of a distribution which is continuous» (pág. 3):** la Poisson es DISCRETA — probable errata del original o transcripción; el paréntesis «the variable in one-dimension is α» sugiere que el profesor corrigió en vivo.
3. **$p(m)=\frac{a^me^{-a}}{m!}$ vs $P(\alpha;m)$ (pág. 3):** grafía a/α mezclada.
4. **Pág. 4:** $\sum_{m=0}^\infty m\frac{e^{-a}a^m}{(m-1)!}$ — el primer factor debe ser $\frac{m\,a^{m-1}}{(m-1)!}$ (paso con el cancel de a; la transcripción tiene $(m+1)!$ en un punto) — el resultado final $\bar m=a$ es correcto.
5. **«$N\le m\le N$» (pág. 8):** debe ser $-N\le m\le N$.
6. **Pág. 12:** $\overline{n_1^2}=p\frac d{dp}[pN(p+q)^{N-1}]$ — la transcripción conserva un $(p\frac d{dp})^2$ y saltos; la estructura es la correcta.
7. **Pág. 13:** $\overline{n_1}^2$ vs $\overline{n_1^2}$ — la distinción barra-donde-está-la-2 es crítica en esta página (varianza); el original lo maneja con paréntesis.
8. **Pág. 14:** $W(n_1)$ gaussiana «for a continuous Random walk» — el título dice «The Gaussian Distribution for a continuous Random walk problem».
