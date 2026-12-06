# LECTURE 42 — Partículas idénticas (2): el operador de paridad/intercambio, λ=±1, normalización con δ_ab, y el principio de exclusión de Pauli

**Grupo de recepción:** 2 · **Archivo origen:** `20261123_185555_meeting_record.pdf` (11 págs., 23-nov) · **Fecha de clase:** 2026-11-23 (18:55) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-14-L42.md`

## A. Identificación
- Número original de Lecture: **42** ("Lecture 42: Identical Particles").
- Capítulo/tema: el operador de intercambio $\mathcal P$ y su conmutador con $\mathcal H$ (dos derivaciones); autovalores $\lambda=\pm1$; el factor de fase general $e^{i\theta}$ → $\theta=n\pi$; **normalización de $\Psi_\pm$ con $\delta_{ab}$**; **principio de exclusión de Pauli** (enunciado final subrayado).
- Griffiths relacionado: **§5.1.1 "Bosons and Fermions"** (1.ª ed., pp. 180–183).

## B. Objetivo pedagógico
- Punto de partida: la construcción $\Psi_\pm$ con fase general $A[\Psi_a(\vec r_1)\Psi_b(\vec r_2)+e^{i\theta}\Psi_a(\vec r_2)\Psi_b(\vec r_1)]$ de L41 — "¿por qué ±1 y no cualquier fase?"
- Conocimiento previo: hermiticidad y valores esperados (L34/L36 — la técnica $\langle\Psi|[P,H]|\Psi\rangle$ es la MISMA de los conmutadores de L36); normalización con bra-ket.
- Qué quiere demostrar: que $e^{i\theta}=\pm1$ **no es un postulado extra** sino consecuencia de que el intercambio es un operador que conmuta con $\mathcal H$ (observable) y cuya 2.ª potencia es la identidad.
- Resultado al que llega: $\Psi_+=\frac{\Psi_a(\vec r_1)\Psi_b(\vec r_2)+\Psi_a(\vec r_2)\Psi_b(\vec r_1)}{\sqrt{2(1+\delta_{ab})}}$ (bosones) y $\Psi_-=\frac{[\Psi_a(\vec r_1)\Psi_b(\vec r_2)-\Psi_a(\vec r_2)\Psi_b(\vec r_1)](1-\delta_{ab})}{\sqrt2}$ (fermiones) + **"only two electrons, ↑ and ↓, can have the same energy state"** (Pauli, subrayado).
- Propósito: instalar la DERIVACIÓN del ± (para el oral) y las fórmulas normalizadas listas para usar en el conteo de estados (tarea 5.29).

## C. Reconstrucción del desarrollo de la clase
1. **Reanudación (pág. 1):** distinguibles $\Psi_a(\vec r_1)\Psi_b(\vec r_2)$ con $\mathcal H|\Psi_a\rangle=\varepsilon_a|\Psi_a\rangle$; electrónes idénticas → $\Psi(\vec r_1,\vec r_2)=A[\Psi_a(\vec r_1)\Psi_b(\vec r_2)\pm\Psi_a(\vec r_2)\Psi_b(\vec r_1)]$ (llaves: "electron 1 in a / electron 2 in b" etc.) — "assuming both electrons are in the same spin state" (el espín se incorpora en L44). **Más general:** con fase $e^{i\theta}$ ("generalized phase factor"). $\mathcal P\Psi(\vec r_1,\vec r_2)=\lambda\Psi(\vec r_2,\vec r_1)$ ("eigenvalue").
2. **# Parity Operator $\mathcal P$ (pág. 2):** cálculo directo de $[\mathcal P,\mathcal H]\Psi$ usando $\mathcal H\Psi=E\Psi$ y $\mathcal H\Psi(\vec r_2,\vec r_1)=E\Psi(\vec r_2,\vec r_1)$ → $=E(\Psi(\vec r_2,\vec r_1)-\Psi(\vec r_2,\vec r_1))=0$.
3. **Segunda derivación con bras/kets (pág. 3):** $\langle\Psi|[P,\mathcal H]|\Psi\rangle=\langle\Psi|P\mathcal H|\Psi\rangle-\langle\Psi|\mathcal H^\dagger P|\Psi\rangle$ — "since parity P and the hamiltonian H are **observables**, $P=P^\dagger$ & $\mathcal H=\mathcal H^\dagger$" → $E(\langle P\rangle-\langle P\rangle)=0$ ⇒ **$[P,\mathcal H]=0$**. *(El profesor ofrece DOS rutas — patrón de doble verificación.)*
4. **Autoestados comunes (pág. 4):** "Since $\mathcal P$ & $\mathcal H$ commute, they share eigenfunctions" — $\mathcal P|\Psi\rangle=\lambda|\Psi(\vec r_2,\vec r_1)\rangle$.
5. **$P^2=\mathbb 1$ (pág. 5):** $P^2|\Psi(\vec r_1,\vec r_2)\rangle=P|\Psi(\vec r_2,\vec r_1)\rangle=\lambda^2|\Psi(\vec r_1,\vec r_2)\rangle$ ⇒ $\boxed{\lambda^2=1}$, $\lambda=\pm1$.
6. **Clasificación (pág. 6):** "Eigenvalues of the parity operator P are λ=±1 and [P,H]=0" → $P\Psi(\vec r_1,\vec r_2)=\pm\Psi(\vec r_2,\vec r_1)$ — "**Bosons are symmetric w.r.t. parity, λ=+1; Fermions antisymmetric w.r.t. parity, λ=−1**".
7. **La fase general (pág. 7–8):** aplicando P a $\Psi$ con $e^{i\theta}$: $P\Psi=e^{i\theta}A[\Psi_a(\vec r_1)\Psi_b(\vec r_2)+e^{-i\theta}\Psi_a(\vec r_2)\Psi_b(\vec r_1)]$; exigiendo eigenestado: $\pm=e^{i\theta}$ ⇒ $e^{-i\theta}=e^{i\theta}$ ⇒ $\boxed{\theta=n\pi}$ (círculo unitario dibujado: $\theta=2n\pi$ bosones, $\theta=(2n-1)\pi$ fermiones) ⇒ $\lambda=\pm1=e^{i\theta}$ ("Recall").
8. **Normalización de bosones (pág. 9):** $1=\langle\Psi_+|\Psi_+\rangle$ expandido a 4 términos con $\delta$-s (tachaduras rojas de cancelaciones): $|A|^2[\delta_{aa}\delta_{bb}+\delta_{bb}\delta_{aa}+2\delta_{ab}^2]$ → para $a\ne b$: $1=|A|^2(2+2\delta_{ab})$... *(Errata de transcripción: "If $a\ne b$ are different" y luego "If $a\ne b$ are equal" — el segundo debe ser "If $a=b$".)* → $\boxed{A=\frac1{\sqrt2}}$ (a≠b) y $\boxed{A=\frac12}$ (a=b, pues $\Psi_+=2A\Psi_a\Psi_a$). **Fórmula unificada (recuadro amarillo):** $\Psi_+(\vec r_1,\vec r_2)=\frac{\Psi_a(\vec r_1)\Psi_b(\vec r_2)+\Psi_a(\vec r_2)\Psi_b(\vec r_1)}{\sqrt2\,(1+\delta_{ab})}$ "two-particle wavefunction for bosons". *(La forma de la pág. 11 con $\sqrt{2(1+\delta_{ab})}$ en el denominador es la correcta dimensionalmente — la de pág. 9 con "$\sqrt2(1+\delta)$" es garble de transcripción/escritura.)*
9. **Fermiones (pág. 10):** misma expansión → $|A|^2[1+1]=2|A|^2$ (a≠b) → $A=\frac1{\sqrt2}$; para $a=b$: $\Psi_-=0$ (círculo rojo en el cero) — "$a=b$ is the **empty state**"; factor $(1-\delta_{ab})$: $\Psi_-=\frac{[\psi_a(\vec r_1)\psi_b(\vec r_2)-\psi_a(\vec r_2)\psi_b(\vec r_1)](1-\delta_{ab})}{\sqrt2}$.
10. **Síntesis final (pág. 11) — PAULI (subrayado):** bosones: "we can have as many bosons as we want in the same state"; fermiones: "we can have only one fermion in a given state" — **<u>Pauli Exclusion Principle</u>: "only two electrons, ↑ and ↓, can have the same energy state"** (dos por nivel solo por el espín).

## D. Comparación con Griffiths
- Cap./sección: §5.1.1 (1.ª ed.): el libro construye $\psi_\pm$, discute el "symmetrization requirement" y la normalización (A=1/√2, 1/2) y enuncia Pauli igual ("no two electrons can be in the same state… ↑↓").
- **Coincidencias:** casi total — la fórmula unificada con $\delta_{ab}$ es la del libro (Griffiths la escribe como $\sqrt{2(1+\delta_{ab})}$ abajo — corregido arriba).
- **Diferencias:**
  1. **El operador de intercambio como OBJETO formal:** Griffiths menciona brevemente el "exchange operator" (footnote/en passant); el profesor hace DOS derivaciones completas de $[P,\mathcal H]=0$ y la cadena $P^2=\mathbb1\Rightarrow\lambda=\pm1$ — rigor operatorial superior, mismo resultado.
  2. **La fase general $e^{i\theta}$:** Griffiths va directo a ±; el profesor pasa por la fase arbitraria y la reduce con el círculo unitario — ruta que aclara por qué no hay "anyones" en 3D estándar (implícito).
  3. Etiquetas "empty state" para el cero de fermiones a=b: vocabulario propio.
- Confianza: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **La técnica de la expectativa del conmutador $\langle\Psi|[A,H]|\Psi\rangle=0$ con hermiticidad** — es EXACTAMENTE la de L36 para $[L_z,H]$: el profesor REUTILIZA la maquinaria de conmutadores en el nuevo contexto del cap. 5. [Transferencia de método — patrón pedagógico fuerte.]
- **Doble derivación del mismo resultado** (pág. 2 directa; pág. 3 con bras) — verificación redundante.
- **El círculo unitario dibujado** para $e^{i\theta}=\pm1$ — visualización de la reducción de la fase.
- **δ-s anotadas sobre cada término** con tachaduras — la normalización hecha "auditable".
- Recuadros amarillos: $A=1/\sqrt2$, $A=1/2$, la fórmula unificada; subrayado final (el único <u>subrayado</u> de la clase) para **Pauli** — jerarquía visual clara de qué hay que memorizar.
- "Recall" reaparece (λ=±1=e^{iθ}).

## F. Importancia para el examen
- **P3 — DIRECTA (el corazón teórico de la pregunta 3):** "Identical Particles (Distinguishable, Bosons, Fermions)" — esta clase da la PARTE TEÓRICA completa: por qué ±1, cuáles son las fórmulas normalizadas, y qué prohíbe Pauli. La pregunta 3 del examen (L47) se apoya en EXACTAMENTE este desarrollo.
- **Cadena evaluable:** $e^{i\theta}$ → $[P,H]=0$ → $P^2=\mathbb1$ → $\lambda=\pm1$ → $\theta=n\pi$ → $\Psi_\pm$ normalizadas → Pauli (2 por nivel con ↑↓).
- **Señales para las tareas:** **5.29 (TAREA del examen)**: el conteo de configuraciones de 3 partículas (27/10/1) usa la estructura combinatoria de estas fórmulas; la degeneración "solo 2 electrones por estado (↑,↓)" es la clave del conteo fermión. **5.30**: el Fermi energy 2D nace del llenado con 2 espines por nivel.
- ⚠ Erratas de transcripción marcadas: "If a≠b are equal" (debe ser a=b); "$\sqrt2(1+\delta_{ab})$" vs "$\sqrt{2(1+\delta_{ab})}$" (la 2.ª es la correcta); "asymmetric" = antisymmetric (sistemático); pág. 7 tiene una "$|\beta_{00}\rangle$"-etiqueta de más. Ninguna afecta el análisis.
