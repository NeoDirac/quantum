# LECTURE 27 — QM en 3D: del sistema completo de Coulomb al "Bohr Hamiltonian" del H

**Grupo de recepción:** 1 · **Archivo origen:** `20261013_150017_meeting_record.pdf` (8 págs.) · **Fecha de clase:** 2026-10-13 (15:00) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-02-L27.md`

## A. Identificación
- Número original de Lecture: **27** ("Lecture 27: Quantum Mechanics in 3D").
- Capítulo/tema: TDSE/TISE en 3D; Hamiltoniano de Coulomb completo (electrones+iones); aproximación Born–Oppenheimer; Hamiltoniano "de Bohr" del átomo de H; primer paso de la separabilidad radial/angular.
- Griffiths relacionado: §4.1 (ecuación de Schrödinger 3D, separabilidad). **El sistema many-body de Coulomb y la aproximación BO NO están en Griffiths** (el libro solo trata 1 electrón + 1 protón fijo).

## B. Objetivo pedagógico
- Punto de partida: la TISE/TDSE 1D ya conocida → escribirla en 3D con el laplaciano.
- Conocimiento previo: operadores, ecuación de Schrödinger (cap. 1–2 de Griffiths), potencial de Coulomb.
- Qué quiere introducir: el Hamiltoniano **real** de la materia ($N_e$ electrones + $N_I$ iones, todo Coulomb) para justificar después cada simplificación.
- Resultado al que llega: la jerarquía de simplificaciones — $\hat{\mathcal H}\to \hat{\mathcal H}_e+\hat{\mathcal H}_I$ (BO) → átomo de H ($N_e=N_I=1$) → "Bohr Hamiltonian" $\hat H=-\frac{\hbar^2}{2m_e}\nabla^2-\frac{e^2}{4\pi\epsilon_0 r}$ → arranque de la separación $\Psi=R(r)Y(\theta,\varphi)$.
- Propósito de los procedimientos: la separación de variables es el método central que consumirá las Lectures 28–29.

## C. Reconstrucción del desarrollo de la clase
1. **TDSE en 3D:** $i\hbar\frac{\partial\Psi(\vec r,t)}{\partial t}=\hat{\mathcal H}\Psi(\vec r,t)$, con $\hat{\mathcal H}=\hat T+V(\vec r,t)=-\frac{\hbar^2}{2m}\nabla_{\vec r}^2+V(\vec r,t)$.
2. **Laplaciano esférico** (con llave "spherical coordinates"):
   $$\nabla_{\vec r}^2\equiv\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}+\frac{1}{r^2\sin^2\varphi}\frac{\partial^2}{\partial\theta^2}+\frac{1}{r^2}\frac{\partial^2}{\partial\varphi^2}+\frac{\cot\varphi}{r^2}\frac{\partial}{\partial\varphi}$$
   **⚠ Convención del profesor: $\varphi$ = ángulo POLAR, $\theta$ = azimutal — la OPUESTA a Griffiths** (donde $\theta$=polar, $\varphi$=azimutal). Esta convención se repite en L28–L29 (ahí $e^{im\theta}$ es la parte azimutal y $P_\ell^m(\cos\varphi)$ la polar).
3. **Sistema de Coulomb completo:** $N_e$ electrones en $\vec r_i$, $N_I$ iones en $\vec R_I$:
   $$\hat{\mathcal H}=\sum_i\frac{-\hbar^2}{2m_e}\nabla_{\vec r_i}^2+\sum_I\frac{-\hbar^2}{2M_I}\nabla_{\vec R_I}^2+\hat V_{ee}+\hat V_{en}+V_{nn}$$
   Con el diagrama vectorial de las interacciones: repulsión e–e, atracción e–ion ($-Z_Ie^2/\ldots$), repulsión ion–ion.
4. **Reagrupación electrónica/iónica:** $\hat{\mathcal H}=\hat{\mathcal H}_e(\vec r_1,\ldots;\vec R_1,\ldots)+\hat{\mathcal H}_I(\vec R_1,\ldots)$. **Nota en rojo del profesor:** la dependencia de $\hat{\mathcal H}_e$ en las posiciones $\vec R_I$ es **paramétrica** — "not as an independent variable" (concepto clave de química cuántica/materiales).
5. **Escalas de masa:** para H$^+$, $M_{H^+}=1836\,m_e$ — el ion más ligero es 3 órdenes de magnitud más masivo que el electrón.
6. **Aproximación Born–Oppenheimer** (el profesor la escribe **"Bohr–Oppenheimer"**): "the electrons will drop to the ground state before the ion has moved" → dos escalas de tiempo: electrónica (cuántica) e iónica (clásica).
7. **Hamiltoniano electrónico** explícito: $\hat T_e+\hat V_{ee}+\hat V_{en}$ escrito término a término.
8. **"Bohr Hamiltonian" del átomo de H** (el nombre es del profesor): $N_e=1$, $N_I=1$, $Z_I=1$, $\hat V_{ee}=0$, w.l.o.g. $\vec R=\vec 0$:
   $$\hat H_e(\vec r)=-\frac{\hbar^2}{2m_e}\nabla_{\vec r}^2-\frac{e^2}{4\pi\epsilon_0 r}$$
   Con el diagrama: protón ($m_p,+e$) en el origen, electrón ($-e,m_e$) en $\vec r$.
9. **TISE en esféricas + a.u.:** $\hat{\mathcal H}_B=-\frac12\nabla^2_{r\theta\varphi}-\frac1r$; TISE $\hat{\mathcal H}_B\Psi=E\Psi$.
10. **Separabilidad (arranque):** "The potential $V(r)$ has angular independence" → ansatz $\Psi(r,\theta,\varphi)=R(r)Y(\theta,\varphi)$; se sustituye y se divide por $RY$:
    $$-\frac12\frac{\nabla^2Y(\theta,\varphi)}{Y(\theta,\varphi)}=\frac{R''(r)}{2R(r)}+\frac{R'(r)}{rR(r)}-\frac1r+E=\lambda$$
    → (PDE $\theta\varphi$): $\nabla^2Y=-2\lambda Y$. *(En L28 el factor 2 se absorbe con $\lambda_r$; pequeña inconsistencia de signo/factor entre sesiones — se anota.)*

## D. Comparación con Griffiths
- Cap./sección: §4.1.1 (3D Schrödinger, Griffiths 1.ª ed.); el átomo de H empieza en §4.2.
- El libro parte directamente de 1 electrón + protón fijo (masa nuclear infinita implícita); el profesor **deriva** ese derecho desde el sistema many-body completo + BO — contenidos NO presentes así en Griffiths.
- **Diferencia de notación crítica:** Griffiths usa $\theta$=polar, $\varphi$=azimutal; el profesor al revés. Al estudiar con el libro, hay que permutar los nombres de los ángulos (las fórmulas son idénticas).
- Griffiths no usa el término "Bohr Hamiltonian" ni "Bohr–Oppenheimer" (sic, por Born–Oppenheimer).
- Confianza de la correspondencia: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **Del sistema real a la simplificación:** nunca postula el átomo de H; lo gana desde el Hamiltoniano completo de la materia con una cadena de aproximaciones justificadas (paramétrico → masas → BO). Perfil: físico de materiales/óptica computacional.
- **Color semántico:** morado para definiciones/etiquetas; rojo para las advertencias conceptuales ("parametric i.e., not as an independent variable").
- **Abreviaturas de matemático:** w.l.o.g., s.t., "Note, …".
- **Diagramas con colores de interacción** (amarillo=repulsión e–e, morado=atracción e–n, verde=repulsión n–n).
- **Cuidado dimensional/estructural:** cada término del Hamiltoniano lleva su etiqueta ($\hat T$, $V_{ee}$, $V_{en}$, $V_{nn}$) con llaves — exige leer la estructura, no memorizar la fórmula.

## F. Importancia para el examen
- **P2 (hidrógeno) — DIRECTA:** esta clase es la puerta del problema del H: la justificación del Hamiltoniano que Griffiths postula. En un oral, "¿por qué puede tratarse el protón como fijo?" se responde exactamente con lo de aquí: dependencia paramétrica + $M_{H^+}=1836\,m_e$ + BO (dos escalas de tiempo).
- **P1 (3D) — DIRECTA:** la TISE 3D, el laplaciano esférico y el ansatz separable arrancan aquí.
- Procedimientos que podrían necesitar: escribir $\hat H$ del H en a.u. ($-\frac12\nabla^2-\frac1r$); iniciar la separación $R\cdot Y$ y llegar a las dos ecuaciones acopladas por la constante de separación.
- Señales para las tareas: 4.39–4.53 (bloque 3D) usan exactamente esta maquinaria; 5.27/5.29/5.30 parten del concepto de estados y espectro que aquí se contextualiza.
- ⚠ Para estudiar con Griffiths: permutar $\theta\leftrightarrow\varphi$ mentalmente en todas las fórmulas del profesor.
