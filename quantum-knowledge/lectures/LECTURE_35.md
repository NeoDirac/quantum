# LECTURE 35 — Momento angular: autovalores de L² y Lₖ por operadores escalera

**Grupo de recepción:** 3 · **Archivo origen:** `Lecture 35_20261105.pdf` (16 págs.) · **Fecha de clase:** 2026-11-05 · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-20-L35.md`

## A. Identificación
- Número original de Lecture: **35** ("Lecture 35: Angular Momentum", pág. 1).
- Capítulo/tema: la derivación **puramente algebraica** (sin coordenadas) de los autovalores de $L^2$ y $L_z$: operadores escalera $L_\pm$, extremos ("top/bottom rung"), $\hbar^2\ell(\ell+1)$, conteo $N=2\ell$ ⇒ $\ell$ entero o semi-entero, tabla de partículas (bosones/fermiones), y conservación de $\langle\vec L\rangle$ para $V(r)$.
- Griffiths relacionado: §4.3, parte de autovalores (1.ª ed. §4.3; 2.ª ed. §4.3.1 "Eigenvalues of angular momentum", Eqs. 4.111–4.119).
- **Era el hueco 29-oct → 9-nov**: esta clase llena exactamente el vacío entre L34 (conmutadores/escalera-intro) y L36 (esféricas/autofunciones). Quedan pendientes L31–L33 y L45.
- Calidad: 16/16 páginas legibles — la mejor nitidez de los tres grupos (cero `[ilegible]`).

## B. Objetivo pedagógico
- Punto de partida: el álgebra de L34 ($[L_x,L_y]=i\hbar L_z$, $[L^2,L_z]=0$) — re-enunciada como warm-up en las págs. 1–2.
- Estructura "anunciar y demostrar": la pág. 3 **enuncia** el resultado ($L^2|\ell m\rangle=\hbar^2\ell(\ell+1)|\ell m\rangle$, $L_z|\ell m\rangle=\hbar m|\ell m\rangle$) y el resto de la clase lo **gana** por álgebra de escalera.
- Qué quiere demostrar: (i) que $[L_z,L_\pm]=\pm\hbar L_\pm$ convierte a $L_\pm|\ell m\rangle$ en autoestado de $L_z$ con autovalor $\hbar(m\pm1)$; (ii) que evaluando $L^2$ en los extremos de la escalera surge $\hbar^2\ell(\ell+1)$ sin tocar coordenadas; (iii) que el conteo de peldaños ($N=2\ell$) cuantiza $\ell$ a enteros y semi-enteros — con la tabla de partículas como puente al espín y a §5; (iv) que $\langle\vec L\rangle$ se conserva en un autoestado de $L^2,L_z$ (i.e. $V(r)$).
- Propósito: mostrar que **la estructura espectral entera cabe en el álgebra de conmutadores** — el mismo argumento que luego sirve para el espín (L37) sin imagen clásica.

## C. Reconstrucción del desarrollo de la clase
1. **Re-introducción (pág. 1):** $\vec L\equiv\vec r\times\vec p$ clásico; $\hat{\vec L}=\vec r\times\hat{\vec p}$ con $\vec p=\frac\hbar i\vec\nabla$ — recap de L34.
2. **Warm-up algebraico (pág. 2):** $[L_x,L_y]=i\hbar L_z$ (cíclicos) ⇒ los componentes **no conmutan**; $[L^2,L_z]=[L^2,L_x]=[L^2,L_y]=0$ ⇒ sí conmutan con $L^2$.
3. **Meta declarada (pág. 3):** $L^2$ y $L_z$ comparten autoestados $|\ell m\rangle$ con
   $$L^2|\ell m\rangle=\hbar^2\ell(\ell+1)|\ell m\rangle,\qquad L_z|\ell m\rangle=\hbar m|\ell m\rangle$$
4. **Escalera (pág. 4):** $L_\pm=L_x\pm iL_y$; $[L^2,L_\pm]=0$; la derivación central completa:
   $$[L_z,L_\pm]=[L_z,L_x]\pm i[L_z,L_y]=i\hbar L_y\pm i(-i\hbar L_x)=\pm\hbar L_\pm$$
   (llaves moradas: $\pm\hbar L_\pm$ bajo el conmutador; $\hbar m$ bajo $L_\pm L_z$). Entonces
   $$L_z(L_\pm|\ell m\rangle)=(L_\pm L_z+[L_z,L_\pm])|\ell m\rangle=\hbar(m\pm1)(L_\pm|\ell m\rangle)$$
   con anotaciones rojas: "eigenstate of $L_z$" bajo $L_\pm|\ell m\rangle$ y "constant eigenvalue of $L_z$" bajo $\hbar(m\pm1)$ ⇒ $L_\pm|\ell m\rangle=|\ell,m\pm1\rangle$ (sin normalizar).
5. **Figura de escalera (pág. 5):** niveles $|\ell m\rangle$ verticales, flechas $L_+$ arriba / $L_-$ abajo, separación $\hbar$; extremos $|\ell\,\ell\rangle$ ("all angular momentum is in the $z$-direction") y $|\ell,-\ell\rangle$ ("in the $-z$-direction") ⇒ $m\in\mathbb Z$, $|m|\le\ell$.
6. **Conjunto completo de $m$ (pág. 6):** $m\in\{-\ell,-\ell+1,\ldots,0,\ldots,\ell-1,\ell\}$ con mínimo en $-\ell$ y máximo en $+\ell$.
7. **Producto $L_\pm L_\mp$ (págs. 7 y 9):** cadenas $L_\pm L_\mp|\ell m\rangle=\hbar^2m(m\mp1)|\ell m\rangle$ y $L^2|\ell m\rangle=2\hbar^2m(m+1)|\ell m\rangle$ — ⚠ **desliz de pizarrón** (ver F): los coeficientes que se adjuntan a $L_\pm|\ell,m\mp1\rangle$ son los autovalores de $L_z$, no los coeficientes reales de escalera (que llegan en L37: $\hbar\sqrt{\ell(\ell+1)-m(m\pm1)}$).
8. **Identidades exactas (pág. 8)** — cadena impecable:
   $$L_\pm L_\mp=(L_x\pm iL_y)(L_x\mp iL_y)=L_x^2+L_y^2\mp i[L_x,L_y]=L_x^2+L_y^2\pm\hbar L_z$$
   (llaves moradas: $i\hbar L_z$ bajo el conmutador; $L^2$ bajo $L_x^2+L_y^2+L_z^2$) ⇒
   $$L^2=L_-L_++L_z^2+\hbar L_z=L_+L_-+(L_z^2-\hbar L_z)$$
9. **Extremo superior (pág. 10):** "Apply $L^2$ to the top rung": $L_+|\ell\ell\rangle=0$ ("$l$ is the maximum angular momentum in the $z$-direction") ⇒
   $$L^2|\ell\ell\rangle=0+\hbar^2\ell^2+\hbar^2\ell=\hbar^2\ell(\ell+1)|\ell\ell\rangle$$
10. **Extremo inferior (pág. 11):** llave roja "bottom rung!": $L_-|\ell,-\ell\rangle=0$ ⇒
    $$L^2|\ell,-\ell\rangle=0+\hbar^2\ell^2+\hbar^2\ell=\hbar^2(\ell+1)\ell|\ell,-\ell\rangle$$
11. **Resultado general (pág. 12):** ambos extremos dan $\hbar^2\ell(\ell+1)$ ⇒ (recuadro amarillo) $L^2|\ell m\rangle=\hbar^2\ell(\ell+1)|\ell m\rangle$ ∀ autoestados de $L_z$.
12. **Cuantización de $\ell$ por conteo (pág. 13):** $\ell$ = número cuántico del momento total, $m$ de la componente $z$; con $N$ = número de pasos de $-\ell$ a $+\ell$: $N=2\ell$ ⇒ $\ell=N/2$ ⇒
    $$\ell\in\left\{0,\tfrac12,1,\tfrac32,2,\tfrac52,3,\ldots\right\}$$
    con anotaciones de colores: "photons"→$0$ *(sic — errata: el fotón es $s=1$; los piones son los de $s=0$; mismo desliz transcrito en L37 pág. 8)*, "electrons & protons"→$\frac12$, "bosons $\ell\in\mathbb Z^+$" (enteros), "fermions $\ell-\frac12\in\mathbb Z^+$" (semi-enteros).
13. **Ejemplos contables (pág. 14):** dos escaleras dibujadas — "4 rungs = 3 steps": $N=3⇒\ell=\frac32$, $m\in\{-\frac32,-\frac12,\frac12,\frac32\}$ (4 autoestados); "2 rungs = 1 step": $N=1⇒\ell=\frac12$, $m=\pm\frac12$ (electrón). **El conteo $2\ell+1$ de peldaños por escalera.**
14. **Conservación de $\langle\vec L\rangle$ (págs. 15–16):** para $|\ell m\rangle$: $\langle L_z\rangle=\hbar m$ (constante); con $L_x=\frac{L_++L_-}2$, $L_y=\frac{L_+-L_-}{2i}$:
    $$\langle L_x\rangle=\tfrac12\left[\hbar(m\pm1)\langle\ell m|\ell,m\pm1\rangle+\hbar(m\mp1)\langle\ell m|\ell,m\mp1\rangle\right]=0$$
    (tachones rojos "$0$" sobre cada producto interior — ortogonalidad) ⇒ $\langle L_y\rangle=0$ ⇒ (rojo) $\frac{d\langle\vec L\rangle}{dt}=0$ ⇒ (recuadro morado) **"Conservation of Angular Momentum!"** — cuando se está en autoestado de $L^2$ y $L_z$, i.e. $V(r)$.

## D. Comparación con Griffiths
- Cap./sección: **§4.3 parte de autovalores** (1.ª ed. §4.3, pp. 145–154; 2.ª ed. §4.3.1) — la derivación canónica de los autovalores por escalera.
- Coincidencias: la cadena completa es la de Griffiths: $L_\pm$ → $[L_z,L_\pm]=\pm\hbar L_\pm$ → $L_\pm|\ell m\rangle$ autoestado con $\hbar(m\pm1)$ → figura de escalera → top/bottom rung → $\hbar^2\ell(\ell+1)$ → conteo $N=2\ell$ → $\ell$ entero/semi-entero → tabla $0,\frac12,1,\frac32,\ldots$.
- **Diferencias:**
  1. **Griffiths saca los coeficientes $A_\pm$ en el mismo algoritmo** (2.ª ed. Eq. 4.131) — el profesor posterga la normalización a L37 y en esta clase usa versiones no normalizadas con el autovalor de $L_z$ pegado como coeficiente (desliz de págs. 7/9/16 — no afecta los resultados finales).
  2. Griffiths distingue explícitamente momento angular **orbital** ($\ell$ entero, por unicidad de $Y_\ell^m$) de **espín** (semi-enteros permitidos); el profesor presenta la tabla de partículas (bosones/fermiones) directamente — anticipando §5.1 (P3) y el espín de L37 sin hacer todavía la distinción.
  3. La conservación de $\langle\vec L\rangle$ por ortogonalidad (págs. 15–16) no está como demostración explícita en el texto de la 1.ª ed. — argumento propio del profesor; la versión estructural ([L_z,H]=0) llega en L36.
  4. El conteo con dibujos "4 rungs = 3 steps" (pág. 14) es didáctica propia — Griffiths solo escribe la suma.
- Solapamientos con L36/L37 (patrón de re-derivación del profesor): L36 re-deriva el top rung en esféricas; L37 re-deriva ambos extremos antes de obtener $A_\pm$ y saltar al espín. L35 es la **primera y completa** derivación del espectro.
- Confianza de la correspondencia: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **"Anunciar y demostrar":** la pág. 3 enuncia los autovalores objetivo y la clase entera es la prueba — la clase queda montada como teorema.
- **Extremos antes que la fórmula general:** top/bottom rung concretos (págs. 10–11) y recién después el resultado general (pág. 12) — razonar por casos límite.
- **Didáctica del conteo:** "4 rungs = 3 steps" con dos escaleras dibujadas y llaves azules — reducir la cuantización abstracta a algo contable con los dedos.
- **Código de colores semántico fijo:** morado = llaves de anotación/ideas ("eigenstate of $L_z$"), rojo = tachones "0" y resultados clave, amarillo = recuadro para memorizar ($\hbar^2\ell(\ell+1)$), azul = notas.
- **Puente inter-capítulos anticipado:** la tabla bosones/fermiones en pleno §4.3 conecta hacia §5.1 (P3) y hacia el espín (L37) — "la MISMA álgebra sirve para todo momento angular".
- **Warm-up con recap:** re-enuncia $[L_x,L_y]$ de L34 (pág. 2) antes de avanzar — repetición espaciada.
- La figura de escalera (pág. 5) y su doble (pág. 14) son el recurso visual central; "all angular momentum is in the $z$-direction" como intuición física de los extremos.

## F. Importancia para el examen
- **P1 — DIRECTA:** esta clase ES el procedimiento evaluable del cap. 4: *derivar los autovalores de $L^2$ y $L_z$ con operadores escalera*. Cadena reproducible para el oral: $[L_z,L_\pm]=\pm\hbar L_\pm$ → $L_z(L_\pm|\ell m\rangle)=\hbar(m\pm1)(L_\pm|\ell m\rangle)$ → top/bottom rung ($L_\pm$ aniquila) → $\hbar^2\ell(\ell+1)$ → conteo $N=2\ell$ → $2\ell+1$ estados, $\ell\in\{0,\frac12,1,\ldots\}$.
- **Tarea 5 — la máquina:** 4.46 (matrices de $S_\pm$ para $s=3/2$) usa EXACTAMENTE la escalera de la pág. 14 (4 peldaños: $m=\pm\frac32,\pm\frac12$); 4.39/4.41/4.43/4.48 comparten la maquinaria.
- **P3 — fundamento anticipado:** primera aparición de la dicotomía bosones (enteros) / fermiones (semi-enteros) — la misma tabla reaparece en L37 y gobierna §5.1.1.
- **P2 — complementaria:** el conteo $2\ell+1$ es el germen de la degeneración $n^2$ del H.
- Conservación de $\langle\vec L\rangle$ para $V(r)$: respuesta tipo para "por qué el H central conmuta con $\vec L$" (versión estructural en L36).
- ⚠ **Erratas/deslices marcados:** (i) págs. 7/9/16: coeficientes de escalera sustituidos por autovalores de $L_z$ (los resultados finales no dependen de ello; los coeficientes correctos llegan en L37); (ii) pág. 13: "l = N − l" transcrito — lo correcto es $N=2\ell$; (iii) pág. 13: "photons"→$\ell=0$ (fotón $s=1$; los de $s=0$ son los piones — ídem L37 pág. 8); (iv) pág. 15: el paso $\frac{d}{dt}\hbar m=0$ (autovalor constante) transcrito como reemplazo por 0.
