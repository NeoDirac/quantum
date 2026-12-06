# LECTURE 26 — Quantum in 3D: la TISE numérica en 1D (Assignment 4)

**Grupo de recepción:** 1 · **Archivo origen:** `20261012_185011_meeting_record.pdf` (8 págs.) · **Fecha de clase:** 2026-10-12 (18:50) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-01-L26.md`

## A. Identificación
- Número original de Lecture: **26** (encabezado manuscrito: "Lecture 26: Quantum in 3D").
- Fecha de la clase: 12-oct-2026, registro de la sesión de la tarde.
- Capítulo/tema del curso: apertura del bloque 3D; la sesión en la práctica se dedica a lanzar la **Assignment 4** (resolver la TISE numéricamente en 1D para un $V(x)$ arbitrario).
- Sección de Griffiths relacionada: conceptualmente cap. 2 (estados ligados $E<0$ vs scattering $E>0$, pozo finito §2.6 de la 1.ª ed.). El método numérico NO está en Griffiths.

## B. Objetivo pedagógico
- Punto de partida: pregunta manuscrita "Q: How do we represent the Hamiltonian and wavefunctions?" → representar ambos en una malla 1D.
- Conocimiento previo que utiliza: TISE 1D (cap. 2), unidades atómicas, idea de matriz Hamiltoniana diagonalizable.
- Qué quiere introducir: la discretización de $\hat H$ y $\psi$ en una malla con espaciamiento $\Delta x \approx 0.18\text{–}0.2\ \text{Å} \approx \tfrac13 a_0$; la física de las condiciones de contorno (ligado vs scattering); condiciones periódicas; y el flujo numérico completo $V(x) \to$ matriz $\mathcal H \to$ `eigh` $\to (\psi_n, E_n) \to$ gráficas.
- Resultado al que llega: la matriz Hamiltoniana explícita — laplaciano tridiagonal $-\frac{1}{2\Delta x^2}\begin{pmatrix}-2&1&\cdots\end{pmatrix}$ con $V(n\Delta x)$ en la diagonal, y las esquinas en 1 (en rojo) si se pide periodicidad.
- Propósito de los procedimientos matemáticos: diferencias finitas para $\psi''$; condensar toda la física del contorno en la estructura de la matriz.

## C. Reconstrucción del desarrollo de la clase
1. **Assignment 4 — flujo completo** (diagrama de bloques): input ($V(x)$ en malla, $\#$ de puntos de malla, $x\in[0,N\Delta x]$, $h=\Delta x$) → caja "TISE code in 1D" → salidas $E_n$ y $\psi_n(x)$ → "graphical plot". El corazón del flujo: construir $\mathcal H(x)$ (etiquetada "hamiltonian matrix") y pasarla a un "python eigenvalue & eigenfunction code".
2. **Escala de la malla:** $h=\Delta x\approx 0.18\text{–}0.2\ \text{Å}\approx 0.34\text{–}0.38\,a_0\sim\frac13 a_0$ (en el diagrama también aparece $h=\Delta x=0.01\,a_0$ como valor del ejemplo — posible lectura dudosa o valor distinto para el ejemplo; se anota, no se resuelve). Longitud de la celda $L=N\cdot\Delta x$; separación al vacío entre estados/imágenes $\sim 10\text{–}12\ \text{Å}$ ($19\text{–}23\,a_0$).
3. **Física de contornos:** bound states $\Rightarrow E<0 \Rightarrow \Psi(0)\approx\Psi(N\Delta x)\approx 0$; scattering states $\Rightarrow E>0$, deslocalizados. Receta práctica (nota en rojo): seguir aumentando $N$ hasta $\Psi(N\Delta x)\approx\Psi(0)\approx 0$. Con $V(0)=V(N\Delta x)=0$.
4. **Celda unitaria periódica:** $\mathcal H(0)=\mathcal H(N\Delta x)$; los bound states requieren una celda grande ($\sim 20\,a_0$ anotado sobre el gráfico) para evitar la interacción entre imágenes periódicas.
5. **Hamiltoniano continuo y unidades atómicas:** $\mathscr H(x)=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x)$; en a.u.: $a_0=\hbar=e=m_e=4\pi\epsilon_0=1$, $\alpha=\frac1c=\frac{1}{137}$.
6. **Ejemplo 1 — "1D H atom" (soft-core):** $\Phi_H(x)=\frac{-e^2}{4\pi\epsilon_0}\frac{1}{\sqrt{(x-\frac L2)^2+\epsilon^2}}$ con $\epsilon=a_0$; en a.u.: $H(x)=-\frac12\frac{d^2}{dx^2}-\frac{1}{\sqrt{(x-L/2)^2+r_{\min}^2}}$. La regularización $\epsilon$ elimina la singularidad del potencial real 3D $-1/r$ al reducirlo a 1D.
7. **Diferencias finitas para $\Psi''$:** presenta central/forward/backward para $\Psi'$ y las combina: $\Psi''(x)=\frac{\Psi(x+h)-2\Psi(x)+\Psi(x-h)}{h^2}$; en la malla, $\Psi''(n\Delta x)=\frac{\Psi((n+1)\Delta x)-2\Psi(n\Delta x)+\Psi((n-1)\Delta x)}{\Delta x^2}$.
8. **Matriz Hamiltoniana:** al sustituir en la TISE, $\hat H\psi(n\Delta x)=-\frac{1}{2\Delta x^2}\,[\text{matriz tridiagonal}]\,\vec\psi+V(n\Delta x)\psi(n\Delta x)=E\psi(n\Delta x)$, con la matriz tridiagonal ($-2$ en la diagonal, $1$ en sub/superdiagonales) dibujada explícitamente y un $1$ en rojo en las esquinas con la nota "if periodic" — la periodicidad exige $\psi(0)=\psi(N\Delta x)$, $\psi(-\Delta x)=\psi((N-1)\Delta x)$.
9. **Diagonalización:** `eigh`$\left(\mathscr H_{N\times N}\right)\to$ autovectores $\Psi_n$ (caja dibujada) y autovalores $E_n$ (caja dibujada). Última instrucción: verificar que $\Psi(x)$ queda normalizada.

## D. Comparación con Griffiths
- Cap./sección: conceptualmente §2.6 (pozo cuadrado finito, decaimiento exponencial fuera del pozo) y la caracterización bound/scattering del cap. 2.
- El libro NO contiene: diferencias finitas, malla, matriz tridiagonal, `eigh`, imágenes periódicas, potencial soft-core 1D. Todo eso es aporte propio del profesor (perfil computacional).
- Coincidencia conceptual: bound $\Rightarrow E<V(\infty)$ con decaimiento; scattering $\Rightarrow$ oscilatorio.
- Confianza de la correspondencia: **alta** (la física de contornos es cap. 2; el paquete numérico es claramente extra-Griffiths).

## E. Metodología del profesor (aportes de ESTA clase)
- **Computación integrada al curso:** la QM analítica convive con una tarea de código (Assignment 4) — el profesor razona como físico computacional de materiales: imágenes periódicas, celdas, "vacuum separation".
- **Diagramas de flujo** dibujados a mano para estructurar la tarea antes de cualquier código.
- **Código de colores semántico:** rojo = advertencias y casos especiales ("if periodic", "Keep increasing N…"); morado = etiquetas y unidades ("grid spacing", "Bohr").
- **Formato diálogo "Q:/A:"** para motivar el método antes de developedlo.
- **Anclas numéricas concretas:** 0.18–0.2 Å, 10–12 Å de vacío, 20 a₀ de celda — la teoría siempre aterriza en cifras.
- **Bilingüismo:** títulos y términos técnicos en inglés; clase impartida en español.

## F. Importancia para el examen
- P1 (3D) / P2 (hidrógeno) / P3 (idénticas): **complementaria** — no es ninguno de los tres temas confirmados, pero fija vocabulario y criterios que P2 usa intensamente.
- Procedimientos que podrían necesitar: unidades atómicas ($a_0=\hbar=m_e=e=4\pi\epsilon_0=1$); criterio bound $E<0$ / scattering $E>0$; idea de "caja grande" para estados ligados (decaen exponencialmente).
- Señales para las tareas: Assignment 4 es un entregable de código, independiente de las tareas analíticas 4.39–4.53 y 5.27/5.29/5.30.
