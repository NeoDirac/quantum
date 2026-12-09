# NOTA 31 — Heat Capacity and Phase Transition BEC (La capacidad calorífica y la transición de fase en la condensación de Bose–Einstein)

**Lote de recepción:** 3 · **Archivo origen:** `31 Heat Capacity and Phase Transtion BEC.pdf` (8 págs.) · **Fecha de clase:** no visible (ventana: tras la 30, ~finales de mayo; antes de la 32, 27-5-2025) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L3-N31.md`

## A. Identificación

- Número original de Nota: **31**. Título manuscrito subrayado: «Heat Capacity and Phase Transition in a Bose Gas below $T_c$» (el nombre del ARCHIVO conserva las erratas del profesor «Transtion» y omite «in a Bose Gas below T_c»).
- Temas que contiene: (i) la energía $E/V=\frac32\frac{k_BT}{\lambda^3}g_{5/2}(z)$ y el cálculo de $C_V$ con la regla de la cadena (dos términos); (ii) el régimen $T<T_c$: $C_V/V=\frac{15}4k_B(\frac{mk_B}{2\pi\hbar^2})^{3/2}T^{3/2}\zeta(5/2)$ — la ley $T^{3/2}$; (iii) el régimen $T>T_c$: $dz/dT<0$, la cadena $\frac{d}{dz}g_n(z)=\frac1zg_{n-1}(z)$; (iv) la divergencia de $g_{1/2}(z)$ como $z\to1$ (cálculo completo con $U=\sqrt{\frac x{1-z}}$); (v) la reconstrucción $z\cong1-B((T-T_c)/T_c)^2$ cerca de $T_c$ y la corrección de $C_V$; (vi) la asíntota clásica $\frac32Nk_B=\frac32R$ («½R for each degree of freedom»); (vii) la re-expresión $z=(1+\frac1{n^{(0)}_{BE}})^{-1}$; (viii) **el Helio-4 superfluido** con el dibujo de la curva λ y la tesis «**BEC is not a superfluid**».
- Marcas internas de página (circuladas): ①–⑥; la pág. 7 se lee «(8)» y la pág. 8 «(B)» — probables malas lecturas de ⑦ y ⑧ (secuencia consecutiva).
- Es la nota que CUMPLE la promesa de la pág. 6 de la Nota 30 (la gráfica de $C_V$ con pico en $T_c$) y cierra el bloque Bose con el conector hacia la materia condensada real (He-4).

## B. Objetivo pedagógico

- Punto de partida: «In terms of the integrals $g_n(z)$ the energy $E/V=\frac32\frac{k_BT}{\lambda^3}g_{5/2}(z)$» — la maquinaria de la 30 lista para derivar respecto de T.
- Conocimiento previo que utiliza: **Nota 30** (las $g_n(z)$, la serie $\sum z^m/m^n$, $T_c$, $z=1-\frac1N$, la fracción de condensado — la pág. 9 de la 30 era el arranque de este cálculo), **Nota 27** (la técnica de expandir cerca del límite, la familia ζ), **25** ($\lambda$, $z$), **13pp** (Γ(1/2), Γ(5/2)), **20/24** (el patrón «$C_V$ de un modelo y su transición» — aquí con la curva λ dibujada como en los sólidos).
- Qué quiere construir: el perfil completo de $C_V(T)$ del gas de Bose: $T^{3/2}$ por debajo de $T_c$, un PICO en $T_c$ (la transición), y la relajación hacia $\frac32Nk_B$ clásica por encima — y su veredicto físico sobre qué es y qué NO es la condensación.
- Resultados al que llega: $C_V/V=\frac{15}4\frac{k_B}{\lambda^3}g_{5/2}(z)+\frac32\frac{k_BT}{\lambda^3}\frac{dg_{5/2}}{dz}\frac{dz}{dT}$ (pág. 1), $\frac{C_V}V=\frac{15}4k_B(\frac{mk_B}{2\pi\hbar^2})^{3/2}T^{3/2}\zeta(5/2)$ para $T<T_c$ (pág. 2, con la gráfica $\alpha T^{3/2}$), $\frac d{dz}g_n(z)=\frac1zg_{n-1}(z)$ (págs. 3–4), $g_{1/2}(z)\to z(1-z)^{-1/2}$ (pág. 6), $z\cong1-B((\frac{T-T_c}{T_c})^2)^{\text{}}$ (pág. 6), $C_V=V\frac{15}4k_Bg_{5/2}(z)-b(\frac{T-T_c}{T_c})^2$ (pág. 6), y el cierre experimental-conceptual de He-4 (pág. 8).
- Propósito: cerrar cuantitativamente el gas ideal de Bose (la última observable termodinámica que faltaba) y delimitar honestamente hasta dónde llega el modelo (sin interacciones).

## C. Reconstrucción del contenido académico

### C.1. Los dos términos de C_V (pág. 1)
- La energía del gas de Bose excitado: $\frac EV=\frac32\frac{k_BT}{\lambda^3}g_{5/2}(z)$ (con $\lambda=(\frac{2\pi\hbar^2}{mk_BT})^{1/2}$, $\frac1{\lambda^3}=(\frac{mk_B}{2\pi\hbar^2})^{3/2}T^{3/2}$):
  $$\frac EV=\frac32\frac{k_B(mk_B)^{3/2}}{(2\pi\hbar^2)^{3/2}}T^{5/2}g_{5/2}(z)$$
- La derivada total ($z$ depende de T):
  $$\frac{C_V}V=\frac{15}4\frac{k_B}{\lambda^3}g_{5/2}(z)+\frac32\frac{k_BT}{\lambda^3}\frac{d\,g_{5/2}(z)}{dz}\frac{dz}{dT}$$
- El análisis de términos: «The first term contributes both for $T<T_c$ and $T>T_c$. The second term remains fairly constant because $z=1-\frac1N$ [la relación de la 30 pág. 7] and does not depend on T; hence it does not contribute [below $T_c$]».

### C.2. El régimen T < T_c: la ley T^{3/2} (pág. 2)
- «When $T<T_c$ only the first term contributes. Let us write $C_V/V$ explicitly» (con las grafías «w mite … expliat*ly» tachadas en vivo):
  $$\frac{C_V}V=\frac{15}4k_B\left(\frac{mk_B}{2\pi\hbar^2}\right)^{3/2}T^{3/2}g_{5/2}(z)\qquad\xrightarrow{\;z=1\;}\qquad\frac{C_V}V=\frac{15}4k_B\left(\frac{mk_B}{2\pi\hbar^2}\right)^{3/2}T^{3/2}\xi(5/2)$$
- La gráfica: $C_V/V$ vs T sube desde el origen ($T=0\Rightarrow T^{3/2}=0$) hasta $\alpha T_c^{3/2}$ en el pico, con la anotación «Behavior for $T<T_c$» y $C_V/V\approx\alpha T^{3/2}$ — el mismo tipo de gráfica-anuncio que la 30 pág. 6, ahora derivada.

### C.3. El régimen T > T_c: dz/dT y la cadena de los polilogaritmos (págs. 3–4)
- «For $T>T_c$. In this case $z<1$. Remember $z\in(0,1)$: at high temperatures $z\to0$; at low temperatures $z\to1$.»
- La derivada de la fugacidad ($z=e^{u/k_BT}$ con la $u$ por $\mu$):
  $$\frac{dz}{dT}=\frac u{k_B}\,e^{u/k_BT}\left(-\frac1{T^2}\right)=-\frac u{k_B}\frac1{T^2}e^{u/k_BT}<0$$
  (z decrece al calentar, con $\mu<0$).
- **La cadena clave** — desde la serie de la 30 ($g_n(z)=\sum_m\frac{z^m}{m^n}$):
  $$\frac{d\,g_n(z)}{dz}=\sum_m\frac{m\,z^{m-1}}{m^n}=\frac1z\sum_m\frac{z^m}{m^{n-1}}=\frac1z\,g_{n-1}(z)\qquad\Rightarrow\qquad\frac{d\,g_{5/2}(z)}{dz}=\frac1z\,g_{3/2}(z)$$
- «As $T\to T_c$, $z\to1$ and $g_{3/2}(1)=\xi(3/2)$ — constant.» Y para $T>T_c$: $\frac NV=\frac1{\lambda^3}g_{3/2}(z)$ (la ecuación de número de la 30) ⇒ $g_{3/2}(z)=\frac NV\lambda^3$.

### C.4. La divergencia de g_{1/2}(z) (págs. 4–6) — el cálculo completado de la 30 pág. 9
- Para estudiar $g_{3/2}$ cerca de $T_c$ hace falta $\frac d{dz}g_{3/2}=\frac1zg_{1/2}$, con $g_{1/2}(z)=\frac1{\Gamma(1/2)}\int_0^\infty dx\frac{x^{-1/2}}{z^{-1}e^x-1}$ ($x=\beta\varepsilon$).
- «The function $g_{1/2}(z)$ diverges as $z\to1$» — el cálculo completo (re-escritura del que quedó a medias en la pág. 9 de la 30): con $e^x=1+x+\cdots$, mirando SOLO la región $x\to0$ que causa la divergencia:
  $$g_{1/2}(z)=\frac z{\Gamma(1/2)}\int_0^\epsilon dx\frac{x^{-1/2}}{(1-z)+x}+\text{finite}$$
- La sustitución $U=\sqrt{\frac x{1-z}}$ ($U^2=\frac x{1-z}$, $x=(1-z)U^2$, $x^{-1/2}=(1-z)^{-1/2}U^{-1}$, $dx=2(1-z)U\,dU$ — el álgebra mostrada línea a línea, con una línea tachada):
  $$g_{1/2}(z)=\frac{2z}{(1-z)^{1/2}}\frac1{\Gamma(1/2)}\int_0^\epsilon\frac{dU}{1+U^2}+\cdots\qquad\Rightarrow\qquad g_{1/2}(z)\to z(1-z)^{-1/2}$$
  — la divergencia $\propto(1-z)^{-1/2}$ que gobierna TODO el análisis cerca de $T_c$.

### C.5. z cerca de T_c y el perfil de C_V (pág. 6)
- La cadena de reconstrucciones: integrando la divergencia, $g_{3/2}(z)\cong\xi(3/2)+A(1-z)^{1/2}+\cdots$ (A = constante no determinada en la nota — absorbe el signo); con $g_{3/2}(z)=\frac NV\lambda^3$ y la definición de $T_c$ (la fórmula de la 30: $T_c=\frac{2\pi\hbar^2}{k_Bm}(\frac NV\frac1{\xi(3/2)})^{2/3}$, aquí «we equated»):
  $$z\cong1-\frac1{A^2}\left(\xi(3/2)-\frac NV\lambda^3\right)^2=1-\frac{\xi(3/2)^2}{A^2}\left(1-\frac NV\frac{\lambda^3}{\xi(3/2)}\right)^2$$
- «Replacing the values for the definition of $T/T_c$»:
  $$z\cong1-\frac{\xi(3/2)^2}{A^2}\left(\left(\frac T{T_c}\right)^{3/2}-1\right)^2\qquad\approx\qquad1-B\left(\frac{T-T_c}{T_c}\right)^2$$
  (con $B$ constante agrupada, no definida explícitamente — ver §F).
- El resultado para la capacidad calorífica:
  $$C_V=V\frac{15}4k_B\,g_{5/2}(z)-b\left(\frac{T-T_c}{T_c}\right)^2$$
  — el primer término (la $T^{3/2}$ de §C.2) MENOS la corrección cuadrática que crece al alejarse de $T_c$ hacia arriba.

### C.6. La asíntota clásica y el otro registro de z (pág. 7)
- «Note that the correction for $(\frac{T-T_c}{T_c})^2$ is negative. This gives a term that tends to a constant value when $T\gg T_c$» — la gráfica: $C_V$ sube al pico en $T_c$ y decae hacia la horizontal:
  $$\to\frac32Nk_B=\frac32R\qquad\text{«}\tfrac12R\text{ for each degree of freedom»}$$
- La re-expresión de la fugacidad vía el condensado (el registro de la 30 pág. 7):
  $$z=\left(1+\frac1{n^{(0)}_{BE}}\right)^{-1}=\left(1+\frac1N\frac1{1-(T/T_c)^{3/2}}\right)^{-1}$$

### C.7. El Helio-4 superfluido y el límite del modelo (pág. 8)
- «Superfluid Helium 4. Helium-4 is a Boson: $2e^+$ $2p^+$ $2n$» (la cuenta de fermiones que suma a bosón).
- «A similar behavior is observed in He-4 at low temperatures» — el dibujo de la curva con PICO ABIETRO en el eje $T-T_c$: la famosa **curva λ** de la transición súper-fluida del He-4 (el dibujo del original tiene la forma característica).
- «Phase transition for He-4. There is a close connection between Bose-Einstein Condensation and superfluids. **BEC is not a superfluid.** Superfluidity is a consequence of the arbitrarily weak interactions (repulsive). In He-4 there are interactions and the treatment requires techniques of Stat. Mech. which include interactions.»
- — el CIERRE EPISTEMOLÓGICO del bloque Bose: el gas ideal condensa (30–31), el He-4 superfluye CON interacciones; la conexión es real pero la identidad NO — el modelo ideal tiene un límite y el profesor lo marca.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** **Nota 30** (inmediata predecesora: las $g_n$, la serie, $T_c$, $z=1-\frac1N$, la fracción de condensado — esta nota ES el «We will show that» prometido en la pág. 6 de la 30; su pág. 5 completa el cálculo dejado a medias en la pág. 9 de la 30), **Nota 27** (la familia ζ y el patrón de expansión; ζ(5/2)=1.341 y ζ(3/2)=2.612 se suman a ζ(2), ζ(4)), **Notas 20/24** (el patrón «$C_V(T)$ con transición/asíntota Dulong-Petit» — aquí la asíntota es $\frac32R$ por partícula libre), **13pp** (Γ(1/2)=√π).
- **Habilita:** la **32** (última nota recibida) — el conector conceptual: la 31 termina con «requires techniques … which include interactions» y la 32 abre con «the density matrix formalism … allows a more general treatment of systems … both ideal and non-ideal» (la puerta a las interacciones).
- **Duplicaciones (productivas):** págs. 4–6 re-derivan COMPLETO lo que la pág. 9 de la 30 dejó arrancado — la segunda pasada del mismo cálculo (patrón profesor: repetir la herramienta difícil); la gráfica de la pág. 2 cumple la gráfica-anuncio de la 30 pág. 6.
- **Contraste 30p vs 31:** Schwartz pág. 9 dice «liquid ⁴He … forms a Bose-Einstein condensate called a superfluid»; el profesor corrige el matiz: «BEC is not a superfluid» — el registro del matiz en la ficha de Fase 2.
- **Cronología:** sin fecha visible; entre la 30 y la 32 (27-5-2025).

## E. Metodología del profesor (aportes de ESTA nota)

- **Cumplir la gráfica prometida:** la 30 dibujó $C_V$ con pico «We will show that»; la 31 lo deriva — el contrato didáctico nota-a-nota queda documentado (tercera vez: 13→15, 26→27, 30→31).
- **El análisis por términos antes de calcular:** la pág. 1 clasifica los DOS términos de $C_V$ (cuál contribuye en cuál régimen) ANTES de evaluar nada — enseñar a leer la estructura de una fórmula derivada.
- **La cadena $\frac d{dz}g_n=\frac1zg_{n-1}$ como escalera:** bajar de índice (5/2→3/2→1/2) hasta chocar con la divergencia — el índice 1/2 es «la cota donde el modelo ideal se rompe» (g_{1/2} diverge, g_{-1/2} peor aún).
- **La segunda pasada de la herramienta difícil:** la sustitución $U=\sqrt{x/(1-z)}$ aparece DOS veces (30 pág. 9 a medias, 31 pág. 5 completa) — el profesor re-deriva lo difícil de la clase anterior antes de usarlo (como 26→27 con el Taylor).
- **El veredicto con matiz de rigor:** «BEC is not a superfluid» — marcar el LÍMITE del modelo ideal con la misma claridad con que marca las aproximaciones en las derivaciones.
- **La constante «R» del químico:** la asíntota escrita como $\frac32R$ «½R for each degree of freedom» — el mismo R=Nk de las notas 20/27 (la firma de químico-físico del curso).
- **El dibujo de la curva λ:** el pico del He-4 dibujado más agudo que el del gas ideal — la diferencia empírica (transición λ real vs pico finito ideal) queda en el dibujo sin comentario verbal.
- **Grafías del original conservadas:** «w mite … expliat*ly» (write … explicitly, tachado en vivo), «gons up» (goes), «Remamber» (Remember), «temperatutis» (temperatures), «Transtion» (nombre de archivo), la ξ por ζ de la 30.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el perfil completo de $C_V(T)$ del gas de Bose ideal ($T^{3/2}$ → pico en $T_c$ → $\frac32Nk_B$) y la conexión con la transición súper-fluida del He-4 (con su límite conceptual).

**Lagunas didácticas detectadas:**
1. **Las constantes A y B sin definir:** $A$ (coeficiente de la expansión de $g_{3/2}$) y $B$ (la agrupada del $(T-T_c)^2$) se introducen sin valor — reconstruir: de §C.4, $A=2/\sqrt\pi$ aprox (desde $g_{1/2}\approx\frac{2z}{\sqrt\pi\sqrt{1-z}}\cdot\frac\pi2$), y $B$ del límite $(\frac T{T_c})^{3/2}-1\approx\frac32\frac{T-T_c}{T_c}$ ⇒ $B=\frac94\frac{\xi(3/2)^2}{A^2}$ — como revelable (marcado «no en el apunte»).
2. **El salto de la pág. 6:** de $z\cong1-B(\frac{T-T_c}{T_c})^2$ a $C_V$ con «$-b(\frac{T-T_c}{T_c})^2$» — la conexión con el SEGUNDO término de $C_V$ (la pág. 1) no se re-explicita: en Fase 2 reconstruir la sustitución completa del segundo término con $dg_{5/2}/dz=\frac1zg_{3/2}$ y $dz/dT$.
3. **El signo de A en $g_{3/2}\cong\xi(3/2)+A(1-z)^{1/2}$:** para $z<1$ la función DEBE estar por debajo de $\zeta(3/2)$ — el «+» del apunte requiere $A<0$ (o leer «−»); documentar como colisión de signo absorbida por la constante.
4. **$\zeta(5/2)$ sin valor numérico:** la nota no da el número (1.341) — la ficha debe traerlo junto al 2.612 de la 30 (misma serie, distinto índice).
5. **La continuidad de $C_V$ en $T_c$ (sin discontinuidad):** el resultado fino es que $C_V$ es CONTINUA pero con pico (derivada divergente — transición de 3.er orden en el modelo ideal); el apunte no lo dice explícitamente — material de discusión para Fase 2 (¿qué orden tiene la transición BEC?).
6. **La curva λ real vs el pico ideal:** el dibujo de la pág. 8 invita a comparar los datos experimentales del He-4 (pico ~10 J/mol·K en 2.17 K) contra la curva ideal — el laboratorio numérico natural de la ficha.
7. **El eje del dibujo pág. 7:** transcrito «Tc» en el eje horizontal — es T; y la anotación «$y\frac32Nk_B$» del original es la etiqueta de la asíntota.
8. **La re-expresión de z (pág. 7):** $z=(1+\frac1N\frac1{1-(T/T_c)^{3/2}})^{-1}$ — verificar que reproduce $z\to1-\frac1N$ en $T\to0$ y $z\to0$... (en $T\to T_c^-$ diverge el denominador — el registro es válido solo bajo $T_c$): explicitar el dominio de validez.

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Derivar $\frac{d\,g_n}{dz}=\frac1zg_{n-1}$ desde la serie (pág. 3) y tabular la escalera $g_{7/2}\to g_{5/2}\to g_{3/2}\to g_{1/2}$ con sus comportamientos en $z\to1$ (finito → finito → 2.612 → ∞).
2. Completar el cálculo de $g_{1/2}$ (págs. 5–6): la sustitución $U=\sqrt{x/(1-z)}$, la integral $\int\frac{dU}{1+U^2}=\arctan$, el límite $z\to1$ — verificación numérica de la divergencia $\propto(1-z)^{-1/2}$ con la serie $\sum z^m/\sqrt m$.
3. La ley $T^{3/2}$ numérica: para ⁸⁷Rb a la densidad de JILA, calcular $C_V/Nk_B$ en $T=T_c/2$ y comparar contra $\frac{15}4\zeta(5/2)(\frac12)^{3/2}\approx1{,}03$ — ¿cuánto mide el pico?
4. El empalme en $T_c$: verificar que $\frac{15}4\zeta(5/2)T_c^{3/2}\cdot(\frac{mk_B}{2\pi\hbar^2})^{3/2}V=\frac{15}4\frac{Nk_B}{\zeta(3/2)}\zeta(5/2)$ y que el segundo término tiende a 0 al acercarse desde arriba — la continuidad del pico como ejercicio.
5. La curva λ del He-4: buscar los datos experimentales de $C_V(T)$ cerca de 2.17 K y comparar la forma con el pico ideal — la discusión de «¿por qué más alto y estrecho?» (interacciones).
6. El contraste de las dos z: verificar que $z=(1+\frac1{n_0})^{-1}$ (pág. 7) coincide con el $z=\frac z{1-z}$ de la 30 pág. 6 en $T\to0$.

**Conceptos que requerirán desarrollo progresivo:** el análisis de transiciones vía el comportamiento de $C_V$ (y el orden de la transición BEC); la escalera de polilogaritmos y su índice crítico $n=1$; la diferencia condensación/superfluidez; la familia ζ completa del curso (ζ(2), ζ(3/2), ζ(4), ζ(5/2)) como lenguaje unificado; la asíntota $\frac32R$ como cierre clásico del bloque cuántico.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«$k_{13}T$» (pág. 1):** garble de lectura — $k_BT$ (la B leída como 13).
2. **«$=\frac12g_{n-1}(z)$» (pág. 3, la cadena de la derivada):** leer $\frac1zg_{n-1}(z)$ — la z del denominador leída como 2 (patrón z↔2 de las notas 27/30); la pág. 4 la escribe bien («$\frac{d\,g_{5/2}}{dz}=\frac1zg_{3/2}$»).
3. **«$g_{1/2}(z)=\frac1{\Gamma(1/2)}\int dx\frac{x^{-1/2}z}{e^x-z}$» (pág. 5):** la forma intermedia correcta es $\frac{z\,x^{-1/2}}{e^x-z}$ — el original manipula el denominador $z^{-1}e^x-1=\frac{e^x-z}z$; consistente.
4. **«Circled (8)» (pág. 7) y «Circled (B)» (pág. 8):** probables malas lecturas de ⑦ y ⑧ (la secuencia de círculos del curso es consecutiva; ninguna otra página repite ni salta así).
5. **«$y\;\frac32Nk_B$» (pág. 7):** la «y» es la etiqueta manuscrita del eje vertical del dibujo (C_V) junto a la asíntota $\frac32Nk_B=\frac32R$.
6. **«$(\frac{T-Tc}{T})^2$» (pág. 7, primera línea):** la pág. 6 escribe $\frac{T-T_c}{T_c}$ — el denominador T_c; desliz de lectura o del original no crítico (la pág. 6 es la forma correcta).
7. **«w mite … expliat*ly» (pág. 2):** grafías del original con tachón en vivo («Let us write $C_V/V$ explicitly»).
8. **«gons up» (pág. 2), «Remamber» (pág. 3), «temperatutis» (pág. 3):** grafías del original, conservadas.
9. **«$\xi(5/2)$» (págs. 2, 6):** la grafía ξ por ζ de la Nota 30 continúa aquí (ζ(5/2) = 1.341).
10. **La línea tachada de la pág. 5:** «$dx=2\sqrt{1-z}\ \frac1{x^{-1/2}}\frac{U^{-1}}{(1-z)^{1/2}}$» parcialmente tachada — el propio profesor corrige su álgebra de la sustitución en vivo; la línea final «$dx=2(1-z)U\,dU$» es la correcta.
11. **El título del archivo:** «Phase Transtion» (sin s) — errata del profesor en el NOMBRE DEL ARCHIVO, conservada (como «Quamtun» en la 21, «Idel» en la 29).
