# LECTURE 29 — Átomo de H en 3D: asintóticos, Frobenius y la serie de recursión

**Grupo de recepción:** 1 · **Archivos origen:** `20261019_190749_meeting_record.pdf` (13 págs., 19-oct tarde) **+ `20261020_133555_meeting_record.pdf` (13 págs., 20-oct mañana) — DOS grabaciones de la MISMA Lecture 29** (el profesor re-impartió la clase; contenido casi idéntico). · **Analizada:** 2026-12-06 · **ACTUALIZACIÓN Grupo 2:** recibida una **TERCERA grabación** de esta misma Lecture — archivo `Lecture 29.1.pdf` (13 págs., sin fecha en el nombre), transcrita en `transcripts/TRANS-19-L29-TER.md`. Contenido idéntico en estructura (asintóticos → ansatz → Frobenius → recursión → "diverges!"); aporta MÁS detalle algebraico en la sustitución del ansatz (la doble derivada expandida término a término, 9 términos reagrupados en v, v′, v″) y en el reindexado de Frobenius ($a_{k+1}$); confirma todo lo ya analizado — sin contradicciones. Análisis permanece unificado aquí.
**Estado:** completa · **Transcripciones VLM:** `transcripts/TRANS-04-L29.md` (grabación A) y `transcripts/TRANS-05-L29-DUP.md` (grabación B) y `transcripts/TRANS-19-L29-TER.md` (tercera grabación, Grupo 2)

## A. Identificación
- Número original de Lecture: **29** ("Lecture 29: H atom in 3D", pág. 2 del registro).
- Pág. 1 del registro: **continuación del hilo de la Assignment 4** (arquitectura del software: bloques "User Interface" ↔ "TISE" ↔ "Graphical Display" + "Interpolator"; conversiones $a_0\times0.529177=\text{Å}$, $\text{Ha}\times27.211386=\text{eV}$; "pickle file"; unidades del usuario eV/Å frente a a.u. internas) — ~10 min del inicio de la sesión son de la tarea de código de L26.
- Tema central: solución radial del hidrógeno — análisis asintótico en $\rho\to\infty$ y $\rho\to0$, ansatz $u=\rho^{\ell+1}e^{-\rho}v$, **método de Frobenius**, relación de recursión.
- Griffiths relacionado: §4.2 (1.ª ed.: "The Hydrogen Atom", radial + espectro).

## B. Objetivo pedagógico
- Punto de partida: la TISE$_\rho$ de L28: $u''(\rho)=\left[1-\frac{\rho_0}{\rho}+\frac{\ell(\ell+1)}{\rho^2}\right]u$.
- Conocimiento previo: asintótico $u\sim e^{-\rho}$ del cierre de L28; experiencia con series de potencias (oscilador armónico, cap. 2).
- Qué quiere demostrar: que la solución analítica exige imponer comportamiento asintótico correcto en ambos extremos y que la serie de potencias (Frobenius) hereda del asintótico la estructura $u=\rho^{\ell+1}e^{-\rho}v$.
- Resultado al que llega: la relación de recursión de los $a_k$ y su análisis de convergencia — la puerta de la cuantización de la energía (que cierra en la sesión siguiente).
- Propósito: mostrar que "resolver" una ODE de física real = asintóticos + serie + criterios de convergencia, no fórmulas cerradas.

## C. Reconstrucción del desarrollo de la clase
1. **Repaso del estado:** $\hat{\mathcal H}_{\text{Bohr}}=-\frac{\hbar^2}{2m}\nabla^2-\frac{e^2}{4\pi\epsilon_0 r}$ (nota lateral: "Bohr–Oppenheimer approx, H-atom Hamiltonian"); $V(r)$ sin dependencia angular → $\Psi=R_{nlm}(r)Y_\ell^m(\theta,\varphi)$, $u_{nlm}=rR_{nlm}$; TISE$_\rho$ con $\rho=\chi r$, $K=\sqrt{2mE}/\hbar$ (transcrito; el correcto es $\sqrt{2m|E|}/\hbar$, $E<0$ en estados ligados), $\rho_0=\frac{me^2}{2\pi\epsilon_0\hbar^2 K}=\frac2\chi$ en a.u.
2. **Asintótico $\rho\gg\rho_0$:** $u''\approx u$ → $u=Ce^{\rho}+De^{-\rho}$; llave morada bajo $Ce^{\rho}$: **"blows up!"** → $C=0$; $u\sim De^{-\rho}$.
3. **Analogía explícita con el pozo finito (cap. 2):** "sol'n for a finite □ well outside the well" — $u(r)\sim De^{-\chi r}$, $xr\gg1$ (gráfica del decaimiento exponencial fuera del pozo, profundidad $-V_0$). El profesor conecta el asintótico del H con física ya vista.
4. **Asintótico $\rho\ll1$ (cerca del núcleo):** el término dominante es $\frac{\ell(\ell+1)}{\rho^2}$ (para $\ell\neq0$; anotado en rojo "dominates"): $u''\approx\frac{\ell(\ell+1)}{\rho^2}u$ → $u(\rho)=A\rho^{\ell+1}+B\frac{1}{\rho^\ell}$; el término $\rho^{-\ell}$ diverge en el origen → $B=0$ → $u\sim A\rho^{\ell+1}$.
5. **Ansatz maestro** (con la figura del eje con las dos flechas $u\sim\rho^{\ell+1}$ y $u\sim e^{-\rho}$):
   $$u(\rho)=\rho^{\ell+1}e^{-\rho}v(\rho)\quad(*)$$
6. **Sustitución completa de (*) en la TISE:** dos páginas de algebra explícita (derivadas de producto paso a paso — la transcripción conserva la expansión completa) llegando a:
   $$\rho\,v''+2(\ell+1-\rho)v'+(\rho_0-2(\ell+1))v=0$$
7. **"Frobenius' Method"** (título manuscrito): $v=\sum_{k=0}^\infty a_k\rho^{k+\alpha}$, $a_0\neq0$; sustituir y reagrupar potencias:
   - **Ecuación indicial** (término $\rho^{\alpha-1}$): $a_0\,\alpha\left(\alpha-1+2(\ell+1)\right)=0$ → $\alpha=0$ o $\alpha=1-2\ell-2=-(2\ell+1)$ (recuadro amarillo).
   - **Relación de recursión:**
   $$a_{k+1}=\frac{-a_k\left[\rho_0-2(k+\alpha+\ell+1)\right]}{(k+1+\alpha)(k+\alpha+2(\ell+1))}$$
8. **Selección de raíz indicial:** con $\alpha=-(2\ell+1)$: $v=\frac{1}{\rho^{2(\ell+1)}}\sum a_k\rho^k$ → $u=\frac{e^{-\rho}}{\rho^{\ell+1}}\sum a_k\rho^k$ (ambas grabaciones transcriben "R(ρ)=ρ·u(ρ)" — lectura dudosa: el correcto es $R=u/r\sim u/\rho$; la 2.ª grabación anota la razón del rechazo en morado: **"diverges for $\ell\neq0$ as $\rho\to0^+$" → "α=−(2ℓ+1) is not a well-behaved sol'n"**) → **se descarta**. Con $\alpha=0$: $v=\sum a_k\rho^k$ → $u=\rho^{\ell+1}e^{-\rho}\sum a_k\rho^k$, anotado "well-behaved for $\rho\to0^+$" ✓.
9. **Análisis de la recursión con $\alpha=0$:**
   $$a_{k+1}=\frac{-a_k\left[\rho_0-2(k+\ell+1)\right]}{(k+1)(k+2\ell+2)}$$
   Para $k$ grande: $a_{k+1}\approx\frac{2}{k+1}a_k$ → la serie se comporta como $e^{2\rho}$ — **confirmado con la 2.ª grabación (rec05, pág. 13), que lo escribe limpio y completo:**
   $$a_{k+1}=\frac{2a_k\left[1+\frac{\ell+1-\rho_0/2}{k}\right]}{(k+1)\left[1+\frac{2\ell+2}{k}\right]}\sim\frac{2a_k}{k+1}\Rightarrow a_{k+1}\sim\frac{2^{k+1}a_0}{(k+1)!}\Rightarrow v(\rho)\simeq a_0\sum\frac{(2\rho)^k}{k!}=a_0e^{2\rho}$$
   con lo cual $u(\rho)\sim\rho^{\ell+1}e^{-\rho}e^{2\rho}=\rho^{\ell+1}e^{+\rho}$ — llave morada **"diverges!"** — idéntico al argumento de Griffiths §4.2. (La 1.ª grabación transcribió "$(−1)^k/(k+1)!$" — errata de lectura del VLM, corregida con la 2.ª grabación.) El caso explorado explícito: $\ell=0$, $a_{k+1}=\frac{-a_k(\rho_0-2k-2)}{(k+1)(k+2)}$.
   *(Punto de partida de la sesión siguiente: la serie debe terminar para que $u$ sea normalizable → $\rho_0=2n$ → cuantización.)*

## D. Comparación con Griffiths
- Cap./sección: **§4.2.1 (ecuación radial, 2.ª ed.) / §4.2 (1.ª ed.)** — correspondencia casi 1:1 en contenido técnico.
- Coincidencias: asintóticos $e^{-\rho}$ y $\rho^{\ell+1}$; ansatz $u=\rho^{\ell+1}e^{-\rho}v$; ecuación $\rho v''+2(\ell+1-\rho)v'+(\rho_0-2\ell-2)v=0$; análisis de series; (en Griffiths, a continuación: terminación de la serie y $\rho_0=2n$).
- **Diferencias:**
  1. El profesor **nombre el método "Frobenius"** explícitamente y arrastra el exponente general $k+\alpha$ con análisis de la ecuación indicial; Griffiths usa serie simple ($\alpha=0$ implícito).
  2. Griffiths analiza la divergencia como $v\sim e^{2\rho}$ desde la recursión (a_{k+1}/a_k → 2/(k+1)); el pizarrón transcrito parece escribir una comparación equivalente con signo dudoso (ver C.9).
  3. El profesor explicita la raíz indicial espuria α=−(2ℓ+1) y la rechaza por divergencia; Griffiths no la discute (toma directamente la regular).
  4. Convención de ángulos invertida (ya documentada) y simbología duplicada κ/χ/K para la misma constante.
  5. Griffiths 1.ª ed. llega hasta $\rho_0=2n$ y $E_n$ EN LA MISMA sección; aquí la cuantización queda para la siguiente sesión — ritmo más pausado, más pasos intermedios en pizarrón.
- Confianza de la correspondencia: **alta** (con la salvedad de C.9 marcada).

## E. Metodología del profesor (aportes de ESTA clase)
- **"Blows up!"** como marca verbal-física para descartar soluciones: el criterio no es "no me gusta" sino divergencia física.
- **Analogías con cap. 2** (pozo finito) para aterrizar cada asintótico.
- **Método de Frobenius con ecuación indicial explícita** — muestra la maquinaria matemática completa, no solo la raíz útil.
- **Algebra en pizarrón completa** (la sustitución de (*) ocupa 2 páginas del registro sin saltos).
- **Gestión de la sesión multitarea:** abre con la arquitectura de software de la Assignment 4 (unidades eV/Å ↔ a.u., pickle, interpolador) y luego pasa al H — integra la tarea de código dentro de la clase teórica.
- Colores: morado para anotaciones de estructura, rojo para "dominates"/divergencias, recuadro amarillo para el resultado indicial clave.

## F. Importancia para el examen
- **P2 (hidrógeno) — DIRECTA y central:** esto ES la solución radial del H. En un oral sobre el H simple hay que reproducir: asintóticos (2), ansatz (5), la ODE de $v$ (6), Frobenius/recursión (7–8) y el argumento de terminación (9).
- **P1 (3D) — complementaria:** los asintóticos y el potencial efectivo vienen de L28; esta sesión es la profundización radial.
- Procedimientos que podrían necesitar: análisis asintótico sistemático de una ODE; ansatz de factorización del comportamiento asintótico; Frobenius con indicial; análisis de convergencia de la recursión.
- Señales para las tareas: 4.39–4.53 — en especial la estructura $\rho^{\ell+1}e^{-\rho}\times\text{polinomio}$ aparece en todos los incisos sobre funciones de onda del H; 5.27/5.29/5.30 (estadística cuántica) heredan el conteo de estados $(n,\ell,m)$ que esta maquinaria produce.
- ⚠ Errores de transcripción marcados: "K=√(2mE)/ħ" debe ser √(2m|E|); "R(ρ)=ρ·u(ρ)" debe ser $R\sim u/\rho$; "$a_{k+1}\sim(-1)^k/(k+1)!$" probablemente "$a_k\sim2^k/k!$". Verificar con el original en `_raw/grupo-1/` antes de usar en el app.
