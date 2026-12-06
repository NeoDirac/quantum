# MECÁNICA ESTADÍSTICA CUÁNTICA

**Actualizado:** 2026-12-06 (Grupo 1 · Grupo 2: L47 distribuciones/cuerpo negro/Planck; enunciados 5.27/5.29/5.30 IDENTIFICADOS) · **Assignment 6 = 5.27/5.29/5.30, entrega al final del examen del 7-dic**

## NUEVO Grupo 2 (L47) — el tema RECIBIDO (§5.4)

- **Las tres distribuciones (L47, pantalla del libro p. 228, Ec. [5.102]):** $n(\epsilon)=e^{-(\epsilon-\mu)/k_BT}$ (Maxwell-Boltzmann, distinguibles) · $\frac1{e^{(\epsilon-\mu)/k_BT}+1}$ (Fermi-Dirac, fermiones) · $\frac1{e^{(\epsilon-\mu)/k_BT}-1}$ (Bose-Einstein, bosones). Anotaciones del profesor: "**Fermi Energy**"→μ; "occupation"→n(ε); mini-gráficas (exponencial / escalón suavizado / divergencia en μ); Fermi-Dirac $T\to0$ → escalón.
- **Cuerpo negro (L47):** fotones: $E=\hbar\omega$, $k=\frac{2\pi}\lambda=\frac\omega c$, **s=1, m=±1**, **número NO conservado** (⇒ μ=0); $N_\omega=\frac{d_k}{e^{\hbar\omega/k_BT}-1}$ con **densidad de estados $d_k=\frac{V}{2\pi^2}k^2dk=\frac{V}{2\pi^2}\frac{\omega^2}{c^3}d\omega$** → **espectro de Planck $\rho(\omega)=\frac{\omega^2}{2\pi^2c^3}\frac1{e^{\hbar\omega/k_BT}-1}$** (recuadro amarillo; régimen $\omega^3$ bajas / $e^{-\hbar\omega/k_BT}$ altas). ⚠ El recuadro transcrito $(\omega/c)^3$ es dimensionalmente imposible — la forma correcta (de la línea previa) es $\omega^2/c^3$ con $d\omega$ aparte.
- **Enunciados de la Assignment 6 identificados (libro 1.ª ed., pp. 217–218):**
  - **5.27:** con la Ec. 5.112 (Planck), densidad de energía en $d\lambda$; **ley de desplazamiento de Wien** $\lambda_{max}=\frac{2.9\times10^{-3}\,\mathrm{mK}}T$; resolver la trascendente $(5-x)=5e^{-x}$ (3 cifras). → herramientas: L47 pág. 6 + cambio $\omega\to\lambda$ ($|\rho(\lambda)d\lambda|=|\rho(\omega)d\omega|$, $\omega=2\pi c/\lambda$) y maximizar.
  - **5.29:** tres partículas, tres estados $\psi_a,\psi_b,\psi_c$: número de estados de 3 partículas (a) distinguibles (b) bosones idénticos (c) fermiones idénticos ("the particles need not be in different states"). → herramientas: L42 (Ψ±, Pauli), L43 (caso N=2 del pozo), L40 ("degeneracy $2^{\text{tot}}$"). Distinguibles: $3^3$; bosones: combinación CON repetición; fermiones: SIN repetición.
  - **5.30:** **Fermi energy** de electrones en pozo infinito 2D (densidad σ de e⁻ por unidad de área). → herramientas: L43 (llenado 2 por nivel ↑↓), L46 ($k=\frac{2\pi n}{NL}$), L47 ($\varepsilon_F$; Fermi-Dirac $T\to0$).

## Síntesis acumulativa

- **Sin contenido propio recibido.** Ninguna Lecture recibida cubre estadística
  cuántica (distribuciones FD/BE, conteo estadístico general) — el curso llegó
  hasta espín (L38, 12-nov). NO se inventa contenido.
- **Prerrequisitos ya recibidos y citados:**
  1. Conteo de estados del H: subniveles $(\ell,m)$ por nivel $n$; diagrama
     completo de niveles (L30) — base de cualquier conteo de estados.
  2. Tabla de espines (bosión s entero / fermión s semientero implícito) (L37).
  3. Formalismo de probabilidades y valores esperados (L38).
- **Relación esperada (marcar pendiente):** cuando lleguen las Lectures del
  cap. 5 / la tarea estadística, este archivo integrará: distribución de
  Fermi–Dirac/Dirac–Bose según espín, principio de Pauli como origen del
  llenado, aplicaciones (si el profesor las cubre).

## Ecuaciones y procedimientos clave

- Pendientes hasta recibir contenido (no inventar).

## Aportes por Lecture

| Lecture | Aporte | Fecha de análisis |
|---|---|---|
| 30 | Conteo de estados del H (prerrequisito del conteo estadístico) | 2026-12-06 |
| 37 | Tabla de espines (prerrequisito de la estadística) | 2026-12-06 |
| — | **Contenido central (FD/BE, Pauli, llenado): SIN recibir** | — |

## Conexión con la plataforma Quantum

- El usuario informó que la sección de Física Estadística de la plataforma será
  construida por OTRO agente (prompt y documento de contexto ya entregados en r7).
  Este archivo NO duplica ese trabajo: aquí solo se registran los prerrequisitos
  cuánticos vistos en clase. La parte cuántica (espín, conteo) sigue bajo
  dominio de este agente.

## Lagunas / por verificar

- ~~Enunciados 5.27/5.29/5.30 pendientes~~ → **IDENTIFICADOS del libro 1.ª ed. (pp. 217–218) y mapeados a las Lectures (ver arriba).** Falta desarrollar las SOLUCIONES completas con el usuario si lo pide.
- §5.4.3/§5.4.4 (configuración más probable, significado físico de a y f): no vistas en las Lectures — conectan con 5.27/5.30 pero el libro las cubre.
- Nota: 5.27/5.29/5.30 en 1.ª ed. ≠ numeración del solucionario 2.ª ed.
  (mapear por contenido, como en Tarea 5).
