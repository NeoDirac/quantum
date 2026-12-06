# LECTURE 43 — Partículas idénticas (3): bosones/fermiones en el pozo infinito, estado base de electrones, y arranque de las fuerzas de intercambio

**Grupo de recepción:** 2 · **Archivo origen:** `31107081/20261124_150015_meeting_record.pdf` (10 págs., 24-nov — entregado en subcarpeta `folder/31107081/`, posiblemente el ID de un estudiante) · **Fecha de clase:** 2026-11-24 (15:00) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-15-L43.md`

## A. Identificación
- Número original de Lecture: **43** ("Lecture 43: Identical Particles").
- Capítulo/tema: repaso compacto del operador P; **aplicación concreta al pozo infinito 1D con dos partículas** (estados n, n′): verificando que las Ψ simétricas/antisimétricas son autoestados del Hamiltoniano de 2 partículas; **el estado base de electrones** (E₁₂=5E₁, no 2E₁); y el arranque de las **fuerzas de intercambio** ($\langle(x_1-x_2)^2\rangle$).
- Griffiths relacionado: **§5.1.1 final (aplicación) + §5.1.2 "Exchange Forces" (arranque)** (1.ª ed.).

## B. Objetivo pedagógico
- Punto de partida: la maquinaria de L42 — ahora "enfriada" en el ejemplo más simple posible (pozo infinito, donde $\Psi_n$ y $E_n$ son conocidas de memoria del cap. 2).
- Conocimiento previo: pozo infinito ($\Psi_n=\sqrt{\frac2L}\sin\frac{n\pi x}L$, $E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}$); el formalismo P de L42.
- Qué quiere demostrar: (i) que las $\Psi_{nn'}$ simétricas/antisimétricas construidas con las fórmulas de L42 SON autoestados del Hamiltoniano de 2 partículas con autoenergía $E_n+E_{n'}$ (verificación explícita en pizarrón, no por fe); (ii) que para fermiones el estado $n=n'=1$ ES CERO — el estado base real de dos electrones es $(n,n')=(1,2)$ con energía 5E₁; (iii) que la estadística introduce una "fuerza" efectiva medible en $\langle(x_1-x_2)^2\rangle$.
- Resultado al que llega: $\Psi_{nn'}$ para distinguibles/bosones/fermiones en el pozo; base fermiónico = 5E₁ degenerado; y la descomposición de $\langle(x_1-x_2)^2\rangle$ con el **término de intercambio** $|\langle x\rangle_{nn'}|^2$.
- Propósito: el pozo infinito es el "laboratorio de juguete" del cap. 5 — todo lo evaluable de P3 se puede ensayar aquí.

## C. Reconstrucción del desarrollo de la clase
1. **Repaso operatorial (pág. 1):** $\mathcal P f(\vec r_1,\vec r_2)=f(\vec r_2,\vec r_1)$; $\mathcal P^2=\mathbb1$; eigenvalores ±1; la vía de la expectativa del conmutador (hermiticidad) → bosones (λ=+1) / fermiones (antisimétricas, λ=−1) — versión condensada de L42 (nota morada "where P applies to any two particle positions").
2. **El pozo infinito a dos partículas (pág. 2):** $\mathcal H=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}$ (1D), $\Psi_n$, $E_n$; **distinguibles**: $\Psi_{nn'}(x,x')=\Psi_n(x)\Psi_{n'}(x')$ y la verificación $\mathcal H(x,x')\Psi_{nn'}=(E_n+E_{n'})\Psi_{nn'}$ — con el truco de escribir $\mathcal H_{x}$ y $\mathcal H_{x'}$ actuando cada uno (llaves: $E_n\Psi_n$ bajo $\mathcal H_x\Psi_n$).
3. **# Symmetric Wavefunctions (Boson) (pág. 3):** $\Psi_{nn'}(x,x')=\frac{\psi_n(x)\psi_{n'}(x')+\psi_{n'}(x)\psi_n(x')}{\sqrt{2(1+\delta_{nn'})}}$ — y la VERIFICACIÓN COMPLETA: $\mathcal H$ aplicado término a término reagrupa → $(E_n+E_{n'})\Psi_{nn'}$ — "eigenenergy of the 2-particle hamiltonian" / "eigenstate..." (llaves rojas).
4. **# Asymmetric [antisymmetric] Wavefunction (Fermions) (pág. 4):** $\Psi_{nn'}=\frac{\psi_n(x)\psi_{n'}(x')-\psi_n(x')\psi_{n'}(x)}{\sqrt2}$ con la misma verificación → $(E_n+E_{n'})\Psi_{nn'}$. *(La transcripción contiene pequeños garbles en los índices de los términos intermedios — los resultados finales son correctos.)*
5. **Las tres funciones explícitas (pág. 5):** distinguibles $\frac2L\sin\cdot\sin$; bosones $\frac{\sqrt2}{L\sqrt{1+\delta_{nn'}}}[\sin\sin+\sin\sin]$; fermiones $\frac{\sqrt2}{L}[\sin\sin-\sin\sin]$; y $E_{nn'}=(n^2+n'^2)\frac{\hbar^2\pi^2}{2mL^2}=(n^2+n'^2)E_1$ ($E_1$ con círculo amarillo). *(Errata: "h²" transcrito donde es $\hbar^2$.)*
6. **El estado prohibido (pág. 6):** **electrones**: $\Psi_{11}(x,x')=\frac{\sqrt2}L[\sin(\frac{\pi x}L)\sin(\frac{\pi x'}L)-\sin(\frac{\pi x'}L)\sin(\frac{\pi x}L)]=0$ (flecha roja al 0) — $E_{11}=2E_1$ "**not possible for fermions**". **Estado base real:** $E_{12}=E_{21}=(1+4)E_1=5E_1$ "**degenerate ground state for electrons**" — con $\Psi_{21}=-\Psi_{12}$ (la doble degeneración es una sola función física con signo).
7. **# Exchange Forces (pág. 7):** "Suppose we have two particles @ $x_1$ & $x_2$ then what is the mean square separation?" — $\langle(x_1-x_2)^2\rangle=\langle x_1^2\rangle+\langle x_2^2\rangle-2\langle x_1x_2\rangle$ **para (1) distinguibles, (2) bosones, (3) fermiones** — el programa de las páginas siguientes.
8. **(1) Distinguibles (pág. 8):** $\langle x_1^2\rangle=\langle x^2\rangle_n$ (los kets cruzados dan 1), $\langle x_2^2\rangle=\langle x^2\rangle_{n'}$, $\langle x_1x_2\rangle=\langle x\rangle_n\langle x\rangle_{n'}$ → $\boxed{\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_n+\langle x^2\rangle_{n'}-2\langle x\rangle_n\langle x\rangle_{n'}}$ (recuadro amarillo; "Distinguishable Particles" en morado).
9. **(2) Bosones (pág. 9):** expansión completa de $\langle x_1^2\rangle$ con los 4 términos y las δ-s → $\frac{(\langle x^2\rangle_n+\langle x^2\rangle_{n'})(1+\delta_{nn'})}{2(1+\delta_{nn'})}=\frac{\langle x^2\rangle_n+\langle x^2\rangle_{n'}}2$ ("the average of ⟨x²⟩n and ⟨x²⟩n′"); $\langle x_1x_2\rangle=\frac{\langle x\rangle_n\langle x\rangle_{n'}+|\langle\Psi_n|x|\Psi_{n'}\rangle|^2}{1+\delta_{nn'}}$ con la etiqueta morada "**exchange term**" en $|\langle\Psi_n|x|\Psi_{n'}\rangle|^2$.
10. **Síntesis parcial (pág. 10):** (1) distinguibles; (2) bosones con el término de intercambio; "when n=n′" y "when n≠n′": $\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_n+\langle x^2\rangle_{n'}-2\langle x\rangle_n\langle x\rangle_{n'}\pm2|\langle x\rangle_{nn'}|^2$ con la llave morada "**exchange force (attractive for bosons)**" y la nota roja "**+ for fermions!**" — el signo del término de intercambio distingue la estadística. [La caja de fermiones (3) se completa al inicio de L44.]

## D. Comparación con Griffiths
- Cap./sección: §5.1.1 final + §5.1.2 arranque (1.ª ed.): Griffiths hace EXACTAMENTE este ejemplo (pozo infinito con dos partículas, E₁₁ prohibido, base 5E₁) y EXACTAMENTE este cálculo de $\langle(x_1-x_2)^2\rangle$ con el exchange term (en 1.ª ed. es §5.1.2, pp. 183–186, con los mismos tres casos).
- **Coincidencias:** esencialmente 1:1 con el libro (incluida la frase "exchange force" y la comparación de las tres curvas).
- **Diferencias:** el profesor verifica que Ψ± es autoestado del H de 2 partículas EXPLICITAMENTE (Griffiths lo da por obvio); el repaso operatorial inicial (P, λ, conmutador) está mucho más formalizado en el pizarrón del profesor que en el libro.
- Confianza: **alta** (correspondencia literal).

## E. Metodología del profesor (aportes de ESTA clase)
- **El "laboratorio de juguete" pozo infinito** para materializar el formalismo abstracto de L42 — concreción inmediata de lo abstracto (patrón: igual que L43 del cap. 4 → 4.39 con la escalera).
- **Verificación pizarrón de la autoestadidad** (H actuando en las combinaciones ±) — "no dar nada por obvio" [patrón consolidado].
- **Los tres casos (1)(2)(3) en cascada** — estructura de programa anunciada ("for distinguishable, bosons & fermions") y ejecutada en orden [planificación explícita del pizarrón].
- Tachaduras rojas de cancelación + δ-s anotadas por término [patrón consolidado]; llaves moradas/rojas para etiquetar resultados parciales.
- **"exchange term" / "exchange force (attractive for bosons)" / "+ for fermions!"** — bautiza el concepto nuevo en el pizarrón con su nombre físico.
- La nota "**degenerate ground state for electrons**" — el profesor señala la degeneración 5E₁ como HECHO físico a recordar (conectará con el llenado de bandas de L46).

## F. Importancia para el examen
- **P3 — DIRECTA (el ejemplo-eje de la pregunta 3):** el pozo infinito con 2 partículas es EL ejemplo modelo que el examen puede pedir: "construya la función de onda de dos partículas en el pozo para distinguibles/bosones/fermiones y dé el estado base". Además $\Psi_{11}=0$ ↔ Pauli ↔ conteo de estados (5.29).
- **P1 — complementaria** (reutiliza el cap. 2).
- **Cadena evaluable:** $\Psi_{nn'}$ ± combinadas → $(E_n+E_{n'})$ autoenergía → prohibición $n=n'$ para fermiones → base $E_{12}=5E_1$ → $\langle(x_1-x_2)^2\rangle$ con exchange term (± attractive/repulsive).
- **Señales para las tareas:** **5.29** (conteo 3 partículas / 3 estados): esta clase ES el caso N=2 en el mismo pozo conceptual; **5.30** (Fermi energy 2D): el llenado con "2 electrones por nivel (↑↓)" + conteo de estados en un pozo ES la fórmula del Fermi energy — L43 es el escalón directo a 5.30.
- ⚠ Erratas de transcripción marcadas: "h²π²"=$\hbar^2\pi^2$; garbles de índices en pág. 4; "asymmetric"=antisymmetric; en pág. 9 la línea final de $\langle x_1x_2\rangle$ simplifica mal el factor 2 (la estructura del exchange term es la correcta); pág. 10 repite $\langle x^2\rangle_n+\langle x^2\rangle_n$ donde una es $n'$. Ninguna afecta el análisis.
