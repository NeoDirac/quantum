# LECTURE 41 — Partículas idénticas (1): sistemas de dos partículas, coordenadas CM/relativa, y arranque de la simetrización

**Grupo de recepción:** 2 · **Archivo origen:** `20261119_150043_meeting_record.pdf` (12 págs., 19-nov) · **Fecha de clase:** 2026-11-19 (15:00) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-13-L41.md`

## A. Identificación
- Número original de Lecture: **41** ("Lecture 41: Identical Particles" — transcrito "Lecture 4 |"; continuidad L40→L41→L42 confirmada por contenido y fechas).
- Capítulo/tema: arranque del cap. 5 — sistemas de dos partículas (TDSE/TISE a N cuerpos, densidad de probabilidad); **cambio a coordenadas centro de masa / relativa** (con la transformación de ∇ por regla de la cadena COMPLETA); separabilidad; partículas distinguibles vs idénticas — el ansatz simétrico/antisimétrico y el caso a=b (Pauli en acción).
- Griffiths relacionado: **§5.1 "Two-Particle Systems"** (1.ª ed., p. 177) — intro + §5.1.1 "Bosons and Fermions" (arranque).

## B. Objetivo pedagógico
- Punto de partida: el Hamiltoniano de dos cuerpos $\mathcal H(\vec r_1,\vec r_2)$ — el profesor lo escribe para N partículas desde el inicio.
- Conocimiento previo: TDSE/TISE de 1 partícula; separabilidad de L27/L28 (el "Separability Ansatz" reaparece); normalización.
- Qué quiere demostrar: (i) que un sistema de 2 partículas con $V(\vec r_1-\vec r_2)$ se reduce a DOS problemas de 1 partícula (CM + relativa) — la reducción clásica hecha con la maquinaria cuántica; (ii) que para partículas idénticas la función de onda tiene una restricción de SIMETRÍA que no se puede imponer a distinguibles.
- Resultado al que llega: TISE separada $-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2-\frac{\hbar^2}{2\mu}\nabla_r^2+V(r)$ con $E=E_R+E_r$; y $\Psi_\pm=A[\Psi_a(\vec r_1)\Psi_b(\vec r_2)\pm\Psi_a(\vec r_2)\Psi_b(\vec r_1)]$ con el caso $a=b$ → **0 para fermiones**.
- Propósito de los procedimientos: la transformación de $\nabla_{\vec r_1}$ por regla de la cadena se hace ENTERA en pizarrón (Jacobiano parcial) — el profesor quiere que el procedimiento sea reproducible en un oral, no un resultado citado.

## C. Reconstrucción del desarrollo de la clase
1. **Sistema de dos partículas (pág. 1):** $i\hbar\frac{\partial\Psi}{\partial t}=\hat{\mathcal H}(\vec r_1,\vec r_2,t)\Psi$ con $\hat{\mathcal H}=-\frac{\hbar^2}{2m}\nabla_{\vec r_1}^2-\frac{\hbar^2}{2m}\nabla_{\vec r_2}^2+V(\vec r_1,\vec r_2,t)$ (llaves: "K.E. operator for the 1st/2nd particle", "P.E. for both"); generalización inmediata a N: $-\frac{\hbar^2}{2m}\sum_{n=1}^N\nabla_{\vec r_n}^2+V(\vec r_1,\ldots,\vec r_N,t)$.
2. **Probabilidad a dos cuerpos (pág. 2):** $\rho(\vec r_1,\vec r_2,t)d^3\vec r_1d^3\vec r_2=|\Psi|^2d^3\vec r_1d^3\vec r_2$ (flecha morada "probability density"); $\langle\Psi|\Psi\rangle=\iint|\Psi|^2=1$ — la normalización ahora es un doble integral sobre $\mathbb R^3\times\mathbb R^3$.
3. **TISE a dos cuerpos (pág. 3):** $\Psi(\vec r_1,\vec r_2,t)=\psi(\vec r_1,\vec r_2)e^{-iEt/\hbar}$ ("sol'n TISE" / "total energy"); TISE 2 y N partículas escritas en paralelo.
4. **Hipótesis de potencial (pág. 4):** "Typically $V(\vec r_1,\vec r_2,t)=V(\vec r_1-\vec r_2)=V(\vec r)$" — **definiciones clave**: $\vec r\equiv\vec r_1-\vec r_2$ (relativa) y $\vec R\equiv\frac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2}$ (centro de masa) con el diagrama vectorial; $\mu=\frac{m_1m_2}{m_1+m_2}$ (masa reducida); "$\hat V=V(\vec r)$ **hypothesis**" — el profesor MARCA la hipótesis como hipótesis (etiquetar supuestos: patrón de L27).
5. **Transformación inversa (pág. 5):** despeje $\vec r_1=\vec R+\frac{\mu\vec r}{m_1}$, $\vec r_2=\vec R-\frac{\mu\vec r}{m_2}$ (recuadro amarillo) — con el truco algebraico del $\frac{m_1+m_2}{m_1+m_2}$ explicitado.
6. **Regla de la cadena (pág. 6–7):** $\frac\partial{\partial x_1}=\frac\partial{\partial X}\frac{\partial X}{\partial x_1}+\frac\partial{\partial x}\frac{\partial x}{\partial x_1}$ con $\frac{\partial X}{\partial x_1}=\frac{m_1}{m_1+m_2}$, $\frac{\partial x}{\partial x_1}=1$ (flechas rojas); resultado: $\boxed{\vec\nabla_{\vec r_1}=\frac{\mu}{m_2}\vec\nabla_{\vec R}+\vec\nabla_{\vec r}}$, $\vec\nabla_{\vec r_2}=\frac{\mu}{m_1}\vec\nabla_{\vec R}-\vec\nabla_{\vec r}$ (verificación $x_1=X+\frac{\mu}{m_1}x$ = identidad). *(Erratas de transcripción: pág. 6 tiene un garble intermedio "∇r=(μ/m₂)∇R−∇r" que pág. 7 corrige; el símbolo total de la masa aparece transcrito "𝓜".)*
7. **El laplaciano cuadrático (pág. 8):** expansión de $\nabla_{\vec r_1}^2$ y $\nabla_{\vec r_2}^2$ como productos de operadores (los 4 términos cruzados TACHADOS en rojo — se cancelan) → suma con los factores de masa → $\boxed{-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2-\frac{\hbar^2}{2\mu}\nabla_r^2}$ con llaves moradas "K.E. of center of mass" / "K.E. internally". *(El professor escribe el símbolo de masa total posiblemente como 𝓜 — transcrito inconsistente.)*
8. **TISE separada (pág. 9):** (ecuación central resaltada amarillo) $-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2\Psi-\frac{\hbar^2}{2\mu}\nabla_r^2\Psi+V(r)\Psi=E\Psi$; **"Separability Ansatz"** (subrayado rojo — etiqueta de L27/L28 reaparece): $\Psi(\vec R,\vec r)=\chi(\vec R)\phi(\vec r)$.
9. **Separación (pág. 10):** dividir por $\chi\phi$ → cada bloque $=\lambda$ constante → **CM = partícula libre de masa $m_1+m_2$** ($\chi=e^{i\vec k\cdot\vec R}$ plano; caso decaimiento $e^{-\vec\kappa\cdot\vec R}$ si $E_R-\lambda>0$) y **relativa = TISE de 1 partícula con masa $\mu$ y potencial $V(\vec r)$** — "φ(r) is the sol'n of the one particle TISE with mass μ". *(Erratas de transcripción: los exponentes garbleados "e^{i k·r}" deben ser $e^{i\vec k\cdot\vec R}$, y "$e^{-\chi\cdot r}$" = $e^{-\vec\kappa\cdot\vec R}$; los signos de $E_R-\lambda$ se registran tal cual.)*
10. **Distinguibles (pág. 11):** dos partículas en estados $\Psi_a,\Psi_b$: $\Psi(\vec r_1,\vec r_2)=\Psi_a(\vec r_1)\Psi_b(\vec r_2)$ — "Here, the particles must be distinguishable, i.e. particle 1 is in state a (not particle 2)" (verificación con el Hamiltoniano actuando).
11. **Idénticas (pág. 12):** "But electrons are completely identical & indistinguishable, so either particle 1 or 2 are in state a…" → $\Psi_\pm=A[\Psi_a(\vec r_1)\Psi_b(\vec r_2)\pm\Psi_a(\vec r_2)\Psi_b(\vec r_1)]$ con las etiquetas "**bosons** symmetric under parity" (↓) / "**fermions** asymmetric [antisymmetric] under parity" (↑). **Caso $a=b$:** $\Psi_\pm=A[\Psi_a(\vec r_1)\Psi_a(\vec r_2)\pm\Psi_a(\vec r_2)\Psi_a(\vec r_1)]$ = $\begin{cases}2A\Psi_a\Psi_a & (+)\\ 0 & (−)\end{cases}$ — **el cero para fermiones es el primer Pauli en pizarrón** (A=1/2 para el caso +).

## D. Comparación con Griffiths
- Cap./sección: **§5.1 + §5.1.1** (1.ª ed.): el libro hace EXACTAMENTE el mismo recorrido (2 partículas → $r/R$ → $\mu$ → TISE separada → distinguibles → simetrización → a=b).
- **Diferencias:**
  1. **La transformación de ∇:** Griffiths la despacha en una línea ("with a standard change of variables" / apéndice corto); el profesor hace la regla de la cadena COMPONENTE a COMPONENTE en 2 páginas — diferencia de GRANO didáctico, no de contenido.
  2. El caso decaimiento $e^{-\kappa R}$ del CM: extra (Griffiths solo menciona la partícula libre).
  3. La generalización a N partículas desde la pág. 1: Griffiths introduce N más tarde (§5.2/5.3); el profesor la anticipa.
  4. Etiquetas "hypothesis", llaves de K.E. por término — la anatomía del Hamiltoniano más explicitada que en el libro.
- Confianza: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **"hypothesis" escrita junto al supuesto** ($V(\vec r)$) — marca los supuestos ANTES de usarlos [mismo patrón que L27: "paramétrico"].
- **Cascada de derivación por identidad verificada** (el despeje $\vec r_1$ se verifica con la identidad $x_1=X+\frac\mu{m_1}x=x_1$) — no deja pasos mágicos.
- **Los 4 términos cruzados tachados en rojo**: la cancelación es un EVENTO visual en el pizarrón [patrón de tachones rojos consolidado].
- **Bilingüe y con abreviaturas** ("w.l.o.g.", "i.e.", "Recall:", "sol'n").
- **Recuadros amarillos** para $\vec r_{1,2}(\vec R,\vec r)$, el TISE 2-cuerpos, y el operador cinético final — los 3 resultados que hay que llevarse.
- Reutiliza el rótulo "**Separability Ansatz**" de L27/L28 — coherencia de vocabulario a lo largo del curso.

## F. Importancia para el examen
- **P3 — DIRECTA (fundacional):** esta clase es el PRIMER tercio de la pregunta 3 del examen ("Identical Particles: Distinguishable, Bosons, Fermions" — confirmado en L47): Hamiltoniano a N cuerpos, $\Psi$ a dos cuerpos, distinguibles = producto; idénticas = ± combinatoria.
- **P2 — complementaria fuerte:** la reducción CM/relativa con $\mu$ ES el argumento formal de por qué el problema del átomo (H) del cap. 4 es "de 1 partícula efectiva" — conecta hacia atrás con L27 (BO) y hacia adelante con el helio (L44/§5.2.1).
- **Cadena evaluable:** $V(\vec r_1-\vec r_2)$ → $\vec r,\vec R,\mu$ → $\nabla_{r_1},\nabla_{r_2}$ en nuevas variables → TISE separada → $\chi(\vec R)$ libre + $\phi(\vec r)$ con $\mu$ → distinguibles vs idénticas → $\Psi_\pm$.
- **Señales para las tareas:** 5.29 (TAREA del examen: 3 partículas en 3 estados distinguibles/bosones/fermiones) usa EXACTAMENTE la estructura de la pág. 11–12 ampliada a N=3; 5.30 (Fermi energy 2D) usará el pozo + conteo de estados.
- ⚠ Erratas de transcripción marcadas: "Lecture 4 |" = 41; ∇ garbles pág. 6 (corregidos pág. 7); "𝓜" inconsistente; exponentes $\vec k\cdot\vec R$ vs "$\vec k\cdot\vec r$"; "asymmetric" = antisymmetric (sistemático). Ninguna afecta el análisis.
