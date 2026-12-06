# LECTURE 46 — Band Structure: teorema de Bloch (demostrado con el operador de desplazamiento), periodicidad de Born–von Karman, y arranque del delta-comb

**Grupo de recepción:** 2 · **Archivo origen:** `20261201_150059_meeting_record.pdf` (10 págs., 1-dic) · **Fecha de clase:** 2026-12-01 (15:00) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-17-L46.md`

## A. Identificación
- Número original de Lecture: **46** ("Lecture 46: Band Structure"). **NO se recibió Lecture 45** — hueco registrado (probable contenido: §5.2.2 tabla periódica, sin verificar).
- Capítulo/tema: sólidos periódicos (FCC/BCC); **teorema de Bloch** $\psi_{k_x}(x+L_x)=\psi(x)e^{ik_xL_x}$ **con demostración completa** (operador de desplazamiento $D$: $[D,\mathcal H]=0$ por hermiticidad, $|\lambda|=1$ por normalización, $\lambda=e^{ik_xL_x}$ con $k_x\in[-\pi/L_x,\pi/L_x]$); **efectos de borde** (periodicidad de la muestra $N_A L_x$, cuantización $k_x=2\pi n/(N_A L_x)$); **potencial peine de deltas** $V(x)=-\alpha\sum_j\delta(x-jL_x)$ y arranque de la solución TISE entre deltas.
- Griffiths relacionado: **§5.3.2 "Band Structure"** (1.ª ed., pp. 198–204; el delta-comb es el modelo del libro). La demostración con $D$ es propia del profesor (más rigor que el libro).

## B. Objetivo pedagógico
- Punto de partida: "Bulk solid materials are inherently periodic" — el cristal como potencial periódico (conecta con las imágenes periódicas de L26 y la celda unitaria del Assignment 4).
- Conocimiento previo: la técnica $\langle\Psi|[A,\mathcal H]|\Psi\rangle=0$ con hermiticidad (L42 — el profesor la REUTILIZA aquí con $D$ en lugar de $P$); TISE 1D del cap. 2.
- Qué quiere demostrar: que la periodicidad del potencial NO es una complicación sino una simetría que fija la forma general de las soluciones: $\psi=e^{ik_xL_x}\times$ celda — el teorema de Bloch como análogo del $e^{im\theta}$ de L28 (monodromía por simetría).
- Resultado al que llega: Bloch demostrado (QED con $\square$); $k_x$ cuantizado por la periodicidad de la muestra; y el setup del delta-comb ($\psi=A\cos(\xi x)+B\sin(\xi x)$ entre deltas) que L47 convertirá en bandas.
- Propósito: dar la DEMOSTRACIÓN (no el enunciado) porque el mismo patrón (operador que conmuta → autoestado común → autovalor de módulo 1) es reutilizable en el oral.

## C. Reconstrucción del desarrollo de la clase
1. **Sólidos periódicos (pág. 1):** celda unitaria cúbica ($L_x,L_y,L_z$) "periodic unit cell"; FCC/BCC (face/body-centered cubic — transcrito "bulk-centered": errata); en 1D: $V(x+L_x)=V(x)$ con el gráfico de pozos etiquetados "**atoms**".
2. **# Bloch's Theorem (pág. 2):** soluciones de la TISE con $V$ periódica cumplen $\psi_{k_x}(x+L_x)=\psi(x)e^{iK_xL_x}$ — con la llave morada: $\psi(x)$ "defined only inside $x\in[0,L_x]$" y las etiquetas "$K_x$ wave number" / "$L_x$ unit cell".
3. **Cadena de carbono (pág. 3):** orbitales $2p_x$ con planos nodales: para $k_x=0$ (**punto $\Gamma$** del espacio recíproco — figura con ejes $k_y,k_x$): $\psi(x+L_x)=\psi(x)$ — "antibonding wavefunction" con periodicidad $L_x$ (los nodos entre átomos); para $k_x=\frac{\pi}{L_x}$: $\psi(x+L_x)=-\psi(x)$ — "**bonding**" con periodicidad $2L_x$. "**Idea:** we can represent wavefunctions with wavelengths greater than the unit cell employing $\psi(x)e^{ik_xL_x}$" — la fase de Bloch codifica la longitud de onda larga.
4. **# Proof of Bloch's Theorem (pág. 4–6):**
   a. Operador de desplazamiento: $D\psi(x)=\psi(x+L_x)$.
   b. $\langle\psi|[D,\mathcal H]|\psi\rangle=\langle\psi|D\mathcal H|\psi\rangle-\langle\psi|\mathcal H^\dagger D|\psi\rangle=E[\langle D\rangle-\langle D\rangle]=0$ — "$D=D^\dagger$ since displacement is an **observable**" [la MISMA técnica de L42 con P].
   c. Cálculo directo: $D(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x))$ vs $(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x))D$ con $V(x+a)=V(x)$ y $\frac{d^2}{d(x+a)^2}=\frac{d^2}{dx^2}$ (anotaciones moradas) → $[D,\mathcal H]=0$ explícito.
   d. Autoestados comunes: $\mathcal H|\Psi\rangle=E|\Psi\rangle$ ⇒ $D|\Psi\rangle=\lambda|\Psi\rangle$.
   e. $1=\langle\Psi|\Psi\rangle=\langle\Psi|D^\dagger D|\Psi\rangle=|\lambda|^2\langle\Psi|\Psi\rangle$ ⇒ $|\lambda|^2=1$ ⇒ $\lambda=e^{i\theta}$.
   f. "w.l.o.g." $\theta=k_xL_x$ con $\theta\in[-\pi,\pi]$ ⇒ $k_x\in[-\frac{\pi}{L_x},\frac{\pi}{L_x}]$ — **QED** (con el símbolo $\square$ manuscrito: el profesor cierra la demostración formalmente).
5. **Efectos de borde (pág. 7):** "What about edge effects, as the solid is finite?" — el cristal mide $\sim N_A L_x$ con $N_A\sim10^{23}$ ("# of atoms in total per unit cell"); "**wrap the wavefunction around like on a circle of length $N_A L_x$**": $\psi(x)=\psi(x+N_A L_x)$ — periodicidad de Born–von Karman escrita sin nombre propio.
6. **# Applying Bloch's Theorem (pág. 8):** $\Psi(x+N_A L_x)=\Psi(x)e^{iN_A L_xk_x}=\Psi(x)$ ⇒ $e^{iN_A L_xk_x}=1$ ⇒ $N_A L_x k_x=2\pi n$ ⇒ $\boxed{k_x=\frac{2\pi n}{N_A L_x}}$ — **cuantización de $k$** por el tamaño de la muestra (⇒ niveles casi continuos, ~10²³ puntos por banda).
7. **# Delta-Comb Potential (pág. 9):** $V(x)=-\alpha\sum_{j=0}^{N-1}\delta(x-jL_x)$ — "N δ functions with magnitude −α separated by $L_x$" (figura de flechas-delta en $0,L_x,2L_x,\ldots$; **caricatura del peine** del profesor — el "Dirac comb" dibujado literalmente).
8. **TISE entre deltas (pág. 10):** libre: $\psi''=-\xi^2\psi$ con $\xi=\frac{\sqrt{2mE}}\hbar$ ($E\ge0$ — "(scaterring states)" [sic]): $\psi(x)=A\cos(\xi x)+B\sin(\xi x)$ en $(0<x<L_x)$; Bloch $\psi(x+L_x)=e^{ik_xL_x}\psi(x)$ ⇒ $\psi(x)=e^{-ik_xL_x}[A\cos(\xi(x+L_x))+B\sin(\xi(x+L_x))]$ — **setup de las condiciones de empalme que L47 completa** (continuidad + salto de derivada en las deltas). *(Erratas de transcripción: "Solution's"; "$\psi(x+a)$" mezclado con $\psi(x+L_x)$; K mayúscula/minúscula inconsistente.)*

## D. Comparación con Griffiths
- Cap./sección: §5.3.2 (1.ª ed.): el libro PRESENTA el delta-comb y deriva la banda con la misma estructura (en el libro el resultado análogo es cos(kL) = ...); también da Bloch (en 1.ª ed. el teorema se cita con la demostración de energy-degeneracy aplanada/footnote).
- **Diferencias:**
  1. **La demostración de Bloch con el operador D es del profesor** (más formal que el libro): $[D,\mathcal H]=0$ → autoestado común → $|\lambda|=1$ → $\lambda=e^{ik_xL_x}$ — REUTILIZA la técnica de L42 (paridad) con un operador de simetría distinto. [El libro 1.ª ed. NO hace esta demostración operatorial.]
  2. **La cadena de carbono con orbitales $2p_x$ y el punto $\Gamma$** — vocabulario de estructura de bandas/k-space de física del estado sólido: extra-Griffiths.
  3. Born–von Karman ("wrap around a circle") — el libro menciona la condición de contorno periódica brevemente; el profesor la hace pregunta ("What about edge effects?") y la resuelve.
  4. Caricatura del peine — humor visual del profesor.
- Confianza: **alta** (contenido = §5.3.2 con la demostración extra identificada).

## E. Metodología del profesor (aportes de ESTA clase)
- **REUTILIZACIÓN EXPLÍCITA de la técnica de conmutadores** (L34/L36/L42): la "expectativa del conmutador con hermiticidad" ahora con $D$ — tercera aparición del mismo patrón [metodología transferible consolidada: es SU herramienta maestra].
- **"w.l.o.g.", "QED", $\square$** — el registro formal de la demostración en pizarrón [el profesor cierra demostraciones con el símbolo de fin de prueba].
- **Analogía estructural Γ/antibonding vs bonding con la química** ($2p_x$, nodos) — puente química↔física constante del curso (como L44 con ↑↓).
- **Pregunta retórica como motor:** "What about edge effects?" [patrón 9/9 → 12/12 Lectures].
- Números físicos como ancla: $N_A\sim10^{23}$ [patrón consolidado].
- Etiquetas moradas de definición ("wave number", "unit cell", "defined only inside $[0,L_x]$").

## F. Importancia para el examen
- **Complementaria para P3, P1 (relevante si el oral se extiende a §5.3):** el examen es caps. 4+5 — §5.3 es material legítimo; el delta-comb→banda es el cierre natural del cap. 5 que L47 completa. La demostración de Bloch ES un candidato fuerte de pregunta teórica del oral ("demuestre el teorema de Bloch con el operador de desplazamiento") por su estructura limpia.
- **Cadena evaluable:** $V(x+L)=V(x)$ → $[D,\mathcal H]=0$ (dos vías) → $D|\Psi\rangle=e^{ik_xL_x}|\Psi\rangle$ → periodicidad de muestra → $k_x=2\pi n/(N_A L_x)$.
- **Señales para las tareas:** 5.30 (Fermi energy 2D) usa la cuantización de k por tamaño de muestra ($k_x=\frac{2\pi n}{N L}$ es el pariente directo del conteo de estados en el pozo 2D); 5.27 usa el espectro del cuerpo negro que L47 construye encima de este bloque.
- ⚠ Erratas de transcripción marcadas: "bulk-centered" = body-centered; "Solution's" = Solutions; "scaterring" = scattering; mezcla $\psi(x+a)$/$\psi(x+L_x)$ y K/k — ninguna afecta el análisis.
