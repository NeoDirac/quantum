# LECTURE 39 — Electron in a Magnetic Field: interacción H_B, precesión de Larmor y arranque de Stern-Gerlach

**Grupo de recepción:** 2 · **Archivo origen:** `20261116_185832_meeting_record.pdf` (18 págs., 16-nov tarde) — el archivo `20261116_185832_meeting_record_261116_185941.pdf` es un re-export **byte a byte idéntico** (MD5 verificado en las 18 páginas; no genera transcripción propia) · **Fecha de clase:** 2026-11-16 (18:58) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-11-L39.md`

## A. Identificación
- Número original de Lecture: **39** ("Lecture 39: Electron in a Magnetic Field").
- Capítulo/tema: interacción del espín del electrón con campo magnético externo; Hamiltoniano $\mathcal H_B=-\vec\mu\cdot\vec B$; **precesión de Larmor** (TDSE resuelta); valores esperados $\langle S_i\rangle$; arranque del experimento de Stern-Gerlach (SG continúa en L40).
- Griffiths relacionado: **§4.4.2 "Electron in a Magnetic Field"** (1.ª ed., p. 154+; el ejemplo "Larmor precession" del libro es EXACTAMENTE esta clase).

## B. Objetivo pedagógico
- Punto de partida: el espín-½ y las matrices de Pauli ya construidos algebráicamente (L37/L38) — ahora se les da dinámica física: "¿qué pasa con un electrón en un campo $\vec B$?"
- Conocimiento previo que utiliza: $\vec\mu=\gamma\vec S$ (nuevo, aquí se define); $S_z=\frac\hbar2\sigma_z$; TDSE y resolución por proyección con bra $\langle\chi_\pm|$ (misma técnica que L39→L26).
- Qué quiere demostrar: (i) que la interacción más simple con espín ($-\vec\mu\cdot\vec B$) produce **precesión** — el estado NO se congela, solo gira en la esfera de Bloch; (ii) que el cálculo completo (TDSE → fases → $\langle S_i\rangle$) es mecanografía del formalismo ya dominado.
- Resultado al que llega: $\langle\vec S\rangle$ precesa alrededor de $\hat k$ con **frecuencia de Larmor $\omega=\gamma B_0$**; $S_z$ conservado ("time independent!"); y el argumento de fuerza $\vec F=\vec\nabla(\vec\mu\cdot\vec B)$ que abre SG.
- Propósito de los procedimientos matemáticos: la resolución componente a componente del TDSE ($\alpha(t)=Ce^{i\gamma B_0t/2}$, $\beta(t)=De^{-i\gamma B_0t/2}$) es el TEMPLATE que reaparece en SG (L40) con el gradiente $\alpha z$ — el profesor lo explicita aquí primero en versión uniforme.

## C. Reconstrucción del desarrollo de la clase
1. **Planteamiento físico (pág. 1):** electrón $-e$ con espín $\vec S$ y momento dipolar magnético $\vec\mu$ en $\vec B=B_0\hat k$ externo. Hamiltoniano de interacción (recuadro amarillo): $\mathcal H_{\vec B}=-\vec\mu\cdot\vec B$ con anotación "*more stable when aligned*" (flecha morada al signo −). [Dibujo: $\vec\mu$, $\vec S$ y $\vec B_0$ — nótese que el dibujo muestra $\vec\mu\parallel\vec S$; físicamente para el electrón $\vec\mu$ es ANTIPARALELO a $\vec S$ (carga negativa); simplificación del profesor — ver §D.]
2. **Momento magnético (pág. 2):** $\vec\mu=\gamma\vec S$; $\gamma$ = *gyromagnetic ratio*, "a property of the particle", "$\gamma=1/2$ for an electron" (a.u. — ver §D: valor correspondiente a $g=1$ en a.u.; para espín debería ser $|g|=2$; no afecta el desarrollo posterior, $\omega=\gamma B_0$ escala).
3. **Hamiltoniano en el eje z (pág. 3):** $\mathcal H_B=-\gamma B_0S_z$ ⇒ $\mathcal H_B|nsm_s\rangle=-\gamma B_0\hbar m_s|nsm_s\rangle$; para el electrón: $\mathcal H_B|\tfrac12,\pm\tfrac12\rangle=\mp\gamma B_0\tfrac\hbar2|\tfrac12,\pm\tfrac12\rangle$ — autoestados de $S_z$ siguen siendo autoestados de $\mathcal H_B$ (el campo NO mezcla los estados de espín en base $S_z$).
4. **Acción sobre estado arbitrario (pág. 4):** $|\chi\rangle=\alpha|\chi_+\rangle+\beta|\chi_-\rangle$; $\mathcal H_B|\chi\rangle=-\gamma\frac{B_0\hbar}2(\alpha|\chi_+\rangle-\beta|\chi_-\rangle)$ — con la nota morada "$S_z=\frac\hbar2\sigma_z$" (recordatorio de matrices de L37/L38).
5. **# Larmor Precession (pág. 5–6):** TDSE con $\mathcal H_B$ independiente del tiempo: proyección con $\langle\chi_+|$ y $\langle\chi_-|$ (ortogonalidad explícita) → $\alpha'(t)=\frac{i\gamma B_0}2\alpha(t)$ ⇒ $\alpha(t)=Ce^{\frac{i\gamma B_0t}2}$, $\beta(t)=De^{-\frac{i\gamma B_0t}2}$. Normalización $|C|^2+|D|^2=1$; "w.l.o.g." $C=D=\frac1{\sqrt2}$. Estado general: $|\chi\rangle=\cos\frac\varphi2e^{\frac{i\gamma B_0t}2}|\uparrow\rangle+\sin\frac\varphi2e^{-\frac{i\gamma B_0t}2}|\downarrow\rangle$ — en la esfera de Bloch (pág. 7: figura con $|\pm i\rangle$ en el ecuador verde, punto rojo del estado, paralelo punteado en morado): **el estado PRECEDE alrededor del eje z**.
6. **Valores esperados (pág. 8–10) — el bloque calculístico central:**
   - $\langle S_x\rangle=\langle\chi|\frac\hbar2\sigma_x|\chi\rangle$ (con la etiqueta morada "bit flip" en $\sigma_x$ — vocabulario QC de L38 reaplicado): desarrollo completo con las fases de ambos términos → identidades $\cos\frac\varphi2\sin\frac\varphi2=\frac12\sin\varphi$ y $\frac{e^{i\gamma B_0t}+e^{-i\gamma B_0t}}2=\cos(\gamma B_0t)$ ⇒ $\boxed{\langle S_x\rangle=\frac\hbar2\sin\varphi\cos(\gamma B_0t)}$.
   - $\langle S_y\rangle$: misma maquinaria con $\sigma_y$; término $-ie^{-i\gamma B_0t}+ie^{i\gamma B_0t}$ ⇒ $\boxed{\langle S_y\rangle=-\frac\hbar2\sin\varphi\sin(\gamma B_0t)}$.
   - $\langle S_z\rangle$: $\cos^2\frac\varphi2-\sin^2\frac\varphi2=\cos\varphi$ ⇒ $\boxed{\langle S_z\rangle=\frac\hbar2\cos\varphi}$ — con la flecha azul "*time independent!*" (el eje del cono no cambia).
7. **Síntesis vectorial (pág. 11):** $\langle\vec S\rangle=\frac\hbar2(\sin\varphi\cos(\omega t),-\sin\varphi\sin(\omega t),\cos\varphi)$ — cono de precesión dibujado, **"Lamor [sic] Frequency" $\omega=\gamma B_0$** (recuadro). *(Errata de transcripción: "Lamor" = Larmor; en pág. 7 la constante de acoplamiento se transcribió "$\chi$" por κ/γ — es γ.)*
8. **# Stern-Gerlach Experiment (pág. 12–14) — arranque:** $\vec F=-\vec\nabla V$ general (recuadro amarillo) + $\mathcal H_B=-\vec\mu\cdot\vec B$ ⇒ $\vec F_B=\vec\nabla(\vec\mu\cdot\vec B)=\vec\nabla(\gamma\vec S\cdot\vec B)$. Haz de partículas entre imanes (figura de bloques); campo $\vec B(x,y,z)=(-\alpha x,0,\alpha z+B_0)$ con **"inhomogeneity"** y verificación $\vec\nabla\cdot\vec B=-\alpha+\alpha=0$ etiquetada **"(MII)"** (2.ª ecuación de Maxwell).
9. **Fuerza sobre espín-½ (pág. 15):** $\vec F=\gamma(-S_x\alpha,0,S_z\alpha)$ (nota morada: términos "position independent"); $\vec F\cdot\hat k=\gamma S_z\alpha=\frac{\pm\gamma\alpha\hbar}2$ — **"particles are split into two beams for electrons"** y la nota lateral **"In general $2s+1$ beams"** (generalización inmediata).
10. **El átomo de plata (pág. 16–17):** Ag $4d^{10}5s^1$ — banda d COMPLETAMENTE llena (espines apareados) + **1 electrón en 5s** ⇒ espín total ½ — por eso SG histórico usa plata. Figura completa del experimento: horno Ag → imán → dos manchas ($\uparrow S_z$ / $\downarrow S_z$). (Dibujo humorístico del profesor señalando la banda d.)
11. **Hamiltoniano temporal (pág. 18):** $\mathcal H(t)$ por tramos: $0$ ($t\le0$) → $-\gamma(B_0+\alpha z)S_z$ ($0\le t\le\tau$) → $0$ ($t\ge\tau$), con $X=\alpha X_++\beta X_-$ ("initial prepared state") — y $\chi(t)=\alpha X_+e^{-iE_+t/\hbar}+\beta X_-e^{-iE_-t/\hbar}$ con $E_\pm=\mp\gamma\frac\hbar2(B_0+\alpha z)$. **Puente directo a L40** (allí se completa el cálculo del momento transferido).

## D. Comparación con Griffiths
- Cap./sección: §4.4.2 (1.ª ed.), ejemplo "Larmor precession". El libro hace el MISMO cálculo (autoenergías, fases, $\langle S_x\rangle,\langle S_y\rangle$ con el mismo resultado $\frac\hbar2\sin\varphi\cos(\omega t)$ etc. y $\omega=\gamma B_0$).
- **Diferencias:**
  1. **$\gamma$:** Griffiths usa $\gamma=-e/m$ para el electrón (con $g=2$); el profesor escribió "$\gamma=1/2$" (a.u., valor que corresponde a $g=1$ — el giro orbital, no el del espín). El desarrollo formal es idéntico; solo escala $\omega$. *(Sin verificar en video; registrado tal cual.)*
  2. El profesor dibuja $\vec\mu\parallel\vec S$; Griffiths es cuidadoso con la antiparalelidad del electrón ($\gamma<0$). Simplificación de pizarrón.
  3. El bloque SG (págs. 12–18) aquí es INTRODUCCIÓN física (fuerza, inhomogeneidad, MII, plata 5s¹) — en Griffiths el ejemplo SG de §4.4.2 aparece con el aparato y la discusión de trayectorias; el profesor añade **"2s+1 beams"** como generalización inmediata y la estructura $\mathcal H(t)$ por tramos que Griffiths no escribe así.
  4. "**MII**" (verificar ∇·B=0) — etiquetar la ecuación de Maxwell por número: extra-Griffiths (sabor de física del profesor).
- Confianza: **alta** (correspondencia exacta de resultados con §4.4.2).

## E. Metodología del profesor (aportes de ESTA clase)
- **Arranque por pregunta física + figura esquemática** (electrón/campo): "Hamiltonian for the electron's interaction…" — como en L26 ("Q:/A:").
- **La maquinaria del formalismo como "template":** resuelve el TDSE por proyección con bras de la base — la MISMA técnica se enseña una vez y se reutiliza (aquí uniforme, en L40 con gradiente).
- **Desarrollo completo de $\langle S_i\rangle$ en pizarrón** (los tres, con las identidades trigonométricas anotadas con llaves moradas) — Griffiths abrevia más.
- **Anclas físicas:** "more stable when aligned"; "time independent!"; "In general 2s+1 beams"; Ag $4d^{10}5s^1$ con justificación por llenado de banda — datos de física de materiales del profesor (sólidos ya asoman).
- **Colores semánticos** (morado=etiquetas, rojo=advertencias, amarillo=recuadros de resultado): se mantiene. Re-aparece "bit flip" en $\sigma_x$ (vocabulario QC constante).
- **Autocorrección en vivo** visible: corrección del ħ sobrante en los exponentes de L40-pág. 3 (tachones rojos).

## F. Importancia para el examen
- **P1/P2 — complementaria; P3 — complementaria fuerte (dinámica de espín).** El examen cubre caps. 4+5 (confirmado en L47): esta clase ES contenido evaluable directo del cap. 4 (§4.4.2 es el último bloque antes del cap. 5).
- **Cadena evaluable de la clase:** $\mathcal H_B=-\gamma B_0S_z$ → autoenergías $\mp\gamma B_0\hbar/2$ → TDSE → $\alpha,\beta$ con fases opuestas → $\langle\vec S\rangle$ precesa con $\omega=\gamma B_0$ → cono de Larmor. **Posible pregunta de oral:** "calcule $\langle S_x\rangle(t)$ para un espín-½ en $B_0\hat k$" — el pizarrón completo de págs. 8–11 ES la respuesta modelo.
- **Señales para las tareas:** conecta con 4.48 (espín-½ y Pauli — fases aquí); prepara SG de L40 (la desviación $\propto\gamma S_z\alpha$); el vocabulario de medición de L38 + precesión de aquí = preguntas típicas de espín en campo.
- ⚠ Erratas de transcripción: "Lamor" = Larmor; κ transcrita como χ/γ en pág. 7; el exponente de pág. 7 "$\frac{i\chi B_0t}2$" = $\frac{i\gamma B_0t}2$. Ninguna afecta el análisis.
