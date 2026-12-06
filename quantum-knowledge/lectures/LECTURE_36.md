# LECTURE 36 — Momento angular (2): conmutadores con x, p, H; L en esféricas; autofunciones

**Grupo de recepción:** 1 · **Archivo origen:** `20261109_190057_meeting_record.pdf` (14 págs.) · **Fecha de clase:** 2026-11-09 (19:00) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-08-L36.md`

## A. Identificación
- Número original de Lecture: **36** ("Lecture 36: Angular Momentum").
- Capítulo/tema: conmutadores de $L_z$ con coordenadas y momentos; $[L_z,r^2]=[L_z,p^2]=0$; $[L_z,H]=0$ para $V(r)$ → $H,L^2,L_z$ comparten autofunciones; $\vec L$ en coordenadas esféricas; $L_\pm$ esféricos; $|m\rangle=e^{im\theta}f(\varphi)$; re-derivación del "top rung".
- Griffiths relacionado: §4.3 (parte final; 2.ª ed. §4.3.2 "Eigenfunctions of angular momentum"). Los conmutadores $[L_z,x]$, etc., en Griffithson Problemas (4.18/4.19, 2.ª ed.) — el profesor los desarrolla completos en clase.
- L35 (hueco 29-oct → 9-nov) **fue recibida en el Grupo 3** (5-nov, archivo con fecha) — ver `lectures/LECTURE_35.md`: la derivación por escalera de los autovalores de $L^2$,$L_z$.

## B. Objetivo pedagógico
- Punto de partida: el álgebra de L34 — ahora con el objetivo de **justificar la estructura $|n\ell m\rangle$** del H.
- Qué quiere demostrar: (i) que $L_z$ conmuta con $z$ y $P_z$ (pero no con $x,y,P_x,P_y$ — mover en el plano); (ii) que para $H=p^2/2m+V(r)$ todo conmuta con $L^2,L_z$ ⇒ los autoestados del H son también de $L^2,L_z$; (iii) construir $\vec L$ en esféricas y obtener las autofunciones $e^{im\theta}$.
- Resultado al que llega: $\boxed{H,L^2,L_z\text{ comparten autofunciones}}$ y $L_z=\frac\hbar i\frac\partial{\partial\theta}$, $L_\pm=\mp\hbar e^{\pm i\theta}\left(\frac{\partial}{\partial\varphi}\pm i\cot\varphi\frac{\partial}{\partial\theta}\right)$ (con su convención de ángulos).

## C. Reconstrucción del desarrollo de la clase
1. **Conmutadores con posiciones** (cálculo explícito completo):
   $$[L_z,x]=i\hbar y,\qquad [L_z,y]=-i\hbar x,\qquad [L_z,z]=0$$
   (con las flechas rojas "0" y "1" marcando las derivadas de constantes/lineales que se anulan/sobreviven). ⇒ $L_z$ conmuta con $z$ (ídem $L_x$ con $x$, $L_y$ con $y$).
2. **Conmutadores con momentos:**
   $$[L_z,P_x]=i\hbar P_y,\qquad [L_z,P_y]=-i\hbar P_x,\qquad [L_z,P_z]=0$$
   ⇒ autofunciones simultáneas de $\{z,L_z\}$ o $\{P_z,L_z\}$. *(La transcripción de la pág. 2 registra "iħD_y" como paso intermedio — errata: es $i\hbar P_y$.)*
3. **[Lz,Lx]=iħLy (vía los anteriores):** $[L_z,L_x]=[L_z,yP_z-zP_y]=-i\hbar xP_z+i\hbar zP_x=i\hbar L_y$ — la técnica: insertar los conmutadores básicos ya calculados.
4. **[Lz,r²]=0:** expandiendo $[L_z,x^2]+[L_z,y^2]+[L_z,z^2]$ con la técnica $[A,BC]=[A,B]C+B[A,C]$; los términos $z$ se anulan; los cruzados $yx+xy-xy-yx=0$ → $\boxed{[L_z,r^2]=0}$ ⇒ $r^2$ y $L_z$ comparten autofunciones.
5. **[Lz,p²]=0:** análogo con $[L_z,p_x],[L_z,p_y]$: $i\hbar(-p_yp_x+p_xp_y-p_xp_y-p_yp_x)=0$ ⇒ autofunciones simultáneas de $L_z$ y $p^2$.
6. **[Lz,H]=0 para V(r):** $[L_z,H]=[L_z,p^2/2m]+[L_z,V(r)]$; el primero ya es 0; el segundo: $V$ depende de $r^2$ ⇒ $[L_z,V(r)]=0$ ⇒ $[L_z,H]=0$. Conclusión (recuadro amarillo):
   **$H,L^2,L_z$ conmutan y comparten autofunciones.**
7. **L en esféricas:** $\vec r=r\hat e_r$; $\vec\nabla=\hat e_r\partial_r+\hat e_\theta\frac{1}{r\sin\varphi}\partial_\theta+\hat e_\varphi\frac1r\partial_\varphi$; $\vec L=\frac\hbar i r\hat e_r\times[\ldots]$ usando $\hat e_r\times\hat e_r=0$, $\hat e_r\times\hat e_\theta=\hat e_\varphi$, $\hat e_r\times\hat e_\varphi=-\hat e_\theta$:
   $$\vec L=\frac\hbar i\left(\frac{\hat e_\varphi}{\sin\varphi}\frac{\partial}{\partial\theta}-\hat e_\theta\frac{\partial}{\partial\varphi}\right)$$
8. **Componentes cartesianas:** con $\hat e_\theta=(-\sin\theta,\cos\theta,0)$, $\hat e_\varphi=(\cos\theta\cos\varphi,\sin\theta\cos\varphi,\sin\varphi)$ (en la convención del profesor):
   $$L_x=-i\hbar\left(\sin\theta\frac{\partial}{\partial\varphi}+\cos\theta\cot\varphi\frac{\partial}{\partial\theta}\right),\quad L_y=i\hbar\left(\cos\theta\frac{\partial}{\partial\varphi}-\sin\theta\cot\varphi\frac{\partial}{\partial\theta}\right),\quad L_z=\frac\hbar i\frac{\partial}{\partial\theta}$$
   **(θ azimutal, φ polar — convención del profesor, consistente en todo el curso.)**
9. **L± esféricos:** $L_\pm=L_x\pm iL_y=\frac{\hbar e^{\pm i\theta}}{i}\left(\cot\varphi\frac{\partial}{\partial\theta}\mp i\frac{\partial}{\partial\varphi}\right)=\mp\hbar e^{\pm i\theta}\left(\frac{\partial}{\partial\varphi}\pm i\cot\varphi\frac{\partial}{\partial\theta}\right)$
   *(transcrito con un desliz de signo interno en la pág. 10; la forma final coincide con Griffiths §4.3.2 con los ángulos permutados).*
10. **Autofunciones de Lz:** $L_z|m\rangle=\hbar m|m\rangle$ con $L_z=\frac\hbar i\partial_\theta$ ⇒ $|m\rangle=e^{im\theta}f(\varphi)$ — verificación explícita.
11. **Top rung (re-derivación):** $L^2|\ell\ell\rangle=(L_-L_++L_z^2+\hbar L_z)|\ell\ell\rangle=\hbar^2\ell^2+\hbar^2\ell=\hbar^2\ell(\ell+1)$ (con $L_+|\ell\ell\rangle=0$, "max momentum in z, top rung").
12. **L² en esféricas:** expansión explícita de $(L_+L_-+L_z^2-\hbar L_z)$ en derivadas de $\varphi,\theta$ (con $\cot^2\varphi+1=\csc^2\varphi$ anotado en rojo) → estructura de la ecuación de $Y_\ell^m$.
13. **Cierre-síntesis:** para potenciales radiales $V(r)$: autoestados $|nlm\rangle=R_{nlm}(r)Y_\ell^m(\theta,\varphi)$, autoestados comunes de $H$, $L^2$, $L_z$ — la justificación completa de la estructura usada desde L28.

## D. Comparación con Griffiths
- Cap./sección: final de §4.3 (2.ª ed. §4.3.2: $L_z$, $L_\pm$ esféricos, autofunciones; Eq. 4.126–4.128 con los ángulos permutados).
- Los conmutadores $[L_z,x]$ etc.: en Griffiths (2.ª ed.) son **Problemas 4.18/4.19**; el profesor los convierte en contenido de pizarrón.
- $[L_z,r^2]=[L_z,p^2]=[L_z,H]=0$: Griffiths lo enuncia/insinúa en §4.3.1 y lo usa en §4.2.1 ("$L^2$ commutes with H"); el profesor lo **deriva** todo.
- $L_\pm$ esféricos: coincidencia 1:1 (ángulos permutados).
- El "top rung" por segunda vía: Griffiths lo hace con $L_+|\ell\ell\rangle=0$ (Eq. 4.130 2.ª ed.) — igual.
- Síntesis final $|nlm\rangle=R\,Y$: Griffiths la escribe en 4.2.1; el profesor la gana como corolario de la commutatividad.
- Confianza: **alta** (los números de problema de Griffiths, media).

## E. Metodología del profesor (aportes de ESTA clase)
- **"Show"** como título de bloque: la clase es una lista de demostraciones encadenadas ("Show [Lz,Lx]…", "Show H commutes…").
- **Cascada de conmutadores:** primero primitivos ($x,y,z,P$), luego compuestos ($r^2,p^2,H$) — metodología de "ladrillos": cada resultado nuevo usa los dos anteriores.
- La técnica $[A,BC]=[A,B]C+B[A,C]$ se aplica a mano cada vez (sin nombrarla como lema).
- La **coda-síntesis** final: el último cuadro siempre recupera la visión global ($|nlm\rangle=R\,Y$ y el porqué).
- Correcciones en vivo (tachados rojos) de sus propios términos sobrantes — transparencia del cálculo.
- Hueco L35: entre el 29-oct y el 9-nov hay ~2 semanas sin registros en este lote — quizá exámenes parciales de medio término (hipótesis, sin verificar).

## F. Importancia para el examen
- **P1 (3D) — DIRECTA:** esta clase justifica TODO el etiquetado $|n\ell m\rangle$ y la forma $R\cdot Y$ que el oral de 3D exige poder defender: "¿por qué son $H,L^2,L_z$ compatibles?" se responde con [Lz,H]=0 para V(r).
- **P2 — complementaria-directa:** la estructura de autoestados comunes es la columna vertebral del H.
- Procedimientos que podrían necesitar: calcular $[L_z,f(x,y,z)]$ con la técnica ladrillo; obtener $L_z$ esférico; verificar $e^{im\theta}$ como autofunción.
- **Señales para las tareas: 4.41 pide exactamente estos conmutadores** ($[L_z,x]$, etc.); 4.39 usa $L_\pm$ esféricos para construir matrices de $L_x,L_y$ en la base $Y_\ell^m$; 4.53 usa $L_\pm$ para $Y_\ell^m$ propiedades. Tarea 5 entera se apoya aquí.
- ⚠ Erratas de transcripción marcadas: "iħD_y" → $i\hbar P_y$; desliz de signo interno en $L_\pm$ (pág. 10); la pág. 14 transcribe $Y=N P_\ell^m(\cos\theta)e^{\pm im\varphi}$ — o errata del VLM o el profesor escribió la versión "estándar Griffiths" en ese cierre: su convención en todo lo demás es $e^{im\theta}P_\ell^m(\cos\varphi)$.
