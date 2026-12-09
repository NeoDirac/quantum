# NOTA 25 — Grand Canonical Partition Function Reminder (Recordatorio de la Ξ: las distribuciones ⟨n_k⟩ FD/BE y la densidad de estados)

**Lote de recepción:** 2 · **Archivo origen:** `25 Grand Canonical Partition Function Reminder.pdf` (7 págs.) · **Fecha de clase:** 6-5-2025 · **Analizada:** 2026-12-09
**Estado:** completa (la pág. 7 fue reparada tras un error 429 inicial) · **Transcripción VLM:** `transcripts/TRANS-L2-N25.md`

## A. Identificación

- Número original de Nota: **25** («(25)» circular arriba-izquierda, pág. 1). Cabecera: «6-5-2025 ①».
- Título: **Reminder on the grand canonicol partition funetion** (grafía original del título conservada; = Reminder on the grand canonical partition function).
- Temas que contiene: (i) la re-derivación compacta de Ξ en términos de números de ocupación (con la restricción ∑n_i=N marcada con asterisco — MISMA maquinaria de 23); (ii) las Ξ_FD/Ξ_BE y la forma unificada con λ=e^{βμ}; (iii) **LA DERIVACIÓN DE LAS DISTRIBUCIONES DE OCUPACIÓN ⟨n_k⟩ FD Y BE** (N̄=kT ∂lnΞ/∂μ ⇒ n̄_k=1/(e^{β(ε_k−μ)}±1)); (iv) E y PV de las dos estadísticas; (v) el paso de sumas a integrales: la DENSIDAD DE ESTADOS g(ε) (con el volumen d-dimensional V_d=π^{d/2}R^d/Γ(1+d/2) y la definición g(ε)=(1/V_d)∑δ(ε−ε_k)).
- **Rol en la serie:** la nota-recordatorio que CIERRA la gran laguna del Lote 1 (las distribuciones ⟨n_k⟩ «sin derivar») e introduce el aparato de densidad de estados que las Notas 22/24 usaban implícitamente — prepara directamente la Nota 26 (gas ideal de Fermi) y la 27 (C_V de metales).

## B. Objetivo pedagógico

- Punto de partida: Ξ(V,T,μ)=∑_N e^{βμN}Q(N,V,T) — la forma de la Nota 17, ahora escrita por ocupaciones con la restricción «*» (∑_i n_i=N).
- Conocimiento previo: Notas 17 (Ξ), 18/23 (las Ξ_FD/Ξ_BE por productos), 13pp (Γ — reaparece para V_d), 22/24 (sumas→g(ω) ya usadas).
- Qué quiere demostrar: que de ln Ξ salen TODAS las cantidades: N̄ (derivada respecto a μ/λ), y con eso el punto por punto: **n̄_k** — la ocupación media de cada nivel, es decir, LA DISTRIBUCIÓN.
- Resultado al que llega: $\bar n_{k_{FD}}=\frac1{e^{\beta(\varepsilon_k-\mu)}+1}$ y $\bar n_{k_{BE}}=\frac1{e^{\beta(\varepsilon_k-\mu)}-1}$ (ambas encajadas o destacadas), más E=∑ε_k n̄_k, PV=±kT∑ln(1±e^{-β(ε_k-μ)}) y el marco DOS para convertir sumas en integrales.
- Propósito: «recordar» = reconstruir la maquinaria EXACTAMENTE antes de la aplicación máxima (el gas de Fermi con densidad de estados continua, notas 26–27).

## C. Reconstrucción del contenido académico

### C.1. Ξ por números de ocupación (pág. 1)
- $$\Xi(v,T,\mu)=\sum_{N=0}^\infty e^{\beta\mu N}Q(N,v,T),\qquad Q(N,v,T)=\sum_j e^{-\beta E_j}=\sum_{\{n_k\}}^*e^{-\beta\sum_i\varepsilon_i n_i}$$
  «where the asterisk in the summation means ∑_i n_i = N» — la ∑* ya registrada como grafía del profesor en 14p.
- Introduciendo Q (la cadena de pasos transcrita):
  $$\Xi=\sum_{N=0}^\infty\sum_{\{n_k\}}e^{\beta\mu\sum_i n_i}e^{-\beta\sum_j\varepsilon_jn_j}=\sum_N\sum_{\{n_k\}}e^{-\beta\sum_j(\varepsilon_j-\mu)n_j}=\sum_N\sum_{\{n_k\}}^*\prod_k\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
- **(Encajado):** $\Xi(v,T,\mu)=\sum_{n_1=0}\sum_{n_2=0}\cdots\sum_{n_k=0}\prod_k\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$ — «presents the grand canonical partition function in terms of the occupation numbers» (misma reescritura de la Nota 23, aquí comprimida a media página).

### C.2. Las dos estadísticas y la condición de convergencia (pág. 2)
- $$\Xi(V,T,\mu)=\prod_k\sum_{n_k=0}^{n_k^{max}}\left(e^{-\beta(\varepsilon_k-\mu)}\right)^{n_k}$$
- Fermiones: «n_k=0, n_k^{max}=1» ⇒ $\Xi_{FD}=\prod_k\{1+e^{-\beta(\varepsilon_k-\mu)}\}$ (encajada).
- Bosones: «n_k=0,1,2,… (there is no restriction in the occupancy)» ⇒ $\Xi_{BE}=\prod_k(1-e^{-\beta(\varepsilon_k-\mu)})^{-1}$ **«provided that $e^{-\beta(\varepsilon_k-\mu)}<1$»** — la CONDICIÓN DE CONVERGENCIA de la serie geométrica, explícita (aparecimiento nuevo respecto a 18/23).
- La forma unificada (encajada): $\Xi_{\substack{FD\\BE}}=\prod_k(1\pm e^{-\beta(\varepsilon_k-\mu)})^{\pm1}$.

### C.3. Las derivadas y λ (pág. 3)
- $\bar N=\sum_k\bar n_k$; $\bar N=kT(\partial\ln\Xi/\partial\mu)_{V,T}$ — la conexión termodinámica de la Nota 17 ahora al servicio del conteo.
- **La fugacidad λ≡e^{βμ}:** $\Xi_{\substack{FD\\BE}}=\prod_k(1\pm\lambda e^{-\beta\epsilon_k})^{\pm1}$ y $\bar N=\lambda(\partial\ln\Xi/\partial\lambda)_{V,T}$ — el cambio de variable que simplifica la derivada.
- Para FD: $\ln\Xi_{FD}=\sum_k\ln(1+\lambda e^{-\beta\epsilon_k})$ ⇒ $\partial\ln\Xi/\partial\lambda=\sum_k\frac{e^{-\beta\epsilon_k}}{1+\lambda e^{-\beta\epsilon_k}}$ ⇒
  $$\bar N_{FD}=\sum_k\frac{\lambda e^{-\beta\epsilon_k}}{1+\lambda e^{-\beta\epsilon_k}}=\sum_k\frac{e^{-\beta(\epsilon_k-\mu)}}{1+e^{-\beta(\epsilon_k-\mu)}}$$
- (Anotación al margen en otra tinta/oscura: «Ešte to nevieme» — frase en eslovaco [«aún no sabemos esto»], tachada/ilegible en parte — anotación del original conservada como evidencia; ver erratas.)

### C.4. LA DISTRIBUCIÓN FERMI-DIRAC y la BOSE-EINSTEIN (págs. 3–4) — el clímax de la nota
- «The quantity»:
  $$\boxed{\bar n_{k_{FD}}=\frac{e^{-\beta(\varepsilon_k-\mu)}}{1+e^{-\beta(\varepsilon_k-\mu)}}=\frac1{e^{\beta(\varepsilon_k-\mu)}+1}}$$
  «indicates the average occupation number for a Fermi-Dirac distribution for state ε_k» (subrayado).
- Para BE (la cadena completa transcrita pág. 4): $\ln\Xi_{BE}=-\sum_k\ln(1-\lambda e^{-\beta\varepsilon_k})$ ⇒ $\lambda\partial_\lambda\ln\Xi=\sum_k\frac{\lambda e^{-\beta\varepsilon_k}}{1-\lambda e^{-\beta\varepsilon_k}}$ ⇒
  $$\bar N_{BE}=\sum_k\frac{e^{-\beta(\varepsilon_k-\mu)}}{1-e^{-\beta(\varepsilon_k-\mu)}},\qquad\boxed{\bar n_{k_{BE}}=\frac{e^{-\beta(\varepsilon_k-\mu)}}{1-e^{-\beta(\varepsilon_k-\mu)}}=\frac1{e^{\beta(\varepsilon_k-\mu)}-1}}$$
- **Estas dos cajas son las distribuciones que el Lote 1 dejó como laguna consciente** (ver topics/QUANTUM_STATISTICS «Las distribuciones de ocupación ⟨n_k⟩ NO aparecen en el lote»): la derivación completa llega AQUÍ, por la ruta λ∂_λ ln Ξ.

### C.5. E y PV de las dos estadísticas (pág. 5)
- $$E_{\substack{FD\\BE}}=\sum_k\varepsilon_k\frac{e^{-\beta(\varepsilon_k-\mu)}}{1\pm e^{-\beta(\varepsilon_k-\mu)}}\qquad(PV)_{\substack{FD\\BE}}=\pm kT\sum_k\ln\left(1\pm e^{-\beta(\varepsilon_k-\mu)}\right)$$
  (la estructura ± unificada del profesor aplicada ya a las cantidades físicas.)

### C.6. Densidad de estados: de sumas a integrales (págs. 5–7)
- «It is very convenient to change the summation for integrals» (grafía «It n's very convenient… for rutegrals») — el programa del cierre de la nota.
- **El volumen d-dimensional:** $V_d=\frac{\pi^{d/2}}{\Gamma(1+d/2)}R^d$ — la Γ de la Nota 13pp REGRESA como herramienta del curso (la misma función, ahora para la geometría del espacio de estados):
  - d=1: $V_1=\frac{\pi^{1/2}R}{\Gamma(3/2)}=2R$ — «this is the diameter of a circle» (grafía; el segmento).
  - d=2: $V_2=\frac{\pi R^2}{\Gamma(2)}=\pi R^2$ — «the [area] of a circle» (transcrito «cir…ferma» — ver erratas).
  - d=3: $\Gamma(5/2)=\frac34\pi^{1/2}$, $V_3=\frac{\pi^{3/2}R^3}{(3/4)\pi^{1/2}}=\frac43\pi R^3$ — «The volume of a sphere».
- **La transformación de una suma:** $A=\frac1{V_d}\sum_k a(\varepsilon_k)$ «when we transform it into an integral»:
  $$\frac1{V_d}\sum_k a(\varepsilon_k)=\int_{-\infty}^{+\infty}a(\varepsilon)g(\varepsilon)d\varepsilon,\qquad g(\varepsilon)=\frac1{V_d}\sum_k\delta(\varepsilon-\varepsilon_k)$$
  «Here the function g(ε) is called the density of states **DOS**» (subrayado) — la definición formal con la delta de Dirac.
- **La verificación de la definición (pág. 7, reparada):** «We see that (1/V_d)∑a(ε_k)=∫a(ε)∑(1/V_d)δ(ε−ε_k)=…» — el profesor VERIFICA que la definición con la delta reproduce la suma («Hence the definition satisfies the equality»).
- **«Density of States for Fermions» (pág. 7, reparada):** la n̄_{k_FD} discreta → la función continua n_FD(ε)=1/(e^{β(ε−μ)}+1); las fórmulas maestras que la Nota 26 consumirá:
  $$\bar n\equiv\frac{\bar N}{V_d}=\frac1{V_d}\sum_k n_{k_{FD}}(ε_k)=\int_{-\infty}^{+\infty}n_{FD}(ε)g(ε)dε,\qquad u=\frac U{V_d}=\sum_kε_kn_{k_{FD}}(ε_k)=\intε\,n_{FD}(ε)g(ε)dε$$
  («This is the average of the total number of particles in a volume V_d», «the average energy per unit volume») — el cierre EXACTO de la nota: N̄ y U por integrales con DOS + distribución.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** Nota 17 (Ξ y sus derivadas termodinámicas), Notas 18/23 (las Ξ_FD/Ξ_BE por productos — aquí re-derivadas y explotadas), 13pp (Γ — reciclada para V_d), 22/24 (las g(ω) usadas intuitivamente — aquí formalizadas).
- **Qué habilita:** Nota 26 (gas ideal de Fermi: la distribución FD con DOS continuo), Nota 27 (C_V de metales: ídem) — la nota es la antesala técnica directa de las dos.
- **CIERRA la laguna mayor del Lote 1:** MASTER_KNOWLEDGE registraba «las distribuciones ⟨n_k⟩ sin derivar» como hueco consciente; la derivación completa λ∂_λ ln Ξ llega aquí — el hilo 18 (pesos g) → 23 (colapso a productos) → 25 (∂_λ) se completa.
- **Duplicación estructurada con 23:** las págs. 1–2 de la 25 SON las págs. 1–4 de la 23 (misma reescritura) — el profesor repasa DOS veces la misma maquinaria (patrón recordatorio doble: 23 antes de Debye, 25 antes del gas de Fermi); la 25 añade lo que la 23 no tenía: la condición de convergencia, λ, las ⟨n_k⟩, E/PV y el DOS.

## E. Metodología del profesor (aportes de ESTA nota)

- **El recordatorio con NUEVO contenido:** el título dice «Reminder» pero la nota no repite — EXTIENDE: deriva lo que antes solo se enunció (las ⟨n_k⟩). Patrón ya visto (17 pág. 1) ahora con payoff mayor.
- **La derivada como herramienta física:** N̄=kT∂_μ ln Ξ (la identidad de la Nota 17) se USA para extraer la distribución — la termodinámica al servicio del conteo estadístico.
- **El cambio de variable λ=e^{βμ}:** introduce la fugacidad (sin nombrarla así) — simplifica la derivada y desacopla μ; técnica de libro de texto usada con elegancia.
- **La geometría d-dimensional como prep:** V_d con Γ (13pp) como repaso-embutido — el profesor reutiliza SU PROPIA nota-herramienta del Lote 1 en la nueva aplicación: la trama interna del curso es visible.
- **La condición «provided that e^{-β(ε_k-μ)}<1»:** el cuidado de las hipótesis de convergencia — rigor matemático explícito (la serie geométrica con |x|<1).
- **La delta de Dirac como definición:** g(ε)=∑δ(ε-ε_k)/V_d — el DOS definido formalmente antes de usarse (formalización de lo que 22/24 hacían intuitivamente).
- **Grafías conservadas:** «canonicol funetion» (título), «averge», «thun distributions n's» («for th[e two] distributions»), «It n's… rutegrals» («it is… integrals»), «gnvral» («general»), «d-diomensional», «Ešte to nevieme» (anotación en eslovaco, tinta distinta — ver erratas).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el paso final del formalismo gran canónico: de Ξ a las distribuciones de ocupación ⟨n_k⟩ (las «leyes de distribución» FD/BE), y el instrumento que las hace calculables para sistemas macroscópicos: la densidad de estados.

**Lagunas didácticas del material (para la web):**
1. **El paso N̄=∑⟨n_k⟩:** la nota pasa de N̄ (total) a ⟨n_k⟩ (por nivel) sin intermediación — la web debe mostrar el argumento (la derivada respecto a λ «pesa» cada nivel por separado: ∂_λ ln(1±λe^{-βε_k}) saca SOLO el término k).
2. **λ (fugacidad):** introduce el concepto con su nombre estándar y su rol (variable de control alternativa a μ) — el apunte la usa anónimamente.
3. **El significado físico de μ:** en esta derivación μ es un parámetro; la web debe conectar con la Nota 17 (γ=−μ/kT) — de dónde viene físicamente.
4. **Los límites de las distribuciones:** la nota no discute T→0 (el escalón de Fermi) ni el límite clásico común (e^{β(ε-μ)}≫1 → n̄_k≈e^{-β(ε_k-μ)}, el puente con MB) — piezas didácticas naturales para la web (con el criterio 17.40 de 18a).
5. **El DOS y la delta:** g(ε)=∑δ(ε−ε_k)/V_d es abstracta — la web puede mostrar la construcción (sumas→densidad de puntos→suavizado) ANTES de las g(ω) de fonones/fotones. La pág. 7 (reparada) añade el cierre: N̄=∫n·g y U=∫ε·n·g — las dos fórmulas que TODO el bloque de metales usa — mostrarlas como «el par maestro».
6. **V_d y Γ:** el repaso d-dimensional es rápido — la web debe unirlo con la N-esfera de 13p (la MISMA geometría del Lote 1, reaparecida).

**Ejercicios representativos a preparar (desde el material):**
1. Derivar n̄_k_FD paso a paso desde Ξ_FD (con el cambio λ) — EL ejercicio central de la nota.
2. Derivar n̄_k_BE (misma maquinaria, signo −) y verificar la condición e^{-β(ε-μ)}<1.
3. Mostrar que E=∑ε_k n̄_k (la energía con las distribuciones ya hechas).
4. Calcular V_d para d=1,2,3 con Γ (repaso guiado de 13pp aplicado al DOS).
5. Verificar que para e^{β(ε-μ)}≫1 ambas ⟨n_k⟩ coinciden (el puente al régimen MB — el criterio 17.40 de 18a).
6. La integral maestra: N̄=∫n_FD(ε)g(ε)dε y u=∫εn_FD g dε con la g(ε)∝√ε (preparación directa de la 26).

**Conceptos que requerán desarrollo progresivo:** el gas de Fermi a T=0 (ε_F — llega en la Nota 26), la integral de Fermi (n26/27), el vínculo DOS-g(ω) de fonones/fotones (22/24) — todo el andamiaje de la 25 se activa en las notas siguientes.

## Anexo — Erratas y deslices de transcripción

1. **Título (pág. 1):** «grand canonicol partition funetion» — grafía del original (canonicol/funetion); conservada.
2. **Pág. 3:** «averge number» = average; la notación ε y ϵ alterna en las transcripciones de págs. 3–4 — misma letra, trazo distinto.
3. **Pág. 4:** el μ aparece como «u» en las cajas de las distribuciones ($e^{-\beta(\varepsilon_k-u)}$) — el trazo del original (μ manuscrita) se transcribe como u; el sentido es μ (coherente con toda la serie).
4. **Pág. 3, anotación:** «Ešte to nevieme» (eslovaco: «todavía no sabemos esto») — anotación en tinta distinta/más oscura, parcialmente tachada: una marca de LECTOR (¿alumno?) sobre el paso de la derivada, conservada como evidencia del uso del apunte; no es del cuerpo de la nota.
5. **Pág. 5:** «The average energy for thun distributions n's» = «for th[e two] distributions»; «It n's very convenient to change the summation for rutegrals» = «It is very convenient to change the summation into integrals»; «In gnvral» = «In general»; «d-diomensional» = «d-dimensional»; «1-dimensiocal» = «1-dimensional» — grafías/trazos del original, conservadas.
6. **Pág. 6:** «Γ is the value of the cir[cumferma] of a circle» — garbled; el sentido con Γ(2)=1 y V_2=πR²: «This is the area of a circle» (la transcripción tacha «circum»); «Th's is the diameter» (pág. 5, para V_1=2R) — el original dice «diameter» (el doble del radio); conservado.
7. **Pág. 6:** la caja «Γ(5/2)=(3/4)π^{1/2}» — correcta (Γ(5/2)=(3/4)√π) ✓; V_3=(4/3)πR³ ✓.
8. **Pág. 7 (reparada):** «Tabo» (línea garbled del inicio de página — probablemente «Table» o trazo), «∫_-^+» por ∫_{-∞}^{+∞} — trazos; el contenido (verificación del DOS + las dos integrales maestras) está íntegro.
