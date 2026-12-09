# NOTA 28 — Paramagnetism (El paramagnetismo)

**Lote de recepción:** 3 · **Archivo origen:** `28 Paramagnetism.pdf` (5 págs.) · **Fecha de clase:** no visible en la transcripción (ventana: tras la 27, ~7-5-2025, y antes de la 29, 15-5-2025) · **Analizada:** 2026-12-09
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-L3-N28.md`

## A. Identificación

- Número original de Nota: **28**. Cabecera manuscrita: «(28) Paramagnetism» (pág. 1, título subrayado).
- Título: **Paramagnetism**.
- Temas que contiene: (i) el gas de electrones en presencia de $\vec B$: los DOS efectos posibles (fuerza de Lorentz y acoplamiento espín-campo); (ii) las poblaciones $N_\uparrow/N_\downarrow$ como dos gases de Fermi con energías desplazadas $\varepsilon\pm\mu_BB$; (iii) la magnetización $M=\mu_B(N_\uparrow-N_\downarrow)$; (iv) el límite de alta T y bajo B: $M=\mu_BN\tanh(\beta\mu_BB)$ y la **ley de Curie** $\chi=N\mu_B^2/kT$; (v) el límite de baja T con el término menor de la expansión de la 27: $M\approx\mu_B^2g(\varepsilon_F)B$ y la **susceptibilidad constante de Pauli**; (vi) la interpretación física (solo la superficie de Fermi puede re-orientarse).
- Marcas internas de página (circuladas, arriba a la derecha): ①–⑤; la pág. 1 trae «(28)» circulada a la izquierda.
- Es la nota que CIERRA el programa del gas de Fermi (26–27): aplica toda la maquinaria de Fermi a la primera propiedad de transporte/respuesta (el magnetismo) y contrasta sus dos regímenes.

## B. Objetivo pedagógico

- Punto de partida: «We describe the behavior of a gas of electrons in the presence of a magnetic field $\vec B$. There are two effects:» (pág. 1) — el gas de electrones de las notas 26–27 sometido ahora a un campo externo.
- Conocimiento previo que utiliza: **Nota 26** (el gas de Fermi, $g(\varepsilon)$, $\varepsilon_F$), **Nota 27** (las funciones $f_n(z)$ y su expansión de baja T — la nota abre usándolas literalmente), **Nota 25** ($z=e^{\beta\mu}$, la longitud térmica $\lambda$), **13pp** ($\Gamma(5/2)$).
- Qué quiere construir: la respuesta magnética de los electrones del metal en los DOS regímenes del curso: el clásico (Curie, $\chi\propto1/T$) y el degenerado (Pauli, $\chi$ constante) — y la explicación microscópica de por qué la estadística de Fermi mata la dependencia de Curie.
- Resultados al que llega (recuadrados): $M=\mu_B(N_\uparrow-N_\downarrow)$ (pág. 2), $\chi(B=0)=\dfrac{N\mu_B^2}{kT}$ — «Currie's Law» (pág. 3, con la grafía errónea del profesor), $M\approx\mu_B^2\,g(\varepsilon_F)\,B$ (pág. 4, con $g(\varepsilon_F)$ circulada y flecha «distribution of electrons on the Fermi Surface») y $\chi=\mu_B^2g(\varepsilon_F)$ (pág. 5).
- Propósito: mostrar que el mismo formalismo entrega dos leyes físicamente distintas según el régimen — el patrón de contraste que ha recorrido todo el bloque Fermi (clásico vs degenerado).

## C. Reconstrucción del contenido académico

### C.1. Los dos efectos del campo (pág. 1)
- «1- The Lorentz force» $\vec F_L=\vec v\times\vec B$ — no altera la energía cinética (fuerza perpendicular a $\vec v$) y por eso NO entra en el balance energético del cálculo; «2- The coupling of the electron spin with the magnetic field»: $\varepsilon_{spin}=\mu_BB\,m_s$, con el magnetón de Bohr
  $$\mu_B=\frac{|e|\hbar}{2mc}$$
  (unidades gaussianas — la $c$ del denominador lo delata; en SI no aparece).
- «The electrons can have spins $|\uparrow\rangle$ or $|\downarrow\rangle$ (up or down spins)» (la transcripción lee «$|1\rangle$ o $|1\downarrow\rangle$» — las flechas ↳ leídas como 1; ver erratas). Las poblaciones por orientación:
  $$\frac{N_\uparrow}V=\frac1{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int d\varepsilon\;\frac{\varepsilon^{1/2}}{e^{\beta(\varepsilon+\mu_BB-\mu)}+1}\qquad\frac{N_\downarrow}V=\cdots\frac{e^{\beta(\varepsilon-\mu_BB-\mu)}+1}{}\cdots$$
  — DOS gases de Fermi con el espectro desplazado $\mp\mu_BB$ (el espín que se alinea con el campo BAJA su energía; el signo depende de la convención de $\vec\mu$ vs $\vec B$).

### C.2. La magnetización (pág. 2)
- «An important physical quantity is how the energy changes with respect to the magnetic field. This is called the magnetization» $M=\partial U/\partial B$ (⚠ sin el signo menos — la definición estándar es $M=-\partial F/\partial B$; ver erratas y §F).
- El balance de momentos [recuadrado]: $M=\mu_B(N_\uparrow-N_\downarrow)$.
- En términos de las $f_{3/2}$ de la Nota 27 (aquí cada orientación lleva $g_s=1$, sin el factor 2 global):
  $$\frac{N_{\uparrow,\downarrow}}V=\frac1{\lambda^3}f_{3/2}\!\left(ze^{\pm\beta\mu_BB}\right)\qquad\Rightarrow\qquad M=\frac{\mu_BV}{\lambda^3}\left[f_{3/2}\!\left(ze^{\beta\mu_BB}\right)-f_{3/2}\!\left(ze^{-\beta\mu_BB}\right)\right]$$
- La nota aclara la energía por orientación: $\varepsilon_\uparrow=+\tfrac12\mu_BB$ con $s=+1$, $\varepsilon_\downarrow=-\tfrac12\mu_BB$ con $s=-1$ (convención $m_s=\pm\tfrac12$ de la pág. 1 vs $s=\pm1$ de la pág. 2 — el producto es el mismo; ver erratas).

### C.3. Alta temperatura y bajo campo: la ley de Curie (págs. 2–3)
- «High T and low B»: $f_{3/2}(ze^{\pm\beta\mu_BB})\approx ze^{\pm\beta\mu_BB}$ (el primer término de la serie de $f$, régimen $z\ll1$). Entonces:
  $$M=\frac{2\mu_BVz}{\lambda^3}\sinh(\beta\mu_BB)\qquad N=N_\uparrow+N_\downarrow\cong\frac{2Vz}{\lambda^3}\cosh(\beta\mu_BB)$$
  (pág. 3; la transcripción arrastra un 2 de más en el primer seno — ver erratas). Dividiendo:
  $$M=\mu_BN\tanh(\beta\mu_BB)$$
- La susceptibilidad $\chi=\partial M/\partial B$ «determines how the magnetization changes with the magnetic field»; con la serie $\tanh x=x-\frac{x^3}3+\cdots$ y derivando en $B=0$:
  $$\boxed{\chi(B=0)=\frac{N\mu_B^2}{kT}}\qquad\text{«Currie's Law after Pierre Currie»}$$
  (ambas grafías «Currie» son del profesor; ver erratas) — el resultado clásico de Langevin/Curie: $\chi\propto1/T$.

### C.4. Baja temperatura: la susceptibilidad de Pauli (pág. 4)
- «Low T effects»: «we only need to keep the lowest term in» la expansión de la Nota 27:
  $$f_n(z)=\frac{(\ln z)^n}{\Gamma(n+1)}\left(1+\frac{\pi^2}6\frac{n(n-1)}{(\ln z)^2}+\cdots\right)\cong\frac{(\beta\mu)^n}{\Gamma(n+1)}$$
  (con $\ln z=\beta\mu$; el régimen degenerado $\beta\mu\gg1$ de la Nota 27).
- Aplicado a cada orientación (la transcripción escribe «$2e^{\pm\beta\mu_BB}$» y una fracción «2/2» tachada — ver erratas; se lee $ze^{\pm\beta\mu_BB}$):
  $$\frac{N_\uparrow}V=\frac1{\lambda^3}f_{3/2}\!\left(ze^{+\beta\mu_BB}\right)\cong\frac1{\lambda^3}\frac{[\beta(\mu+\mu_BB)]^{3/2}}{\Gamma(5/2)}\qquad\frac{N_\downarrow}V\cong\frac1{\lambda^3}\frac{[\beta(\mu-\mu_BB)]^{3/2}}{\Gamma(5/2)}$$
  «We substitute $\mu=\varepsilon_F$» — y usando $\frac1{\lambda^3}\frac{\beta^{3/2}}{\Gamma(5/2)}=\frac1{6\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}$ (la identidad de Γ(5/2)=$\tfrac34\sqrt\pi$ de 13pp):
  $$M=\frac{\mu_BV}{6\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\left[(\varepsilon_F+\mu_BB)^{3/2}-(\varepsilon_F-\mu_BB)^{3/2}\right]$$
- La expansión binomial de ambos términos (la parte par se cancela, queda la lineal en $B$):
  $$M\cong\frac{\mu_B^2}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\varepsilon_F^{1/2}\,B\qquad\Rightarrow\qquad\boxed{M\approx\mu_B^2\,g(\varepsilon_F)\,B}$$
  con $g(\varepsilon_F)$ CIRCULADA y la flecha: «distribution of electrons on the Fermi Surface» — el mismo $g(\varepsilon_F)$ de las notas 26–27.

### C.5. La lectura física (pág. 5)
- $\chi=\partial M/\partial B=\mu_B^2g(\varepsilon_F)$ — **constante** (independiente de T).
- «The interpretation of this result is: — The magnetic susceptibility is constant — At low temperatures the electrons are located deep below the Fermi surface — The Pauli exclusion principle does not allow them to flip their spins. If a spin is flipped $\uparrow\to\downarrow$ then the electron would be occupying the same level with the same spin — Only those electrons which are in the Fermi surface can save [sic — gain] energy by aligning their spins to the magnetic field. Below the Fermi surface all states are occupied and cannot be changed — This alignment at the Fermi surface is called **paramagnetism (Pauli)**».
- Cierre de la nota: si $\chi>0$ el material es paramagnético — el criterio de signo.

## D. Relaciones con el resto del curso

- **Prerrequisitos:** **Nota 27** (inmediata predecesora: sus $f_n(z)$ y la expansión de baja T se citan en la pág. 4 tal cual; el $g(\varepsilon)$ de la 26 reaparece circulado en la pág. 4); **Nota 26** (el gas de Fermi degenerado, $\varepsilon_F$, el llenado Pauli — la interpretación de la pág. 5 es la de la pág. 8 de la 26); **Nota 25** ($z=e^{\beta\mu}$, $\lambda$); **13pp** ($\Gamma(5/2)$).
- **Es el CIERRE del bloque Fermi (25–28):** el arco completo es ⟨n_k⟩ (25) → gas de Fermi (26) → metales $C_V=\gamma T+\alpha T^3$ (27) → respuesta magnética (28) — las dos propiedades macroscópicas del gas degenerado (térmica y magnética) salen del MISMO $g(\varepsilon_F)$: $C_V=\frac{\pi^2}2Nk\frac T{T_F}$ y $\chi=\mu_B^2g(\varepsilon_F)$.
- **Habilita:** la 29 abre el bloque Bose — el contraste especular (Fermi/Bose) que el curso construye a partir de aquí.
- **Duplicaciones/inconsistencias:** ninguna interna; la fracción «2/2» tachada y los «$2e^{\pm\beta\mu_BB}$» de la pág. 4 son deslices de grafía (ver erratas) consistentes con el patrón z↔2 del manuscrito ya documentado en la 27.
- **Cronología:** sin fecha visible; por contenido sigue inmediatamente a la 27 (~7-5-2025) y antes de la 29 (15-5-2025).

## E. Metodología del profesor (aportes de ESTA nota)

- **El contraste de regímenes como eje:** la nota está explícitamente partida en «High T and low B» (subrayado) vs «Low T effects» (título) — el MISMO objeto $\chi$ entrega la ley de Curie o la de Pauli; el estudiante aprende que la estadística cambia la FÍSICA, no solo las fórmulas.
- **Dos fuentes de $\chi$ y una sola interpretación:** el cálculo diferencial ($\tanh$, serie, derivada en 0) queda completo; la interpretación (pág. 5) es LISTA DE RAZONES físicas (Pauli, profundidad bajo la superficie, solo $\varepsilon_F$) — el patrón «maquinaria exacta + lectura heurística» de la 27.
- **El círculo como lupa:** $g(\varepsilon_F)$ circulado con flecha y glosa «distribution of electrons on the Fermi Surface» — el profesor MARCA qué objeto de la nota anterior es el que sobrevive.
- **Erratas propias conservadas:** «presance» (presence), «magneti field» (magnetic), «Currie's Law after Pierre Currie» (Curie ×2), «save energy» (gain), «s_pin» — el mismo nivel de grafía del resto del curso.
- **El criterio de signo como cierre:** «If the $\chi>0$ then» — la nota termina definiendo paramagnetismo por el signo de la respuesta.
- **La fuerza de Lorentz descartada EN VIVO:** la enumera (efecto 1) y luego no la usa nunca — enseñar a separar lo que contribuye a la energía de lo que no.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la respuesta magnética del gas de electrones (paramagnetismo de Pauli) — el cierre aplicado del bloque Fermi.

**Lagunas didácticas detectadas:**
1. **El signo de $M=\partial U/\partial B$:** la definición estándar es $M=-\partial F/\partial B$ (o $-\partial\langle E\rangle/\partial B$ según convención de signos de la hamiltoniana del espín); el profesor escribe $M=+\partial U/\partial B$ y el resultado final es correcto porque la derivación va por $N_\uparrow-N_\downarrow$. La web debe mostrar la convención (y por qué $U(B)$ DECRECE al alinear: los espines alineados bajan su energía).
2. **$m_s$ vs $s$:** pág. 1 usa $\varepsilon_{spin}=\mu_BB\,m_s$ (con $m_s$ sin valor) y pág. 2 usa $s=\pm1$ con $\varepsilon=\pm\frac12\mu_BB$ — reconciliar explícitamente ($m_s=\pm\tfrac12$, $g\simeq2$) en una tabla de convenciones.
3. **Unidades gaussianas:** $\mu_B=|e|\hbar/2mc$ con $c$ — contrastar con el valor SI ($\mu_B=9{.}274\times10^{-24}$ J/T) para que el estudiante no mezcle sistemas al calcular.
4. **El «2/2» de la pág. 4:** fracción tachada/ilegible en el original — reconstruir el paso limpio: $\frac1{\lambda^3}\frac{[\beta(\mu\pm\mu_BB)]^{3/2}}{\Gamma(5/2)}=\frac1{6\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}(\varepsilon_F\pm\mu_BB)^{3/2}$ como revelable paso a paso.
5. **Falta el diamagnetismo de Landau:** la respuesta ORBITAL de Lorentz (niveles de Landau, $\chi_{Landau}=-\frac13\mu_B^2g(\varepsilon_F)$) no se menciona — hueco CONSCIENTE del apunte (el profesor enumera el efecto 1 y no lo desarrolla). Complemento didáctico a marcar como tal: $\chi_{total}=\frac23\mu_B^2g(\varepsilon_F)$ (nivel Landau–Lifshitz).
6. **Brillouin/Langevin:** el $\tanh(\beta\mu_BB)$ es el caso $J=\frac12$ de la función de Langevin — el profesor no lo nombra; anclarlo como complemento (conecta con el momento magnético clásico).
7. **El factor que falta en $\chi_{Curie}$ con degeneración:** mostrar numéricamente CUÁNDO cruza de Curie a Pauli: $\chi_{Pauli}/\chi_{Curie}\sim T/T_F$ — para Cu a 300 K la razón es ~5×10⁻³ (la corrección cuántica es enorme a temperatura ambiente).

**Ejercicios representativos a preparar (enunciado + resolución detallada):**
1. Derivar $M=\mu_BN\tanh(\beta\mu_BB)$ desde las dos $f_{3/2}$ (págs. 2–3) y verificar $\chi(B=0)=N\mu_B^2/kT$ con la serie del $\tanh$.
2. Numérica de Curie vs Pauli para Cu: $n=8{.}5\times10^{28}$ m⁻³, $\mu_B=9{.}27\times10^{-24}$ J/T — calcular $\chi_{Curie}$ a 300 K y $\chi_{Pauli}=\mu_B^2g(\varepsilon_F)$; comparar con la medición ($\chi\approx-9{.}7\times10^{-6}$ por volumen, diamagnético neto — discutir el papel de Landau y de los iones).
3. Reproducir la expansión binomial de la pág. 4: $(\varepsilon_F+\mu_BB)^{3/2}-(\varepsilon_F-\mu_BB)^{3/2}=\frac{3\mu_BB}{\varepsilon_F^{1/2}}\varepsilon_F^{3/2}\cdot\frac{2}{3}\cdots$ — todos los pasos como revelables hasta $M\approx\mu_B^2g(\varepsilon_F)B$.
4. Verificar la consistencia dimensional de $\chi=\mu_B^2g(\varepsilon_F)$ (J/T)²·(estados/J) = J/T² — y comparar con $N\mu_B^2/kT$ en el límite $T=T_F$.
5. El puente 27↔28: demostrar que $\frac1{\lambda^3}\frac{\beta^{3/2}}{\Gamma(5/2)}=\frac1{6\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}$ (la identidad de Γ(5/2)=¾√π con 13pp).

**Conceptos que requerirán desarrollo progresivo:** los dos regímenes de χ y su lectura microscópica Pauli; el mapa de aplicaciones del gas degenerado (C_V lineal + χ constante, la firma experimental del gas de Fermi); convención de signos de M; sistemas de unidades en magnetismo.

## Anexo — Erratas y deslices de transcripción (marcados; el análisis no depende de ellos)

1. **«$|1\rangle$ o $|1\downarrow\rangle$» (pág. 1):** las flechas del original (↑/↓) leídas como «1» — leer «$|\uparrow\rangle$ or $|\downarrow\rangle$».
2. **«$M=\frac{\mu_BV}{\lambda^3}(2e^{\beta\mu_BB}-2e^{-\beta\mu_BB})$» (pág. 3):** la transcripción duplicó el 2 dentro de la diferencia de exponenciales; la línea es $z(e^{+\beta\mu_BB}-e^{-\beta\mu_BB})$, que con la definición de sinh da el $2z\sinh(\beta\mu_BB)$ de la línea siguiente.
3. **«$2e^{\pm\beta\mu_BB}$» (pág. 4):** el argumento de $f_{3/2}$ es $ze^{\pm\beta\mu_BB}$ — la z manuscrita leída como 2 (mismo patrón z↔2 documentado en la Nota 27).
4. **La fracción «2/2» (pág. 4):** tachada/ilegible en el original — probablemente un factor que se cancela (o el arrastre de un $g_s$ por orientación); el resultado de la línea siguiente (forma con $1/6\pi^2$) es el que la nota usa en adelante.
5. **«$\beta(\mu_BB+u)^{3/2}$» y «$\beta(u-\mu_BB)^{3/2}$» (pág. 4):** la $u$ es la grafía del profesor para $\mu$ (misma $u$ de «$z=e^{u/k_BT}$» en 29/30) — leer $\beta(\mu\pm\mu_BB)$; el orden de los sumandos difiere entre las dos ecuaciones (el propio manuscrito los intercambia).
6. **«Currie's Law after Pierre Currie» (pág. 3):** grafía del profesor — Curie (dos veces).
7. **«presance», «magneti field» (pág. 1), «discription» (29 — misma tinta):** grafías del original; conservadas.
8. **«$s_{pin}$» (pág. 2):** subíndice «spin» escrito como palabra partida — $\varepsilon_{spin}$.
9. **«save energy» (pág. 5):** leer «gain energy» — grafía del original.
10. **Círculos de página:** ①–⑤ arriba a la derecha, consistentes; «(28)» circulada arriba a la izquierda de la pág. 1.
