# LECTURE 40 — Stern-Gerlach (momento transferido) + Adición de dos espines ½: triplete y singlete

**Grupo de recepción:** 2 · **Archivo origen:** `20261117_145814_meeting_record.pdf` (14 págs., 17-nov) · **Fecha de clase:** 2026-11-17 (14:58) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-12-L40.md`

## A. Identificación
- Número original de Lecture: **40** ("Lecture 40: Stern-Gerlach Experiment").
- Capítulo/tema: cierre del cálculo SG (momento $\langle p_z\rangle$ transferido por el imán); **adición de momentos angulares para dos espines ½** — base producto, $S_z$ total, **estados triplete/singlete** derivados con la escalera y con $\vec S_1\cdot\vec S_2$.
- Griffiths relacionado: **§4.4.2 final** (el ejemplo SG del libro + la parte final "two spin-1/2 particles", Ec. 4.178 de la 1.ª ed. = singlete).

## B. Objetivo pedagógico
- Punto de partida: el $\mathcal H(t)$ por tramos de L39 (0 → $-\gamma(B_0+\alpha z)S_z$ → 0) — ¿qué momento se lleva el electrón al salir del imán?
- Conocimiento previo: resolución TDSE de L39 (fases $e^{\mp i\gamma(B_0+\alpha z)t/2}$); operadores de escalera $S_\pm$ de L37 (fórmula del recuadro); matrices de Pauli de L37/L38.
- Qué quiere demostrar: (i) que el SG separa por el **impulso** $\langle p_z\rangle=\pm\hbar\gamma\alpha\tau/2$ (no por la energía); (ii) que la adición de dos espines ½ se resuelve PURAMENTE por álgebra (escalera + $\vec S_1\cdot\vec S_2$) sin coordenadas — el patrón general $|s_1s_2;sm\rangle$.
- Resultado al que llega: triplete $S=1$ (3 estados) y singlete $S=0$ (1 estado) — con las anotaciones "Bell State / Maximally Entangled" (vocabulario QC).
- Propósito: los estados combinados de dos espines son el prerrequisito INMEDIATO de las partículas idénticas (L41–L44) y del helio (espín total 0 ↔ función espacial simétrica).

## C. Reconstrucción del desarrollo de la clase
1. **El experimento en el tiempo (pág. 1):** figura con $t=0$ (entrada al imán) y $t=\tau$ (salida); estado inicial $\alpha|\chi_+\rangle+\beta|\chi_-\rangle$; $\mathcal H_B=-\gamma(B_0+\alpha z)S_z$ con $0\le t\le\tau$ ("it just turns on & off").
2. **Evolución (pág. 2–3):** $|\chi(t)\rangle=\alpha e^{\frac{i\gamma}2(B_0+\alpha z)t}|\chi_+\rangle+\beta e^{-\frac{i\gamma}2(B_0+\alpha z)t}|\chi_-\rangle$ (correcciones en rojo de los ħ sobrantes en los exponentes — autocorrección en vivo); factorización de las dos exponenciales.
3. **La pregunta clave (pág. 4):** "# What is the $z$-component of the momentum for $t>\tau$ in the $|\uparrow\rangle$ state?" — $\langle p_z\rangle_\pm=\langle X_\pm|\hat p_z|X(z,\tau)\rangle$ con $\hat p_z=\frac\hbar i\frac\partial{\partial z}$. *(La pág. 4 está parcialmente garbleada por la transcripción; el cálculo limpio está en pág. 5.)*
4. **Cálculo limpio (pág. 5):** para $|\chi(\tau)\rangle\to e^{\frac{i\gamma}2(B_0+\alpha z)\tau}|\chi_+\rangle$: $\langle p_z\rangle_\uparrow=\langle\chi_+|e^{-\frac{i\gamma}2(B_0+\alpha z)\tau}(\frac\hbar i\frac\partial{\partial z})e^{\frac{i\gamma}2(B_0+\alpha z)\tau}|\chi_+\rangle=\frac\hbar i\cdot\frac{i\gamma\alpha\tau}2=\boxed{\frac{\hbar\gamma\alpha\tau}2}$ — los exponenciales se cancelan (tachado rojo) y **la derivada del gradiente produce el impulso**. El haz ↑ sale con $+\frac{\hbar\gamma\alpha\tau}2$ y el ↓ con $-\frac{\hbar\gamma\alpha\tau}2$ — por eso DOS manchas (L39).
5. **# Two Spin ½ Particles (pág. 6):** $\vec S=\vec S_{(1)}+\vec S_{(2)}$ ("total spin"); pregunta manuscrita "What spin states can the two particles occupy?" — **base producto** $\{|↑↑\rangle,|↑↓\rangle,|↓↑\rangle,|↓↓\rangle\}$ (4 estados; anotación "degeneracy $=2^{\text{tot}}=4$").
6. **$S_z$ total en la base (pág. 7):** $S_z|\chi_1\chi_2\rangle=(S_{z(1)}+S_{z(2)})|\chi_1\chi_2\rangle=\hbar(m_1+m_2)|\chi_1\chi_2\rangle$ — tabla completa: $|↑↑\rangle: m=1$ ($p=\frac14$), $|↑↓\rangle$ y $|↓↑\rangle$: $m=0$ ($p=\frac12$), $|↓↓\rangle: m=-1$ ($p=\frac14$).
7. **Triplete (pág. 8):** $S=1$: $|11\rangle=|↑↑\rangle$, $|10\rangle=\frac{|↑↓\rangle+|↓↑\rangle}{\sqrt2}$, $|1,-1\rangle=|↓↓\rangle$ — con el recuadro amarillo "$|\beta_{00}\rangle=\frac{|↑↓\rangle+|↓↑\rangle}{\sqrt2}$ **Bell State, Maximally Entangled**". *(Nota: etiqueta β₀₀ = anotación del profesor; el estado m=0 del triplete es la Bell $|\Psi^+\rangle$.)*
8. **Derivación por la escalera (pág. 9):** $S_-|↑↑\rangle=S_-^{(1)}|↑\rangle|↑\rangle+|↑\rangle S_-^{(2)}|↑\rangle=\hbar(|↓↑\rangle+|↑↓\rangle)$ — el profesor usa la fórmula de L37 ($S_-|↑\rangle=\hbar|↓\rangle$) componente a componente: **$S_-|11\rangle=\hbar\sqrt2|10\rangle$** es la construcción de $|10\rangle$.
9. **Singlete (pág. 10):** $m=0$: $|00\rangle=\frac{|↑↓\rangle-|↓↑\rangle}{\sqrt2}$ ($S=0$ singlet) — recuadro amarillo "Bell State / Maximally Entangled". Demostración: $\vec S^2=(\vec S_{(1)}+\vec S_{(2)})^2=S_{(1)}^2+S_{(2)}^2+2\vec S_{(1)}\cdot\vec S_{(2)}$ aplicada a $|00\rangle$: los términos $S_{(i)}^2$ dan $\hbar^2[s_i(s_i+1)-s_i(s_i+1)]=0$ (tachados con flechas rojas "$\to0$") ⇒ $\boxed{S=0}$.
10. **$\vec S_{(1)}\cdot\vec S_{(2)}$ con Pauli (pág. 11):** sobre $|↑↓\rangle$: $S_{x(1)}S_{x(2)}$ ($\sigma_x\otimes\sigma_x$ con los kets columna) + $S_{y(1)}S_{y(2)}$ ($\sigma_y$) + $S_{z(1)}S_{z(2)}$ ($\sigma_z$) → $\frac{\hbar^2}4(2|↓↑\rangle-|↑↓\rangle)$; simétrico para $|↓↑\rangle$; combinando: $\vec S_1\cdot\vec S_2|10\rangle=\frac{\hbar^2}4|10\rangle$.
11. **Singlete (pág. 12):** $\vec S_1\cdot\vec S_2|00\rangle=-\frac{3\hbar^2}4|00\rangle$ — del desarrollo con las cancelaciones rojas.
12. **Verificación con la fórmula total (pág. 13–14):** $S^2|10\rangle=\frac{3\hbar^2}4+\frac{3\hbar^2}4+2\cdot\frac{\hbar^2}4=2\hbar^2=\hbar^2s(s+1)$ ⇒ **$S=1$** (triplete); $S^2|00\rangle=\frac{3\hbar^2}4+\frac{3\hak^2}4-2\cdot\frac{3\hbar^2}4=0$ ⇒ $\boxed{s=0}$ singlete. *(Erratas de transcripción: "|110⟩" = $|1\,0\rangle$ y "|100⟩" = $|0\,0\rangle$; "$\frac{3\hak^2}4$" = $\frac{3\hbar^2}4$.)*

## D. Comparación con Griffiths
- Cap./sección: §4.4.2 (1.ª ed.): el ejemplo SG (el libro calcula la fuerza y discute por qué el experimento con electrones libres NO funciona — el profesor usa el desarrollo del MOMENTO, que Griffiths deja como Problema 4.33 de 1.ª ed. del contexto Larmor) + la parte final de §4.4.2 "two spin-½ particles" (triplete/singlete, Ec. 4.178 en 1.ª ed. = singlete).
- **Coincidencias:** la construcción de triplete/singlete y $\vec S_1\cdot\vec S_2$ en términos de Pauli es la de Griffiths (el libro lo hace en el contexto de helio/§5.2.1 yFurther Problems; el profesor lo hace aquí como tema propio).
- **Diferencias:**
  1. El profesor deriva $|10\rangle$ con $S_-$ **componente a componente** (Griffiths 2.ª ed. usa $S_\pm$ combinados igual pero más comprimido).
  2. **"Bell State / Maximally Entangled"** — vocabulario de teoría de la información cuántica: NO está en Griffiths. El eje QC del curso reaparece.
  3. El cálculo de $\langle p_z\rangle$ del SG: el profesor lo hace en pizarrón (en 1.ª ed. es problema; el libro describe cualitativamente la separación).
  4. La descomposición $\vec S^2=S_1^2+S_2^2+2\vec S_1\cdot\vec S_2$: en Griffiths aparece en §5.2.1 (helio); aquí se usa para CLASIFICAR los estados combinados — reordenación didáctica propia.
- Confianza: **alta** (con la nota de que "Bell state" es extra-Griffiths).

## E. Metodología del profesor (aportes de ESTA clase)
- **Pregunta manuscrita como bisagra** ("What is the $z$-component of the momentum…?", "What spin states can the two particles occupy?") — el motor de avance [patrón consolidado].
- **Tachones rojos de autocorrección** en los exponentes (pág. 3) y en las cancelaciones (págs. 5, 11, 13–14) — el pizarrón como borrador vivo [patrón consolidado].
- **Técnica operatorial por componentes:** $S_-=S_-^{(1)}+S_-^{(2)}$ actuando por su lado — el "cascada ladrillo a ladrillo" de L36 aplicado a espines.
- **Doble verificación de los autovalores** (escalera + $\vec S^2$ explícito + $\vec S_1\cdot\vec S_2$ con Pauli): el profesor exige 3 rutas al mismo resultado — consistente con su "doble verificación" de L38.
- **Recuadros amarillos** para $S=0$, $S=1$ (lo evaluable); etiquetas moradas "phase factor", "degeneracy $2^{\text{tot}}$".
- **Puente QC ↔ física:** llama "Bell State" a los estados m=0 — conecta entrelazamiento con el temario de partículas idénticas que viene.

## F. Importancia para el examen
- **P3 — FUNDAMENTO DIRECTO (crítico):** el singlete/triplete de dos espines ES la mitad del arsenal de P3: los electrones idénticos aparecen en espín singlete ↔ espacial simétrica o triplete ↔ espacial antisimétrica (L44 lo hará explícito; Griffiths §5.2.1 helio). Sin este bloque no hay principio de Pauli completo.
- **P1/P2 — complementaria** (SG es la culminación experimental del cap. 4; el impulso $\frac{\hbar\gamma\alpha\tau}2$ es un resultado modelo).
- **Cadena evaluable:** base producto 4 estados → $S_z$ total (m=1,0,0,−1) → $S_-|11\rangle$ → $|10\rangle$ → $|00\rangle$ → $S^2$ y $S=0,1$ con $\vec S_1\cdot\vec S_2=\frac{\hbar^2}4$ (triplete) $/-\frac{3\hbar^2}4$ (singlete). **Pregunta de oral modelo:** "derive the singlet state and show $S=0$" — el pizarrón de págs. 9–14 es la respuesta.
- **Señales para las tareas:** 4.48 (espín-½) usa esta maquinaria; el conteo de estados (degeneracy $2^{\text{tot}}$) conecta con 5.29 (TAREA 6 del examen: conteo de estados de 3 partículas distinguibles/bosones/fermiones — esta clase es el caso N=2 de ese problema).
- ⚠ Erratas de transcripción marcadas: "|110⟩"→$|1\,0\rangle$; "|100⟩"→$|0\,0\rangle$; "β₀₀/β₀₁" = etiquetas del profesor para los estados m=0 (Bell $|\Psi^\pm\rangle$); pág. 4 garbleada (recuperada por pág. 5); "(E_\wedge\hbar)" = $E_\pm/\hbar$. Ninguna afecta el análisis.
