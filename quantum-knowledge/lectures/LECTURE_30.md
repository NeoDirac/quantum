# LECTURE 30 — Átomo de H: cuantización, espectro y funciones de onda con Laguerre

**Grupo de recepción:** 1 · **Archivo origen:** `20261020_150224_meeting_record.pdf` (8 págs.) · **Fecha de clase:** 2026-10-20 (15:02) · **Analizada:** 2026-12-06
**Estado:** completa (una página del registro, la 6, es papel en blanco) · **Transcripción VLM:** `transcripts/TRANS-06-L30.md`

## A. Identificación
- Número original de Lecture: **30** ("Lecture 30: H atom").
- Capítulo/tema: cierre de la solución del hidrógeno — terminación de la serie, cuantización de la energía, diagrama de niveles con degeneración $(n,\ell,m)$, ecuación de Laguerre asociada y función de onda completa $\Psi_{nlm}$.
- Griffiths relacionado: §4.2 (1.ª ed.: espectro y funciones radiales del H).

## B. Objetivo pedagógico
- Punto de partida: la relación de recursión de L29/L26-hilo: $a_{k+1}=\frac{2a_k[k+\ell+1-\rho_0/2]}{(k+1)[k+2(\ell+1)]}$ (forma ya reescrita).
- Conocimiento previo: Frobenius de L29 + el argumento de divergencia ($v\sim e^{2\rho}$ si la serie no termina, visto al final de rec05).
- Qué quiere demostrar: que la exigencia de normalización **cuantiza la energía** y que la parte polinómica resultante es un polinomio de Laguerre asociado (¡identificable en un manual!).
- Resultado al que llega: $E_n=-\frac{Ryd}{n^2}=-\frac{Ha}{2n^2}$, $E_1=-13.6$ eV, degeneración por nivel, y
  $$\Psi_{nlm}=N\,e^{-r/na_0}\left(\frac{2r}{na_0}\right)^{\ell}L_{n-\ell-1}^{2\ell+1}\!\left(\frac{2r}{na_0}\right)Y_\ell^m(\theta,\varphi)$$
- Propósito de los procedimientos: mapear la ODE de $v$ a la forma canónica de Laguerre asociada — estrategia "identifica la ecuación en el handbook" en vez de resolver desde cero.

## C. Reconstrucción del desarrollo de la clase
1. **Terminación de la serie:** si $v$ es serie infinita, $u$ diverge para $\rho\gg1$ ⇒ truncar tras un número finito de términos: $k+\ell+1-\rho_0/2=0$ ⇒ $\rho_0=2k+2(\ell+1)$, y definiendo $n\equiv k+\ell+1$:
   $$\rho_0=2n,\qquad n\in\mathbb N$$
   *(la transcripción de la pág. 1 registra "ρ₀ = n" en una caja; la pág. 3 corrige: **ρ₀=2n** — es la forma correcta y la que se usa después).*
2. **Cuantización de la energía:** de $\rho_0=\frac{me^2}{2\pi\epsilon_0\hbar^2K}$ con $K=\sqrt{-2mE}/\hbar$:
   $$E=-\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2(k+\ell+1)^2}=-\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2}\frac1{n^2}=-\frac{Ha}{2n^2}=-\frac{Ryd}{n^2}$$
   con **Hartree** $=\frac{me^4}{(4\pi\epsilon_0)^2\hbar^2}=2\,$Rydberg.
3. **Estado base y diagrama de niveles:** $E_1=-\frac{Ha}{2}=-Ryd\approx-13.6$ eV; $E_n=E_1/n^2$. Diagrama con ejes $n=1,2,3$: cada nivel con sus subniveles $(\ell,m)$:
   - $n=3$: $\ell=0$ ($m=0$); $\ell=1$ ($m=0,\pm1$); $\ell=2$ ($m=0,\pm1,\pm2$) → **3d**;
   - $n=2$: $\ell=0$ → **2s**; $\ell=1$ → **2p$_x$, 2p$_y$, 2p$_z$** (anotando $Y_1^0$, $Y_1^{\pm1}$);
   - $n=1$: $\ell=0$ → **1s**, $-13.6$ eV.
   *(Transcrito "n = k + l + ℓ" — lectura dudosa; el correcto es $n=k_{\max}+\ell+1$.)*
4. **Identificación con Laguerre:** la ODE de $v$ con $\rho_0=2n$:
   $$\rho v''+2(\ell+1-\rho)v'+2[n-\ell-1]v=0$$
   Con la sustitución $m\to\ell+1$ se compara con la forma canónica → $v(\rho)=L_n^m(2\rho)$ (forma genérica; la específica correcta se fija en el paso 6).
5. **Pantalla compartida del manual:** el profesor muestra en pantalla **Spiegel — *Mathematical Handbook* (Schaum's)**, pág. de "Associated Laguerre Polynomials": $L_n^m(x)=\frac{d^m}{dx^m}L_n(x)$, $L_n^0=L_n$, $L_n^m(x)=0$ si $m>n$; y "Laguerre Polynomials": $L_n(x)=e^x\frac{d^n}{dx^n}(x^ne^{-x})$, con el ejemplo $L_3(x)=-x^3+9x^2-18x+6$. *(Página 6 del registro: hoja en blanco; pág. 5 y 7: capturas del visor de .djvu del manual — el recuadro amarillo dibujado a mano sobre $L_n^m=d^mL_n/dx^m$ es del profesor marcando la definición en pantalla.)*
6. **Función de onda completa:** $\psi_{nlm}=R_{nlm}Y_\ell^m=N\frac{u(r)}{r}Y=N\chi\rho^{\ell+1}e^{-\rho}v(\rho)Y$ — **corrección en rojo en el pizarrón**: el exponente correcto de $\rho$ para $R=u/r$ es $\ell$ (no $\ell+1$):
   $$\psi_{nlm}=N\chi\,\rho^{\ell}e^{-\rho}L_{n-(\ell+1)}^{2\ell+1}(2\rho)\,Y_\ell^m(\theta,\varphi)$$
7. **Cierre con escalas físicas:** $\chi=\sqrt{-2mE}/\hbar=1/(na_0)$ → $2\rho=2\chi r=\frac{2r}{na_0}$; $a_0$ = unidad de longitud en a.u. (un Bohr):
   $$\boxed{\Psi_{nlm}\equiv N\,e^{-\frac{r}{na_0}}\left(\frac{2r}{na_0}\right)^{\ell}L_{n-\ell-1}^{2\ell+1}\!\left(\frac{2r}{na_0}\right)Y_\ell^m(\theta,\varphi)}$$

## D. Comparación con Griffiths
- Cap./sección: §4.2 (1.ª ed.: espectro y radial; 2.ª ed.: §4.2.1–4.2.2, Eq. 4.70–4.85).
- Coincidencias: terminación $\rho_0=2n$; $E_n$ idéntica; la degeneración por niveles con $(\ell,m)$; $\psi$ con Laguerre $L_{n-\ell-1}^{2\ell+1}(2\rho)$; $2\rho=2r/(na_0)$ — seguimiento casi 1:1.
- **Diferencias:**
  1. Griffiths calcula la constante de normalización explícita ($N$ con todos los factoriales); el profesor la deja como $N$ (se apoya en el manual).
  2. Griffiths discute la degeneración **$n^2$** y su origen accidental (simetría de Coulomb); el profesor muestra los subniveles en el diagrama pero no explicita el conteo $n^2=\sum_\ell(2\ell+1)$.
  3. El profesor usa unidades Ha/Ryd de forma explícita (perfil de química computacional/materiales).
  4. Convención de ángulos del profesor (φ polar/θ azimutal) — como siempre.
- Confianza de la correspondencia: **alta**.

## E. Metodología del profesor (aportes de ESTA clase)
- **El manual en pantalla:** comparte pantalla con Spiegel/Schaum's para identificar los polinomios — confirma el patrón de L28 ("Schaum's Handbook" citado): el profesor distingue rigurosamente qué se deriva y qué se **identifica** en un manual de referencia.
- **Se autocorrige en pizarrón** (el exponente $\ell+1\to\ell$ tachado en rojo): la corrección es parte de la clase, no se oculta.
- **Anclas numéricas:** $-13.6$ eV, Ha = 2 Ryd, $a_0$ = "un Bohr".
- **Diagrama de niveles con notación espectroscópica** (1s, 2p$_x$, 2p$_y$, 2p$_z$, 3d) — puente hacia química.
- El registro contiene una página en blanco (pág. 6) — el ritmo de la clase admite pausas/hojas de apoyo no escritas.

## F. Importancia para el examen
- **P2 (hidrógeno) — DIRECTA y central:** es LA clase del espectro: $E_n=-Ryd/n^2$, $n=k_{\max}+\ell+1$, degeneración, y la forma completa de $\Psi_{nlm}$. En el oral del "modelo simple del H" hay que reproducir exactamente esta cadena: terminación → $\rho_0=2n$ → $E_n$ → $\Psi$ con Laguerre.
- **P1 (3D) — complementaria:** cierra el problema central 3D por excelencia.
- Procedimientos que podrían necesitar: argumento de terminación de serie; conteo de degeneración; identificación de polinomios de Laguerre asociados; unidades Ryd/Ha/eV.
- Señales para las tareas: 4.39–4.53 usan $E_n$, $n^2$-degeneración, y $\Psi_{nlm}$ explícitos (p. ej. escribir $\psi_{210}$, $\psi_{100}$); 5.27/5.29/5.30 cuentan estados del H — todo nace aquí.
- ⚠ Erratas de transcripción marcadas: "ρ₀=n" (pg.1) vs correcto $\rho_0=2n$ (pg.3); "n=k+l+ℓ" vs correcto $n=k_{\max}+\ell+1$; exponente corregido en vivo $\ell+1\to\ell$.
