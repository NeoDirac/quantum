# NOTA 20 — Einsteins Model Heat Capacity Crystal + The electronic energy partition function for atoms (Modelo de Einstein del C_V del cristal; estados vs niveles)

**Lote de recepción:** 2 · **Archivo origen:** `20 Einsteins Model Heat Capacity Crystal.pdf` (6 págs.) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L2-N20.md`

## A. Identificación

- Número original de Nota: **20** (numeración circular (1)–(6) por página). Sin fecha de clase visible en la transcripción.
- Títulos que contiene (DOS temas, numeración original conservada):
  1. **(20) Einstein's model for the heat capacity of an atomic crystal** (págs. 1–4) — el título propio de la nota.
  2. **The electronic energy partition function for atoms — States vs levels** (págs. 5–6) — segundo tema de la misma nota (título subrayado propio).
- Temas: (i) el modelo de Einstein del cristal atómico: N átomos = 3N osciladores armónicos con UNA frecuencia ω común; la q_ho por serie geométrica; Q=(q_ho³)^N SIN dividir por N! (sitios distinguibles); U con el punto cero + el término térmico; C_V y la ley de Dulong-Petit; el diamante (ω=2.75×10¹³ s⁻¹) y su gráfico; (ii) estados vs niveles, degeneración g=2J+1, la q_elec como suma sobre NIVELES con degeneración, las tablas de energía atómica de C.E. Moore (H, He).

## B. Objetivo pedagógico

- Punto de partida: el cristal atómico como N átomos en sitios de red — «Because all the atomic sites are identical Einstein assumed that each atom vibrated with the same frequency» — cada átomo = oscilador armónico 3D.
- Conocimiento previo: la q del oscilador armónico (18a §17-3 Example 17-3 ES este mismo desarrollo — el libro entregado como 18a trae el modelo de Einstein con el diamante), la factorización Q=q^N (18/18a), U=−∂lnQ/∂β (16/18a), C_V (18a §17-4).
- Qué quiere construir: la PRIMERA aplicación física completa del formalismo canónico a un sólido: de q_ho a C_V(T) con datos reales (diamante) — y en la segunda mitad, la q_elec con degeneración para átomos (puente hacia el gas ideal monoatómico de la Nota 19).
- Resultado al que llega: $C_V=3R\left(\frac{\hbar\omega}{kT}\right)^2\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}$ y a T alta $C_V\to3R$ (Dulong-Petit); y $q_{elec}(T)=g_{e_1}+g_{e_2}e^{-\beta\varepsilon_{e_2}}+\cdots$ con las tablas de Moore.
- Propósito: mostrar que la función de partición «calcula propiedades medibles del mundo real» (C_V del diamante) — la primera entrega experimental completa del curso.

## C. Reconstrucción del contenido académico

### C.1. La q del oscilador armónico (pág. 1)
- La partición del oscilador: $q_{ho}(T)=\sum_{n=0}^\infty e^{-\beta\varepsilon_n}$ con $\varepsilon_n=(n+\frac12)\hbar\omega$:
  $$q_{ho}=\sum_{n=0}^\infty e^{-\beta(n+\frac12)\hbar\omega}=e^{-\frac{\beta\hbar\omega}2}\sum_{n=0}^\infty e^{-\beta n\hbar\omega}$$
- Con $x=e^{-\beta\hbar\omega}$: $x^n=(e^{-\beta\hbar\omega})^n$ (la pág. 2 repasa $(e^{-\alpha})^n=e^{-\alpha n}$ término a término — la maquinaria de la serie geométrica, MISMA caja lateral de la Nota 18 pág. 8).

### C.2. La Q del cristal (pág. 2)
- 1D→3D: $n=n_x,n_y,n_z$ ⇒ $q_{ho}^{3D}=(q_{ho})^3$.
- **La observación distinguible (la clave conceptual de la nota):** «Since the locations of the lattice sites where the atoms are placed are distinguishable, there is no need to divide Q by N!»:
  $$Q=\left[(q_{ho}(T))^3\right]^N=\left(\frac{e^{-\beta\hbar\omega/2}}{1-e^{-\beta\hbar\omega}}\right)^{3N}$$
  (la transcripción muestra un primer intento tachado — el profesor se autocorrige en vivo hacia la forma final.)
- El contraste con 18/18a: los ÁTOMOS son idénticos pero los SITIOS son distinguibles — aquí N! NO entra (el mismo criterio que McQuarrie 17.38 NO aplica por la localización).

### C.3. U y C_V (págs. 3–4)
- $U=-(\partial\ln\varphi/\partial\beta)_{N,V}$ con $\ln Q=3N\{-\frac{\beta\hbar\omega}2-\ln(1-e^{-\beta\hbar\omega})\}$:
  $$\boxed{U=\underbrace{\frac{3N\hbar\omega}2}_{\text{zero-point energy}}+\underbrace{\frac{3N\hbar\omega\,e^{-\beta\hbar\omega}}{1-e^{-\beta\hbar\omega}}}_{\text{increase of vibrational energy with T}}}$$
- $C_V=(\partial U/\partial T)_{N,V}$ — la derivada transcrita término a término (pág. 3); en forma de R (pág. 4, kN=R):
  $$C_V=3R\left(\frac{\hbar\omega}{kT}\right)^2\frac{e^{-\hbar\omega/kT}}{(1-e^{-\hbar\omega/kT})^2}$$
  (el resultado de McQuarrie ec. 17.29 — ver D.)
- «Notice that C_V depends upon the vibrational frequency ω. In the Einstein model ω is a given frequency for a particular material» — la FRECUENCIA DE EINSTEIN como parámetro por material: diamante ω=2.75×10¹³ s⁻¹; el cálculo auxiliar λ=c/ω=1.09×10⁻³ cm=1.09×10⁻⁵ m (con c=3×10¹⁰ cm/s).
- El GRÁFICO (pág. 4): C_V/R vs T(K) — curva S que sube hacia 3, con puntos experimentales (círculos) sobre la curva, anotación ω=2.75×10¹³/s — «Einstein model for the heat capacity of diamond as a function of the temperature».
- El límite alto: $e^{-\hbar\omega/kT}\approx1-\hbar\omega/kT+\cdots$ ⇒ $C_V\approx3R$ — «At high T C_V≈3R (Law of Dulong and Petit)».

### C.5. Estados vs niveles (pág. 5) — el segundo tema
- «A state n is characterized by a wavefunction Ψ_n and an energy E_n» — todos los Ψ_n distintos; PUEDE haber distintos estados con la MISMA energía: «A level is characterized by the same energy. There can be different states that have the same energy».
- La tabla de niveles atómicos (págs. 5–6): columnas Atom | Electron Configuration | Term Symbol | Degeneracy g=2J+1 | Energy (cm⁻¹):
  - H: 1s $^{2}S_{1/2}$ g=2, E=0; $2P_0$→$^{2}P_{1/2}$ g=2, 82258.907; 2s $^{2}S_{1/2}$ g=2, 82258.942; $2P_{+1}$→$^{4}P_{3/2}$ g=4, 82259.272 (transcripción parcial — ver erratas).
  - He: $1S^2$ $^{1}S_0$ g=1, E=0; $1S2p$ $^{3}S_1$ g=3, 159850.318; $^{1}S_0$ g=1, 166271.700.
- Fuente: «Ref. CE Moore "Atomic Energy Tables"» — la referencia bibliográfica citada por el profesor.

### C.6. La q_elec por niveles (pág. 6)
- «When several states have the same energy (are in the same energy level) they are said to be degenerate. The number of states occupying the same level is called the degeneracy of the level and is labelled by g_e».
- La suma sobre niveles: $q_{elec}(T)=g_{e_1}e^{-\beta\varepsilon_{e_1}}+g_{e_2}e^{-\beta\varepsilon_{e_2}}+\cdots$; con el cero en el nivel fundamental ($\varepsilon_{e_1}=0$):
  $$q_{elec}(T)=g_{e_1}+g_{e_2}e^{-\beta\varepsilon_{e_2}}+\cdots$$
- El ejemplo del H transcrito con las energías de la tabla (82258.907… cm⁻¹; la última línea queda cortada/garbled en la transcripción — ver erratas).

## D. Relaciones con el resto del curso

- **Prerrequisitos:** la q del oscilador y la factorización (18/18a); U=−∂lnQ/∂β y C_V (18a §17-3/4); la serie geométrica (18 pág. 8).
- **Es el desarrollo manuscrito de Example 17-3 de 18a (McQuarrie):** la Q=(e^{-βhν/2}/(1-e^{-βhν}))^{3N} = ec. 17.28; C_V=3R(hν/k_BT)²e^{-hν/k_BT}/(1-e^{-hν/k_BT})² = ec. 17.29; el diamante con ν=2.75×10¹³ s⁻¹ = el MISMO dato del Fig. 17.4 del libro. El profesor dicta el ejemplo del libro como nota propia (patrón ya registrado: material de libro integrado al dictado).
- **El segundo tema es el §17-8 de 18a** (estados vs niveles, q=∑g e^{-ε/kT}, ec. 17.53/17.54; el rotador como ejemplo en el libro) — aquí aplicado a q_elec con las tablas de Moore.
- **Qué habilita:** Nota 24 (Debye — el Einstein se extiende al espectro), Nota 23 (q_ho identificada como función de partición BE / «ideal phonons»), Nota 19 (la q_elec entra en q=q_trans·q_elec del gas ideal monoatómico — ESTA nota prepara esa pieza).
- **El punto distinguible vs indistinguible:** el «no need to divide by N!» contrasta con el 1/N! de 18/19 para gases — dos criterios en el mismo curso, la distinción por LOCALIZACIÓN.

## E. Metodología del profesor (aportes de ESTA nota)

- **La aplicación con DATOS REALES como eje:** diamante, ω=2.75×10¹³/s, λ=1.09×10⁻⁵ m, gráfico con puntos experimentales — la física estadística VALIDÁNDOSE contra el mundo (mismo espíritu que las anclas del McQuarrie).
- **La autocorrección visible:** el Q tachado en pág. 2 (el primer intento sin denominador) — piensa en vivo, patrón de tachones ya registrado.
- **La serie geométrica repasada como herramienta:** (e^{-α})^n=e^{-αn} explícito — el profesor re-enseña la herramienta justo antes de usarla.
- **El resultado encajado con el PHYSICAL MEANING:** el U encajado con los underbraces «zero-point energy of harmonic oscillators» y «increase of vibrational energy with temperature» — la primera vez que el registro de «recuadros» se acompaña con la interpretación física anotada DENTRO de la fórmula.
- **La tabla de datos de la literatura (C.E. Moore):** el profesor trae la tabla de niveles del H y He a la clase — el material de referencia externo citado por nombre (patrón McQuarrie/Greiner/Reif/Moore).
- **Grafías conservadas:** «three-dimentional» (pág. 1), «Notice that C_V depends upon…» — estilo del original.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el modelo de Einstein del calor específico (la primera aplicación «del mundo real» del formalismo: del oscilador cuántico a la curva experimental del diamante) y la estructura estados/niveles/degeneración de los átomos con su función de partición electrónica.

**Lagunas didácticas del material (para la web):**
1. **La h/ℏ en ω:** el apunte escribe ε_n=(n+½)ℏω y luego e^{-βhω/2}/(1-e^{-βhω}) — h vs ℏ alternando (ver erratas); la web debe UNIFICAR (con hν si ω es frecuencia ordinaria, o ℏω si angular) mostrando la equivalencia una vez.
2. **El paso «sitios distinguibles ⇒ sin N!»:** la razón (átomos localizados en sitios de red) merece desarrollo explícito con contraste lado a lado con el gas (19) — es la distinción más fina de indistinguibilidad del curso.
3. **La derivada de C_V:** el apunte escribe la derivada «de golpe»; la web puede mostrarla paso a paso (la derivada de e^{-βℏω}/(1-e^{-βℏω}) es laboriosa).
4. **El límite Dulong-Petit:** la expansión e^x≈1+x se aplica de golpe — mostrar el álgebra completa de cancelación.
5. **La T de Einstein:** el gráfico C_V/R vs T con la asíntota 3 y el dato del diamante — candidato directo a gráfico interactivo (T deslizante).
6. **Estados vs niveles:** la distinción Ψ_n vs energía compartida — la web debe dar el ejemplo mínimo contable (2 estados, 1 nivel) ANTES de la tabla de Moore.
7. **Las unidades cm⁻¹:** las energías de Moore vienen en números de onda — la web debe explicar la conversión (ε=hc·cm⁻¹, y por qué 82258 cm⁻¹ ≈ 10.2 eV del H).
8. **El corte de la última página:** la q_elec(H) queda cortada a mitad de expresión — la web debe completarla con la tabla de la pág. 5 (g y ε por nivel).

**Ejercicios representativos a preparar (desde el material):**
1. Derivar q_ho completa (serie geométrica con el factor de punto cero) — el ejercicio central.
2. Verificar U=3Nℏω/2+3Nℏω/(e^{βℏω}−1) (el ⟨ε⟩ del oscilador + el ensamblado 3N).
3. El límite T→0 y T→∞ de C_V del Einstein (por qué baja como e^{-ℏω/kT} a baja T).
4. Calcular q_elec(H) a T dada con la tabla de Moore (g=2,2,2,4; energías ~82259 cm⁻¹) y verificar que q_elec≈2 (por qué las excitaciones no cuentan).
5. Contar degeneración: explicar g=2J+1 con el $^{2}S_{1/2}$ y $^{4}P_{3/2}$ de la tabla.

**Conceptos que requerán desarrollo progresivo:** la conexión Einstein(20)→Debye(24) (la ω única vs el espectro), la q_elec como pieza de q=q_trans q_elec (19) para el gas real, y las unidades espectroscópicas.

## Anexo — Erratas y deslices de transcripción

1. **h vs ℏ:** la pág. 1 escribe ε_n=(n+½)ℏω con ℏ; las págs. 2–4 escriben e^{-βhω/2}, hω en U y C_V — el original alterna h/ℏ (o la transcripción lo capturó así); McQuarrie 17.28/17.29 usa hν con ν frecuencia ordinaria — el contenido físico es idéntico si ω=2πν… PERO el dato ω=2.75×10¹³ s⁻¹ (pág. 3) coincide con el ν=2.75×10¹³ s⁻¹ del McQuarrie: aquí «ω» ES la frecuencia ordinaria ν del libro ⇒ la forma consistente del apunte es hω (con ω=ν); la ℏ de ε_n en pág. 1 sería la grafía dudosa. Marcar para verificación visual del original.
2. **Pág. 3:** «V=-(∂lnQ/∂β)» — es U (la «V» es errata de trazo/transcripción; el underbrace dice zero-point energy).
3. **Pág. 4:** la línea intermedia del álgebra de C_V muestra e^{-βℏω}(1-e^{-βℏω})+e^{-2βℏω} en el numerador — el paso algebraico correcto se cierra en la línea final (e^{-βℏω}/(1-e^{-βℏω})²); posible desliz del profesor al re-agrupar (la ec. 17.29 de McQuarrie coincide con el final).
4. **Pág. 5, tabla de H:** las filas «2P₀→2P_{1/2}» y «2P₊₁→4P_{3/2}» — las configs transcritas (2P₀, 2P₊₁) son garbled; lo estándar (NIST/Moore) para el H: 2p ²P°_{1/2} (82258.907), 2s ²S_{1/2} (82258.942), 2p ²P°_{3/2} (82259.272, g=4) — la última fila transcrita como $^{4}P_{3/2}$ sería $^{2}P_{3/2}$ con g=4. Marcar como dudoso sin corregir el original.
5. **Pág. 6, última línea:** $q_{elec(H)}=2+2e^{-\beta\{82258.907}+2e^{-\beta 82258.942-82259.272}+4e$ — expresión cortada/garbled al borde de página (la transcripción no captura los términos completos); reconstruible con la tabla de la pág. 5 pero marcada como truncada.
6. **Pág. 2:** el Q tachado $(e^{-\beta h\omega/2})^{3N}$ sin denominador — la autocorrección del profesor (conservada como evidencia de proceso, no como resultado).
7. **Pág. 1–2:** «three-dimentional», «h_0» por «ho» — grafías del original conservadas.
