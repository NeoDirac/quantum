# LECTURE 38 — Espín (2): medición, autovalores/autovectores de Sx, Sy; puertas cuánticas; ejemplos completos

**Grupo de recepción:** 1 · **Archivo origen:** `20261112_145135_meeting_record.pdf` (16 págs.) · **Fecha de clase:** 2026-11-12 (14:51) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-10-L38.md`

## A. Identificación
- Número original de Lecture: **38** ("Lecture 38: Spin").
- Capítulo/tema: espín-1/2 aplicado a **medición**: autovalores/autovectores de $S_z,S_x,S_y$ (todos $\pm\hbar/2$); bases $|\pm\rangle$ y $|\pm i\rangle$; valores esperados y probabilidades; puertas de Hadamard y de fase (computación cuántica); secuencias de medición.
- Griffiths relacionado: §4.4.1–4.4.2 (ejemplos de medición de espín; 1.ª ed. §4.4, 2.ª ed. §4.4.1). Las puertas H, S: NO están en Griffiths.

## B. Objetivo pedagógico
- Punto de partida: las matrices de Pauli de L37 — ahora se usan para **medir**.
- Qué quiere demostrar: el ciclo completo del formalismo de medición: espectro $\to$ probabilidades $|\langle\text{autoestado}|\chi\rangle|^2\to$ valor esperado $\sum\lambda_np_n$, con autovectores normalizados; y que medir $S_x$ tras $S_z$ **rompe** la información previa.
- Resultado al que llega: $|\pm\rangle=\frac{|↑\rangle\pm|↓\rangle}{\sqrt2}$, $|\pm i\rangle=\frac{|↑\rangle\pm i|↓\rangle}{\sqrt2}$; el ejemplo completo con $|X\rangle=\frac1{\sqrt6}\binom{1+i}2$: $P_\uparrow=\frac13$, $P_\downarrow=\frac23$, $\langle S_z\rangle=-\frac\hbar6$, $P_{+}=\frac56$, $P_{-}=\frac16$, $\langle S_x\rangle=\frac\hbar3$.
- Propósito: automatizar el cálculo matriz–bra-ket de medición en espín-1/2 (nivel tarea/examen).

## C. Reconstrucción del desarrollo de la clase
1. **Repaso instantáneo de matrices:** $S^2=\frac{3\hbar^2}4$, $S_z=\frac\hbar2\sigma_z$, $S_+|\chi_-\rangle=\hbar|\chi_+\rangle$, etc., $S_x=\frac{S_++S_-}2$, $S_y=\frac{S_+-S_-}{2i}$, y las tres Pauli → $\vec S=\frac\hbar2\vec\sigma$. *(La pág. 1 transcribe "S₊|χ₊⟩=ħ|χ₊⟩" — errata: es $S_\pm|\chi_\pm\rangle=0$; lo correcto ya estaba en L37.)*
2. **Autovalores de Sz por determinante:** $|S_z-\lambda I|=0$: $\lambda^2-\frac{\hbar^2}4=0\Rightarrow\lambda=\pm\frac\hbar2$. **Valor esperado para superposición equiprobable:** $\langle S_z\rangle=\sum_n\lambda_np_n=\frac\hbar2\cdot\frac12-\frac\hbar2\cdot\frac12=0$.
3. **Autovectores de Sx:** $\frac\hbar2\begin{pmatrix}0&1\\1&0\end{pmatrix}\binom\alpha\beta=\pm\frac\hbar2\binom\alpha\beta\Rightarrow\beta=\pm\alpha$; normalización $2|\alpha|^2=1$:
   $$|+\rangle=\frac{|↑\rangle+|↓\rangle}{\sqrt2},\qquad|-\rangle=\frac{|↑\rangle-|↓\rangle}{\sqrt2}$$
   con $S_x|+\rangle=+\frac\hbar2|+\rangle$, $S_x|-\rangle=-\frac\hbar2|-\rangle$ — "superpositions of |↑⟩+|↓⟩".
4. **Esfera de Bloch** (figura): polos $|↑\rangle,|↓\rangle$; lados verdes $|i\rangle=\frac{|↑\rangle+i|↓\rangle}{\sqrt2}$, $|-i\rangle=\frac{|↑\rangle-i|↓\rangle}{\sqrt2}$; puntos rojos $|+\rangle,|-\rangle$ en el ecuador; flechas de rotación con $H$; arcos con $\pi/8$.
5. **# Hadamard Gate:** $H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; verificación $H\cdot H=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=I$; y su acción:
   $$H|↑\rangle=|+\rangle,\qquad H|↓\rangle=|-\rangle$$
6. **Autovalores de Sy:** $\det\left|S_y-\lambda I\right|=0$ → $\lambda^2-\hbar^2/4=0$ → $\lambda=\pm\frac\hbar2$ (mismo espectro).
7. **Autovectores de Sy:** $-i\beta=\pm\alpha$ →
   $$|+i\rangle=\frac{|↑\rangle+i|↓\rangle}{\sqrt2},\qquad|-i\rangle=\frac{|↑\rangle-i|↓\rangle}{\sqrt2}$$
8. **Puerta de fase:** $S=\begin{pmatrix}1&0\\0&i\end{pmatrix}$ con acción $S|+\rangle=|i\rangle$, $S|-\rangle=|-i\rangle$, $S|↑\rangle=|↑\rangle$, $S|↓\rangle=i|↓\rangle$ — con la anotación en rojo: la $i$ global es **"global phase"** (no observable). *(La transcripción "W/8" de esa página es probablemente "π/8" — puerta T; marcar para verificación.)*
9. **Ejemplo maestro (3 páginas):** $|X\rangle=\frac1{\sqrt6}\binom{1+i}2$ (normalizado: $\frac16(2+4)=1$ ✓):
   - $P_\uparrow=|\langle\chi_+|X\rangle|^2=\frac{(1+i)(1-i)}6=\frac26=\frac13$; $P_\downarrow=\frac46=\frac23$;
   - $\langle S_z\rangle=\frac\hbar2\cdot\frac13-\frac\hbar2\cdot\frac23=-\frac\hbar6$;
   - $P_{|+\rangle}=\left|\frac{(1+i)+2}{2\sqrt3}\right|^2=\frac{9+1}{12}=\frac56$; $P_{|-\rangle}=\left|\frac{(1+i)-2}{2\sqrt3}\right|^2=\frac{1+1}{12}=\frac16$;
   - **Verificación por matriz (doble cálculo):** $\langle X|S_x|X\rangle=\frac{\hbar}{12}[2-2i+2+2i]=\frac\hbar3$ ✓ — el profesor calcula el valor esperado por AMBOS métodos (probabilidades y matriz directa) y comprueba que coinciden.
10. **Medición secuencial (última página):** empezando en $|↑\rangle$, medir $S_x$: $S_x|↑\rangle=\frac\hbar2|↓\rangle$… la tabla escrita contrasta las **secuencias** de medición $S_z\to S_z\to\ldots$ (repite $\frac\hbar2$ siempre) vs $S_z\to S_x\to\ldots$ (colapsa y aleatoriza): medir $S_x$ destruye la información previa de $S_z$. Y el cierre: $\frac\hbar2\begin{pmatrix}1&0\\0&-1\end{pmatrix}\binom{1/\sqrt2}{1/\sqrt2}=\frac\hbar2\frac{|↑\rangle-|↓\rangle}{\sqrt2}=\frac\hbar2|-\rangle$.

## D. Comparación con Griffiths
- Cap./sección: §4.4.1 (ejemplos de medición espín-1/2; 2.ª ed. Ejemplos 4.2–4.3, problems 4.49–4.58).
- Coincidencias: espectro $\pm\hbar2$ de las tres componentes; $|\pm\rangle$; el ejemplo numérico de probabilidades/valor esperado es del estilo de los ejemplos del libro (el del libro usa $\chi$ con $\langle S_x\rangle$).
- **Diferencias (grandes):**
  1. **Hadamard, puerta de fase, global phase, medición secuencial como "circuito"**: TODO material de computación cuántica NO presente en Griffiths.
  2. El profesor calcula el valor esperado **por dos métodos y verifica**; Griffiths usa solo bra-ket directo.
  3. La esfera de Bloch con $|i\rangle,|-i\rangle,|+\rangle,|-\rangle$ como puntos cardinales — Griffiths no la dibuja (1.ª/2.ª ed.).
- Confianza: **alta** (la parte cuántica-computacional es claramente extra-Griffiths).

## E. Metodología del profesor (aportes de ESTA clase)
- **El ejemplo numérico completo como eje de la clase:** un solo estado $|X\rangle$exprime todo el formalismo (probabilidades, valores esperados, verificación cruzada) — pedagogía de "un ejemplo, bien exprimido".
- **Doble verificación** (probabilidades vs matriz) — hábito de físico computacional: todo resultado se chequea por una segunda vía.
- Vocabulario de computación cuántica como idioma nativo: gates, global phase, colapso por medición.
- Recuadros amarillos para los resultados numéricos ($\frac13,\frac23,\frac56,\frac16,\frac\hbar3$).
- Asume fluidez con Bra-ket del cap. 3 de Griffiths (los productos internos se escriben sin comentario).

## F. Importancia para el examen
- **P3 (idénticas) — DIRECTA (fundamento):** todo el formalismo de estados de espín de 1 partícula es prerrequisito de los estados de DOS partículas ($|\uparrow\downarrow\rangle$, singlete/triplete, antisimetrización) del tema P3.
- **P1/P2 — complementaria.**
- Procedimientos que podrían necesitar: diagonalizar $S_x,S_y$ (autovectores normalizados); calcular $P$ y $\langle S\rangle$ para un estado general; razonar la secuencia de medición (colapso).
- **Señales para las tareas: 4.46/4.48 (Tarea 5) usan exactamente estas técnicas** (autovalores, autovectores, matrices de espín); 5.27/5.29/5.30 (estadística cuántica) parten de estados de espín de dos partículas: esta clase es su prerrequisito inmediato.
- ⚠ Erratas de transcripción marcadas: "S₊|χ₊⟩=ħ|χ₊⟩" → $S_+|\chi_+\rangle=0$; "W/8" → probablemente "π/8" (puerta T); en la pág. 2, el desarrollo de $\langle S_z\rangle$ con $p_n=\frac12$ corresponde al estado $\frac{|↑\rangle+|↓\rangle}{\sqrt2}$ (contexto de la pizarra).
