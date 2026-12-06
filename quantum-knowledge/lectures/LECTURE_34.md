# LECTURE 34 — Momento angular: conmutadores, incertidumbre y operadores escalera

**Grupo de recepción:** 1 · **Archivo origen:** `20261029_145443_meeting_record.pdf` (16 págs.) · **Fecha de clase:** 2026-10-29 (14:54) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-07-L34.md`

## A. Identificación
- Número original de Lecture: **34** ("Lecture 34: Angular Momentum").
- Capítulo/tema: definición operatorial de $\vec L=\vec r\times\vec p$, álgebra de conmutadores, incertidumbre, $L^2$ y compatibilidad con $L_z$, introducción de los operadores escalera $L_\pm$.
- Griffiths relacionado: §4.3 (Angular Momentum; 1.ª ed. §4.3, 2.ª ed. §4.3.1–4.3.2).
- ⚠ Hueco de numeración: entre L30 (20-oct) y esta L34 hay **L31–L33 no entregadas**; entre L34 y L36 estaba L35, **recibida y analizada en el Grupo 3** (ver `lectures/LECTURE_35.md`). No se renumera nada.

## B. Objetivo pedagógico
- Punto de partida: "the angular momentum $\vec L=\vec r\times\vec p$ **is zero in 1D**" — motivar por qué el momento angular exige 3D.
- Conocimiento previo: operadores diferenciales (cap. 1–2), espectro del H con números cuánticos $\ell,m$ ya obtenidos (L28–L30), operadores escalera del oscilador (cap. 2.5 de Griffiths).
- Qué quiere demostrar: que $\vec L$ tiene una estructura algebraica (conmutadores) que determina qué se puede medir simultáneamente, y que $L_\pm$ conectan los estados $|\ell m\rangle$.
- Resultado al que llega: $[L_x,L_y]=i\hbar L_z$ (cíclicos); $\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2|\langle L_z\rangle|$; $[L^2,L_z]=0$ (comparten autoestados); $L_zL_\pm|\Psi\rangle=(\mu\pm\hbar)L_\pm|\Psi\rangle$; $|\langle L_z\rangle|\le\sqrt{\langle L^2\rangle}$.
- Propósito: la mecánica aquí es **álgebra de operadores** — calcular conmutadores explícitos con derivadas parciales, sin atajos.

## C. Reconstrucción del desarrollo de la clase
1. **Definición operatorial:** $\vec L=\vec r\times\vec p$, componentes $(L_x,L_y,L_z)=(yp_z-zp_y,\ zp_x-xp_z,\ xp_y-yp_x)$; con $\vec p=\frac\hbar i\vec\nabla$:
   $$\vec L=-i\hbar\left(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y},\ z\frac{\partial}{\partial x}-x\frac{\partial}{\partial z},\ x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\right)$$
2. **[Lₓ,L_y] explícito completo** (2 páginas de pizarrón): se expanden los productos de operadores diferenciales; las segundas derivadas mixtas se cancelan en pares (tachadas en rojo una a una con "0"); sobrevive $-\hbar^2(y\partial_x-x\partial_y)=\hbar^2\vec r\times\vec\nabla\cdot\hat k$ →
   $$[L_x,L_y]=i\hbar L_z$$
   *(El pizarrón se escribe como vector de términos; la transcripción conserva la expansión completa.)*
3. **Ciclicidad y consecuencia:** $[L_y,L_z]=i\hbar L_x$, $[L_z,L_x]=i\hbar L_y$ ⇒ $L_x,L_y,L_z$ **no conmutan** ⇒ sus autoestados son distintos; no comparten autoestados.
4. **Incertidumbre:** aplicando el principio de Heisenberg generalizado:
   $$\sigma_{L_x}^2\sigma_{L_y}^2\ge\left|\frac{[L_x,L_y]}{2i}\right|^2\Rightarrow\boxed{\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2|\langle L_z\rangle|}$$
5. **¿Y $L^2$?** $L^2=L_x^2+L_y^2+L_z^2$; como los componentes no conmutan, no se pueden medir simultáneamente dos o más componentes de $\vec L$.
6. **[L²,L_z]=0 (derivación completa):** $[L^2,L_z]=[L_x^2,L_z]+[L_y^2,L_z]+[L_z^2,L_z]$; con las identidades auxiliares $L_zL_x=i\hbar L_y+L_xL_z$ y $L_zL_y=-i\hbar L_x+L_yL_z$ (obtenidas de los conmutadores), se reordenan los productos:
   $$[L^2,L_z]=i\hbar(-L_xL_y-L_yL_x+L_xL_y+L_yL_x)=\boxed{0}$$
7. **Compatibilidad y números cuánticos:** $L^2$ y $L_z$ conmutan ⇒ comparten autoestados $|\ell m\rangle$ con
   $$L^2|\ell m\rangle=\hbar^2\ell(\ell+1)|\ell m\rangle,\qquad L_z|\ell m\rangle=\hbar m|\ell m\rangle$$
   *(la transcripción de la pág. 9 registra "iħℓ(ℓ+1)" — errata: es $\hbar^2\ell(\ell+1)$; coincide con lo corregido en pág. 12 y con L37.)* Por simetría cíclica $[L^2,L_x]=[L^2,L_y]=0$ ⇒ $[L^2,\vec L]=0$: "la magnitud y la dirección del momento angular conmutan; los componentes individuales no".
8. **Operadores escalera:** título manuscrito "Ladder operators" con la analogía explícita **"∴ to $\hat a_\pm=(\hat p\pm ixm\omega)$"** — referencia directa al oscilador armónico del cap. 2. Sea $L_\pm=L_x\pm iL_y$:
   - $[L_\pm,L_z]=[L_x,L_z]\pm i[L_y,L_z]=-i\hbar L_y\pm i(i\hbar L_x)=\mp\hbar L_\pm$
   - $[L_\pm,L^2]=0$ (los conmutadores con $L^2$ se anulan — flechas rojas con "0").
9. **Efecto de $L_\pm$ sobre $|\Psi\rangle$:** con $L_zL_x=L_xL_z+i\hbar L_y$ y $L_zL_y=L_yL_z-i\hbar L_x$:
   $$L_zL_\pm|\Psi\rangle=L_\pm(L_z\pm\hbar)|\Psi\rangle=(\mu\pm\hbar)\,L_\pm|\Psi\rangle$$
   ⇒ $L_\pm$ son operadores de subida/bajada que desplazan el autovalor de $L_z$ en $\pm\hbar$, **conservando** el de $L^2$ (por conmutar con ella).
10. **Diagrama de escalera** (figura clave de la sesión): niveles $\mu_0,\mu_0+\hbar,\ldots,\mu_{\max}$ con operadores $L_+$ subiendo; "top rung" anotado; $\mu_{\max}=\mu_0+n_{\max}\hbar$; y la cota física $\Rightarrow|\langle L_z\rangle|\le|\langle L^2\rangle|^{1/2}$ ($\vec L\cdot\hat k\le|\vec L|$).

## D. Comparación con Griffiths
- Cap./sección: **§4.3 completa** (1.ª ed. §4.3; 2.ª ed. §4.3.1 "commutators" y arranque de la escalera).
- Coincidencias: definición de $\vec L$, cálculo de $[L_x,L_y]$, incertidumbre $\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2|\langle L_z\rangle|$ (Eq. 4.100 2.ª ed.), $[L^2,L_z]=0$, la escalera, "top rung", la cota $|\langle L_z\rangle|\le\sqrt{\langle L^2\rangle}$.
- **Diferencias:**
  1. Griffiths calcula $[L_x,L_y]$ en **media página** ("it takes half an hour"); el profesor lo expande completo en 2 páginas — quiere que se VEA la cancelación término a término.
  2. Griffiths introduce $L_\pm$ inmediatamente en notación de Dirac y deriva $L_\pm|\ell m\rangle=A_\pm|\ell m\pm1\rangle$ de golpe; el profesor primero trabaja con $|\Psi\rangle,\mu$ genéricos — los autovalores del espectro los deriva en **L35** (recibida en Grupo 3: rung superior/inferior → $\hbar^2\ell(\ell+1)$) y los coeficientes $A_\pm$ quedan para **L37**.
  3. La analogía explícita con $a_\pm$ del oscilador: Griffiths la menciona de pasada; el profesor la escribe en el pizarrón.
  4. Erratas propias: "iħℓ(ℓ+1)" (transcrito) en vez de $\hbar^2\ell(\ell+1)$.
- Confianza de la correspondencia: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **Del operador al álgebra:** primero la definición explícita como operadores diferenciales, después la estructura algebraica — quiere que el álgebra se ganen, no que se postule.
- **Tachones en rojo con "0"** para cada cancelación — hace visible el "trabajo sucio" del conmutador.
- **Conexiones inter-capítulos explícitas:** L± ↔ a± del oscilador (cap. 2), "Recall ⟨Lz⟩ es la componente z del momento angular total".
- **Idea:** escribe "Idea:" como etiqueta manuscrita para los pasos conceptuales clave (compartir autoestados, números cuánticos).
- Los recuadros amarillos marcan los resultados que hay que memorizar; el resto del pizarrón es el camino.
- English técnico + explicación en español (patrón de todo el curso).

## F. Importancia para el examen
- **P1 (3D) — DIRECTA:** el formalismo de momento angular es el corazón de la estructura $\Psi=R Y_\ell^m$ de P1/P2: qué se puede medir simultáneamente y por qué $L^2,L_z$ etiquetan los estados.
- **P2 — complementaria-directa:** justifica que $|n\ell m\rangle$ sean autoestados comunes de $H,L^2,L_z$ (ver L36 para el cierre).
- Procedimientos que podrían necesitar: calcular un conmutador de operadores diferenciales paso a paso; derivar la relación de incertidumbre; razonar la escalera y la cota $|\langle L_z\rangle|\le\sqrt{\langle L^2\rangle}$.
- **Señales para las tareas: esta clase ES la maquinaria de Tarea 5 (4.39–4.46):** 4.39 (matrices de $L_x,L_y$ en la base $Y_\ell^m$), 4.41 (conmutadores pedidos), 4.43, 4.46 (matrices de $S_\pm$ para $s=3/2$ — exactamente $L_\pm|\ell m\rangle$ con la fórmula de autovalores que se completa en L37).
- ⚠ Erratas de transcripción marcadas: "iħℓ(ℓ+1)" → $\hbar^2\ell(\ell+1)$.
