# PARTÍCULAS IDÉNTICAS (P3)

**Actualizado:** 2026-12-06 (Grupo 1: L37, L38 fundamentos · Grupo 2: L40–L44 · Grupo 3: L35 semilla de la dicotomía) · **PRIORIDAD 3 del examen — TEMA CENTRAL COMPLETO (§5.1–§5.2.1 recibidas; pregunta 3 confirmada)**

## Síntesis acumulativa

- **Estado: fundamentos asegurados, tema principal pendiente.** Ninguna Lecture del
  cap. 5 de Griffiths ha sido enviada todavía (el curso va por §4.4/espín, L37–L38
  del 10–12 nov). Lo próximo del semestre debería ser exactamente P3.
- **Fundamentos ya recibidos (directamente usables en P3):**
  1. **Tabla de espines por partícula (L37):** piones s=0 · electrón/protón/
     neutrón s=½ · fotón s=1 — "every fundamental particle has an immutable
     intrinsic spin". Esta tabla ES la frontera bosón(entero)/fermión(semientero) —
     y la dicotomía ya apareció en L35 (pág. 13) como cierre del conteo N=2ℓ.
  2. Formalismo de estado de 1 partícula con espín (L37/L38): $|\chi\rangle=\alpha|↑\rangle+\beta|↓\rangle$,
     medición, colapso — prerrequisito de los estados de 2 partículas
     $|\uparrow_1\downarrow_2\rangle$, producto tensorial, singlete/triplete.
  3. Conteo de estados del H (L30): subniveles $(n,\ell,m)$ por nivel — base del
     conteo estadístico.
- **Espectativa de las Lectures siguientes (NO inventar contenido — marcar pendiente):**
  permutadores $\hat P_{12}$, simetrización/antisimetrización, principio de Pauli,
  átomo de helio, quizá deuterio/moléculas (Griffiths cap. 5).

## Ecuaciones y procedimientos clave

- Por ahora, los prerrequisitos: medición de espín (ver SPIN_AND_PAULI_MATRICES.md)
  y conteo de estados del H (ver HYDROGEN_ATOM.md).
- Pendientes hasta recibir las Lectures del cap. 5.

## Aportes por Lecture

| Lecture | Aporte | Fecha de análisis |
|---|---|---|
| 37 | Tabla de espines por partícula (bosón/fermión implícita) | 2026-12-06 |
| 38 | Estados de espín de 1 partícula y medición (prerrequisito de 2 partículas) | 2026-12-06 |
| — | **Tema central de P3 (simetrización, Pauli): SIN recibir** | — |

## Conexión con la plataforma Quantum

- La tarea 5.27/5.29/5.30 (cap. 5, enunciados no recibidos) ES el indicador del
  contenido P3 que viene — al recibirse, este archivo se llena con prioridad máxima.
- Las secciones de la plataforma (Capítulo 4, Tarea 5) ya cubren los prerrequisitos.

## NUEVO Grupo 2 (L41–L44) — TEMA CENTRAL COMPLETO RECIBIDO

**§5.1–§5.2.1 cubiertas por L41, L42, L43, L44 — la pregunta 3 del examen (7-dic) está completa.**

- **Sistemas de dos partículas (L41):** $\mathcal H_N=-\frac{\hbar^2}{2m}\sum_n\nabla_{\vec r_n}^2+V$; $\rho=|\Psi|^2$; para $V(\vec r_1-\vec r_2)$: $\vec r=\vec r_1-\vec r_2$, $\vec R=$ CM, $\mu=\frac{m_1m_2}{m_1+m_2}$; **regla de la cadena completa** $\vec\nabla_{\vec r_1}=\frac{\mu}{m_2}\vec\nabla_R+\vec\nabla_r$, $\vec\nabla_{\vec r_2}=\frac{\mu}{m_1}\vec\nabla_R-\vec\nabla_r$ (términos cruzados se cancelan) → TISE separada $-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2-\frac{\hbar^2}{2\mu}\nabla_r^2+V(r)=E$; $\chi(\vec R)$ libre + $\phi(\vec r)$ con masa $\mu$. Distinguibles: $\Psi_a(\vec r_1)\Psi_b(\vec r_2)$.
- **Operador de intercambio (L42):** fase general $e^{i\theta}$; $[P,\mathcal H]=0$ (dos derivaciones); $P^2=\mathbb1\Rightarrow\lambda=\pm1$; $\theta=n\pi$ (bosones $2n\pi$, fermiones $(2n-1)\pi$); **$\Psi_\pm$ normalizadas con $\delta_{ab}$:** $\Psi_+=\frac{\psi_a(\vec r_1)\psi_b(\vec r_2)+\psi_a(\vec r_2)\psi_b(\vec r_1)}{\sqrt{2(1+\delta_{ab})}}$ (A=1/√2, a≠b; A=1/2, a=b) y $\Psi_-$ con $(1-\delta_{ab})$; **$a=b$ fermiones = 0 ("empty state") → PAULI: solo ↑↓ comparten nivel.**
- **Pozo infinito a dos partículas (L43):** $E_{nn'}=(n^2+n'^2)E_1$; **fermiones $\Psi_{11}=0$ → base $E_{12}=5E_1$ (degenerado; $\Psi_{21}=-\Psi_{12}$)**; fuerzas de intercambio: $\langle(x_1-x_2)^2\rangle=$ distinguibles $\mp2|\langle x\rangle_{nn'}|^2$ exchange term (**bosones − atractiva / fermiones + repulsiva**); $n=n'$: fermiones 0.
- **Espín⊗espacio (L44):** $\Psi(\vec r)\chi(s)$; **singlete (antisim) ⇒ espacial SIMÉTRICA; triplete (sim) ⇒ espacial ANTISIMÉTRICA** (diagramas de niveles ↑↓); **helio §5.2.1:** $H_{He}=\{Z=2\}+\{Z=2\}+V_{ee}$ ($V_{ee}$ = "causa todos los problemas"); base $\psi_{100}(r_1)\psi_{100}(r_2)=\frac{8e^{-2(r_1+r_2)/a_0}}{\pi a_0^3}$ singlete; sin $V_{ee}$: $a_0/2$ y $4\times$ Bohr.
- **Tarea 5.29 (Assignment 6, examen):** 3 partículas en $\psi_a,\psi_b,\psi_c$ — distinguibles $3^3$; bosones (combinación con repetición); fermiones (sin repetición) — las herramientas de conteo son exactamente L42/L43/L40 ("degeneracy $2^{\text{tot}}$").

## Lagunas / por verificar

- §5.2.2 tabla periódica: probablemente L45 (NO entregada) — sin verificar.
- Adición de momentos angulares general ($\ell_1+\ell_2$ con $\ell$ arbitrario, no solo ½+½): no vista (el caso dos espines ½ de L40 es lo que el examen necesita).
- Degeneración por intercambio en 3D con espín (más allá de §5.1.2).
