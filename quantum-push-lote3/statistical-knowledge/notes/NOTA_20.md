# NOTA 20 — Einstein's Model for the Heat Capacity of an Atomic Crystal (El modelo de Einstein para la capacidad calorífica de un cristal atómico)

**Lote de recepción:** 2 · **Archivo origen:** `20 Einsteins Model Heat Capacity Crystal.pdf` (6 págs.) · **Analizada:** 2026-12-09
**Estado:** completa (dos temas) · **Transcripción VLM:** `transcripts/TRANS-L2-N20.md`

## A. Identificación

- Número original de Nota: **20**. Cabecera «(20)» (pág. 1); marcas circulares de página (②, …) sin fecha — **sin «Fecha de clase» visible** en las marcas de página.
- Título (pág. 1): **«Einstein's model for the heat capacity of an atomic crystal»** (el archivo se llama «20 Einsteins Model Heat Capacity Crystal.pdf»).
- Temas que contiene: (1) el modelo de Einstein de la capacidad calorífica: la $q$ del oscilador armónico cuántico (serie geométrica), la Q del cristal ($3N$ osciladores, SIN $N!$), U con energía de punto cero, la fórmula de Einstein para $C_V$, el ejemplo numérico del diamante y el límite de Dulong-Petit; (2) la función de partición electrónica atómica: estados vs niveles, degeneración $g=2J+1$, tablas de niveles atómicos (H, He — ref. C.E. Moore) y $q_{elec}$.
- Rol en el curso: primera aplicación de la maquinaria $Q=q^N$ de la Nota 19 a un sistema no gaseoso (sólido) + desarrollo de la pieza $q_{elec}$ que la Nota 19 pág. 6 dejó anunciada.

## B. Objetivo pedagógico

- Punto de partida: un cristal atómico = N átomos localizados en los sitios de la red; cada átomo es un oscilador armónico 3D. «Because all the atomic sites are identical Einstein assumed that each atom vibrated with the same frequency».
- Conocimiento previo que utiliza: Nota 19 (el caso distinguible $Q=q^N$ — aquí SIN dividir por $N!$; las recetas $U=-\partial\ln Q/\partial\beta$ y $P=kT\,\partial\ln Q/\partial V$), Nota 18 (la serie geométrica de $\Xi^{BE}$ — misma herramienta), 18a/McQuarrie §17-3..5 (los ejemplos del protón, diatómico, Einstein y van der Waals — esta nota es el desarrollo manuscrito del ejemplo de Einstein) y §17-8 ($q$ electrónica); MQ del usuario (espectro del oscilador, espín).
- Qué quiere construir: (i) $q$ del oscilador 1D vía serie geométrica; (ii) la extensión a 3D y a N átomos con la decisión explícita de NO dividir por $N!$ (sitios distinguibles); (iii) U con sus dos piezas (punto cero + térmica); (iv) $C_V$ — la fórmula de Einstein, su dependencia de $\omega$ (frecuencia del material), el dato del diamante y la gráfica; (v) el límite de alta temperatura → 3R (Dulong-Petit); (vi) la distinción estados/niveles y la $q_{elec}$ con degeneraciones.
- Resultados: $q_{h.o.}=e^{-\beta\hbar\omega/2}/(1-e^{-\beta\hbar\omega})$; $Q=[q_{h.o.}]^{3N}$; $U=\frac32N\hbar\omega+\frac{3N\hbar\omega\,e^{-\beta\hbar\omega}}{1-e^{-\beta\hbar\omega}}$; $C_V=3R\left(\frac{\hbar\omega}{kT}\right)^2\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}$; $C_V(T\to\infty)=3R$; $q_{elec}(T)=g_{e_1}+g_{e_2}e^{-\beta\varepsilon_{e_2}}+\cdots$.
- Propósito: mostrar que la cuantización ($\hbar\omega$) CAMBIA la física macroscópica: la capacidad calorífica deja de ser la constante clásica de Dulong-Petit y depende de T — el primer resultado del curso donde $\hbar$ entra y arregla un fallo clásico.

## C. Reconstrucción del contenido académico

### C.1. El modelo físico y la q del oscilador (págs. 1–2)
- Cristal atómico: N átomos en sitios de red, cada uno un oscilador armónico 3D. Sitios idénticos ⇒ Einstein: misma $\omega$ para todos.
- Función de partición del oscilador armónico con el espectro cuantizado $\varepsilon_n=(n+\tfrac12)\hbar\omega$:
  $$q_{h.o.}(T)=\sum_{n=0}^{\infty}e^{-\beta\varepsilon_n}=\sum_{n=0}^{\infty}e^{-\beta(n+\frac12)\hbar\omega}=e^{-\frac\beta2\hbar\omega}\sum_{n=0}^{\infty}e^{-\beta n\hbar\omega}$$
- La herramienta (repaso explícito): $(e^{-\alpha})^n=e^{-\alpha n}$; con $x=e^{-\beta\hbar\omega}$, la serie geométrica $\sum_{n=0}^{\infty}x^n=\frac1{1-x}$ (la MISMA serie de $\Xi^{BE}$ en la Nota 18):
  $$q_{h.o.}(T)=\frac{e^{-\frac\beta2\hbar\omega}}{1-e^{-\beta\hbar\omega}}$$
  «This is the partition function of a 1-D harmonic oscillator».

### C.2. Del oscilador 1D al cristal: Q sin N! (pág. 2)
- Tres dimensiones: $n=(n_x,n_y,n_z)$ ⇒ $q^{3\text{-D}}_{h.o.}(T)=\left(q_{h.o.}(T)\right)^3$.
- Los N átomos: $Q=\left[\left(q_{h.o.}(T)\right)^3\right]^N$.
- **La decisión clave (contraste con el gas ideal de la Nota 19):** «Since the locations of the lattice sites where the atoms are placed are distinguishable, there is no need to divide Q by N!» ⇒
  $$Q=\left(\frac{e^{-\frac\beta2\hbar\omega}}{1-e^{-\beta\hbar\omega}}\right)^{3N}$$
  (una primera tentativa tachada por el propio profesor queda visible en el original).

### C.3. La energía interna del cristal (pág. 3)
- $U=-\left(\frac{\partial\ln Q}{\partial\beta}\right)_{N,V}$ [la transcripción escribe $\varphi$ en un lugar — Anexo].
- $\ln Q=3N\left\{\ln\left(e^{-\frac\beta2\hbar\omega}\right)-\ln\left(1-e^{-\beta\hbar\omega}\right)\right\}=-\frac32N\beta\hbar\omega-3N\ln\left(1-e^{-\beta\hbar\omega}\right)$.
- **(recuadrado):**
  $$U=-\left(\frac{\partial\ln Q}{\partial\beta}\right)_{V,N}=\frac{3N\hbar\omega}{2}+\frac{3N\hbar\omega\ e^{-\beta\hbar\omega}}{1-e^{-\beta\hbar\omega}}$$
- Anotaciones del profesor: margen sobre la primera pieza («2 are port energy» — garbled, probablemente «zero point energy» — sin verificar) y, en color, «increase of vibrational energy with temperature» — el segundo término crece con T.

### C.4. La capacidad calorífica C_V (págs. 3–4)
- Para derivar respecto a T: $C_V=\left(\frac{\partial U}{\partial T}\right)_{N,V}=\frac1{kT^2}\left(\frac{\partial U}{\partial\beta}\right)_{N,V}$ [signo — Anexo].
- Paso intermedio del profesor (ambos términos de la regla del cociente):
  $$C_V=-\frac{3N\hbar\omega}{kT^2}\left[-\frac{\hbar\omega\ e^{-\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})}-\frac{\hbar\omega\ e^{-2\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right]$$
- En términos de la constante de los gases ($kN=R$, N = número de Avogadro):
  $$C_V=3R\left(\frac{\hbar\omega}{kT}\right)^2\left[\frac{e^{-\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})}+\frac{e^{-2\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}\right]=3R\left(\frac{\hbar\omega}{kT}\right)^2\frac{e^{-\beta\hbar\omega}(1-e^{-\beta\hbar\omega})+e^{-2\beta\hbar\omega}}{(1-e^{-\beta\hbar\omega})^2}$$
  $$\Longrightarrow\quad C_V=3R\left(\frac{\hbar\omega}{kT}\right)^2\frac{e^{-\hbar\omega/kT}}{\left(1-e^{-\hbar\omega/kT}\right)^2}$$
  — la fórmula de Einstein (equivalente a la forma estándar con $e^{\hbar\omega/kT}/(e^{\hbar\omega/kT}-1)^2$).
- «Notice that $C_V$ depends upon the vibrational frequency $\omega$. In the Einstein model $\omega$ is a given frequency for a particular material.» **Dato del diamante:** $\omega=2.75\times10^{13}\ s^{-1}$; con $c=3\times10^{10}$ cm/s: $\lambda=c/\omega=1.09\times10^{-3}$ cm $=1.09\times10^{-5}$ m.
- **La gráfica (pág. 4):** $C_V/R$ contra T (K) con puntos experimentales que se acercan a 3; escala horizontal 500–2000 K; pie: «Einstein model for the heat capacity of diamond as a function of the temperature» — primera aparición en el curso de un contraste teoría/datos.

### C.5. El límite de alta temperatura: Dulong-Petit (pág. 4)
- A T alta, $\hbar\omega/kT$ es pequeño: $e^{-\hbar\omega/kT}\approx1-\frac{\hbar\omega}{kT}+\cdots$, luego
  $$C_V\approx3R\left(\frac{\hbar\omega}{kT}\right)^2\frac{\left(1-\frac{\hbar\omega}{kT}\right)}{\left(1-1+\frac{\hbar\omega}{kT}\right)^2}\approx3R$$
- «At high T $C_V\approx3R$ **(Law of Dulong and Petit)**» — el límite clásico recuperado como verificación.

### C.6. Estados vs niveles (pág. 5)
- Nueva sección: «The electronic energy partition function for atoms — States vs levels».
- La ecuación de Schrödinger $\hat H\Psi_n=E_n\Psi_n$: un **estado** n queda caracterizado por una función de onda $\Psi_n$ y una energía $E_n$. Todas las $\Psi_n$ son distintas ($\Psi_n\neq\Psi_m$ si $n\neq m$), pero puede haber funciones de onda distintas con la MISMA energía.
- Un **nivel** queda caracterizado por la energía: puede haber varios estados del mismo nivel.
- Tabla «Atomic Energy Levels» (columnas: Atom · Electron configuration · Term Symbol · Degeneracy $g=2J+1$ · Energy cm⁻¹):
  - H: 1s ${}^2S_{1/2}$, g=2, E=0 (en color);
  - nivel a 82258.907 cm⁻¹ con g=2; 2s ${}^2S_{1/2}$ g=2 a 82258.942; y un nivel con g=4 a 82259.272 (los símbolos de término transcritos están garbled — Anexo).
- (pág. 6) He: $1s^2\ {}^1S_0$ g=1 E=0; nivel g=3 a 159 850.318 cm⁻¹; nivel g=1 a 166 271.700 cm⁻¹. **Referencia citada:** «Ref. CEMoore "Atomic Energy Tables"» — cuarta fuente bibliográfica del curso (tras McQuarrie, Greiner, Reif).

### C.7. Degeneración y la función de partición electrónica (pág. 6)
- «When several states have the same energy (are in the same energy level) they are said to be **degenerate**. The number of states occupying the same level is called the degeneracy of the level and is labelled $g_e$.»
- La suma sobre niveles con peso g:
  $$q_{elec}(T)=g_{e_1}e^{-\beta\varepsilon_{e_1}}+g_{e_2}e^{-\beta\varepsilon_{e_2}}+\cdots$$
- Con la convención $\varepsilon_{e_1}\equiv0$ (las energías excitadas se miden desde la fundamental; $e^{-\beta0}=1$):
  $$q_{elec}(T)=g_{e_1}+g_{e_2}e^{-\beta\varepsilon_{e_2}}+\cdots$$
- Ejemplo para el H:
  $$q_{elec(H)}(T)=2+2\,e^{-\beta\cdot82258.907}+2\,e^{-\beta\cdot82258.942}+4\,e^{-\beta\cdot85129.242}+\cdots$$
  (el tercer exponente no coincide con el 82259.272 cm⁻¹ de la tabla de la pág. 5 — Anexo).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 19 (el caso distinguible $Q=q^N$ — la frase «no need to divide Q by N!» es la aplicación directa del contraste distinguible/indistinguible de la pág. 3 de la 19; la receta $U=-\partial\ln Q/\partial\beta$ de su pág. 9), Nota 18 (la serie geométrica de $\Xi^{BE}$ — reutilizada tal cual), 18a/McQuarrie (los ejemplos §17-3..5 incluyen el modelo de Einstein y el van der Waals: esta nota y el cierre de la 19 son el desarrollo manuscrito del profesor de esos ejemplos; §17-8 es la fuente de $q_{elec}$), MQ del usuario (oscilador armónico, espín, notación de momentos atómicos).
- **Habilita:** → el cierre del arco de la $q$ molecular ($q_{trans}$ de la 19 + $q_{elec}$ de aquí; las piezas rotacional/vibracional de moléculas NO aparecen en este lote); → la comprensión de por qué $C_V\to0$ cuando $T\to0$ (visible en la gráfica, no derivado explícitamente — conexión con la tercera ley de la Nota 13); → la densidad de estados $g(\varepsilon)$ que la Nota 21 define formalmente.
- Duplicaciones/continuaciones: la pág. 6 de la Nota 19 anunció $q=q_{trans}\,q_{elec}$ — aquí se desarrolla la parte electrónica (continuación literal). La serie geométrica ya estaba en la Nota 18 (reutilización de herramienta, no duplicación). El van der Waals (19, págs. 11–12) y el Einstein (20, págs. 1–4) son LOS DOS ejemplos de aplicación de Q — juntos cierran «Q → ecuaciones de estado y capacidades caloríficas».

## E. Metodología del profesor (aportes de ESTA nota)

- **El punto delicado se re-aborda explícitamente:** «Since the locations of the lattice sites… are distinguishable, there is no need to divide Q by N!» — el profesor vuelve sobre el contraste $N!$/sin-$N!$ de las Notas 18/19 y lo resuelve para el caso nuevo (sólido) en una frase.
- **La teoría contra los datos:** la gráfica de $C_V/R$ vs T del diamante con puntos experimentales — primera vez en el curso que un resultado se valida contra un conjunto de datos.
- **La constante física anclada:** $\omega=2.75\times10^{13}\ s^{-1}$ convertida a $\lambda$ — la frecuencia abstracta se traduce a una longitud de onda tangible.
- **El límite asintótico como verificación:** Dulong-Petit recuperado a T alta — el patrón «recuperar lo conocido» (como $PV=RT$ en la 19).
- **Tablas de datos reales con referencia explícita** (C.E. Moore, «Atomic Energy Tables») — el profesor cita la fuente de sus números espectroscópicos.
- **Notación con anotaciones didácticas en color** («increase of vibrational energy with temperature») y la tentativa tachada de Q (pág. 2) — piensa en vivo.
- Mezcla h/ħ en las fórmulas (espectro con $\hbar\omega$, derivaciones con $h\omega$ — Anexo) — el manuscrito alterna; unificar al implementar.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** cómo se calcula la capacidad calorífica de un sólido desde una función de partición cuantizada; por qué el resultado clásico (Dulong-Petit) solo vale a alta T; y cómo se construye la $q_{elec}$ con degeneraciones de niveles atómicos.

**Lagunas didácticas detectadas (qué explicará la web que el apunte da por supuesto):**
1. **El límite $T\to0$ no se deriva:** la gráfica muestra $C_V\to0$ pero la nota solo deriva el límite de T alta; la web debe derivar el límite bajo (por qué $C_V\to0$ — conexión con la tercera ley de la Nota 13) y con ello el «problema clásico» que el modelo de Einstein venía a resolver.
2. **La energía de punto cero:** U contiene $\frac32N\hbar\omega$ pero $C_V$ no la siente (se cancela al derivar respecto a T) — matiz explícito a desarrollar (la anotación del margen está garbled).
3. **La conexión con equipartición:** el 3R de Dulong-Petit ES equipartición clásica (cada oscilador aporta $kT$: $\frac12kT$ cinética + $\frac12kT$ potencial, ×3 direcciones); la Nota 19 enunció la equipartición para traslación — la web puede unificar y explicar por qué la clásica falla a baja T (la cuantización congela los modos).
4. **La derivación intermedia de $C_V$ (pág. 3) llega comprimida:** la web debe darla limpia paso a paso (regla de la cadena $\beta\leftrightarrow T$ con el signo correcto, regla del cociente, simplificación a la fórmula final).
5. **Estados vs niveles:** la distinción es la clave para $q_{elec}$ (sumar sobre NIVELES con peso g, no sobre estados) — merece un visual (diagrama de niveles con g ramas).
6. **La notación espectroscópica:** ${}^{2S+1}L_J$ y $g=2J+1$ se usan sin explicación — la web debe reconstruir la notación (los símbolos de la tabla están garbled en la transcripción — Anexo).
7. **Unidades de ω:** la nota mezcla $h\omega$ y $\hbar\omega$ y trata $\omega$ como frecuencia (s⁻¹) al calcular $\lambda=c/\omega$ — unificar ($\hbar\omega=h\nu$; temperatura de Einstein $\theta_E=\hbar\omega/k$ como objeto).
8. **El carácter semiempírico:** $\omega$ es un parámetro por material (ajustado) — qué predice el modelo vs qué ajusta; el modelo de Debye NO aparece en este lote — no anticiparlo como contenido del profesor.

**Ejercicios representativos a preparar (enunciado + camino):**
1. Derivar $q_{h.o.}$ paso a paso (serie geométrica) y verificar numéricamente la suma parcial ($n=0..10$) contra la forma cerrada a varias T.
2. Reproducir U y $C_V$ (págs. 3–4) con toda el álgebra y trazar $C_V/R$ contra $kT/\hbar\omega$ — la versión genérica de la gráfica del diamante.
3. Con $\omega=2.75\times10^{13}\ s^{-1}$, estimar $\theta_E=\hbar\omega/k$ del diamante y localizar en qué rango de T se alcanza el 90% de 3R (lectura de la gráfica hecha cálculo).
4. Construir $q_{elec}$ del H y del He con las tablas de la nota (energías en cm⁻¹ — conversión a julios necesaria) y decidir a qué T los términos excitados son despreciables.
5. Análogo electrónico del modelo de Einstein: átomo con dos niveles (fundamental g=1, excitado g=3 a ΔE) → $U(T)$, $C_V(T)$ con su máximo (pariente del problema 17-19 de McQuarrie/18a).

**Conceptos que requerirán desarrollo progresivo:** temperatura de Einstein $\theta_E$, notación de términos atómicos y reglas de degeneración, cuantización de modos y tercera ley, límites del modelo de Einstein a baja T (pendiente de material del profesor — no introducir Debye como suyo).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **h vs ħ:** el espectro de la pág. 1 escribe $\varepsilon_n=(n+\tfrac12)\hbar\omega$ pero TODAS las fórmulas de las págs. 2–4 usan $h\omega$ — mezcla sistemática (original/transcripción); unificar a $\hbar\omega$ al implementar.
2. **Pág. 1:** «$q_{h_0}$» — el subíndice es «h.o.» (harmonic oscillator) garbled.
3. **Pág. 2:** la Q tachada contiene «$1/(1-\beta h\omega)$» — tentativa descartada por el propio profesor; la forma final correcta es $\left[e^{-\beta\hbar\omega/2}/(1-e^{-\beta\hbar\omega})\right]^{3N}$.
4. **Pág. 3:** «$U=-(\partial\ln\varphi/\partial\beta)$» — $\varphi$ por Q (grafía); margen «2 are port energy of harmonic oscillator» — garbled, probablemente «zero point energy» («sin verificar»).
5. **Pág. 3:** $C_V=\frac1{kT^2}(\partial U/\partial\beta)$ — el signo: con $\beta=1/kT$, $\partial/\partial T=-\frac1{kT^2}\partial/\partial\beta$; la línea siguiente (con el signo global «−») es la consistente; marcar.
6. **Pág. 3:** «$\lambda\omega=c$» — garbled; el cálculo hecho es $\lambda=c/\omega$ con $\omega$ como frecuencia (s⁻¹).
7. **Pág. 5:** la tabla H transcribe «2P₀», «2P₊₁», «4P₃/₂» — garbles de la notación espectroscópica; la lectura consistente (un electrón, $g=2J+1$, energías como constan): 2p ${}^2P^{\circ}_{1/2}$ (g=2) y 2p ${}^2P^{\circ}_{3/2}$ (g=4) — un término ${}^4P_{3/2}$ es imposible para H (un solo electrón ⇒ multiplicidad 2); verificar visualmente.
8. **Pág. 6:** el exponente 85129.242 cm⁻¹ no coincide con el 82259.272 cm⁻¹ de la tabla de la pág. 5 (nivel g=4) — probable errata de transcripción (o del original); verificar.
9. **Pág. 6:** la línea general $q_{elec}=g_{e_1}+e^{-\beta\varepsilon_{e_2}}+\cdots$ omite el factor $g_{e_2}$ — el ejemplo del H sí lo trae (2, 2, 2, 4).
10. **Pág. 6:** He «1s2p ${}^3S_1$ … 159 850.318» — la configuración es atípica (dos electrones s,p dan términos P; un término S requiere 1s2s) — posible garble; energías como constan en el original (ref. C.E. Moore).
11. **Pág. 4:** la primera forma intermedia de $C_V$ mezcla paréntesis/llaves en la transcripción; la forma final (la del análisis) es la estándar y la que la gráfica representa.
