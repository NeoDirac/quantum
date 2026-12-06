# ESPÍN Y MATRICES DE PAULI

**Actualizado:** 2026-12-06 (Grupo 1: L37, L38 · Grupo 2: L39 campo magnético/Larmor/SG, L40 adición de dos espines · Grupo 3: L35 — la tabla ℓ y su semilla) · **complementario de P3 con peso directo en la Tarea 5 (4.46, 4.48) — y §4.4.2 COMPLETADA (L39/L40)**

## Síntesis acumulativa

- **Espín como momento angular intrínseco (L37):** introducido algebraicamente —
  la tabla $\ell(\text{u }s)=0,\frac12,1,\frac32,\ldots$ de la derivación de
  escalera admite semienteros; para el orbital la monodromía impide semienteros;
  el resto es espín. "Every fundamental particle has an immutable intrinsic spin."
  Tabla de partículas: **piones s=0 · electrón/protón/neutrón s=½ · fotón s=1**.
  *(La MISMA tabla —bosones enteros, fermiones semi-enteros, electrón ½— aparece
  ya en L35 pág. 13 como cierre del conteo N=2ℓ: el puente ℓ-semi-entero→espín
  se siembra DOS clases antes de definir S; ahí también el desliz "photon"→ℓ=0,
  luego repetido en L37 pág. 8.)*
- **Postulados idénticos a L (L37):**
  $$S^2|s,m_s\rangle=\hbar^2s(s+1)|s,m_s\rangle,\quad S_z|s,m_s\rangle=\hbar m_s|s,m_s\rangle$$
  $$S_\pm|s,m_s\rangle=\hbar\sqrt{s(s+1)-m_s(m_s\pm1)}\,|s,m_s\pm1\rangle,\qquad [S_i,S_j]=i\hbar\epsilon_{ijk}S_k$$
  **(⚠ factor global ħ en S± — NO ħ/2; ħ/2 solo aparece en $S_x=(S_++S_-)/2$.
  Coincide con la corrección pendiente en el app: t5-4/4.46 paso 5.)**
- **Espín-½ (L37):** base $\{|↑\rangle,|↓\rangle\}=\{|\frac12,\pm\frac12\rangle\}$;
  $|\chi\rangle=\alpha|↑\rangle+\beta|↓\rangle$, $|\alpha|^2+|\beta|^2=1$;
  esfera de Bloch: $|\chi\rangle=\cos\frac\varphi2|↑\rangle+e^{i\theta}\sin\frac\varphi2|↓\rangle$.
- **Matrices (en la base propia de S²,Sz) (L37):**
  $$S^2=\frac{3\hbar^2}4\mathbb1,\quad S_z=\frac\hbar2\sigma_z,\quad S_x=\frac\hbar2\sigma_x,\quad S_y=\frac\hbar2\sigma_y$$
  $$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$
  Acciones: $S_\pm|\chi_\mp\rangle=\hbar|\chi_\pm\rangle$ (spin flip), $S_\pm|\chi_\pm\rangle=0$;
  $S_x|↑\rangle=\frac\hbar2|↓\rangle$…
- **Autovectores/medición (L38):** espectro $\pm\frac\hbar2$ en $S_x,S_y,S_z$
  (determinante $\lambda^2-\hbar^2/4=0$);
  $$|+\rangle=\tfrac{|↑\rangle+|↓\rangle}{\sqrt2},\ |-\rangle=\tfrac{|↑\rangle-|↓\rangle}{\sqrt2},\ |+i\rangle=\tfrac{|↑\rangle+i|↓\rangle}{\sqrt2},\ |-i\rangle=\tfrac{|↑\rangle-i|↓\rangle}{\sqrt2}$$
  Probabilidades $|\langle\text{autoestado}|\chi\rangle|^2$; valores esperados
  $\langle S\rangle=\sum\lambda_np_n$; ejemplo completo $|X\rangle=\frac1{\sqrt6}\binom{1+i}2$:
  $P_\uparrow=\frac13$, $P_\downarrow=\frac23$, $\langle S_z\rangle=-\frac\hbar6$,
  $P_+=\frac56$, $P_-=\frac16$, $\langle S_x\rangle=\frac\hbar3$ (verificado por los
  DOS métodos: probabilidades y matriz).
- **Vocabulario de computación cuántica (L37/L38):** σ_z = "phase flip",
  σ_x = "bit flip"; puerta de Hadamard $H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$,
  $H^2=I$, $H|↑\rangle=|+\rangle$; puerta de fase $S=\begin{pmatrix}1&0\\0&i\end{pmatrix}$;
  "global phase" no observable; medición secuencial destruye la información previa.

## Ecuaciones y procedimientos clave

1. **Método de 4.46 (matrices de $S_\pm$ para $s$ arbitrario):** actuar
   $S_\pm|s,m_s\rangle=\hbar\sqrt{s(s+1)-m_s(m_s\pm1)}|s,m_s\pm1\rangle$ sobre cada
   ket de la base (columna j = imagen del ket j) — exactamente la construcción
   tutorizada con el usuario (s=3/2). [L37]
2. Diagonalizar $S_x,S_y$ (autovectores normalizados). [L38]
3. Calcular $P$ y $\langle S\rangle$ por ambos métodos y verificar. [L38]
4. Derivar los coeficientes de escalera (vía $L_\pm L_\mp=L^2-L_z^2\pm\hbar L_z$
   + top/bottom rung). [L37]

## Aportes por Lecture

| Lecture | Aporte | Fecha de análisis |
|---|---|---|
| 37 | Derivación de autovalores de L±; tabla de espines; espín-½; Pauli; Bloch | 2026-12-06 |
| 38 | Autovectores de Sx/Sy; medición completa; Hadamard/fase; secuencias | 2026-12-06 |

## Conexión con la plataforma Quantum

- Ya existe: «Tarea 5» (t5-4 = 4.46 y t5-5 = 4.48). **La fórmula del recuadro
  amarillo de L37 es el método exacto de 4.46** — y la errata detectada en el app
  (paso 5 de t5-4: S₊ con ħ/2 en vez de ħ) queda confirmada contra el pizarrón
  del profesor: **el factor correcto es ħ**.
- ch4-41…ch4-47 («Capítulo 4 · 3D y espín») pueden reforzarse con las matrices
  y el vocabulario QC del profesor (bit/phase flip).

## NUEVO Grupo 2 (L39/L40) — §4.4.2 completa: campo magnético, Larmor, SG, adición de espines

- **Electrón en campo B (L39, §4.4.2):** $\vec\mu=\gamma\vec S$; $\mathcal H_B=-\gamma B_0S_z$ → $E_\pm=\mp\gamma B_0\hbar/2$; TDSE → $\alpha(t)e^{\frac{i\gamma B_0t}2}$, $\beta(t)e^{-\frac{i\gamma B_0t}2}$ → $\langle S_x\rangle=\frac\hbar2\sin\varphi\cos(\gamma B_0t)$, $\langle S_y\rangle=-\frac\hbar2\sin\varphi\sin(\gamma B_0t)$, $\langle S_z\rangle=\frac\hbar2\cos\varphi$ → **precesión de Larmor $\omega=\gamma B_0$** (cono dibujado). ⚠ El profesor usa $\gamma=1/2$ (a.u. — valor g=1; Griffiths $\gamma=-e/m$) y dibuja $\vec\mu\parallel\vec S$ (debería ser antiparalelo) — simplificaciones registradas, no afectan ω=γB₀.
- **Stern-Gerlach (L39/L40):** $\vec F=\vec\nabla(\gamma\vec S\cdot\vec B)$; $\vec B=(-\alpha x,0,\alpha z+B_0)$ con $\nabla\cdot\vec B=0$ ("MII"); **$2s+1$ haces**; **Ag $4d^{10}5s^1$** (d llena + 1 e⁻ 5s ⇒ s=½ — por qué plata); $\mathcal H(t)$ por tramos; **impulso del imán $\langle p_z\rangle_\uparrow=+\frac{\hbar\gamma\alpha\tau}2$** (recuadro) — la desviación es por MOMENTO.
- **Adición de dos espines ½ (L40, Ec. 4.178 de 1.ª ed.):** base producto $\{|↑↑\rangle,|↑↓\rangle,|↓↑\rangle,|↓↓\rangle\}$ ("degeneracy $2^{\text{tot}}=4$"); $S_z$ total $m=1,0,0,-1$; **$S_-|11\rangle=\hbar(|↓↑\rangle+|↑↓\rangle)$ construye $|10\rangle$**; $\vec S^2=S_1^2+S_2^2+2\vec S_1\cdot\vec S_2$; $\vec S_1\cdot\vec S_2|10\rangle=\frac{\hbar^2}4|10\rangle$ / $|00\rangle$: $-\frac{3\hbar^2}4$ → **$S=1$ triplete $\{|11\rangle,|10\rangle,|1,-1\rangle\}$ / $S=0$ singlete $|00\rangle=\frac{|↑↓\rangle-|↓↑\rangle}{\sqrt2}$** — verificado por TRES rutas; el profesor los anota "**Bell State, Maximally Entangled**" (vocabulario QC extra-Griffiths).
- **Relevancia de examen:** L39 es material evaluable directo del cap. 4; L40 es el fundamento de P3 (espín⊗espacio de L44) y de 5.29.

## Lagunas / por verificar

- Espínores en representación general / rotaciones (Griffiths §4.4): no vistos
  aún — quizá en Lectures no entregadas.
- Adición de momentos angulares: **RESUELTA en L40** (dos espines ½ — triplete/singlete, Ec. 4.178); la adición general $\ell_1+\ell_2$ con $\ell$ arbitrario no vista (el examen solo necesita ½+½).
- Erratas de transcripción marcadas: "L±L∓=𝟙" (L37 p4), "S₊|χ₊⟩=ħ|χ₊⟩" (L38 p1),
  "photon s=0" (L37 p8) — ver LECTURE_37/38 §F. Grupo 2: "|110⟩"=$|1\,0\rangle$,
  "|100⟩"=$|0\,0\rangle$ (L40), "Lamor" (L39), κ→χ/γ (L39 p7).
