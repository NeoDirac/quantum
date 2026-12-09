# NOTA 23 — Bose-Einstein and Fermi-Dirac Statistics (Las estadísticas Bose-Einstein y Fermi-Dirac)

**Lote de recepción:** 2 · **Archivo origen:** `23 Bose Einstein Fermi Dirac Statistics.pdf` (5 págs.) · **Analizada:** 2026-12-09
**Estado:** completa (nota corta de síntesis y cierre del círculo) · **Transcripción VLM:** `transcripts/TRANS-L2-N23.md`

## A. Identificación

- Número original de Nota: **23**. Marcas de página: círculos «12» y ① (pág. 1), «(5)» (pág. 2), «(3)» (pág. 3), círculo Ψ (pág. 4), «5» (pág. 5) — las marcas internas no son correlativas (mismo fenómeno que en la Nota 18).
- Título (primera página, exacto): **Bose-Einstein and Fermi-Dirac Statistics**, con subtítulo **«The Ideal Bose Gas and the Ideal Fermi Gas»** (en el original «Fermi Dirace» con «Dirace» tachado).
- Tema único: la derivación cuidada, paso a paso, de las funciones de partición gran canónicas $\Xi^{FD}$ y $\Xi^{BE}$ desde la definición de $\Xi$ — con el paso clave que la Nota 18 dejó comprimido: cómo la suma sobre $N$ del gran canónico ELIMINA la restricción $N=\sum_k n_k$ y convierte la doble suma en un producto de sumas independientes; y el cierre del círculo con dos aplicaciones ya vistas (gas de fotones de la 22, oscilador de Einstein de la 20).
- **No aparece fecha de clase en las marcas de página** (vecinas del lote: 19 → 30-4-2025, 21 → 26-4-2025, 25 → 6-5-2025; la 23 se sitúa en esa ventana por numeración — estimación contextual, no fecha verificada).

## B. Objetivo pedagógico

- Punto de partida: la función de partición gran canónica de la Nota 17, $\Xi(V,T,\mu)=\sum_{N=0}^{\infty}e^{\beta\mu N}\,Q(N,V,T)$, con $Q(N,V,T)=\sum_{\{n_k\}}e^{-\beta\sum_i\epsilon_in_i}$ sujeta a la condición $N=\sum_k n_k$.
- El problema que resuelve: en el canónico la restricción $N=\sum_kn_k$ acopla todas las sumas (fue lo que la Nota 19 mostró con las sumas barradas $\overline{\sum_i\,}\overline{\sum_j}$ para partículas indistinguibles). El profesor muestra aquí que al sumar sobre TODOS los $N$ (gran canónico) cada $n_k$ queda libre entre $0$ y su máximo $n_k^{\max}$ → las sumas se separan → $\Xi$ es un PRODUCTO de sumas de un solo modo.
- El ingrediente estadístico: el máximo de ocupación — FD: $n_k=0,1$ (Pauli); BE: $n_k=0,1,2,\dots$ (sin restricción) — decide el resultado de cada factor.
- Resultados (recuadrados): $\Xi_{FD}=\prod_k\left[1+e^{-\beta(\varepsilon_k-\mu)}\right]$, $\Xi_{BE}=\prod_k\left(1-e^{-\beta(\varepsilon_k-\mu)}\right)^{-1}$ y la forma unificada $\Xi_{FD\atop BE}=\prod_k\left(1\pm e^{-\beta(\varepsilon_k-\mu)}\right)^{\pm1}$.
- Cierre retrospectivo: re-interpretar lo ya calculado — el gas de fotones (22) como BE canónico con $\mu=0$, y el $q_{h_0}$ del modelo de Einstein (20) como función de partición BE del oscilador — y anuncio de lo que viene: «We treat the vibrations by means of ideal phonons» (→ Nota 24).
- **Lo que NO contiene:** las distribuciones de ocupación promedio $\langle n_k\rangle=\frac{1}{e^{\beta(\varepsilon_k-\mu)}\pm1}$ NO se derivan aquí (llegan en la Nota 25, págs. 3–4 de su transcripción) — no anticiparlas como contenido de esta nota.

## C. Reconstrucción del contenido académico

### C.1. El gran canónico como suma sobre N de canónicos (pág. 1)
- «The grand canonical partition function»:
  $$\Xi(V,T,\mu)=\sum_{N=0}^{\infty}e^{\beta\mu N}\,Q(N,V,T),\qquad Q(N,V,T)=\sum_j e^{-\beta E_j}$$
- Que a su vez puede escribirse en números de ocupación:
  $$Q(N,V,T)=\sum_{\{n_k\}}e^{-\beta\sum_i\epsilon_i n_i}\quad\text{con la condición } N=\sum_k n_k$$
- Contraste explícito de ensembles: «In the canonical ensemble $N$ is conserved. But in the grand canonical ensemble, $N$ is not conserved and ranges over the values $N=0,\ldots\infty$»:
  $$\Xi(V,T,\mu)=e^{\beta\mu(0)}Q(0,V,T)+e^{\beta\mu1}Q(1,V,T)+e^{\beta\mu2}Q(2,V,T)+\cdots$$

### C.2. La factorización del exponencial y la eliminación de la restricción (pág. 2)
- Reescritura de la $\Xi$ con $(\varepsilon_k-\mu)$ en cada ocupación:
  $$\Xi(V,T,\mu)=\sum_{N=0}^{\infty}\sum_{\{n_k\}}e^{-\beta\sum_k(\varepsilon_k-\mu)n_k}$$
- La factorización del exponencial (paso algebraico central, escrito completo):
  $$e^{-\beta\sum_k(\varepsilon_k-\mu)n_k}=e^{-\beta\left[(\varepsilon_1-\mu)n_1+(\varepsilon_2-\mu)n_2+\cdots\right]}=\prod_k\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
- **El paso clave (frase literal):** «Now, since for each $N$ value, we have that $N=\sum_kn_k$, it follows that the $\{n_k\}$ can take any value from $n_k=0$ up to a maximum value $n_k^{\max}$ so that
  $$\Xi(V,T,\mu)=\sum_{n_1=0}^{n_1^{\max}}\sum_{n_2=0}^{n_2^{\max}}\cdots\prod_k\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
  — sumar sobre todos los $N$ disuelve la restricción: cada $n_k$ se suma libremente hasta su máximo.

### C.3. Ξ^FD: ocupación 0/1 (pág. 3)
- Separación completa de las sumas: $\Xi(v,T,n)=\prod_k\sum_{n_k=0}^{n_k^{\max}}\left(e^{-\beta(\varepsilon_k-n)}\right)^{n_k}$ (la $\mu$ aparece transcrita como «n» — ver anexo).
- «For **Fermi-Dirac statistics** the $n_k$ can have values of 0 and 1. Any state can be not occupied or occupied by only one particle»:
  $$\Xi_{FD}(v,T,n)=\prod_k\left[\left(e^{-\beta(\varepsilon_k-n)}\right)^0+\left(e^{-\beta(\varepsilon_k-n)}\right)^1\right]$$
  $$\boxed{\Xi_{FD}(v,T,n)=\prod_k\left[\,1+e^{-\beta(\varepsilon_k-n)}\,\right]}$$

### C.4. Ξ^BE: la serie geométrica y la forma unificada ± (págs. 3–4)
- «For **Bose-Einstein statistics** the $n_k$ can take values 0, 1, 2, ……. This is because there is no restriction on the occupation. The state can be either not occupied or occupied by 1 or more particles»:
  $$\Xi(v,T,\mu)=\prod_k\sum_{n_k=0}^{\infty}\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
- Con $x=e^{-\beta(\varepsilon_k-\mu)}$ (pág. 4): $\sum_{n_k=0}^{\infty}x^{n_k}=x^0+x^1+x^2+\cdots$ y «But $\sum_{i=0}^{\infty}x^i=\frac{1}{1-x}$» ⇒
  $$\boxed{\Xi_{BE}(v,T,\mu)=\prod_k\frac{1}{\left(1-e^{-\beta(\varepsilon_k-\mu)}\right)}}$$
- **Forma unificada (síntesis):**
  $$\Xi_{\substack{FD \\ BE}}(v,T,\mu)=\prod_k\left(1\pm e^{-\beta(\varepsilon_k-\mu)}\right)^{\pm1}$$

### C.5. Retro-referencia 1: el gas de fotones como BE canónico (pág. 4)
- «In the calculation of the photon gas we used the canonical ensemble for Bose-Einstein statistics»:
  $$\Phi(v,T)=\prod_k\left(\sum_{n_k=0}^{\infty}e^{-\beta\varepsilon_kn_k}\right)=\prod_k\left[\left(e^{-\beta\varepsilon_k}\right)^0+\left(e^{-\beta\varepsilon_k}\right)^1+\left(e^{-\beta\varepsilon_k}\right)^2+\cdots\right]$$
  $$Q(v,T)=\prod_k\frac{1}{1-e^{-\beta\varepsilon_k}}\qquad(\text{margen: «Bose-Einstein partition function»})$$
  — la $Q$ de la Nota 22 recuperada como el caso $\mu=0$ de la $\Xi^{BE}$.

### C.6. Retro-referencia 2: el oscilador de Einstein como BE; anuncio de los fonones (pág. 5)
- «Also, in the calculation of the heat capacity of metal crystals (Einstein's model) we have used the Bose-Einstein partition function in the description of»:
  $$q_{h_0}(T)=\sum_{n=0}^{\infty}e^{-\beta\left(n+\frac12\right)\hbar\omega}=e^{-\beta\frac{\hbar\omega}{2}}\sum_{n=0}^{\infty}\left(e^{-\beta\hbar\omega}\right)^n$$
  $$\boxed{q_{h_0}=e^{-\frac{\beta\hbar\omega}{2}}\,\frac{1}{1-e^{-\beta\hbar\omega}}}$$
- «This is a partition function of Bose-Einstein statistis [sic]. **We treat the vibrations by means of ideal phonons**» — el puente literal hacia la Nota 24 (resto de la página en blanco).

## D. Relaciones con el resto del curso

- **Prerrequisitos (Lote 1):**
  - **Nota 17** — la definición de $\Xi(V,T,\mu)=\sum_Ne^{\beta\mu N}Q(N,V,T)$: la pág. 1 de la 23 es su re-escritura.
  - **Nota 16** — $Q=\sum_je^{-\beta E_j}$ canónico y el contraste $N$ fijo vs $N$ libre.
  - **Nota 18** — **duplicación PRODUCTIVA:** las págs. 3–4 de la 23 son la derivación cuidada de lo que la 18 (págs. 8–9, §C.7–C.8) escribió comprimido con el formalismo $g\{n_k\}$. La $\Xi^{MB}$ que quedó en construcción al cierre de la 18 **no reaparece** aquí.
  - **Nota 19** (Lote 2, transcripción) — el problema de partida es exactamente el que la 19 mostró con las sumas barradas: el canónico no factoriza para indistinguibles.
- **Prerrequisitos (Lote 2):** **Nota 22** (gas de fotones: retro-referenciado en pág. 4) y **Nota 20** (Einstein $q_{h_0}$: retro-referenciado en pág. 5; su transcripción desarrolla la misma suma con $\omega=2.75\times10^{13}$ s⁻¹ del diamante).
- **Habilita:**
  - → **Nota 24** (Debye): «ideal phonons» es el anuncio literal; el tratamiento del sólido usa exactamente estas $\Xi$/$Q$ de Bose.
  - → **Nota 25** (transcripción, 6-5-2025): «Reminder on the grand canonical partition function» — sus págs. 1–2 REPITEN esta misma derivación casi paso a paso (con la convención $\sum^*$ y la condición de convergencia $e^{-\beta(\epsilon_k-\mu)}<1$), y sus págs. 3–4 derivan las distribuciones $\bar n_k=\frac{1}{e^{\beta(\varepsilon_k-\mu)}\pm1}$ que aquí NO aparecen.
  - → **Nota 26** (gas ideal de Fermi) y **Nota 27** ($C_V$ de metales: electrones FD + fonones) — ambas consumen la $\Xi^{FD}$/$\Xi^{BE}$ de esta nota.
- **Continuidad estructural:** 23 cierra el arco 17→18→(19)→22→23: la $\Xi$ gran canónica de la 17, factorizada por estadística en la 18, queda aquí demostrada con el libro mayor de ocupaciones, y sus dos casos límite ($\mu=0$ fotones; oscilador Einstein) quedan reconectados.

## E. Metodología del profesor (aportes de ESTA nota)

- **Segunda pasada deliberada:** re-deriva despacio lo que la 18 dejó al vuelo — patrón de consolidación (el mismo que repetirá en la 25 como «Reminder»).
- **La contabilidad del ensemble como contenido central:** dedica una página entera (pág. 2) al paso «la suma sobre N elimina la restricción» — el corazón matemático que hace del gran canónico EL ensemble de las estadísticas cuánticas.
- **La forma compacta ± como síntesis:** $\prod_k(1\pm e^{-\beta(\varepsilon_k-\mu)})^{\pm1}$ — las dos estadísticas en una línea (recuadrada), mismo espíritu unificador que la pág. 7 de la 18.
- **Retro-referencias explícitas a sus propias notas:** «In the calculation of the photon gas we used…» (pág. 4), «in the calculation of the heat capacity of metal crystals (Einstein's model) we have used…» (pág. 5) — el profesor audita su propio curso y muestra que lo ya hecho ERAN aplicaciones de la estadística BE.
- **Cierre anunciador:** el último párrafo abre la nota siguiente («We treat the vibrations by means of ideal phonons») — la nota termina apuntando a Debye.
- **Recuadros para los tres hitos:** $\Xi_{FD}$, $\Xi_{BE}$, $q_{h_0}$; grafías del original conservadas («statistis», «Dirace» tachado).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** por qué el gran canónico es el ensemble natural de las estadísticas cuánticas: al sumar sobre $N$, los números de ocupación se desacoplan y la función de partición gran canónica se factoriza; el máximo de ocupación ($1$ para fermiones, $\infty$ para bosones) produce las dos funciones $\Xi^{FD}$ y $\Xi^{BE}$.

**Lagunas didácticas detectadas (qué habrá que desarrollar en la web):**
1. **Por qué el canónico no basta:** la restricción $N=\sum_kn_k$ acopla las sumas — la web debe mostrar el problema (las sumas barradas de la 19) ANTES de la solución (23), siguiendo el orden real del curso.
2. **El intercambio de orden de sumación:** por qué «para cada valor de N… los $n_k$ pueden tomar cualquier valor hasta $n_k^{\max}$» equivale a sumar libremente — conviene un diagrama: cada lista $(n_1,n_2,\dots)$ aparece exactamente UNA vez con SU $N$.
3. **La lectura de la forma ±:** cómo recuperar FD (arriba/arriba) y BE (abajo/abajo) de $\prod(1\pm e^{-\beta(\varepsilon_k-\mu)})^{\pm1}$ — el exponente ±1 es fuente de errores.
4. **La condición de convergencia** $e^{-\beta(\varepsilon_k-\mu)}<1$ (i.e. $\varepsilon_k>\mu$ para BE): no se comenta aquí — llega en la 25; la web puede enunciarla con el límite clásico.
5. **$\mu=0$ para fotones/fonones:** la pág. 4 lo usa de facto (sin escribir $\mu$) — explicar por qué la no conservación de $N$ anula el multiplicador (conexión 17→22).
6. **El punto cero $\frac12\hbar\omega$ en $q_{h_0}$:** en la 20 estaba en $U$; aquí aparece en la función de partición — señalar que se cancela en $C_V$.
7. **Las $\langle n_k\rangle$ no se derivan aquí:** no anticipar; su lugar natural en la web es la ficha de la Nota 25 (donde el profesor sí las obtiene).
8. **Notación:** $\Phi$ vs $Q$ para la misma función (pág. 4), y la $\mu$ transcrita como «n» — limpieza necesaria en la implementación.

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Sistema de 2 niveles ($\varepsilon_1,\varepsilon_2$): escribir $\Xi^{BE}$ y $\Xi^{FD}$ explícitos como productos, expandir los primeros términos e interpretar cada sumando (configuraciones de ocupación).
2. Verificar que la forma unificada reproduce ambas: sustituir ± y comparar con los recuadros de la nota.
3. Recuperar la $Q$ del gas de fotones (Nota 22) poniendo $\mu=0$ en $\Xi^{BE}$ — y explicar por qué ese paso es legítimo.
4. Recuperar el $q_{h_0}$ de Einstein (Nota 20) como suma BE con el factor de punto cero separado; comprobar que sin el $e^{-\beta\hbar\omega/2}$ es la serie geométrica de un modo de fotón.
5. Con la maquinaria de la Nota 17 ($\bar N=kT\,\partial\ln\Xi/\partial\mu$), calcular $\bar N$ para el sistema de 2 niveles de BE y FD — conexión hacia la Nota 25 (donde el profesor generaliza a $\bar n_k$).

**Conceptos que requerán desarrollo progresivo:** las distribuciones de ocupación $\bar n_k$ (Nota 25), el gas de Fermi ideal (26), las contribuciones electrónicas y fonónicas a los metales (27).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **Pág. 1:** $\vec E(V,T,\mu)=\sum_{N=0}^{\infty}e^{\beta\mu N}\,Q(N,V,T)$ — el símbolo es $\Xi$ (Xi); el VLM transcribe la $\Xi$ manuscrita como «E⃗». En las págs. 3–4 sí se lee $\Xi$ — inconsistencia de lectura del mismo símbolo.
2. **Pág. 1:** «The Ideal Fermi~~Dirace~~ Gas» — «Dirace» tachado por el profesor; grafía conservada.
3. **Pág. 1, margen:** símbolos tachados a la izquierda de $Q(N,V,T)$ — ilegibles.
4. **Págs. 2–3:** la $\mu$ se transcribe como «$n$» en varios exponentes ($\varepsilon_k-n$ por $\varepsilon_k-\mu$) — grafía manuscrita de $\mu$ leída como n; el recuadro BE final de la pág. 4 sí lleva $\mu$. También «$v$» minúscula por $V$.
5. **Pág. 3:** $\Xi_{FD}=\prod_k\sum_{n_k=0}(\ldots)^{n_k}$ — falta el límite superior 1 de la suma (el desarrollo $()^0+()^1$ de la misma línea lo establece).
6. **Pág. 4:** $\sum_{n_k=0}^{\infty}x^{n_k}=1+x^0+x^1+x^2+\cdots$ — el «1+» duplica el término $x^0$; debe ser $x^0+x^1+x^2+\cdots$.
7. **Pág. 4:** «$\sum_{i=0}^{c}x^i=\frac{1}{1-x}$» — «c» es una lectura defectuosa de $\infty$.
8. **Pág. 4:** $\Phi(v,T)=\ldots$ y luego $Q(v,T)=\ldots$ — cambio de símbolo para la misma función (como en la Nota 22); conservado y documentado.
9. **Pág. 5:** «statistis» — grafía por «statistics»; «$q_{h_0}$» — subíndice del profesor para «harmonic oscillator» (h₀).
10. **Marcas de página no correlativas** (①/«12» → «(5)» → «(3)» → Ψ → «5») — como en la Nota 18; sin impacto en el contenido.
