# LECTURE 37 — Momento angular (3): autovalores de L±; Spin; espin-1/2 y matrices de Pauli

**Grupo de recepción:** 1 · **Archivo origen:** `20261110_150652_meeting_record.pdf` (12 págs.) · **Fecha de clase:** 2026-11-10 (15:06) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-09-L37.md`

## A. Identificación
- Número original de Lecture: **37** ("Lecture 37: Spin $\vec S$").
- Capítulo/tema: derivación de los autovalores de $L_\pm$; el "top/bottom rung"; la tabla $\ell=0,\frac12,1,\ldots$; postulados del espín $\vec S$; espín-1/2: base $|\chi_\pm\rangle$, esfera de Bloch, acción de $S_\pm,S_z,S^2$, y las matrices de Pauli con vocabulario de computación cuántica.
- Griffiths relacionado: §4.3.1 final + §4.4 (Spin; 1.ª ed. §4.4, 2.ª ed. §4.4.1).

## B. Objetivo pedagógico
- Punto de partida: "What is the eigenvalue of $L_\pm$?" — completar la maquinaria de la escalera de L34/**L35**/L36 (L35, recibida en el Grupo 3, ya derivó el espectro $\hbar^2\ell(\ell+1)$ por rung superior/inferior; esta clase re-deriva los extremos como trampolín hacia los coeficientes $A_\pm$ y el espín).
- Qué quiere demostrar: (i) que el álgebra (sin coordenadas) fija los autovalores $\hbar\sqrt{\ell(\ell+1)-m(m\pm1)}$; (ii) que al bajar del momento angular orbital $\ell\in\mathbb Z$ a la tabla general $\ell=0,\frac12,1,\frac32,\ldots$ aparece el **espín** como momento angular intrínseco con la MISMA álgebra.
- Resultado al que llega: la fórmula de los coeficientes de escalera; el espín-1/2 completo: $|\chi\rangle=\alpha|\chi_+\rangle+\beta|\chi_-\rangle$, $S^2=\frac{3\hbar^2}4\mathbb 1$, $S_z=\frac\hbar2\sigma_z$, $S_x=\frac\hbar2\sigma_x$, $S_y=\frac\hbar2\sigma_y$.
- Propósito: presentar el espín **sin imagen clásica** — puramente algebraico (con la esfera de Bloch como representación).

## C. Reconstrucción del desarrollo de la clase
1. **Identidades de la escalera:** de $L^2=L_\pm L_\mp+L_z^2\mp\hbar L_z$ y $L_\pm=(L_\pm)^\dagger{}^{-1}$… (verificación de adjuntos: $L_x,L_y$ hermíticos ⇒ $(L_\pm)^\dagger=L_\mp$; **L± NO son hermíticos**). *(La transcripción de la pág. 4 registra "L±L∓=𝟙" — errata de lectura: lo correcto, y lo que se usa en la pág. 5, es $L_\pm L_\mp=L^2-L_z^2\pm\hbar L_z$.)*
2. **Aplicación a los extremos de la escalera:**
   - **Top rung:** $L^2|\ell\ell\rangle=L_-L_+|\ell\ell\rangle+L_z^2|\ell\ell\rangle+\hbar L_z|\ell\ell\rangle=0+\hbar^2\ell^2+\hbar^2\ell=\hbar^2\ell(\ell+1)|\ell\ell\rangle$ (con la anotación "cannot go to $|\ell,\ell+1\rangle$" — el estado encima no existe).
   - **Bottom rung:** $L^2|\ell,-\ell\rangle=\hbar^2(-\ell)(-\ell-1)=\hbar^2\ell(\ell+1)$.
   - **Idea (en morado):** ambos extremos comparten autovalor → $L^2|\ell m\rangle=\hbar^2\ell(\ell+1)|\ell m\rangle$ para TODO $m$; "$L^2$ tiene $\ell$ como su número cuántico".
3. **Autovalores de L± (la derivación central):** sea $L_\pm|\ell m\rangle=\mu_m|\ell,m\pm1\rangle$ y $L_\mp|\ell m\rangle=\lambda_m|\ell,m\mp1\rangle$; entonces:
   $$L_+L_-|\ell m\rangle=\hbar^2\left(\ell(\ell+1)-m(m-1)\right)|\ell m\rangle,\quad L_-L_+|\ell m\rangle=\hbar^2\left(\ell(\ell+1)-m(m+1)\right)|\ell m\rangle$$
   Comparando $\mu_m\lambda_{m+1}=\hbar^2(\ell(\ell+1)-m(m+1))=\mu_m\mu_{m+1}$ y $\mu_{m-1}\lambda_m=\hbar^2(\ell(\ell+1)-m(m-1))$, se factoriza:
   $$\boxed{L_\pm|\ell m\rangle=\hbar\sqrt{\ell(\ell+1)-m(m\pm1)}\;|\ell,m\pm1\rangle}$$
4. **La tabla de $\ell$:** la derivación puramente algebraica permite $\ell=0,\frac12,1,\frac32,\ldots$ (con $m\in\{-\ell,\ldots,\ell\}$) — para el momento angular **orbital** la exigencia de autofunciones de posición $e^{im\theta}$ impone $\ell\in\mathbb Z$; los semienteros son otra cosa: **espín**.
5. **# Spin (título manuscrito):** $\vec S=(S_x,S_y,S_z)$ con la MISMA álgebra ($[S_x,S_y]=i\hbar S_z$, etc.) y autovalores $S^2|s,m_s\rangle=\hbar^2s(s+1)$, $S_z|s,m_s\rangle=\hbar m_s$, $S_\pm|s,m_s\rangle=\hbar\sqrt{s(s+1)-m_s(m_s\pm1)}|s,m_s\pm1\rangle$. Tabla de partículas: **piones s=0; electrón, protón, neutrón s=1/2; fotón s=1**. "Every fundamental particle has an immutable intrinsic spin." *(Errata de transcripción en pág. 8: "photon s=0" contradice la pág. 7 (s=1); lo correcto: fotón s=1.)*
6. **Espín-1/2:** base $\{|\frac12,\pm\frac12\rangle\}\equiv\{|\chi_+\rangle,|\chi_-\rangle\}=\{|↑\rangle,|↓\rangle\}$; estado general $|\chi\rangle=\alpha|\chi_+\rangle+\beta|\chi_-\rangle$, $|\alpha|^2+|\beta|^2=1$.
7. **Esfera de Bloch:** $|\chi\rangle=\cos\frac\varphi2|↑\rangle+e^{i\theta}\sin\frac\varphi2|↓\rangle$; figura completa con polos ($|0\rangle=|↑\rangle$ norte, $|1\rangle=|↓\rangle$ sur), ecuador $\frac{|↑\rangle\pm i|↓\rangle}{\sqrt2}$, y $\theta\in[0,2\pi]$, $\varphi\in[0,\pi]$. (Notación de qubit $|0\rangle,|1\rangle$ — no está en Griffiths.)
8. **Acción de los operadores en la base (pizarrón completo):**
   $$S^2|\chi_\pm\rangle=\tfrac34\hbar^2|\chi_\pm\rangle;\quad S_z|\chi_\pm\rangle=\pm\tfrac\hbar2|\chi_\pm\rangle$$
   $$S_+|\downarrow\rangle=\hbar\sqrt{\tfrac12(\tfrac12+1)-(-\tfrac12)(\tfrac12+1)}|\uparrow\rangle=\hbar|\uparrow\rangle;\quad S_-|\uparrow\rangle=\hbar|\downarrow\rangle;\quad S_+|\uparrow\rangle=0,\ S_-|\downarrow\rangle=0$$
   Recuadro amarillo: **$S_\pm|\chi_\mp\rangle=\hbar|\chi_\pm\rangle$ (spin flip), $S_\pm|\chi_\pm\rangle=0$ (zeroing).**
   *(⚠ Nota: el factor global de $S_\pm$ es $\hbar$ — coherente con lo corregido en la Tarea 5 del app: ħ, no ħ/2; ħ/2 solo aparece en $S_x=(S_++S_-)/2$.)*
9. **Sx, Sy desde S±:** con $S_x=\frac{S_++S_-}2$, $S_y=\frac{S_+-S_-}{2i}$: $S_x|↑\rangle=\frac\hbar2|↓\rangle$, $S_y|↑\rangle=-\frac{\hbar}{2i}|↓\rangle=\frac{i\hbar}2|↓\rangle$, $S_x|↓\rangle=\frac\hbar2|↑\rangle$, $S_y|↓\rangle=\frac\hbar{2i}|↑\rangle$ (anotaciones en rojo con los términos que se anulan).
10. **Matrices en la base propia de S²,Sz:** "We now have the action of each operator on our basis, hence we can formulate each operator as a matrix within the same eigenbasis":
    $$S^2=\frac{3\hbar^2}4\begin{pmatrix}1&0\\0&1\end{pmatrix}=\frac{3\hbar^2}4\mathbb1,\qquad S_z=\frac\hbar2\begin{pmatrix}1&0\\0&-1\end{pmatrix}=\frac\hbar2\sigma_z$$
    $$S_x=\frac\hbar2\begin{pmatrix}0&1\\1&0\end{pmatrix}=\frac\hbar2\sigma_x,\qquad S_y=\frac\hbar{2i}\begin{pmatrix}0&1\\-1&0\end{pmatrix}=\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix}=\frac\hbar2\sigma_y$$
    Con las anotaciones (en inglés de computación cuántica): **σ_z = "phase flip", σ_x = "bit flip"**, σ_y = "Y-Pauli".

## D. Comparación con Griffiths
- Cap./sección: §4.3.1 (autovalores de L±: Griffiths 2.ª ed. Eq. 4.131 $A_\pm$; el "top rung" Eq. 4.130) + **§4.4.1 completa** (spin, s=1/2, dos componentes, matrices de Pauli, Eq. 4.145–4.147 2.ª ed.).
- Coincidencias: la derivación de los coeficientes de la escalera es la de Griffiths (vía $L_\pm L_\mp$); las tablas de s; $\vec S$ postulado con la misma álgebra; las matrices de Pauli idénticas.
- **Diferencias:**
  1. Griffiths introduce el espín con un relato histórico/motivacional (Stern–Gerlach llega después); el profesor lo introduce **algebraicamente** ("la tabla de ℓ admite semienteros").
  2. **Esfera de Bloch:** no está en Griffiths (1.ª/2.ª ed.) — el profesor la integra con notación de qubits ($|0\rangle,|1\rangle$).
  3. Vocabulario **"bit flip / phase flip"** — puro de computación cuántica, no del libro.
  4. Griffiths define $\vec\sigma$ y menciona $\vec S=\frac\hbar2\vec\sigma$; el profesor igual, con "(σ = tensor)" anotado.
  5. El título "2ND Quantization" transcrito en la pág. 6 es ambiguo (posible "second: quantization" o el profesor anticipando el tema) — sin verificar.
- Confianza: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **"What is the eigenvalue of L±?"** — formula la clase como pregunta.
- Etiquetas manuscritas de proceso: "Idea:", "Note:", "Recall:", "∴", "i.e." — el pizarrón es un argumento formal comentado.
- **Extremos de la escalera antes que la fórmula general** — razonamiento por casos concretos.
- **Puente cuántica-computación:** Bloch + qubits + Pauli como puertas — el curso tiene un eje de computación cuántica suave (coherente con la Assignment 4 de programación).
- El recuadro amarillo reservado para lo que hay que llevarse de la clase (spin flip/zeroing).
- **Coherencia con la Tarea 5:** la fórmula $S_\pm=\hbar\sqrt{s(s+1)-m_s(m_s\pm1)}$ aquí en pizarrón es exactamente la que el usuario usó en 4.46 (matrices de $S_\pm$ para $s=3/2$).

## F. Importancia para el examen
- **P3 (partículas idénticas) — DIRECTA (fundamento):** el espín-1/2 de electrones y el formalismo de estados de dos niveles es la base de los fermiones y el principio de exclusión; para bosones/fermiones (bosones s entero, fermiones s semientero — la tabla de esta clase).
- **P1/P2 — complementaria:** el bloque L± completa la maquinaria de momento angular de P1.
- Procedimientos que podrían necesitar: derivar $L_\pm|\ell m\rangle=\hbar\sqrt{\ell(\ell+1)-m(m\pm1)}$ (¡pregunta de oral clásica!); escribir las matrices de Pauli; calcular acciones $S_\pm$ en la base.
- **Señales para las tareas: 4.46 (S± para s=3/2) se resuelve EXACTAMENTE con la fórmula del recuadro de esta clase**; 4.48 (Sx para espín-1/2 como matriz) también; 5.27/5.29/5.30 necesitan la estadística de s (bosón/fermión) de la tabla de partículas.
- ⚠ Erratas de transcripción marcadas: "L±L∓=𝟙" (pág. 4) — errata grave, lo correcto es $L_\pm L_\mp=L^2-L_z^2\pm\hbar L_z$; "photon s=0" (pág. 8) vs s=1 (pág. 7); "2ND Quantization" ambiguo.
