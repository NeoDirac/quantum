# NOTA 18p — McQuarrie Ch 18 — Partition Functions and Ideal Gases (Funciones de partición y gases ideales)

**Lote de recepción:** 2 · **Archivo origen:** `18 p McQuarrie Ch 18 Canonical Partition Function.pdf` (33 págs.) · **Analizada:** 2026-12-09
**Estado:** completa (33/33 págs. — capítulo íntegro) · **Transcripción VLM:** `transcripts/TRANS-L2-N18P.md`

## A. Identificación

- Número original de Nota: **18p** — sub-designación del profesor en el patrón 13p/14p/18a (letra = material anexo ligado a la nota base 18). Segunda entrega de libro como MATERIAL del curso, tras 18a (ch. 17); el ch. 1 y el Problem 1-24 de McQuarrie solo habían sido CITADOS (14p, 13p).
- **Naturaleza:** NO es apunte manuscrito — es TEXTO DE LIBRO IMPRESO: el capítulo 18 COMPLETO de McQuarrie (versión de *Physical Chemistry: A Molecular Approach*, McQuarrie & Simon), pp. 731–763 del libro = págs. 1–33 del PDF (la paginación del libro se conserva en las cabeceras). Se analiza como material de referencia respaldado por el profesor.
- **Título:** el impreso en la pág. 1 es **«Partition Functions and Ideal Gases»** (verificado en el transcript: «CHAPTER 18 / Partition Functions and Ideal Gases»). El nombre del archivo («Canonical Partition Function») es descriptivo del contenido, no el título del capítulo — se usa el impreso (ver anexo, errata 1).
- **Cobertura:** íntegra — §18-1 a §18-9 (todo el desarrollo) y Problems 18-1 a 18-43 (págs. 27–33). Las 33 páginas quedan transcritas y legibles.
- **Papel junto a la Nota 18a:** 18a (ch. 17) entregó el formalismo canónico (factor de Boltzmann, Q, $q^N/N!$); 18p (ch. 18) lo APLICA a los gases ideales. Es la continuación inmediata y la promesa que el propio ch. 17 dejó escrita («We will learn in Chapter 18», Ecs. 17.22/17.23 en 18a). Juntos, 18a+18p son el par impreso de referencia del bloque Notas 16–18.

## B. Objetivo pedagógico (del capítulo, y su rol en el curso)

- Objetivo declarado (pág. 1): «apply the general results of the preceding chapter to calculate the partition functions and heat capacities of ideal gases» — en un gas ideal las moléculas son independientes y la densidad es baja (desigualdad 17.40), así que $Q(N,V,T)=[q(V,T)]^N/N!$ y basta evaluar la q MOLECULAR.
- Ruta del capítulo: monoatómico ($q_{\text{trans}}$, $q_{\text{elec}}$) → diatómico (aproximación rotador rígido–oscilador armónico: $q_{\text{vib}}$, $q_{\text{rot}}$, número de simetría, ceros de energía) → poliatómico (modos normales; peonza esférica/simétrica/asimétrica) → pago experimental: $\bar C_V(T)$ calculado vs medido.
- **El lenguaje unificador que introduce:** las TEMPERATURAS CARACTERÍSTICAS $\Theta_{\text{vib}}=h\nu/k_{\mathrm B}$, $\Theta_{\text{rot}}=\hbar^2/2Ik_{\mathrm B}$ (y $\Theta_{\text{elec},j}=\varepsilon_{ej}/k_{\mathrm B}$ en el Problem 18-22) — cada grado de libertad «despierta» cuando $T\sim\Theta$.
- Rol en el curso del profesor: es la evaluación EXPLÍCITA de la descomposición molecular $q=q_{\text{trans}}q_{\text{rot}}q_{\text{vib}}q_{\text{elec}}$ que su Nota 18 (pág. 5) dejó escrita estructuralmente, y la culminación numérica de las identidades canónicas de la Nota 16/18a ($U=k_{\mathrm B}T^2\partial\ln Q/\partial T$, $P=k_{\mathrm B}T\,\partial\ln Q/\partial V$): el capítulo cierra comparando $\bar C_V$ con datos experimentales (O₂, N₂, H₂O…).

## C. Reconstrucción del contenido académico (por secciones del libro)

### C.1. Introducción (pág. 1 = p. 731)
- Recapitula §17-7: si el número de estados disponibles ≫ número de partículas (Ec. 17.40), $Q=[q(V,T)]^N/N!$ — aplicable a gases ideales por construcción (moléculas independientes, baja densidad).
- Plan: primero monoatómico, luego diatómico y poliatómico. Para un átomo: $\varepsilon_{\text{atomic}}=\varepsilon_{\text{trans}}+\varepsilon_{\text{elec}}$ ⇒ $q=q_{\text{trans}}(V,T)\,q_{\text{elec}}(T)$ (18.1).

### C.2. §18-1: q_trans — el título de la sección ES la fórmula (págs. 1–3 = pp. 731–733)
- Espectro de la caja cúbica (Section 3-9):
  $$\varepsilon_{n_xn_yn_z}=\frac{h^2}{8ma^2}(n_x^2+n_y^2+n_z^2),\qquad n_x,n_y,n_z=1,2,\ldots\tag{18.2}$$
  — la MISMA fórmula de la Nota 13p y de la Ec. 17.3 (18a): confirma la grafía con **h**.
- Sustituyendo en $q=\sum e^{-\beta\varepsilon}$ (Ec. 17.47): la triple suma factoriza ($e^{a+b+c}=e^ae^be^c$) en producto de tres sumas idénticas:
  $$q_{\text{trans}}=\left[\sum_{n=1}^{\infty}\exp\left(-\frac{\beta h^2n^2}{8ma^2}\right)\right]^3\tag{18.4}$$
- **La suma no tiene forma cerrada → suma ≈ integral** (Figura 18.1: rectángulos de anchura unidad bajo la curva continua; Problem 18-2 justifica; MathChapter B):
  $$q_{\text{trans}}=\left(\int_0^{\infty}e^{-\alpha n^2}dn\right)^3,\qquad \alpha=\frac{\beta h^2}{8ma^2},\qquad \int_0^{\infty}e^{-\alpha n^2}dn=\left(\frac{\pi}{4\alpha}\right)^{1/2}$$
  (el límite inferior 0 vs 1 es despreciable — Problem 18-41). Resultado:
  $$q_{\text{trans}}(V,T)=\left(\frac{2\pi mk_{\mathrm B}T}{h^2}\right)^{3/2}V\tag{18.6}$$
  — **la fórmula que el ch. 17 usó sin demostrar (Ec. 17.23 en 18a)**.
- $\langle\varepsilon_{\text{trans}}\rangle=k_{\mathrm B}T^2(\partial\ln q_{\text{trans}}/\partial T)_V=\frac32k_{\mathrm B}T$ (18.7, vía Ec. 17.51).

### C.3. §18-2: q_elec y el resumen monoatómico (págs. 3–7 = pp. 733–737)
- Suma sobre NIVELES, no estados (§17-8): $q_{\text{elec}}=\sum_i g_{e_i}e^{-\beta\epsilon_{e_i}}$ (18.8); cero de energía en el fundamental ⇒ $q_{\text{elec}}=g_{e1}+g_{e2}e^{-\beta\epsilon_{e2}}+\cdots$ (18.9); depende de T pero no de V.
- Órdenes de magnitud: separaciones electrónicas ~ decenas de miles de cm⁻¹; $k_{\mathrm B}=0.6950\ \mathrm{cm^{-1}\,K^{-1}}$ ⇒ $\beta\epsilon_{\text{elec}}\approx(10^4\ \mathrm K)/T\approx10$ incluso a 1000 K ⇒ $e^{-\beta\epsilon_{e2}}\sim10^{-4}$: solo el primer término importa. **Excepción: halógenos** (primer excitado a unos cientos de cm⁻¹).
- **Tabla 18.1** (niveles de H, He, Li, F; fuente: «Moore's tables»): nobles $^1S_0$ con hueco ~$10^5$ cm⁻¹; alcalinos $^2S_{1/2}$ (~$10^4$); halógenos $^2P_{3/2}\to\,^2P_{1/2}$ (~$10^3$).
- Fracción en el primer excitado (He):
  $$f_2=\frac{g_{e2}e^{-\beta\epsilon_{e2}}}{q_{\text{elec}}}=\frac{3e^{-\beta\epsilon_{e2}}}{1+3e^{-\beta\epsilon_{e2}}+e^{-\beta\epsilon_{e3}}+\cdots}\tag{18.10}$$
  A 300 K, $\beta\epsilon_{e2}=770$ ⇒ $f_2\approx10^{-334}$; a 3000 K, $\approx10^{-33}$ — típico de los gases nobles.
- **EXAMPLE 18-1 (flúor):** $g_{e1}=4$, $g_{e2}=2$, $\epsilon_{e2}=404.0$ cm⁻¹ ⇒ $\beta\epsilon_{e2}=(581.3\ \mathrm K)/T$; $f_2=0.0672$ (300 K), $0.219$ (1000 K), $0.272$ (2000 K) — en halógenos hacen falta DOS términos: $q_{\text{elec}}\approx g_{e1}+g_{e2}e^{-\beta\epsilon_{e2}}$ (18.11).
- **Resumen monoatómico (págs. 6–7):** $Q=(q_{\text{trans}}q_{\text{elec}})^N/N!$ (18.12–18.13);
  $$U=\frac32Nk_{\mathrm B}T+\frac{Ng_{e2}\epsilon_{e2}e^{-\beta\epsilon_{e2}}}{q_{\text{elec}}}+\cdots\tag{18.14}$$
  $\bar C_V=\frac32R$ (despreciando lo electrónico); ecuación de estado:
  $$P=Nk_{\mathrm B}T\left(\frac{\partial\ln q}{\partial V}\right)_T=\frac{Nk_{\mathrm B}T}{V}\tag{18.15}$$
  — sale porque $q=f(T)\,V$: SOLO la parte translacional contribuye a la presión («the pressure is due to bombardment of the walls»).

### C.4. §18-3: el diatómico — separabilidad y ceros de energía (págs. 7–9 = pp. 737–739)
- Aproximación rotador rígido–oscilador armónico (Sections 13-2, caps. 3 y 13): $\varepsilon=\varepsilon_{\text{trans}}+\varepsilon_{\text{rot}}+\varepsilon_{\text{vib}}+\varepsilon_{\text{elec}}$ (18.16) ⇒
  $$Q(N,V,T)=\frac{(q_{\text{trans}}q_{\text{rot}}q_{\text{vib}}q_{\text{elec}})^N}{N!}\tag{18.19}$$
- $q_{\text{trans}}$ diatómico = Ec. 18.6 con $m\to m_1+m_2$ (18.20).
- **Elección de ceros de energía** (pieza clave): rotacional → estado $J=0$; vibracional → el FONDO del pozo (el fundamental queda en $h\nu/2$; la alternativa era el propio fundamental); electrónica → los átomos separados en reposo en su estado fundamental ⇒ $\varepsilon_{e1}=-D_e$:
  $$q_{\text{elec}}=g_{e1}e^{D_e/k_{\mathrm B}T}+g_{e2}e^{-\epsilon_{e2}/k_{\mathrm B}T}\tag{18.21}$$
  con $D_0=D_e-\frac12h\nu$ (Section 13-6) — **Figura 18.2** (pozos electrónico y excitado, $D_e$, $D_0$, $h\nu/2$, $\epsilon_{e2}$) y **Tabla 18.2** ($\Theta_{\text{vib}}$, $\Theta_{\text{rot}}$, $D_0$, $D_e$ de 14 moléculas: H₂, D₂, Cl₂, Br₂, I₂, O₂, N₂, CO, NO, HCl, HBr, HI, Na₂, K₂).

### C.5. §18-4: q_vib — la serie geométrica exacta (págs. 10–13 = pp. 740–743)
- Niveles (Section 5-4): $\varepsilon_v=(v+\frac12)h\nu$ (18.22), con $\nu=(k/\mu)^{1/2}/2\pi$:
  $$q_{\text{vib}}(T)=e^{-\beta h\nu/2}\sum_{v=0}^{\infty}e^{-\beta h\nu v}=\frac{e^{-\beta h\nu/2}}{1-e^{-\beta h\nu}}\tag{18.23}$$
  (serie geométrica, MathChapter I — el MISMO truco de la $\Xi^{BE}$ de la Nota 18, pág. 8). «One of the rare cases» en que la suma es exacta. Con $\Theta_{\text{vib}}=h\nu/k_{\mathrm B}$ (18.24).
- $$\langle E_{\text{vib}}\rangle=Nk_{\mathrm B}\left(\frac{\Theta_{\text{vib}}}{2}+\frac{\Theta_{\text{vib}}}{e^{\Theta_{\text{vib}}/T}-1}\right)\tag{18.25}$$
  $$\bar C_{V,\text{vib}}=R\left(\frac{\Theta_{\text{vib}}}{T}\right)^2\frac{e^{-\Theta_{\text{vib}}/T}}{\left(1-e^{-\Theta_{\text{vib}}/T}\right)^2}\tag{18.26}$$
  — límite $T$ alta → $R$; $\bar C_{V,\text{vib}}=R/2$ en $T/\Theta_{\text{vib}}=0.34$ (Figura 18.3).
- **EXAMPLE 18-2 (N₂ a 1000 K):** $\Theta_{\text{vib}}=3374$ K ⇒ $\bar C_{V,\text{vib}}/R=(3.374)^2e^{-3.374}/(1-e^{-3.374})^2=0.418$ → $3.48$ J K⁻¹ mol⁻¹ vs 3.43 experimental.
- Fracciones vibracionales: $f_v=(1-e^{-\Theta_{\text{vib}}/T})e^{-v\Theta_{\text{vib}}/T}$ (18.27–18.28); **EXAMPLE 18-3 (N₂ a 300 K):** $e^{-3374/300}=e^{-11.25}=1.31\times10^{-5}$ ⇒ $f_0\approx1$, $f_1\approx1.31\times10^{-5}$ — esencialmente todo en el fundamental. Figura 18.4 (Br₂ a 300 K: decae exponencialmente); $f_{v>0}=e^{-\Theta_{\text{vib}}/T}$ (18.29) y **Tabla 18.3** (de H₂ $1.01\times10^{-9}$ a I₂ $3.58\times10^{-1}$ a 300 K; columnas a 1000 K).

### C.6. §18-5: q_rot — suma→integral y poblaciones (págs. 13–16 = pp. 743–746)
- Niveles del rotador rígido (Section 5-8): $\varepsilon_J=\hbar^2J(J+1)/2I$, $g_J=2J+1$ (18.30a,b);
  $$q_{\text{rot}}=\sum_{J=0}^{\infty}(2J+1)e^{-\Theta_{\text{rot}}J(J+1)/T},\qquad \Theta_{\text{rot}}=\frac{\hbar^2}{2Ik_{\mathrm B}}=\frac{hB}{k_{\mathrm B}}\tag{18.31–18.33}$$
  con $B=h/8\pi^2I$ (Ec. 5.62). No hay forma cerrada; como $\Theta_{\text{rot}}/T\ll1$ (CO: 2.77 K ⇒ ~$10^{-2}$ a temperatura ambiente), suma→integral; con $x=J(J+1)$, $dx=(2J+1)\,dJ$:
  $$q_{\text{rot}}=\int_0^{\infty}e^{-\Theta_{\text{rot}}x/T}dx=\frac{T}{\Theta_{\text{rot}}}=\frac{8\pi^2Ik_{\mathrm B}T}{h^2}\tag{18.34}$$
  (límite de alta temperatura; «the rotational term encountered in Example 17–2»). Para $T<3\Theta_{\text{rot}}$ bastan los 4 primeros términos de 18.33 (caso H₂, $\Theta_{\text{rot}}=85.3$ K).
- $\langle E_{\text{rot}}\rangle=Nk_{\mathrm B}T$, $\bar C_{V,\text{rot}}=R$ — $R/2$ por cada uno de los DOS grados de libertad rotacionales.
- **Poblaciones:** $f_J=(2J+1)(\Theta_{\text{rot}}/T)e^{-\Theta_{\text{rot}}J(J+1)/T}$ (18.35) — al contrario que la vibración, la mayoría está en niveles EXCITADOS; **EXAMPLE 18-4 (CO a 300 K):** tabla de $f_J$ con máximo $0.081$ cerca de $J=7$ (Figura 18.5). El máximo, tratando $J$ continuo (Problem 18-18):
  $$J_{\text{mp}}\approx\left(\frac{T}{2\Theta_{\text{rot}}}\right)^{1/2}-\frac12\tag{18.36}$$
  → 7 para CO a 300 K. **Puente espectroscópico:** la envolvente de las ramas P y R (Figura 13.2) reproduce esta distribución («the intensities of the rotational lines are proportional to the number of molecules in the rotational level from which the transition occurs»).

### C.7. §18-6: el número de simetría σ y el q diatómico completo (págs. 16–18 = pp. 746–748)
- Las Ecs. 18.33/18.34 valen solo para HETEROnucleares: en las homonucleares la función de onda molecular debe ser simétrica (núcleos de espín entero — bosones) o antisimétrica (semientero — fermiones) ante el intercambio de los dos núcleos idénticos — «this analysis is somewhat involved and will not be done here». El resultado a $\Theta_{\text{rot}}\ll T$:
  $$q_{\text{rot}}=\frac{T}{2\Theta_{\text{rot}}}\tag{18.37}$$
  — el factor 2 son las DOS orientaciones indistinguibles (eje de simetría doble perpendicular al eje internuclear). Todo unificado en el **número de simetría** $\sigma$:
  $$q_{\text{rot}}=\frac{T}{\sigma\Theta_{\text{rot}}},\qquad \sigma=1\ (\text{heteronuclear}),\ \sigma=2\ (\text{homonuclear})\tag{18.38}$$
  («the number of indistinguishable orientations of the molecule»).
- **El q diatómico COMPLETO (18.39):**
  $$q(V,T)=\left(\frac{2\pi Mk_{\mathrm B}T}{h^2}\right)^{3/2}V\cdot\frac{T}{\sigma\Theta_{\text{rot}}}\cdot\frac{e^{-\Theta_{\text{vib}}/2T}}{1-e^{-\Theta_{\text{vib}}/T}}\cdot g_{e1}e^{D_e/k_{\mathrm B}T}$$
  con el resumen de condiciones de validez (Θ_rot≪T, solo fundamental electrónico, ceros de energía elegidos, $q_{\text{trans}}=f(T)V$ ⇒ gas ideal).
- **EXAMPLE 18-5 (ū del diatómico):**
  $$\bar U=\frac32RT+RT+R\frac{\Theta_{\text{vib}}}{2}+R\frac{\Theta_{\text{vib}}e^{-\Theta_{\text{vib}}/T}}{1-e^{-\Theta_{\text{vib}}/T}}-N_{\mathrm A}D_e\tag{18.40}$$
  (translacional 3/2RT · rotacional RT · punto cero vibracional · vibración en exceso · electrónico $-N_{\mathrm A}D_e$); derivando:
  $$\bar C_V=\frac52R+\left(\frac{\Theta_{\text{vib}}}{T}\right)^2\frac{e^{-\Theta_{\text{vib}}/T}}{\left(1-e^{-\Theta_{\text{vib}}/T}\right)^2}\tag{18.41}$$
  — comparada con los datos del O₂ de la Figura 17.3 (del ch. 17); mejoras posibles: distorsión centrífuga y anarmonicidad, con constantes espectroscópicas que dan valores «actually more accurate than calorimetric ones».

### C.8. §18-7: vibraciones poliatómicas — modos normales (págs. 19–21 = pp. 749–751)
- Misma estructura: $Q=(q_{\text{trans}}q_{\text{rot}}q_{\text{vib}}q_{\text{elec}})^N/N!$ (18.42); $q_{\text{trans}}$ con la masa TOTAL $M$ (18.43); cero = los $n$ átomos separados ⇒ $q_{\text{elec}}=g_{e1}e^{D_e/k_{\mathrm B}T}+\cdots$ (18.44).
- Coordenadas normales (Section 13-9): la vibración poliatómica = conjunto de osciladores armónicos INDEPENDIENTES:
  $$\varepsilon_{\text{vib}}=\sum_{j=1}^{\alpha}\left(v_j+\frac12\right)h\nu_j,\qquad \alpha=3n-5\ (\text{lineal}),\quad 3n-6\ (\text{no lineal})\tag{18.45}$$
  $$q_{\text{vib}}=\prod_j\frac{e^{-\Theta_{\text{vib},j}/2T}}{1-e^{-\Theta_{\text{vib},j}/T}},\qquad \Theta_{\text{vib},j}=\frac{h\nu_j}{k_{\mathrm B}}\tag{18.46, 18.49}$$
  con $E_{\text{vib}}$ y $C_{V,\text{vib}}$ como sumas de las fórmulas diatómicas (18.47–18.48).
- **Tabla 18.4** ($\Theta_{\text{rot}}$, $\Theta_{\text{vib},j}$ con degeneraciones entre paréntesis, $D_0$, $\sigma$ para CO₂, H₂O, NH₃, ClO₂, SO₂, N₂O, NO₂, CH₄, CH₃Cl, CCl₄).
- **EXAMPLE 18-6 (CO₂ a 400 K):** flexión 954 K (doblemente degenerada) → $0.635R$; estiramiento asimétrico 1890 K → $0.202R$; simétrico 3360 K → $0.016R$; total $2(0.635)+0.202+0.016=1.488R$ — cada modo contribuye menos cuanto mayor es su $\Theta$ (Figura 18.6).

### C.9. §18-8: rotaciones poliatómicas — según la forma (págs. 22–24 = pp. 752–754)
- Lineales: idéntico al diatómico, $I=\sum_jm_jd_j^2$, $q_{\text{rot}}=8\pi^2Ik_{\mathrm B}T/\sigma h^2=T/\sigma\Theta_{\text{rot}}$ (18.50) — $\sigma=1$ (N₂O, COS) o $\sigma=2$ (CO₂, C₂H₂). **EXAMPLE 18-7: $\sigma(\mathrm{NH_3})=3$** (pirámide trigonal: tres orientaciones indistinguibles mirando por el eje ternario).
- Clasificación por momentos principales de inercia (Chapter 13): peonza esférica / simétrica / asimétrica; $\Theta_{\text{rot},j}=\hbar^2/2I_jk_{\mathrm B}$, $j=\mathrm{A,B,C}$ (18.51).
- Peonza esférica: $\varepsilon_J=J(J+1)\hbar^2/2I$, $g_J=(2J+1)^2$ (18.52); suma→integral despreciando 1 frente a $J$ (Problem 18-26) y $\int_0^{\infty}x^2e^{-ax^2}dx=\frac14\sqrt{\pi}/a^{3/2}$:
  $$q_{\text{rot}}=\frac{\pi^{1/2}}{\sigma}\left(\frac{T}{\Theta_{\text{rot}}}\right)^{3/2}\ \text{(esférica)},\qquad \frac{\pi^{1/2}}{\sigma}\frac{T}{\Theta_{\text{rot,A}}}\left(\frac{T}{\Theta_{\text{rot,C}}}\right)^{1/2}\ \text{(simétrica)},\qquad \frac{\pi^{1/2}}{\sigma}\left(\frac{T^3}{\Theta_{\text{rot,A}}\Theta_{\text{rot,B}}\Theta_{\text{rot,C}}}\right)^{1/2}\ \text{(asimétrica)}\tag{18.54–18.56}$$
  (cada una se reduce a la anterior igualando los Θ). No lineal: $\bar U_{\text{rot}}=3RT/2$, $\bar C_{V,\text{rot}}=3R/2$.

### C.10. §18-9: Ĉ_V calculado vs experimental (págs. 24–26 = pp. 754–756)
- Lineal: $q$ = producto 18.43+18.44+18.46+18.50 (18.57); $\frac{C_V}{Nk_{\mathrm B}}=\frac32+\frac22+\sum_{j}^{3n-5}(\cdots)$ (18.58–18.59, el sumando vibracional de 18.26).
- No lineal: rotación $3/2$ en vez de $1$ (18.60–18.62, producto hasta $3n-6$).
- **EXAMPLE 18-8 (H₂O a 300 K):** modos 2290/5160/5360 K → $0.0282R+1.0\times10^{-5}R+5.6\times10^{-6}R$; total $\bar C_V/R=3.028$ vs 3.011 experimental (a 1000 K: 3.948 vs 3.952) — Figura 18.7. **Tabla 18.5:** a 300 K las contribuciones vibratorias están LEJOS de su límite de alta T y el acuerdo cálculo/experimento es bueno (CO₂ 3.49 vs 3.46; CH₄ 3.30 vs 3.29; H₂O 3.03 vs 3.01 …).

### C.11. Problems 18-1 a 18-43 (págs. 27–33 = pp. 757–763)
- **Euler–Maclaurin (el control riguroso del suma→integral):** 18-14 (fórmula completa; corrección de $q_{\text{rot}}$ en potencias de $\Theta_{\text{rot}}/T$ — evaluar para N₂ y H₂ a 300 K), 18-15 (corrección ~$10^{-8}\%$ para q_trans 1D), 18-16 (las correcciones son ENORMES para $q_{\text{vib}}$ — por eso se necesita la suma exacta), 18-27 (peonza esférica: 1% CH₄, 0.001% CCl₄).
- **Translacional / densidad de estados:** 18-1 ($n$ típicos $O(10^9)$ a 300 K), 18-2, 18-3 (q_trans en 1D y 2D; $k_{\mathrm B}T/2$ por dimensión), 18-41 ($\int_0^\infty\approx\int_1^\infty$), **18-42 (Φ(ε)=octante de la esfera de números cuánticos, Figura 18.8; $\omega(\varepsilon,\Delta\varepsilon)=\frac{\pi}{4}(8ma^2/h^2)^{3/2}\varepsilon^{1/2}\Delta\varepsilon$; con E=3kT/2, T=300 K, m=10⁻²⁵ kg, a=1 dm, banda del 1%)**, 18-43 ($q_{\text{trans}}=\int\omega(\varepsilon)e^{-\varepsilon/k_{\mathrm B}T}d\varepsilon$ → recupera 18.6).
- **Electrónico:** 18-4 (Na, Tabla 8.6), 18-5 (Li), 18-22 ($\Theta_{\text{elec},j}$; O(g) a 5000 K con $g=5,3,1$).
- **Vibracional:** 18-7/18-8 ($D_e$ desde $D_0$; $\Theta_{\text{vib}}$ de H₂/D₂), 18-9/18-10/18-11 (curvas y fracciones), 18-21 (H₂O a 600 K), 18-40 (corrección anarmónica para Cl₂ con $\sum vx^v$, $\sum v^2x^v$).
- **Rotacional:** 18-12 ($\Theta_{\text{rot}}$ de H₂/D₂), 18-13 ($J(J+1)=T/\Theta_{\text{rot}}$), 18-17 (NO), 18-18 (demostración de 18.36), 18-26 (por qué $J\gg1$), 18-28 (N₂O: centro de masa e $I$), 18-35 (correcciones a $E_{\text{rot}}=RT$).
- **Estructura/simetría:** 18-23 (σ de H₂O, HOD, CH₄, SF₆, C₆H₆, C₂H₄), 18-24 (HCN), 18-25 (C₂H₂), 18-29 (NO₂), 18-33 ($I=\mu R_e^2$), 18-34 (HD, D₂ vía Born–Oppenheimer).
- **Termodinámica:** 18-6, 18-19/18-20/18-30/18-31/18-32 (curvas $\bar C_V(T)$ teóricas vs ajustes experimentales de N₂, CO, NH₃, SO₂, CH₄), 18-36 (P y $\bar C_V$ independientes del cero de energía).
- **Conceptuales:** 18-37 (N₂ en un arco eléctrico: ¿está en equilibrio vibracional? ¿«temperatura vibratoria» ≠ «temperatura translacional»?), 18-38 (gas diatómico BIDIMENSIONAL: rotador 2D con $g_J=2$), 18-39 ($\bar C_V$ clásicos esperados: Ne, O₂, H₂O, CO₂, CHCl₃).

## D. Relaciones con el resto del curso

- **Con la Nota 18a (el precedente directo):** este capítulo ES la continuación prometida — el ch. 17 escribió «We will learn in Chapter 18» al usar $q=(2\pi m/h^2\beta)^{3/2}V$ (17.22/17.23); aquí se DEMUESTRA (18.2→18.6). Los términos rotacional y vibracional del Example 17-2 se derivan aquí (el libro lo dice en págs. 10 y 14: «encountered in Example 17–2»), y la comparación con el O₂ de la Figura 17.3 se retoma vía 18.41.
- **Con la Nota 18 (manuscrita):** su descomposición $q_{\text{molecule}}=q_{\text{trans}}q_{\text{rot}}q_{\text{vib}}q_{\text{elec}}$ (pág. 5) es EXACTAMENTE lo que este capítulo evalúa factor a factor; su $Q=q^N/N!$ con el criterio «número de niveles ≫ N» (pág. 6) es la desigualdad 17.40 con la que este capítulo abre; su serie geométrica de $\Xi^{BE}$ (pág. 8) es el mismo truco de $q_{\text{vib}}$ (18.23); y la $\Xi^{MB}$ que quedó a medio construir tiene aquí su rama canónica completa (la estadística de Maxwell-Boltzmann del gas ideal). Las $\langle n_k\rangle$ que la Nota 18 dejó pendientes NO aparecen en este capítulo (no hay distribuciones de ocupación cuánticas aquí): NO anticipar.
- **Con la Nota 16:** todas las derivadas canónicas ($U=k_{\mathrm B}T^2\partial\ln Q/\partial T$, $P=k_{\mathrm B}T\,\partial\ln Q/\partial V$; pág. 7 de la 16) son el motor de TODO el capítulo (18.7, 18.14–18.15, 18.25–18.26, 18.40–18.41, 18.58–18.62). La Ξ de las Notas 17/18 no aparece: el capítulo trabaja íntegramente en el canónico.
- **Con la Nota 13p (la relación más notable):** el Problem 18-42 ES el conteo de la Nota 13p — misma Φ del octante de la esfera de números cuánticos, misma banda del 1% y los MISMOS datos numéricos ($E=\frac32kT$, $T=300$ K, $m=10^{-22}$ g $=10^{-25}$ kg, $a=10$ cm $=1$ dm). El profesor obtuvo $w\approx10^{28}$ (con h); el libro, según la transcripción, afirma $O(10^{30})$ — discrepancia marcada en erratas. El 18-43 cierra el círculo: $\omega(\varepsilon)$ + Boltzmann → $q_{\text{trans}}$ (18.6): las rutas microcanónica (13p) y canónica (18p) al mismo gas.
- **Con la Nota 15:** la S microcanónica del gas ideal (vía Ω, SIN el $N!$ — hueco consciente) y este capítulo (vía Q, CON el $N!$ de 17.38) son las dos caras del gas ideal; la pieza que faltaba en la 15 está presente aquí.
- **Con la Nota 14:** las fracciones $f_2$, $f_v$, $f_J$ son la $P_i=e^{-\varepsilon_i/kT}/Z$ de la Nota 14 aplicada con datos espectroscópicos reales.
- **Habilita (Lote 2):** el aparato $q_{\text{trans}}q_{\text{rot}}q_{\text{vib}}q_{\text{elec}}$ con temperaturas características y las tablas 18.2/18.4 son la caja de herramientas y la fuente de datos para las notas que retomen distribuciones, gases y cristales (Notas 19–27 del curso).
- **Convención de β:** todo el capítulo usa $\beta=1/k_{\mathrm B}T$ (>0), igual que 18a — la web unificará con la convención del profesor (β<0 en la Nota 14) como se decidió en Lote 1.

## E. Metodología (material de referencia — rol en la didáctica del profesor)

- **El patrón se confirma:** el profesor entrega capítulos COMPLETOS del McQuarrie como material del curso (ch. 17 → 18a; ch. 18 → 18p; antes solo citas: ch. 1 en 14p, Problem 1-24 en 13p). La designación «p» sigue el patrón 13p/14p (anexo ligado a la nota base): aquí, el par 18a+18p es el respaldo impreso del bloque de la Nota 18.
- **Qué aporta lo que los apuntes del profesor no tienen:** (i) la evaluación explícita de cada factor de q con sus condiciones de validez; (ii) las TEMPERATURAS CARACTERÍSTICAS como lenguaje numérico unificador; (iii) 5 tablas de constantes moleculares reales de fuente espectroscópica (18.1–18.5); (iv) 8 EXAMPLES resueltos con números (F, He, N₂, CO, CO₂, NH₃, H₂O…); (v) 43 PROBLEMAS, incluida la familia Euler–Maclaurin que controla la aproximación suma→integral; (vi) los puentes a la espectroscopía (ramas P/R ↔ $f_J$, Moore's tables, $D_0$ espectroscópico).
- **Estilo del capítulo:** títulos-declaración con contenido físico («Most Molecules Are in the Ground Vibrational State at Room Temperature», «Most Molecules Are in Excited Rotational States…» — el contraste vibración/rotación ES la lección de los títulos); tras cada q, la lectura física inmediata (poblaciones, Ĉ_V, espectros).
- **Conexión con sus notas manuscritas:** la Nota 18 del profesor da la ESTRUCTURA (factorización, criterio de validez, las tres estadísticas); McQuarrie da el gas ideal explícito. Su ancla numérica $w\approx10^{28}$ de 13p reaparece aquí literalmente como Problem 18-42 (mismos datos) — el ejemplo que él desarrolló en pizarra es un problema del libro.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la evaluación explícita de las funciones de partición moleculares de gases ideales (mono/di/poliatómicos) y su pago experimental: $\bar C_V(T)$ predicho desde constantes espectroscópicas.

**Lagunas didácticas detectadas (qué habrá que desarrollar en la web):**
1. **Suma→integral (Figura 18.1):** el paso clave de §18-1/§18-5 merece visual interactivo (rectángulos vs curva); la familia Euler–Maclaurin (18-14/15/16/27) es el control riguroso — incluida la lección contraria del 18-16: para vibraciones la corrección NO es pequeña, la suma exacta es imprescindible.
2. **Los tres ceros de energía** ($J=0$; fondo del pozo vs fundamental; átomos separados): la Figura 18.2 interactiva + el Problem 18-36 (P y Ĉ_V no dependen del cero) como cierre conceptual.
3. **Temperaturas características:** «un modo despierta cuando $T\sim\Theta$» — curvas por modo (Figs. 18.3/18.6) interactivas alimentadas por las tablas 18.2/18.4; comparación $k_{\mathrm B}T$ vs $h\nu$.
4. **El número de simetría:** por qué $\sigma=2$ en homonucleares (orientaciones indistinguibles) y su parentesco con el $N!$/indistinguibilidad de la Nota 18; NH₃ (Ex. 18-7) y Problem 18-23 como práctica.
5. **La simetría de espín nuclear** se anuncia y se pospone («will not be done here») — el hidrógeno orto/para queda FUERA del capítulo y de los apuntes recibidos: solo como complemento claramente marcado si la Fase 2 lo pide (sin verificar que el profesor lo traiga).
6. **Degeneraciones $2J+1$ vs $(2J+1)^2$:** el conteo de estados de las peonzas merece visual (Problem 18-26).
7. **El puente 13p↔18p (Problems 18-42/18-43):** unificar las dos rutas al mismo conteo (el octante del profesor con h vs la densidad de estados $\omega(\varepsilon)$ del libro) y verificar numéricamente (~$10^{28}$ con h — ver errata 12 sobre el $O(10^{30})$ transcrito).
8. **Ramas P/R ↔ $f_J$:** enlace con espectroscopía molecular (Fig. 13.2) — explotable si la plataforma cubre espectroscopía.

**Ejercicios representativos a preparar (enunciado + camino de resolución):**
1. **Example 18-1 (F):** fracción de átomos en el primer excitado a 300/1000/2000 K — camino: cm⁻¹→K ($k_{\mathrm B}=0.6950$), $\beta\epsilon=581.3/T$, cociente con degeneraciones 4:2, dos términos de $q_{\text{elec}}$.
2. **Example 18-2 + Problem 18-19:** $\bar C_V(\mathrm{N_2})$ a 1000 K y curva completa vs ajuste experimental — camino: 18.26/18.41 con $\Theta_{\text{vib}}=3374$ K.
3. **Example 18-4 + Problem 18-18:** poblaciones rotacionales de CO a 300 K y el $J$ más poblado — camino: tabla $f_J$ (18.35), maximización con $J$ continuo → 18.36 → 7.
4. **Example 18-6:** contribución de cada modo normal de CO₂ a 400 K (flexión doblemente degenerada) — camino: 18.48 con la Tabla 18.4; total $1.488R$.
5. **Problems 18-42/18-43:** densidad de estados de la caja → $q_{\text{trans}}$ — camino: octante → $\Phi(\varepsilon)$ → $\omega(\varepsilon,\Delta\varepsilon)\approx(d\Phi/d\varepsilon)\Delta\varepsilon$ → $\int\omega e^{-\varepsilon/k_{\mathrm B}T}d\varepsilon$; verificación numérica y contraste con la Nota 13p.
6. **Problem 18-14 (+18-16):** Euler–Maclaurin para $q_{\text{rot}}$ (N₂, H₂ a 300 K) y por qué NO sirve para $q_{\text{vib}}$.
7. **Problem 18-22:** temperatura electrónica del O(g) a 5000 K — camino: $\Theta_{\text{elec},j}=\varepsilon_j/k_{\mathrm B}$, $q_{\text{elec}}$ de tres términos con $g=5,3,1$.
8. **Problem 18-39:** $\bar C_V$ clásicos esperados (Ne, O₂, H₂O, CO₂, CHCl₃) — camino: equipartición contando grados de libertad; contraste con la Tabla 18.5 (por qué a 300 K «falla»).
9. **Problem 18-37:** el arco de N₂ — ¿temperatura vibratoria ≠ translacional? — discusión de (no-)equilibrio; joya conceptual.

**Conceptos que requerán desarrollo progresivo:** la familia $\Theta_{\text{vib}}/\Theta_{\text{rot}}/\Theta_{\text{elec}}$; densidad de estados (NOMBRAR $g(E)$ — la Nota 13p no lo hacía y aquí aparece como $\omega(\varepsilon)$); números de simetría; estadística de espín nuclear (complemento marcado); anarmonicidad (18-40).

## Anexo — Erratas y deslices de transcripción (el análisis no depende de ellas)

1. **Título:** el nombre del archivo («Canonical Partition Function») no es el título impreso del capítulo («Partition Functions and Ideal Gases», pág. 1); se usa el impreso.
2. **Pág. 4:** «$1.986\times10^{-23}$ J $=$ 1 cm⁻¹» — debe leerse como EQUIVALENCIA de energía (1 cm⁻¹ ↔ $1.986\times10^{-23}$ J), no igualdad dimensional.
3. **Pág. 5 (Tabla 18.1):** la fila del nivel $^1S_0$ de He (166 271.70 cm⁻¹) aparece con la celda de configuración electrónica vacía en la transcripción.
4. **Pág. 14:** «$\alpha=\beta\hbar^2/8ma^2$» — inconsistente con la definición de la pág. 2 ($\alpha=\beta h^2/8ma^2$); probable desliz ℏ↔h del VLM (el conflicto h/ħ ya apareció en la Nota 13p y 18a lo resolvió a favor de h).
5. **Pág. 18 (Ec. 18.41):** los exponentes se transcriben «$e^{-\Theta_{\text{vib}}T}$» sin la barra: debe ser $e^{-\Theta_{\text{vib}}/T}$ (cfr. 18.26, pág. 11).
6. **Pág. 19 (Ec. 18.44):** «$e^{D_e/h_BT}$» — «$h_B$» es garble de $k_B$.
7. **Págs. 19–20 (Ecs. 18.46–18.48):** la cota superior de los productos/sumas figura como «$n$»; por la definición de $\alpha$ en 18.45 y el uso de $3n-5$/$3n-6$ en §18-9, la cota coherente sería $\alpha$ — posible desliz de transcripción (sin verificar contra el original).
8. **Pág. 21:** «degerate» (×2) por «degenerate».
9. **Pág. 25 (Example 18-8):** usa la forma $e^{\Theta/T}/(e^{\Theta/T}-1)^2$, algebraicamente equivalente a la de 18.26 — no es errata; se anota para no confundir en la implementación.
10. **Pág. 29 (Problem 18-24):** «the constants are determined spectroscopically are» — sintaxis garbleada; sin impacto.
11. **Pág. 30 (Problem 18-27):** «$\pi^{1/2}/\sigma(T/\Theta_{\text{rot}})^{3/2}+1/6+O(\Theta_{\text{rot}}/T)$» — el segundo término aparece sin $\sigma$; tal cual consta (sin verificar contra el original).
12. **Pág. 33 (Problem 18-42):** con la fórmula transcrita (con $h^2$) y los datos del enunciado (m=10⁻²⁵ kg, a=1 dm, T=300 K, banda del 1%) el cálculo directo da $\omega\approx10^{28}$ — el número-ancla de la Nota 13p con los mismos datos; el «$O(10^{30})$» transcrito difiere en ~2 órdenes (un factor $(2\pi)^3\approx250$ sugeriría una grafía $\hbar^2$ en el original, o datos distintos) — sin verificar contra el impreso.
13. **Paginación:** la numeración del libro (731–763) se conserva en las cabeceras; la pág. 3 lleva la marca «[ página 733 ]» en formato distinto — sin impacto.
