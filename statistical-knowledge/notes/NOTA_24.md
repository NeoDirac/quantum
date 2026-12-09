# NOTA 24 — The Debye Model for crystals (El modelo de Debye para cristales)

**Lote de recepción:** 2 · **Archivo origen:** `24 The Debye Model for Crystals.pdf` (5 págs.) · **Analizada:** 2026-12-09
**Estado:** completa (con erratas de transcripción marcadas) · **Transcripción VLM:** `transcripts/TRANS-L2-N24.md`

## A. Identificación

- Número original de Nota: **24** (escrito «(24)» en la primera línea). Marcas de página: ①, círculo ②, (3), ④, ⑤ — correlativas.
- Título (pág. 1, grafía exacta): **The Debye Model for crystals** (el nombre del archivo dice «The Debye Model for Crystals»).
- Temas que contiene: los fonones como análogo sonoro de los fotones (E=$\hbar\omega=\hbar kc_s$); la densidad de estados de fonones (misma que fotones con $c\to c_s$ y 3 polarizaciones); el corte físico de Debye ($\omega_D$, longitud de onda mínima = distancia interatómica) y la normalización exacta $3N$; la temperatura de Debye $T_D$; la función de partición y la energía interna del sólido; la capacidad calorífica con la ley $T^3$ ($T\ll T_D$) y el límite de Dulong-Petit ($T\gg T_D$); y el enunciado final: Debye como extensión del modelo de Einstein.
- **No aparece fecha de clase en las marcas de página** (vecinas del lote: 19 → 30-4-2025, 21 → 26-4-2025, 25 → 6-5-2025; por numeración y contenido la 24 se sitúa en esa ventana — estimación contextual, no fecha verificada).

## B. Objetivo pedagógico

- Punto de partida (frase literal de apertura): «In the same way that quantum mechanics turns the electromagnetic waves into discrete entities with a given energy, namely, photons, and so we can describe blackbody radiation using Bose-Einstein statistics applied to these photons, we can also describe the sound waves in a solid by introducing discrete entities with a given energy: these are the **phonons**» — el modelo de Debye se construye por analogía completa con el gas de fotones de la Nota 22.
- Conocimiento previo que utiliza: TODO el andamiaje de la Nota 22 ($g(\omega)$, $\ln Q=-\int g\ln(1-e^{-\beta\hbar\omega})d\omega$, $U$, $\rho(\omega,T)$); la estadística BE de las Notas 18/23 («ideal phonons»); y el modelo de Einstein de la Nota 20 (mismo problema físico, frecuencia única), que esta nota corrige al contar TODAS las vibraciones hasta $\omega_D$.
- Qué quiere demostrar: (i) que la densidad de estados de fonones es la de fotones con dos cambios ($c\to c_s$; 3 polarizaciones en vez de 2); (ii) que el espaciado atómico impone una frecuencia MÁXIMA $\omega_D$ (el corte de Debye) fijada exigiendo $3N$ modos; (iii) que de ahí sale una $C_V$ con ley $T^3$ a baja temperatura y Dulong-Petit a alta.
- Resultado al que llega: $g(\omega)d\omega=\frac32\frac{V\omega^2}{\pi^2c_s^3}d\omega$; $\omega_D=\left(\frac{6\pi^2N}{V}\right)^{1/3}c_s$; $T_D=\hbar\omega_D/k$ (100 K blandos → 2000 K diamante); $\rho_D(\omega,T)$; $C_V=\frac{2\pi^2Vk_B^4}{5\hbar^3c_s^3}T^3$ ($T\ll T_D$); $C_V\to3Nk_B$ ($T\gg T_D$, «Dulong-Petit rule»).
- Propósito de los procedimientos: mostrar que un cambio de modelo (una frecuencia de Einstein → un espectro cortado en $\omega_D$) cambia la física de baja temperatura ($T^3$ vs congelamiento einsteiniano) sin romper el límite clásico.

## C. Reconstrucción del contenido académico

### C.1. Fonones: la analogía fotón→fonón (pág. 1)
- $E=\hbar\omega=\hbar kc_s$, donde $c_s$ es la velocidad del sonido; «For photons we had $E=\hbar\omega=\hbar kc$ where $c$ is the speed of light».
- «The density of states for phonons is the same as that of photons with two exceptions»:
  1. «We replace $c$ for $c_s$ the speed of sound»;
  2. «Phonons have three polarization states. Photons have two».
- De las tres: «There are two transverse polarizations (perpendicular to the direction of motion) and another…» (continúa en pág. 2).

### C.2. Densidad de estados de fonones y el corte físico (pág. 2)
- …«one in the direction of motion» (la longitudinal). Densidades (escritas en paralelo):
  $$g(\omega)\,d\omega=\frac{V\omega^2}{\pi^2c_s^3}\,d\omega\qquad\text{photons}\qquad\qquad g(\omega)\,d\omega=\frac32\,\frac{V\omega^2}{\pi^2c_s^3}\,d\omega\qquad\text{phonons}$$
  (la forma de fotones ya incluye sus 2 polarizaciones; multiplicar por 3/2 pasa de 2 a 3 — ver erratas para el $c_s$ de la línea «photons»).
- «While [light] can have an arbitrary high frequency, this is not the case with sound waves». Longitud de onda: $\lambda=2\pi c_s/\omega$.
- **El argumento físico del corte (en palabras):** «There is a minimum wavelength for phonons set by the distance between atoms. Atoms can approach each other only until the equilibrium distance is attained. They cannot get closer (at a given pressure)».
- **Frecuencia de Debye** (primera versión, heurística): $\omega_D$ es la frecuencia máxima permitida; con el volumen atómico $\lambda_D^3=\frac VN$:
  $$\lambda_D=\left(\frac VN\right)^{1/3}\;\Rightarrow\;\omega_D\approx\left(\frac NV\right)^{1/3}c_s$$
- Número de estados de un solo fonón:
  $$\int_0^{\omega_D}g(\omega)\,d\omega=\frac{V\omega_D^3}{2\pi^2c_s^3}$$

### C.3. La normalización exacta: 3N modos, ω_D y T_D (pág. 3)
- «Since there are $N$ [átomos] with 3 polarizations» ⇒ $3N$ modos:
  $$3N=\frac{V\,\omega_D^3}{2\pi^2c_s^3}\qquad\Rightarrow\qquad\boxed{\;\omega_D=\left(\frac{6\pi^2N}{V}\right)^{1/3}c_s\;}$$
  (la transcripción trae «$2\pi c_s^3$» — ver erratas; el resultado final exige $2\pi^2$).
- **Temperatura de Debye:** $$T_D\equiv\frac{\hbar\,\omega_D}{k}$$ «is defined as the Debye temperature. It is the temperature at which the highest phonon frequency $\omega_D$ starts to become excited».
- Números reales: «$T_D$ ranges from $100$ K for soft materials → $2000$ K for hard materials such as diamond».
- **Sección nueva (con línea separadora dibujada): «Heat Capacity of a solid».**
- «Like photons [recuadrado:] **The number of photons is not counted**» / llave: «Phonons: The number of phonons is not counted» — no conservación de $N$ ⇒ tratamiento canónico por modo:
  $$Q(V,T)=1+e^{-\beta\hbar\omega}+e^{-2\beta\hbar\omega}+e^{-3\beta\hbar\omega}+\cdots=\frac{1}{1-e^{-\beta\hbar\omega}}$$

### C.4. La función de partición y la energía interna (pág. 4)
- $$\ln Q(V,T)=-\int_0^{\omega_D}g(\omega)\,\ln\left(1-e^{-\beta\hbar\omega}\right)d\omega$$
  (idéntica a la de fotones de la Nota 22 pero con el corte superior $\omega_D$ en vez de $\infty$).
- $$U\equiv\langle E\rangle=\int_0^{\omega_D}d\omega\;\hbar\omega\,g(\omega)\,\frac{1}{e^{\beta\hbar\omega}-1}=\frac{3V\hbar}{2\pi^2c_s^3}\int_0^{\omega_D}d\omega\,\frac{\omega^3}{e^{\beta\hbar\omega}-1}$$
  (solo la parte térmica; sin energía de punto cero — ver §F).
- Densidad espectral de Debye:
  $$\frac UV=\int_0^{\omega_D}\rho_D(\omega,T)\,d\omega,\qquad \rho_D(\omega,T)=\frac{3\hbar}{2\pi^2c_s^3}\,\frac{\omega^3}{e^{\beta\hbar\omega}-1}$$
  — el análogo fonónico de la $\rho(\omega,T)$ de Planck de la Nota 22 con el factor 3/2.
- [Dibujo: gráfica de $C_V$ contra $T$ (K), eje vertical marcado $3R$ y $C_V$; dos curvas etiquetadas «aluminium» (palabra en rojo) y «diamond»; una etiqueta ilegible «$\omega_{ad}$» — ver erratas.]

### C.5. La capacidad calorífica: ley T³ y Dulong-Petit (págs. 4–5)
- **Baja temperatura** ($T\ll T_D$):
  $$C_V=\left(\frac{dE}{dT}\right)_V=\frac{2\pi^2\,V\,k_B^4}{5\,\hbar^3\,c_s^3}\,T^3$$
  — la **ley $T^3$ de Debye** (la evaluación $\int_0^\infty x^3dx/(e^x-1)=\pi^4/15$ que presupone no está escrita — ver §F).
- La otra integral (al pie de la pág. 4), con $x=\beta\hbar\omega$ y límite superior $T_D/T$:
  $$\int_0^{T_D/T}dx\,\frac{x^3}{e^x-1}=\int_0^{T_D/T}dx\,\left(x^2+\cdots\right)=\frac13\left(\frac{T_D}{T}\right)^3$$
  — el desarrollo $x^3/(e^x-1)\approx x^2$ vale para $x$ pequeño, es decir **T ≫ T_D** (este cálculo pertenece al límite alto, aunque está escrito a continuación del caso $T\ll T_D$ — ver anexo).
- **Alta temperatura** (pág. 5):
  $$C_V=\frac{V\,k_b^4\,T_D^3}{2\pi^2\hbar^3c_s^3}=3Nk_b\qquad T\gg T_D$$
  «The high T behavior conforms to the **Dulong-Petit rule**» (con «$2\pi$» en la transcripción — ver erratas; con $2\pi^2$ y $\omega_D^3=6\pi^2Nc_s^3/V$ se cierra $3Nk_B$).

### C.6. Debye como extensión de Einstein (pág. 5 — cierre)
- «The Debye model is an extention [sic] of the Einstrin [sic] model which takes into account all the vibrations up to $\omega_D$ or ($T_D$)» — la tesis de la nota en una frase: Einstein = UNA frecuencia; Debye = TODAS las frecuencias hasta el corte.
- (Resto de la página en blanco.)

## D. Relaciones con el resto del curso

- **Prerrequisitos (Lote 1):**
  - **Nota 13p** — el conteo de modos en el octante de la esfera de números cuánticos que subyace a toda densidad de estados de este bloque (aquí ya no se re-deriva: se IMPORTA el resultado de la 22).
  - **Nota 18 / Nota 23** — la estadística BE: el $Q(V,T)=\frac{1}{1-e^{-\beta\hbar\omega}}$ por modo (pág. 3) es la serie geométrica de la 18/23 sin $\mu$.
  - **Nota 17/16** — el formalismo canónico $\ln Q\to U$.
- **Prerrequisitos (Lote 2):**
  - **Nota 22** — la dependencia estructural más fuerte del lote: la 24 reutiliza literalmente $g(\omega)$, $\ln Q=-\int g\ln(1-e^{-\beta\hbar\omega})d\omega$, $U=\int\hbar\omega g/(e^{\beta\hbar\omega}-1)$ y $\rho(\omega,T)$, cambiando $c\to c_s$, ×3/2 y $\infty\to\omega_D$ (las «two exceptions» de la pág. 1).
  - **Nota 20** (Einstein, transcripción) — el modelo que se corrige: misma pregunta ($C_V$ de un cristal atómico), mismo límite Dulong-Petit ($3R$, pág. 4 de la 20), misma gráfica $C_V$ vs $T$ con el diamante; la diferencia es el espectro (una $\omega$ vs todas hasta $\omega_D$) — y con ello la ley $T^3$ a baja $T$.
  - **Nota 23** — su última frase («We treat the vibrations by means of ideal phonons») es el anuncio directo de esta nota.
- **Habilita:**
  - → **Nota 27** (Heat Capacity of Metals, transcripción): su pág. 1 descompone el $C_V$ de metales en «free conduction electrons» (→ Nota 26) y «lattice vibrations (Phonons)» — la contribución fonónica ES este modelo de Debye.
  - → **Nota 25** — el aparato DOS general que aquí se usa implícitamente.
- **Duplicaciones/continuaciones:** Dulong-Petit aparece dos veces en el curso (20 pág. 4 y 24 pág. 5) como chequeo de consistencia del límite clásico — duplicación PRODUCTIVA; la gráfica $C_V$–$T$ con diamante se repite (20: solo diamante; 24: aluminio + diamante).
- **No aparece:** la comparación cuantitativa Einstein vs Debye a baja $T$ (el congelamiento exponencial del modelo de Einstein no se deriva en ninguna de las dos notas) — hueco para la Fase 2.

## E. Metodología del profesor (aportes de ESTA nota)

- **La analogía como método de construcción:** la primera página entera establece el mapeo fotón→fonón («In the same way that…») — el profesor construye física nueva reutilizando un caso resuelto y cambiando SOLO las piezas que difieren.
- **La lista de «dos excepciones»** ($c\to c_s$; 3 polarizaciones): el delta respecto al caso conocido se enuncia explícitamente antes de cualquier cálculo.
- **El argumento físico en palabras:** el corte de Debye se justifica con la distancia interatómica y la presión («They cannot get closer (at a given pressure)») — la física del sólido entra antes que la matemática del conteo.
- **Heurística primero, normalización exacta después:** $\omega_D\approx(N/V)^{1/3}c_s$ (pág. 2, con ≈) → $\omega_D=(6\pi^2N/V)^{1/3}c_s$ (pág. 3, imponiendo $3N$ modos) — dos niveles del mismo argumento, ambos conservados.
- **Anclas numéricas y materiales reales:** $T_D$: 100 K (blandos) → 2000 K (diamante); gráfica experimental con aluminio y diamante (en rojo) — conexión con datos.
- **Chequeo sistemático de los DOS límites:** $T\ll T_D$ (ley $T^3$) y $T\gg T_D$ (Dulong-Petit) — el profesor siempre cierra un cálculo verificando sus extremos.
- **Estructura visual:** línea separadora dibujada para abrir la sección «Heat Capacity of a solid»; recuadro conceptual (no fórmula) para «The number of photons is not counted» con la llave a «Phonons».
- **Grafías del original conservadas:** «extention», «Einstrin», «hight» (por light), «$k_b$» — documentadas en el anexo.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** el modelo de Debye para la capacidad calorífica de los cristales: los fonones como cuantos de las ondas sonoras del sólido, la densidad de estados con corte $\omega_D$ fijada por el espaciado atómico ($3N$ modos), la temperatura de Debye como propiedad material, y la ley $T^3$ a baja temperatura con recuperación de Dulong-Petit a alta.

**Lagunas didácticas detectadas (qué habrá que desarrollar en la web):**
1. **El factor 3/2 de $g(\omega)$:** la línea «photons» de la pág. 2 ya INCLUYE las 2 polarizaciones del fotón — la web debe desempaquetar: por polarización $\frac{V\omega^2}{2\pi^2c_s^3}$; ×2 = fotones; ×3 = fonones. Tal como está escrita, la tabla del profesor puede confundir.
2. **Por qué 3 polarizaciones y no 2:** 2 transversales + 1 longitudinal en el sólido vs solo transversales para el fotón — un visual de los modos de vibración del retículo lo aclara.
3. **Del $\omega_D$ aproximado al exacto:** el papel del conteo $3N$ (por qué $6\pi^2$ y no otra constante) — la heurística de la pág. 2 y la normalización de la pág. 3 merecen presentarse como dos pasos distintos.
4. **La integral $\int_0^\infty\frac{x^3dx}{e^x-1}=\frac{\pi^4}{15}$ no está escrita:** la fórmula de $C_V$ en $T^3$ la presupone — la web debe mostrar la sustitución $x=\beta\hbar\omega$ y la evaluación (misma técnica término a término de la Nota 22 con $\zeta(4)$).
5. **El otro límite sí está escrito pero sin avisar:** $\frac{x^3}{e^x-1}\approx x^2$ vale para $x$ pequeño ($T\gg T_D$) — el apunte lo coloca tras el caso $T\ll T_D$; la web debe reordenar el análisis de límites.
6. **La energía de punto cero no aparece en $U$:** en Einstein (20) el $\frac12\hbar\omega$ estaba en $U$; aquí se omite — explicar por qué (constante en $T$ ⇒ no contribuye a $C_V$).
7. **Un solo $c_s$:** las velocidades transversal y longitudinal del sonido difieren en un cristal real; el modelo las funde en una — refinamiento no tratado (marcar como complemento).
8. **La forma estándar $C_V=\frac{12\pi^4}{5}Nk_B\left(\frac{T}{T_D}\right)^3$ no está escrita:** el profesor la deja en función de $V$ y $c_s$ — la conversión usando $T_D$ es ejercicio natural.
9. **Etiqueta de la gráfica «$\omega_{ad}$»: ilegible** (¿$\Theta_D$?, ¿$\omega_D$ de aluminio?) — sin verificar; mantener la gráfica con aluminio/diamante como ancla.
10. **Comparación Einstein vs Debye:** ninguna de las dos notas deriva el congelamiento exponencial de Einstein a baja $T$ — la comparación cuantitativa de ambos modelos en una gráfica es el complemento didáctico natural (marcado como tal).

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Verificar que $\int_0^{\omega_D}g(\omega)d\omega=3N$ conduce a $\omega_D=(6\pi^2N/V)^{1/3}c_s$; estimar $\omega_D$ y $T_D$ numéricamente para un material típico (con el ancla 100–2000 K del profesor como control).
2. Convertir el $C_V=\frac{2\pi^2Vk_B^4}{5\hbar^3c_s^3}T^3$ del profesor a la forma $\frac{12\pi^4}{5}Nk_B(T/T_D)^3$ usando la definición de $T_D$.
3. Derivar $U$ completo: sustitución $x=\beta\hbar\omega$, evaluación con $\pi^4/15$, y de ahí $C_V$ a baja $T$ (reproduce el recuadro conceptual de la nota paso a paso).
4. Límite alto: reproducir el cálculo del profesor $\int_0^{T_D/T}x^3dx/(e^x-1)\approx\frac13(T_D/T)^3$ y cerrar $C_V=3Nk_B$ (Dulong-Petit) — con la corrección $2\pi\to2\pi^2$ del anexo.
5. Comparar en una misma gráfica el $C_V$ de Einstein (Nota 20, $\omega=2.75\times10^{13}$ s⁻¹ del diamante) y el de Debye a baja temperatura (complemento marcado: mostrar el $T^3$ vs el congelamiento exponencial).

**Conceptos que requerán desarrollo progresivo:** fonones como cuasipartículas, la temperatura de Debye como propiedad material, el papel de los fonones en los metales (→ Nota 27), el contraste con la estadística FD de los electrones (→ Notas 26–27).

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **Pág. 2:** la línea «photons» $g(\omega)d\omega=\frac{V\omega^2}{\pi^2c_s^3}d\omega$ lleva $c_s$ — para fotones la Nota 22 da $c$ (velocidad de la luz); el profesor seguramente transportó la fórmula cambiando ya la velocidad, o el VLM fundió ambas; el factor que importa (2 vs 3 polarizaciones) es legible. Marcar para verificación visual.
2. **Pág. 2:** «while hight can have an arbitrary high frequency» — grafía «hight» por «light».
3. **Pág. 3:** «$3N=\frac{V\,\omega_D^3}{2\pi c_s^3}$» — debe ser $2\pi^2c_s^3$ (consistente con la integral de la pág. 2 y con el resultado final $\omega_D=(6\pi^2N/V)^{1/3}c_s$).
4. **Pág. 3:** «Since there are $N$ phonons with 3 [tachado: deg] polarizations» — la lectura física es «$N$ [átomos] con 3 polarizaciones» = $3N$ modos; «degenerations» tachado antes de «polarizations».
5. **Pág. 3:** el recuadro dice «The number of photons is not counted» y la llave inferior «Phonons { The number of phonons is not counted» — el recuadro reutiliza la frase de los fotones y la llave la aplica a los fonones; conservado tal cual.
6. **Pág. 4:** la gráfica trae una etiqueta transcrita «$\omega_{ad}$» (probablemente $u_{ad}$ o $\Theta_D$) — ilegible, sin verificar; las palabras «aluminium» (en rojo) y «diamond» sí constan, con el eje $3R$.
7. **Pág. 4:** símbolo tachado/ilegible en el margen (aparentemente «↮» o una firma, en color) — sin verificar.
8. **Pág. 4:** la integral $\int_0^{T_D/T}dx\,\frac{x^3}{e^x-1}\approx\frac13(T_D/T)^3$ usa $x$ pequeño ⇒ pertenece al límite $T\gg T_D$, aunque el apunte la escribe inmediatamente después del caso $T\ll T_D$ — no es errata de cálculo sino de ubicación; el orden de lectura se documenta en §C.5.
9. **Pág. 5:** «$C_V=\frac{Vk_b^4T_D^3}{2\pi\hbar^3c_s^3}=3Nk_b$» — «$2\pi$» debe ser «$2\pi^2$» (con $2\pi^2$ y $\omega_D^3=6\pi^2Nc_s^3/V$ la igualdad $3Nk_B$ se cierra); «$k_b$» = $k_B$ (grafía del profesor).
10. **Pág. 5:** grafías «extention» (por extension) e «Einstrin» (por Einstein) — del original; conservadas, no corregidas en silencio.
