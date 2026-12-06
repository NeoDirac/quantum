# LECTURE 28 — Separabilidad en 3D: armónicos esféricos y la ecuación radial

**Grupo de recepción:** 1 · **Archivo origen:** `20261015_150012_meeting_record.pdf` (9 págs.) · **Fecha de clase:** 2026-10-15 (15:00) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-03-L28.md`

## A. Identificación
- Número original de Lecture: **28** ("Lecture 28: Quantum Mechanics in 3D").
- Capítulo/tema: separación radial/angular para potencial central $V(r)$; armónicos esféricos y su normalización; ecuación radial con $u(r)=rR(r)$ y potencial efectivo; hidrógeno hasta la TISE en $\rho$.
- Griffiths relacionado: §4.1.2 (separación en esféricas, armónicos esféricos) y arranque de §4.2 (ecuación radial del H).

## B. Objetivo pedagógico
- Punto de partida: un Hamiltoniano 3D con potencial radial ($V(r)$, "Bohr" como ejemplo) — (en la primera línea hay un error de signo manuscrito/transcrito: $\hat H=\frac{+\hbar^2}{2m}\nabla^2-\frac{e^2}{4\pi\varepsilon_0 r}$ debe leerse $-\frac{\hbar^2}{2m}\nabla^2$).
- Conocimiento previo: separabilidad iniciada en L27 ($\Psi=R\,Y$).
- Qué quiere demostrar: que la simetría esférica del potencial implica cuantización doble ($m$ y $\ell$) y que la parte radial se reduce a un problema 1D efectivo.
- Resultado al que llega: $Y_\ell^m$ completos y normalizados; ecuación radial de $u$ con barrera centrífuga; TISE del hidrógeno adimensionalizada: $u''(\rho)=\left[1-\frac{\rho_0}{\rho}+\frac{\ell(\ell+1)}{\rho^2}\right]u$.
- Propósito de los procedimientos: la normalización de $Y_\ell^m$ exige una integral de ortogonalidad que el profesor resuelve citando un manual (Schaum's) — hábito de citar fuentes de fórmulas, no derivar todo.

## C. Reconstrucción del desarrollo de la clase
1. **Setup:** $\hat H=-\frac{\hbar^2}{2m}\nabla^2_{r\theta\varphi}+V(r)$ (potencial radial ⇒ sin dependencia angular). TISE; por simetría esférica, ansatz separable $\Psi=R(r)Y(\theta,\varphi)$.
2. **Separación radial/angular:** expandir $\nabla^2(RY)$, multiplicar por $r^2$ y dividir por $RY$; agrupar:
   $$\frac{r^2R''}{R}+\frac{2rR'}{R}+\frac{2mr^2}{\hbar^2}(E-V(r))=-\left(\frac{1}{\sin^2\varphi}\frac{\partial^2Y}{\partial\theta^2}+\frac{\partial^2Y}{\partial\varphi^2}+\cot\varphi\frac{\partial Y}{\partial\varphi}\right)=\lambda_r$$
   (lado izquierdo "only depends on r", lado derecho constante — la lógica de separación está anotada en rojo en el pizarrón).
   - (ODE $r$): $r^2R''+2rR'+\frac{2mr^2}{\hbar^2}(E-V)R=\lambda_r R$.
   - (PDE $\theta\varphi$): $-\frac{\partial^2Y}{\partial\theta^2}=\sin^2\varphi\left(\frac{\partial^2Y}{\partial\varphi^2}+\cot\varphi\frac{\partial Y}{\partial\varphi}+\lambda_r\right)$.
3. **Segunda separación** $Y(\theta,\varphi)=\Theta(\theta)\Phi(\varphi)$:
   $$-\frac{\Theta''}{\Theta}=\sin^2\varphi\left(\frac{\Phi''}{\Phi}+\cot\varphi\frac{\Phi'}{\Phi}+\lambda_r\right)=\lambda_0$$
   (⚠ la transcripción registra $\lambda_0$ donde en L27 se usó $\lambda$; el factor 2 de la forma en a.u. de L27 se absorbe aquí — el profesor gestiona la constante con flexibilidad entre sesiones.)
4. **(ODE $\theta$) y cuantización de $m$:** $\Theta''=-\lambda_0\Theta$ → $\Theta=Ae^{i\sqrt{\lambda_0}\theta}+Be^{-i\sqrt{\lambda_0}\theta}$. **Condición de contorno de monodromía/periodicidad:** $\Theta(\theta+2\pi n)=\Theta(\theta)$ (transcrito como $\Theta(-\pi)=\Theta(+\pi)$); con el diagrama del círculo unitario $e^{i\theta}=1$ para $\theta=2\pi n$:
   $$e^{2\pi i\sqrt{\lambda_0}}=1\Rightarrow\sqrt{\lambda_0}=m\in\mathbb Z\Rightarrow\lambda_0=m^2$$
   → $\Theta(\theta)=Ae^{im\theta}$ (w.l.o.g. $A=1$). **Es la cuantización del número magnético $m$.**
5. **(ODE $\varphi$) — ecuación angular polar:** $\Phi''+\cot\varphi\,\Phi'+\left(\lambda_r-\frac{m^2}{\sin^2\varphi}\right)\Phi=0$.
6. **Sustitución $x=\cos\varphi$** (regla de la cadena explícita, paso a paso en el pizarrón): $\Phi'(\varphi)=-\sin\varphi\,\Phi'(x)$; $\cot\varphi\,\Phi'(\varphi)=-x\,\Phi'(x)$; $\Phi''(\varphi)=(1-x^2)\Phi''(x)-x\Phi'(x)$; resultando:
   $$\boxed{(1-x^2)\Phi''-2x\,\Phi'+\left(\lambda_r-\frac{m^2}{1-x^2}\right)\Phi=0}$$
   **"Legendre's Associated ODE"** con $\lambda_r=\ell(\ell+1)$ — soluciones $P_\ell^m(\cos\varphi)$. *(El origen de $\lambda_r=\ell(\ell+1)$ — exigir regularidad en $x=\pm1$ — no aparece en el pizarrón transcrito; en Griffiths §4.1.2 se justifica con serie de potencias. Ver D.)*
7. **Armónicos esféricos:** $Y_\ell^m=N\,e^{im\theta}P_\ell^m(\cos\varphi)$; $|m|\le\ell$; $P_\ell^m\equiv0$ si $|m|>\ell$; cuantización doble $m\in\{-\ell,\ldots,\ell\}$, $\ell\in\mathbb Z^+$; ecuación de autovalores $\nabla^2Y_\ell^m=\ell(\ell+1)Y_\ell^m$; fórmula de Rodrigues:
   $$P_\ell^m(x)=\frac{(1-x^2)^{|m|/2}}{2^\ell\,\ell!}\frac{d^{|m|+\ell}}{dx^{|m|+\ell}}(x^2-1)^\ell$$
8. **Normalización de $Y_\ell^m$** (verificación completa en pizarrón): $\iint Y_\ell^{m*}Y_{\ell'}^{m'}\sin\varphi\,d\varphi\,d\theta=\delta_{\ell\ell'}\delta_{mm'}$; la integral $\theta$ da $2\pi\delta_{mm'}$ y la de Legendre se toma de **"Schaum's Handbook"** (citado explícitamente):
   $$\int_{-1}^{1}P_\ell^mP_{\ell'}^m\,dx=\frac{2}{2\ell+1}\frac{(\ell+|m|)!}{(\ell-|m|)!}\delta_{\ell\ell'}\;\Rightarrow\;N=\sqrt{\frac{2\ell+1}{4\pi}\frac{(\ell-|m|)!}{(\ell+|m|)!}}$$
   y la constante de fase $\epsilon=(-1)^m$ para $m\ge0$, $1$ para $m<0$ (en $Y_\ell^m=\epsilon\sqrt{\cdots}e^{im\theta}P_\ell^m$).
9. **Ecuación radial y $u=rR$:** con $\lambda_r=\ell(\ell+1)$:
   $$r^2R''+2rR'+\frac{2mr^2}{\hbar^2}(E-V)R=\ell(\ell+1)R$$
   Identidades: $\frac{d}{dr}(r^2R')=r^2R''+2rR'$ y $\frac{d^2}{dr^2}(rR)=2R'+rR''$ → con $u=rR$:
   $$-\frac{\hbar^2}{2m}u''+\left(V+\frac{\hbar^2}{2m}\frac{\ell(\ell+1)}{r^2}\right)u=Eu$$
   **potencial efectivo** con barrera centrífuga $\hbar^2\ell(\ell+1)/2mr^2$; normalización $\int|R|^2r^2dr=\int|u|^2dr=1$.
10. **Hidrógeno:** $V=-\frac{e^2}{4\pi\epsilon_0 r}$ → reescalar: $\kappa^2=-\frac{2mE}{\hbar^2}$ (con anotación $[\kappa]=\frac1{L}$), $\rho=\kappa r$ adimensional, $\rho_0=\frac{me^2}{2\pi\hbar^2\epsilon_0\kappa}$:
    $$u''(\rho)=\left[1-\frac{\rho_0}{\rho}+\frac{\ell(\ell+1)}{\rho^2}\right]u(\rho)$$
11. **Primer análisis asintótico** (cierre de la sesión): bound states $E\le0$; definición $\chi=\sqrt{\frac{2m|E|}{\hbar^2}}$ (χ≡κ — el profesor usa ambos símbolos); para $\rho\gg\rho_0$: $u''\approx u$ → $u=Ae^{\rho}+Be^{-\rho}$; $A=0$ al infinito → $u=Be^{-\rho}$.

## D. Comparación con Griffiths
- Cap./sección: **§4.1.2 completa** (separación angular, armónicos esféricos, normalización) + arranque de §4.2 (radial). Es la clase más "template-Griffiths" del grupo.
- Coincidencias: orden de derivación, ansatz, cuantización de $m$ por periodicidad, ODE de Legendre asociada, fórmula de Rodrigues, $u=rR$, barrera centrífuga, adimensionalización con $\rho=\kappa r$ y $\rho_0$.
- **Diferencias:**
  1. **Convención de ángulos invertida:** Griffiths $\theta$=polar/$\varphi$=azimutal; profesor $\varphi$=polar/$\theta$=azimutal (en sus fórmulas $e^{im\theta}$ es azimutal). Matemáticamente idéntico permutando nombres.
  2. Griffiths deriva $\ell(\ell+1)$ pidiendo regularidad (serie de potencias en $\theta$); el profesor lo enuncia.
  3. Griffiths cita la integral de ortogonalidad de $P_\ell^m$ a Boas; el profesor a **Schaum's Handbook**.
  4. El profesor hace la verificación de normalización de $Y$ completa en pizarrón; Griffiths la da como tabla.
  5. Constante de separación: Griffiths usa $\ell(\ell+1)$ y $m$ desde el inicio; el profesor encadena $\lambda_r\to\ell(\ell+1)$, $\lambda_0\to m^2$ (más transparente pedagógicamente).
- Confianza de la correspondencia: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **Cadena de constantes de separación visibles:** $\lambda_r$ y $\lambda_0$ antes de bautizarlas como $\ell(\ell+1)$ y $m^2$ — el proceso se muestra antes que el resultado.
- **"Recall:"** para reactivar el laplaciano de L27 (conexión inter-sesiones explícita).
- **Algebra en pizarrón sin saltos:** la sustitución $x=\cos\varphi$ se hace con la regla de la cadena paso a paso — no se "deja de ejercicio".
- **Cita de fuentes para las integrales duras** (Schaum's) — distingue qué se deriva y qué se consulta.
- **Colores:** rojo para la lógica de separación ("only depends on r", "constant eigenvalue"), morado para definiciones.
- Cierra la sesión conectando con física conocida: el decaimiento $e^{-\rho}$ se presenta como el análogo del pozo finito del cap. 2.

## F. Importancia para el examen
- **P1 (3D) — DIRECTA:** toda la maquinaria de separación central ($R\cdot Y$, cuantización de $m$ y $\ell$, armónicos esféricos) es el corazón de P1 y la base de P2.
- **P2 (hidrógeno) — DIRECTA:** la ecuación radial con $u=rR$, la barrera centrífuga y la TISE en $\rho$ es exactamente el punto de partida de la solución del H.
- Procedimientos que podrían necesitar: separar variables en esféricas hasta obtener las tres ODE; sustituir $x=\cos(\text{polar})$; escribir $Y_\ell^m$ normalizado; reducir a $u$; adimensionalizar con $\kappa=\sqrt{2m|E|}/\hbar$.
- Señales para las tareas: 4.39–4.53 usan armónicos esféricos y la ecuación radial en casi todos los incisos (p. ej. degeneración $n^2$, $Y_1^m$ explícitos, $V_{\text{ef}}$).
- Para estudiar con Griffiths: intercambiar los nombres de ángulos; en el libro $e^{im\varphi}$ (azimutal) equivale al $e^{im\theta}$ del profesor.
