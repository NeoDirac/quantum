# NOTA 22 — Blackbody Radiation (Radiación de cuerpo negro: el gas ideal de fotones y la distribución de Planck)

**Lote de recepción:** 2 · **Archivo origen:** `22 Blackbody Radiation.pdf` (10 págs., la 10 en blanco) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L2-N22.md`

## A. Identificación

- Número original de Nota: **22** («(32)» circular arriba-izquierda pág. 1 — paginación del cuaderno del profesor; esquinas «B/BR», «Bl.B.R», «BIBR» = sus abreviaturas de BlackBody Radiation). Sin fecha de clase visible.
- Título: **An Ideal Gas of Photons — Blackbody Radiation** (doble título subrayado).
- Temas que contiene: (i) la cavidad de cuerpo negro y el fotón (masivo=0, espín 1, bosón; N NO conservado); (ii) las ondas EM y sus constantes (k=2π/λ, ω=2πν, ε=ℏω=ℏck, P=ℏk); (iii) las ondas estacionarias en la cavidad (nodos, k_n=nπ/L; 3D: k=(π/L)n⃗); (iv) el conteo de modos con el octante (Φ(k)=Vk³/6π² — la MISMA geometría de 13p); (v) la densidad de estados de fotones con las 2 polarizaciones: g(ε)dε=Vε²dε/π²ℏ³c³; (vi) la Q del gas de fotones (canónico, sin restricción de N): Q=∏(1−e^{-βε_k})^{-1}; (vii) ln Q por integral con la serie del ln y **ζ(4)=π⁴/90**; (viii) **U=π²V(kT)⁴/15(ℏc)³ (encajado)**; (ix) la forma en ω y **ρ(ω,T)=ℏω³/π²c³·1/(e^{βℏω}−1) (encajada: la distribución de Planck)**.
- **Rol en la serie:** la PRIMERA aplicación completa del formalismo a un gas cuántico real (fotones) — y la nota que conecta el curso con la 24 (fonones por analogía) y la 23 (que la cita literalmente).

## B. Objetivo pedagógico

- Punto de partida: la cavidad en el metal a T — «the atoms in the wall of the cavity constantly emit and absorb radiation» — el sistema físico real.
- Conocimiento previo: 13p (el octante y Φ(ε) — AQUÍ se re-deriva en la variable k), 18/23 (la Ξ_BE/Q por productos), 14p (sumas→integrales), la serie geométrica.
- Qué quiere construir: (i) el fotón como partícula cuántica con ε=ℏck; (ii) el conteo de modos EM de la cavidad (los estados k permitidos); (iii) la función de partición completa del gas de fotones → la energía y la distribución espectral de Planck.
- Resultado al que llega: U=π²V(kT)⁴/15(ℏc)³ y ρ(ω,T)=ℏω³/(π²c³(e^{βℏω}−1)) — «Planck's blackbody radiation distribution» (encajada).
- Propósito: mostrar que TODO el aparato (contar estados + Q + derivar) produce LA fórmula más famosa de la física cuántica temprana — la validación histórica del método.

## C. Reconstrucción del contenido académico

### C.1. El fotón y la no-conservación de N (pág. 1)
- La cavidad negra: «If in a material (piece of metal) we make a cavity of volume V and heat the metal to temperature T…» — blackbody cavity/radiation.
- «A photon is a massless particle of spin angular momentum ℏ (a spin of 1). Photons are Bosons and form an ideal Bose–Einstein gas».
- **«However: In a blackbody cavity the number of photons is not conserved. So we do not have a fixed N»** — la razón física (absorción/emisión en las paredes) que hará innecesario el μ.

### C.2. Las ondas EM y el fotón (pág. 2)
- E(x,t)=sin[2π/λ(x−ct)]; **k=2π/λ** (encajado, el «wave vector»); ω=2πλc/λ=2πν; **v=kc** (encajado — la relación de dispersión con v=ω); λν=c.
- **ε=hν=ℏω=ℏck** y **P=h/λ=ℏk** (la dualidad onda-partícula del fotón en dos líneas).
- Las ondas estacionarias: φ=sin(kx−ωt)+sin(kx+ωt)=2sin kx·cos ωt — «It does not move either backward or forward and vanishes at the points where sin kx=0… These points are the nodes» (con kx=nπ).

### C.3. Los modos de la cavidad (pág. 3)
- k⃗_n⃗=nπ/L («L is the dimension of the cavity»), n=1,2,… — la onda fija en 0 y L; la forma compleja E=e^{i(kx−ωt)}+e^{i(kx+ωt)}=2e^{ikx}cos ωt (ver erratas).
- 3D: E(r⃗,t)=σ⃗e^{i(k⃗·r⃗−ωt)} con |k|=2π/λ, **σ⃗·k⃗=0** (σ⃗ = vector de polarización — la transversalidad) y E=r⃗-dirección σ⃗; k⃗=(π/L)n⃗ ⇒ k²=(π²/L²)(n_x²+n_y²+n_z²).

### C.4. El conteo de modos — el octante DE NUEVO (págs. 4–5)
- El repaso del pozo 3D: ε=h²/8mL²(n_x²+n_y²+n_z²) con M=8mL²ε/h²; «the degeneracy… the number of ways M can be written as the sum of three square integers» — CON EL GRÁFICO de la rejilla y el cuarto de círculo (el mismo de 13p).
- Φ(ε)=π/6(8mL²ε/h²)^{3/2}; dΦ/dε=π/4(8mL²/h²)ε^{1/2}; g(ε,Δε)=dΦ/dε·Δε.
- **El dato de nuevo:** «How large is this degeneracy?» con ε=3/2kT, T=300 K, m=10⁻²²g, L=10 cm, Δε=0.01ε ⇒ **g≈10²⁸** — la MISMA ancla numérica de la Nota 13p (el profesor la repite en el contexto del fotón).
- El conteo de modos k: k²L²/π²=M=n_x²+n_y²+n_z² ⇒ R=kL/π ⇒
  $$\Phi(k)=\frac18\frac43\pi R^3=\frac{L^3k^3}{6\pi^2}=\frac{Vk^3}{6\pi^2}\qquad\Rightarrow\qquad g(k)dk=\frac{Vk^2dk}{2\pi^2}$$
  (la g marcada EN ROJO — el color semántico del profesor para los resultados contables).

### C.5. La g(ε) de fotones con polarizaciones (pág. 6)
- Con ε=ℏck: g(ε)dε=Vε²dε/2π²ℏ³c³; «the photon… can have also a spin degeneracy (polarization) with 2 values» ⇒
  $$g(\varepsilon)d\varepsilon=\frac{V\varepsilon^2d\varepsilon}{\pi^2\hbar^3c^3}\ (\times2\ \text{polarizaciones})$$

### C.6. La Q del gas de fotones (págs. 6–7)
- «How to use the density of states for photons»: E[{n_k}]=∑ε_kn_k con n_k=0,1,2,…; «Since photons are Bosons, the partition function is Φ(V,T)=∑_{n_k}e^{-β∑ε_kn_k}».
- **«Since the number of photons is not conserved, we do not have a ∑^M_{n_k}»** — sin restricción ⇒ la suma factoriza LIBRE:
  $$Q(V,T)=\prod_k\left(\sum_{n_k=0}^\infty e^{-\beta\varepsilon_kn_k}\right)=\boxed{\prod_k\frac1{1-e^{-\beta\varepsilon_k}}}$$
  — la función de partición BE canónica sin μ (la que la Nota 23 recicla y comenta).

### C.7. ln Q y la ζ(4) (págs. 7–8)
- ln Q=−∑_k ln(1−e^{-βε_k}) → «We transform the ∑_k to an integral» (el símbolo tachado):
  $$\ln Q=-\frac V{\pi^2c^3\hbar^3}\int_0^\infty\varepsilon^2\ln(1-e^{-\beta\varepsilon})d\varepsilon$$
- **La serie del logaritmo:** ln(1−x)=−x−x²/2−x³/3−⋯=−∑xⁿ/n ⇒
  $$\ln Q=\frac V{\pi^2c^3\hbar^3}\sum_{n=1}^\infty\frac1n\int_0^\infty\varepsilon^2e^{-n\beta\varepsilon}d\varepsilon$$
- «Integrating term by term»: ln Q=(V/π²ℏ³c³)(2/β³)∑1/n⁴=(2V/π²(cℏβ)³)·**ζ(4)** con **ζ(4)=π⁴/90** ⇒
  $$\ln Q=\frac{\pi^2V(kT)^3}{45(c\hbar)^3}$$

### C.8. U — la energía del campo (pág. 8, encajado)
- $$U=kT^2\left(\frac{\partial\ln Q}{\partial T}\right)_V\;\Rightarrow\;\boxed{U=\frac{\pi^2V(kT)^4}{15(\hbar c)^3}}$$
- (La densidad de energía ∝ T⁴ — el corazón de Stefan-Boltzmann.)

### C.9. El tratamiento en ω y la distribución de Planck (págs. 8–9)
- «Treatment based on the angular frequency ω» (ω=2πν; ε=ℏω); el cambio de la g: g(ω)dω=Vω²dω/π²c³;
- ln Q=−∫g(ω)ln(1−e^{-βℏω})dω ⇒ U=−∂_βlnQ ⇒ U/V=∫₀^∞ρ(ω,T)dω con
  $$\boxed{\rho(\omega,T)=\frac{\hbar}{\pi^2c^3}\frac{\omega^3}{e^{\beta\hbar\omega}-1}}$$
  «**Planck's blackbody radiation distribution**» — la fórmula de Planck encajada como cierre.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** 13p (el octante — re-derivado aquí en la variable k con la MISMA ancla 10²⁸), 18 (las sumas por ocupaciones), la serie geométrica (18/20/23).
- **Qué habilita:** Nota 23 (que cita esta nota: «In the calculation of the photon gas we used the canonical ensemble»), Nota 24 (el fonón: la misma g con c→c_s y 3 polarizaciones), Nota 26 (electrones: la MISMA maquinaria de conteo en el espacio k).
- **La cadena de «gases cuánticos» del curso:** fotones (22, μ ausente) → fonones (24) → electrones (26) — la estructura comparativa que la 27 cierra con γT+αT³.
- **La derivación ζ(4) anticipa la ζ(2) de la 27** — el mismo método de serie-integral aparece dos veces en el lote (la del fotón con ζ(4)=π⁴/90, la de Sommerfeld con ζ(2)=π²/6).
- **El cruce con la MQ del usuario:** la onda EM, los fotones y el espín 1 son prerrequisito conceptual de Griffiths (partículas idénticas §5.4) — aquí como aplicación estadística.

## E. Metodología del profesor (aportes de ESTA nota)

- **La redundancia constructiva deliberada:** el conteo del octante se RE-DERIVA completo (págs. 4–5) aunque ya estaba en 13p — el profesor reconstruye la herramienta en el nuevo contexto (patrón «re-derivación comprimida antes de aplicar»).
- **El color rojo semántico:** TODAS las g (g(ε,Δε), g(k), g(ε), g(ω)) marcadas en ROJO — la densidad de estados es «el resultado que hay que reconocer» en esta nota (como el recuadro rojo de P_i en 14 pág. 11).
- **La ancla 10²⁸ reciclada:** «How large is this degeneracy?» — el mismo número que impactó en 13p, ahora del fotón.
- **La serie del logaritmo como técnica explícita:** ln(1−x) expandido término a término + integración por términos — el método que reaparecerá en la 27 (ζ(2)).
- **La boxed final NOMBRADA:** ρ(ω,T) encajada con «Planck's blackbody radiation distribution» — el resultado con su nombre histórico (la firma de los «recuadros memorables» ahora con bautismo).
- **Los títulos-rótulo en las esquinas:** B/BR, Bl.B.R, BIBR — el profesor marca cada página con la abreviatura del tema (identidad de puño).
- **Grafías conservadas:** «friquency» (×2, «linear friquency»), «electro-wave», «Ø(k) ∈ ∀» (tachado), «ξ(4)» por ζ(4).

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la radiación de cuerpo negro como gas ideal de fotones: cómo se cuentan los modos EM de una cavidad, cómo la no-conservación de N simplifica la función de partición, y cómo de ahí sale la distribución de Planck y la energía ∝T⁴.

**Lagunas didácticas del material (para la web):**
1. **El paso de ondas estacionarias a modos k:** los nodos y k=nπ/L llegan rápido — la web debe visualizarlos (el modo 1D con nodos, luego la rejilla 3D).
2. **La doble polarización:** «spin degeneracy (polarization) with 2 values» llega en una línea — merece la figura de los dos E⊥k.
3. **La diferencia fotón/partícula material:** ε=h²n²/8mL² vs ε=ℏck — la web puede contrastar los DOS espectros lado a lado (la misma geometría del octante con distinta variable radio).
4. **El salto ∑→∫:** el tachón «We transform the ∑_k to an integral» — la justificación (mismos argumentos de 13p/18p 18-42).
5. **La ζ(4)=π⁴/90 sin demostración:** la nota la da como dato — la web puede derivarla (idéntica técnica que la ζ(2) de la 27) o enlazarla como resultado.
6. **El nombre Stefan-Boltzmann NO aparece:** la nota da U/V∝T⁴ sin nombrar la ley — la web debe bautizarla (como el profesor bautizó Planck).
7. **La forma espectral vs la total:** ρ(ω,T) (Planck) y U (Stefan-Boltzmann) — la web debe mostrar la integral que las conecta.

**Ejercicios representativos a preparar (desde el material):**
1. Derivar g(k)dk=Vk²dk/2π² desde Φ(k)=Vk³/6π² (el octante en la variable k) — y verificar el ×2 de polarizaciones.
2. Repetir la estimación g≈10²⁸ con los datos del profesor (m=10⁻²² g, L=10 cm) — la ancla.
3. Derivar Q=∏(1−e^{-βε_k})^{-1} desde la suma libre (¿por qué no hay μ?).
4. La cadena ln(1−x) → ζ(4) → ln Q=π²V(kT)³/45(cℏ)³ — la integración por términos guiada.
5. Sacar U=kT²∂_T ln Q → π²V(kT)⁴/15(ℏc)³ y verificar U/V∝T⁴.
6. El cambio ε→ω: de g(ε) a g(ω) y la forma de Planck ρ(ω,T) — con el gráfico interactivo (el máximo de Wien como extra).
7. Comparar la derivación con la del libro del usuario (Griffiths §5.5 si la estudió) — el mismo resultado desde rutas distintas.

**Conceptos que requerirán desarrollo progresivo:** la ley de desplazamiento de Wien y la ley de Stefan-Boltzmann como corolarios (no desarrollados en la nota), la conexión con el experimento de la radiación cósmica de fondo, y el paralelo con el fonón de la 24 (la analogía completa).

## Anexo — Erratas y deslices de transcripción

1. **Pág. 2:** «E(x,t)=e^{i(kx+ωt)}+e^{i(kx+ωt)}» (pág. 3 en realidad) — el primer término lleva −ωt en el original (e^{i(kx−ωt)}+e^{i(kx+ωt)}=2e^{ikx}cos ωt); la transcripción duplica el signo + (verificado por el resultado 2sin kx·cos ωt de la pág. 2).
2. **Pág. 2:** el «v=kc» encajado — la «v» es la ω del profesor (relación de dispersión ω=ck); la grafía coexiste con ω=2πν de la misma página.
3. **Pág. 4:** «(0, 2, 3 …)» — el ejemplo de números que son suma de tres cuadrados (M=0,2,3…); «dΦ(ε,dε)» anotado = g(ε,Δε).
4. **Pág. 5:** «k²L²/π²=n_x²+n_x²+n_z²» — la segunda n_x es n_y (trazo); el tachón «Ø(k) ∈ ∀» (anotación descartada del profesor).
5. **Pág. 5:** el mismo R con DOS definiciones (R=(8mL²ε/h²)^{1/2} para la partícula; R=kL/π para el fotón) — consistente dentro de cada bloque.
6. **Pág. 8:** «ξ(4)» = ζ(4) (grafía del original); «2/β³∑1/n⁴» con el 2! de la integral Γ(3)=2 ✓; «U=kT²·π²V/45(cℏ)³·3(kT)²·k» — la cadena de derivada con el factor 3 y la k extra garbled (el resultado encajado U=π²V(kT)⁴/15(ℏc)³ es el confiable).
7. **Pág. 8:** «friquency» (×2), «linear friquency» = frequency — grafía del original.
8. **Pág. 9:** «U=−∂_βlnQ=−{−V/π²c³|ω²(−ℏω)·1/(1−e^{−βℏω})…}» — el paso con tachones rojos transcrito garbled; el resultado encajado ρ(ω,T)=ℏω³/π²c³·1/(e^{βℏω}−1) es el confiable; la línea intermedia U=−Vℏ/π²c³∫ω³/(1−e^{−βℏω})dω muestra el 1/(1−e^{-x}) sin invertir (el paso e^{-x}/(1-e^{-x})=1/(e^x−1) implícito).
9. **Pág. 10 en blanco** — solo artefactos de escaneo (la última página sin contenido).
10. **Las marcas de paginación del cuaderno (32, ②, ③…) y las abreviaturas de esquina (B/BR, Bl.B.R, BIBR)** — conservadas como evidencia.
