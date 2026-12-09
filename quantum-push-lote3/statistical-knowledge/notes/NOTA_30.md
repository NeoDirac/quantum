# NOTA 30 — Bose Gas and Bose Einstein Condensation (El gas de Bose y la condensación de Bose–Einstein)

**Lote de recepción:** 3 · **Archivo origen:** `30 Bose Gas and Bose Einstein Condensation.pdf` (9 págs.) · **Fecha de clase:** no visible (ventana: tras la 29, 15-5-2025) · **Analizada:** 2026-12-09
**Estado:** completa en su tramo (la pág. 9 queda a medio desarrollo del cálculo de $g_{1/2}(z)$ — ese cálculo lo re-hace y completa la Nota 31 pág. 5) · **Transcripción VLM:** `transcripts/TRANS-L3-N30.md`

## A. Identificación

- Número original de Nota: **30**. Título manuscrito: «The Bose Gas and Bose–Einstein Condensation» (pág. 1, en dos niveles: «## The Bose Gas and…»).
- Título: **Bose Gas and Bose Einstein Condensation**.
- Temas que contiene: (i) el régimen de alta T cerrado: inversión de $z$ y la corrección del virial $PV=Nk_BT(1-\frac{\lambda^3}{4\sqrt2}\frac NV+\cdots)$; (ii) el régimen de baja T: el límite $z\to1$; (iii) las funciones $g_n(z)$ — polilogaritmos — y la serie $g_n(z)=\sum_m z^m/m^n$; (iv) $g_{3/2}(1)=\zeta(3/2)=2.612$ y la **temperatura crítica** $T_c$; (v) el problema del estado fundamental: $n_{BE}(0)=\frac z{1-z}$, la corrección a $N=\frac V{\lambda^3}g_{3/2}(z)+\frac z{1-z}$, $z=1-\frac1N$; (vi) **la fracción de condensado** $\frac{N^{(0)}_{BE}}N=1-(T/T_c)^{3/2}$; (vii) la confirmación experimental (1995, Cornell/Wieman/Ketterle, Nobel 2001) con el anuncio de un anexo (la Nobel Lecture de Cornell — NO entregada; ver §D); (viii) el arranque del cálculo de la divergencia de $g_{1/2}(z)$ (pág. 9, a medias).
- Marcas internas de página (circuladas): ①–④, [⑤], ⑥–⑦ (la pág. 5 se lee «3» — probable ⑤ mal leído), págs. 8–9 sin círculo transcrito.
- Es la nota CENTRAL del bloque Bose: define la maquinaria ($g_n$, $T_c$) que las notas 30p y 31 explotan, y contiene el resultado-firma del curso moderno ($1-(T/T_c)^{3/2}$).

## B. Objetivo pedagógico

- Punto de partida: la serie de alta T que la 29 dejó a medias — completarla («From the definition of $N/V$ we can invert the equation and express $z$ in terms of $\frac NV$», pág. 1) y luego girar al otro extremo: «The Bose gas at Low Temparatures [sic]» (pág. 3).
- Conocimiento previo que utiliza: **Nota 29** (caja, DOS, $pV=\frac23E$, la serie de $\frac NV$ — que aquí se escribe CON el $z$ líder), **Nota 25** ($z$), **Nota 23** (las series de Ξ), **Nota 27** (la estructura «término general + expansión del régimen opuesto»), **13pp** (Γ(n) y su cancelación).
- Qué quiere construir: el mapa completo del gas de Bose en $z$: clásico ($z\ll1$) → degenerado ($z\to1$) → condensado ($T<T_c$), con las $g_n(z)$ como lenguaje único.
- Resultados al que llega: $z=\lambda^3\frac NV(1-\frac1{2\sqrt2}\lambda^3\frac NV+\cdots)$ y $\varepsilon=\frac32\frac N\beta(1-\frac1{2\sqrt2}\lambda^3\frac NV+\cdots)(1+\frac1{4\sqrt2}\lambda^3\frac NV+\cdots)$ (pág. 2), $PV=Nk_BT(1-\frac{\lambda^3}{4\sqrt2}\frac NV+\cdots)$ (pág. 2), $g_n(z)=\sum_{m=1}^\infty\frac{z^m}{m^n}$ (pág. 4), $g_{3/2}(1)=\zeta(3/2)=2.612$ y $T_c=\frac{2\pi\hbar^2}{k_Bm}\left(\frac NV\frac1{\zeta(3/2)}\right)^{2/3}$ (pág. 5), $N=\frac V{\lambda^3}g_{3/2}(z)+\frac z{1-z}$ (pág. 6), $z=1-\frac1N$ (pág. 7), $\frac{N^{(0)}_{BE}}N=1-(T/T_c)^{3/2}$ (pág. 7).
- Propósito: cerrar el gas de Bose con su fenómeno distintivo — la condensación — y anclarlo en la física real de 1995/2001.

## C. Reconstrucción del contenido académico

### C.1. Alta T: inversión de z y el coeficiente del virial (págs. 1–2)
- La serie de la 29, ahora completa (con el $z$ líder): $\frac NV=\frac z{\lambda^3}(1+\frac z{2\sqrt2}+\cdots)$, con $\lambda=\sqrt{\frac{2\pi\hbar^2}{mk_BT}}$, $z=e^{\beta\mu}$, $x=\beta\varepsilon$, y el cambio $x=u^2$.
- La inversión: «band [based] on the fact that $z\ll1$, $\lambda^3\frac NV\ll1$, we can write»:
  $$z=\lambda^3\frac NV\left(1-\frac1{2\sqrt2}\lambda^3\frac NV+\cdots\right)$$
- La densidad de energía con el mismo pipeline ($x^{3/2}$): $\frac\varepsilon V=\frac3{2\lambda^3\beta}z(1+\frac z{4\sqrt2}+\cdots)$ (⚠ el símbolo $\varepsilon$ designa aquí la ENERGÍA TOTAL, colisión con la $\varepsilon$ monopartícula — ver erratas); «Replacing $z$ we obtain»:
  $$\varepsilon=\frac32\frac NV\left(1-\frac1{2\sqrt2}\lambda^3\frac NV+\cdots\right)\left(1+\frac1{4\sqrt2}\lambda^3\frac NV+\cdots\right)$$
- «Similarly we obtain for the pressure of the Bose gas»:
  $$PV=Nk_BT\left(1-\frac{\lambda^3}{4\sqrt2}\frac NV+\cdots\right)$$
  «**This represents a classical ideal gas plus the virial coefficient. The effect at high temperature is to reduce the pressure.**» — la firma estadística de los bosones: atracción efectiva (corrección NEGATIVA; para Fermi sería positiva).

### C.2. El giro a baja T: z → 1 (pág. 3)
- «The parameter $z=e^{\beta\mu}$ appears in the partition function. The low temperature limit is attained for $z\to1$. This means that $\beta\mu\to0$.»
- «$z=e^{\mu/kT}$. At low temperatures $e^{\mu/kT}$ tends to grow. The limit of 1 is attained because $z<0$» — ⚠ desliz del original (verificado visualmente): debe ser $z\le1$ (equivalente a $\mu\le0$): $z$ NO puede pasar de 1 porque el denominador $z^{-1}e^{\beta\varepsilon}-1$ se anularía en $\varepsilon=0$.
- La herramienta general: «it is necessary to examine the general integral»
  $$g_n(z)=\frac1{\Gamma(n)}\int_0^\infty dx\;\frac{x^{n-1}}{z^{-1}e^x-1}\qquad\text{y}\qquad\frac NV=\frac1{\lambda^3}g_{3/2}(z)$$
- «$g_n(z)$ is called **polylogarithth** [sic]. Although these functions use the letter $g$, they have nothing in common with the density of states.» — el propio profesor advierte la colisión $g_n(z)$ vs $g(\varepsilon)$.

### C.3. La serie de los polilogaritmos (pág. 4)
- Reescritura: $g_n(z)=\frac1{\Gamma(n)}\int dx\;\frac{z\,x^{n-1}e^{-x}}{1-ze^{-x}}$, expansión $\frac1{1-ze^{-x}}=\sum_{m=0}^\infty z^me^{-mx}$, cambio $U=mx$ ($dU=m\,dx$):
  $$g_n(z)=\frac1{\Gamma(n)}\sum_{m=1}^\infty\frac{z^m}{m^n}\underbrace{\int dU\;U^{n-1}e^{-U}}_{\Gamma(n)\text{ by definition}}\qquad\Rightarrow\qquad g_n(z)=\sum_{m=1}^\infty\frac{z^m}{m^n}$$
  — la cancelación de Γ mostrada con underbrace y llave (el mismo patrón de demostración completa de herramientas de la 27).

### C.4. z = 1: ζ y la temperatura crítica (pág. 5)
- «At $z=1$: $g_n(1)=\xi(m)$» — el profesor escribe $\xi$ por $\zeta$ («This is the Riemann Zeta function»): $g_{3/2}(1)=\xi(3/2)=2.612$.
- «Remember that $z\in(0,1)$ and cannot take values greater than 1. $z\Rightarrow1$ was the low temperature limit. When we decrease the temperature keeping $\frac NV$ fixed, $z$ and $g_{3/2}(z)$ increase; when $z=1$ the temperature of the system reaches $T=T_c$.»
- De $\frac NV=\frac1{\lambda^3}g_{3/2}(z)$ con $z=1$ y $\lambda=\sqrt{\frac{2\pi\hbar^2}{mk_BT}}$ (la definición correcta, verificada contra el original):
  $$\frac NV=\frac1{(2\pi\hbar^2)^{3/2}}(mk_BT)^{3/2}\,2.612\quad(T=T_c)\qquad\Rightarrow\qquad\left[\frac NV\frac1{\xi(3/2)}\right]^{2/3}=\frac{mk_BT_c}{2\pi\hbar^2}$$
  $$T_c=\frac{2\pi\hbar^2}{k_Bm}\left(\frac NV\frac1{\xi(3/2)}\right)^{2/3}\qquad\Rightarrow\qquad\frac NV\frac1{\xi(3/2)}\propto T_c^{3/2}$$

### C.5. ¿Se puede bajar de T_c? El estado fundamental (pág. 6)
- «The question remains whuther [whether] we can lower the temperature below $T_c$? The answer is yes. Actually $T_c$ is a temperature whrn [when] there is a phase transition and the heat capacity of a BE condeusate [condensate] changes it slope. We will show that» — y dibuja la gráfica de $C_V$ vs $T$: curva que sube desde 0 hasta un PICO en $T_c$ y luego decae hacia la asíntota punteada $\frac32Nk_B$ (la gráfica-avance de la Nota 31).
- El mecanismo: «Let assume that when $T\to0$, $\varepsilon\to0$. Hence at $\varepsilon=0$: $n_{BE}(0)=\frac1{z^{-1}e^0-1}=\frac1{z^{-1}-1}=\frac z{1-z}$» — la ocupación del nivel $\varepsilon=0$ DIVERGE cuando $z\to1$.
- «There must be a correction to the particle density when $T\to0$»:
  $$N=\frac V{\lambda^3}g_{3/2}(z)+\frac z{1-z}$$
  — la integral (estados excitados) MÁS el término aparte del estado fundamental: la lección técnica central de la condensación (la integral NO cuenta el nivel cero).

### C.6. z = 1 − 1/N y la fracción de condensado (pág. 7)
- «$N$ most [must] remain a finite number and $Z$ cannot reach 1. Instead for fixed and large $N$:»
  $$Z=1-\frac1N$$
  — a $T\to0$, $\frac z{1-z}=N$ exactamente: todo el gas colapsa al nivel cero. «This means that the colder it is, the more particles are going to be present at the level in which $\varepsilon\to0$. … This concentration of Bosons at the lowest energy level will form a condensate. **This is the Bose-Einstein Condensate.**»
- La fracción en el estado fundamental:
  $$\frac{N^{(0)}_{BE}}N=1-\frac VN\frac1{\lambda^3}\xi(3/2)=1-\left(\frac T{T_c}\right)^{3/2}\qquad\text{«when }T=T_c\text{ the fraction is zero»}$$
  — el resultado-firma: $T<T_c$ ⇒ población macroscópica del estado fundamental.

### C.7. La confirmación experimental (pág. 8)
- «This means that below $T_c$, $T<T_c$ the population of Bosons in the ground state increases. **Experimental confirmation of BE Condensation.** The Bose-Einstein condensate of weakly interacting atoms (Bosons) was created in 1995: Rubidium [tachado: Sodium] Lithium. Eric Cornell, Carl Wieman. Wolfgang Ketterle. Nobel Prize in Physics 2001.»
- «**I am annexing E. Cornell's Nobel Lecture published in 2002**» — el anexo anunciado NO está entre los archivos entregados (ver §D); el anexo real recibido (30p) es la lecture de Schwartz (Harvard 2019), material distinto.

### C.8. El arranque de g_{1/2}(z) (pág. 9 — a medias)
- La página re-escribe $g_{1/2}(z)$ para el estudio de la divergencia: $g_{1/2}(z)=\frac z{\Gamma(1/2)}\int dx\frac{x^{-1/2}}{(1-z)+x}$ (con $e^x\approx1+x$, el régimen $x\to0$), la sustitución $U=\sqrt{\frac x{1-z}}$, $dx=2(1-z)U\,dU$ ⇒ $g_{1/2}(z)=\frac{2z}{(1-z)^{1/2}}\int\frac{dU}{1+U^2}$ — con los cancelados escritos sobre el integrando. **El cálculo no se completa en la página** (sin el arctan ni el límite): la Nota 31 págs. 4–6 lo re-deriva completo — el empalme 30→31 queda documentado igual que el 29→30.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** **Nota 29** (inmediata predecesora — su pág. 5 cortada en «=» SE COMPLETA aquí en la pág. 2: inversión de z + virial; su serie de $\frac NV$ se re-escribe con el $z$ líder correcto), **Nota 27** (la estructura $f_n$↔$g_n$: integrales de Fermi vs de Bose — el mismo lenguaje con $\pm1$; el patrón de expansión), **Nota 25** (⟨n_k⟩, z), **13pp** (Γ y su cancelación), **Nota 22** (la ζ(4)=π⁴/90 de los fotones — la familia ζ que ahora suma ζ(3/2)=2.612 y ζ(5/2)).
- **Habilita:** **Nota 30p** (el complemento de Schwartz: el MISMO $T_c$ y la MISMA fracción $1-(T/T_c)^{3/2}$ derivados pedagógicamente desde el modelo de 2 estados — contraste de enfoques clase vs libro), **Nota 31** (el cálculo de $C_V$ que la gráfica de la pág. 6 anuncia; la divergencia de $g_{1/2}$ completada).
- **Duplicaciones (productivas):** la pág. 1-2 completa lo cortado en la 29 pág. 5; la pág. 9 es el arranque de lo que la 31 pág. 5 completa — el curso fluye en derivaciones continuadas entre clases (patrón ya visto 13→15, 26→27).
- **Discrepancia documentada (anexo):** la pág. 8 anuncia el anexo «E. Cornell's Nobel Lecture (2002)» — ese documento NO fue entregado; el anexo recibido es `30 p 2019-Mathew Schwartz…` (Harvard, Lecture 12). Sin inventar: se registra la discrepancia (¿el profesor cambió el anexo? ¿el usuario no escaneó el de Cornell?).
- **Cronología:** sin fecha visible; sigue a la 29 (15-5-2025).

## E. Metodología del profesor (aportes de ESTA nota)

- **El mapa de regímenes como narrativa:** alta T (virial) → el giro «The Bose gas at Low Temparatures» → $z\to1$ → $T_c$ → ¿y debajo? → el condensado — cada página es una estación del mapa.
- **La advertencia notacional explícita:** «Although these functions use the letter $g$, they have nothing in common with the density of states» — el profesor NOMBRA la colisión antes de que el estudiante tropiece (raro y valioso).
- **El ancla numérica:** $\zeta(3/2)=2.612$ — el número mágico del bloque, presentado sin fuente (la 22 traía ζ(4)=π⁴/90=1.0823 análogamente).
- **La gráfica-avance:** dibuja la $C_V$ con pico en $T_c$ ANTES de calcularla («We will show that») — la promesa que la 31 cumple: el mismo patrón del final de la 13 (escribir el título de la nota siguiente).
- **El ancla experimental con nombres:** 1995/Rb/Na-tachado/Li, Cornell, Wieman, Ketterle, Nobel 2001 — la física va anclada a sus autores (como Moore/McQuarrie/Tong en la 26).
- **La regla del nivel aparte:** $N=\frac V{\lambda^3}g_{3/2}(z)+\frac z{1-z}$ — enseñar CUÁNDO la integral falla (el nivel $\varepsilon=0$ tiene medida cero pero ocupación macroscópica): la lección técnica más fina del bloque.
- **Grafías del original conservadas:** «polylogarithth», «Temparatures», «whuther», «whrn», «condeusate», «band on» (based on), «most remain» (must), «os» (is), «ξ» por ζ; la Z mayúscula de «$Z=1-\frac1N$» convive con la z minúscula.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la condensación de Bose–Einstein del gas ideal: el mapa completo en $z$, la temperatura crítica y la fracción de condensado.

**Lagunas didácticas detectadas:**
1. **«$z<0$» (pág. 3):** desliz del original (verificado visualmente) — debe ser $z\le1$ (o $\mu\le0$): la web debe mostrar la condición correcta con la demostración de por qué (si $z>1$, el denominador $z^{-1}e^{\beta\varepsilon}-1<0$ cerca de $\varepsilon=0$ → ocupación negativa, absurdo).
2. **ξ por ζ (pág. 5):** el profesor escribe $\xi(3/2)$ para la función zeta — tabla de correspondencias obligatoria en Fase 2 (la 27 ya trajo «℘(2)» por ζ(2)).
3. **El salto de la pág. 6→7:** ¿por qué $z=1-\frac1N$ y no otra cosa? Reconstruir: a $T<T_c$, $\frac z{1-z}=N_0$ con $N_0$ macroscópico ⇒ $z=\frac{N_0}{N_0+1}=1-\frac1{N_0+1}\approx1-\frac1N$ — el puente como revelable (la 30p pág. 4 trae la misma relación como Ecs. (14)-(15)).
4. **La fracción de condensado sin derivación intermedia:** $\frac{N^{(0)}}N=1-\frac VN\frac1{\lambda^3}\zeta(3/2)$ → $1-(T/T_c)^{3/2}$ requiere insertar $T_c$ de la pág. 5 — paso explícito a reconstruir.
5. **El anexo Cornell faltante:** documentar la discrepancia (anunciado ≠ entregado) en la bibliografía del bloque; el Schwartz (30p) cubre el papel pedagógico.
6. **La pág. 9 a medias:** el cálculo de $g_{1/2}$ con los cancelados es visualmente difícil — la 31 pág. 5 es la versión completa; enlazarlas como el mismo cálculo en dos pasadas.
7. **ε vs E:** la pág. 2 usa $\varepsilon$ para la energía TOTAL del gas (colisión con $\varepsilon$ monopartícula) — notación a unificar.
8. **El origen de 2.612:** dar la serie $\zeta(3/2)=\sum m^{-3/2}$ numéricamente (los primeros términos 1+0.354+0.192+…) para que el número no sea mágico.

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Completar la inversión de la pág. 2: desde $\frac NV=\frac z{\lambda^3}(1+\frac z{2^{3/2}}+\cdots)$ llegar a $z=n\lambda^3(1-\frac{n\lambda^3}{2^{3/2}}+\cdots)$ y de ahí a $PV=Nk_BT(1-\frac{n\lambda^3}{2^{5/2}})$ — verificando el $\frac1{4\sqrt2}=\frac1{2^{5/2}}$.
2. Evaluar $g_{3/2}(z)$ numéricamente (serie $\sum z^m/m^{3/2}$) para $z=0.5, 0.9, 0.99$ y ver el atasco hacia 2.612 — la saturación de $g$ que fuerza la condensación.
3. Para ⁸⁷Rb con $n=10^{20}$ m⁻³: calcular $T_c$ con la fórmula de la pág. 5 y comparar con los ~170 nK de JILA (la 30p pág. 7) — el control numérico del bloque.
4. Derivar $z=\frac{N_0}{N_0+1}$ desde $N_0=\frac z{1-z}$ y discutir por qué $z$ se queda a $1/N$ de 1 sin alcanzarlo jamás.
5. Demostrar $g_{1/2}(z)\sim\frac{2z}{\sqrt{1-z}}\cdot\frac\pi2$ (completando el arctan de la pág. 9 con la 31 pág. 5) y verificar la divergencia $\propto(1-z)^{-1/2}$.
6. La comparación estructural $f_n$ (27) vs $g_n$ (30): la misma integral con $\pm1$; sus expansiones opuestas ($\ln z$ grande vs $z$ pequeño) — tabla comparativa como ejercicio integrador.

**Conceptos que requerirán desarrollo progresivo:** los polilogaritmos $g_n(z)$ y sus valores ζ en 1; el parámetro $z$ como interruptor de regímenes; la condición $z\le1$ y su causa física; el estado fundamental fuera de la integral; $T_c$ y la fracción de condensado; el coeficiente del virial cuántico y su signo (Bose − / Fermi +, cerrar con la 27).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«The limit of 1 is attained because $z<0$» (pág. 3):** DESLIZ DEL ORIGINAL (verificado visualmente): leer $z\le1$ (equivalente $\mu\le0$); el propio texto dice «$z\in(0,1)$» tres líneas más abajo.
2. **«$g_m^{(1)}=\xi(m)$» (pág. 5):** la grafía del profesor es $\xi$ por $\zeta$ (zeta de Riemann) — «This is the Riemann Zeta function»; $\xi(3/2)=2.612$ = ζ(3/2).
3. **«$\lambda=\frac1{\sqrt{2\pi\hbar^2/mk_BT}}$» (pág. 5):** el original escribe $\lambda=\sqrt{2\pi\hbar^2/mk_BT}$ (verificado visualmente) — desliz de LECTURA del VLM (el inverso); coherente con λ de las notas 29/30 pág. 1.
4. **«$\frac NV=\frac1{(2\pi\hbar^2)^{3/2}}(mk_BT)^{3/2}2.612$» (pág. 5):** forma correcta agrupada: $\frac NV=(\frac{mk_BT}{2\pi\hbar^2})^{3/2}\zeta(3/2)$ — el original la escribe como producto de potencias separadas (correcta); el «2.612» es ζ(3/2).
5. **«⇒ $[\ldots]\sim\frac1{T_c}^{3/2}$» (pág. 5, última línea):** el original escribe $\frac NV\frac1{\xi(3/2)}\propto T_c^{3/2}$ (verificado visualmente) — el VLM invirtió la proporcionalidad.
6. **[circled «3»] en pág. 5:** la secuencia de círculos es 1–4, luego «3», luego 6–7 — probable ⑤ mal leído (el patrón del curso es consecutivo).
7. **«$\varepsilon/V$», «$\varepsilon=\frac32\frac NV\cdots$» (pág. 2):** el símbolo $\varepsilon$ designa la ENERGÍA TOTAL del gas en esta página (no la monopartícula) — colisión notacional del original; en el análisis se escribe $E$.
8. **«band on the fact» (pág. 2):** grafía del original — «based on the fact».
9. **«$Z=1-\frac1N$» (pág. 7):** Z mayúscula por z — grafía del original (convive con z minúscula en la misma página); el significado es la fugacidad.
10. **«N most remain» (pág. 7):** grafía del original — «N must remain»; también «os» por «is» («The question os then»), «whuther»/«whrn» (whether/when), «condeusate» (condensate), «polylogarithth» (polylogarithm), «Temparatures» (Temperatures) — conservadas.
11. **«Rubidium [crossed out: Sodium] Lithium» (pág. 8):** el tachado es del profesor (empezó escribiendo Sodium — también usado en BEC, ver 30p pág. 8 sobre Hau/sodio) — no es errata: es la corrección en vivo documentada.
12. **Págs. 8–9 sin círculo transcrito:** la pág. 8 termina con el anuncio del anexo; la pág. 9 es una hoja de cálculo suelto (posiblemente de otra sesión) — los cancelados del integrando dificultan la lectura; ver §C.8.
