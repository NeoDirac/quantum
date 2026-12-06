# LECTURE 44 — Fuerzas de intercambio (cierre) + espín⊗espacio + arranque del helio (§5.2.1)

**Grupo de recepción:** 2 · **Archivo origen:** `20261126_145729_meeting_record.pdf` (5 págs., 26-nov — PDF con xref dañado, reconstruido por pdftoppm; 5 páginas legibles) · **Fecha de clase:** 2026-11-26 (14:57) · **Analizada:** 2026-12-06
**Estado:** completa · **Transcripción VLM:** `transcripts/TRANS-16-L44.md`

## A. Identificación
- Número original de Lecture: **44** ("Lecture 44: Exchange Forces").
- Capítulo/tema: cierre de las fuerzas de intercambio (la caja (3) fermiones de L43); **espín⊗espacio** para el electrón completo ($\Psi(\vec r)\chi(s)$ — singlete ↔ espacial simétrica, triplete ↔ espacial antisimétrica); **una figura puente a física de materiales** (espectroscopía XPS: $\phi_{vac}$, $\varepsilon_F$, $1s$); y el **arranque del átomo de helio** (Hamiltoniano completo + estado base espacial).
- Griffiths relacionado: **§5.1.2 "Exchange Forces" (cierre) + §5.2.1 "Helium" (arranque)** (1.ª ed., pp. 183–192). La pág. 4 es una **captura del propio PDF del libro que el profesor comparte en pantalla** ("Griffiths - Introduction to Quantum Mechanics (p. 201 of 408)", zoom 210%) — prueba directa de que el curso usa la 1.ª ed.

## B. Objetivo pedagógico
- Punto de partida: la tabla de tres casos de L43 — falta el cierre de fermiones y la interpretación física.
- Conocimiento previo: singlete/triplete de L40; las fórmulas $\Psi_\pm$ de L42/L43.
- Qué quiere demostrar: (i) que el término de intercambio se traduce en "fuerza" — atractiva para bosones, **repulsiva para fermiones** (con el signo +); (ii) que para el electrón COMPLETO (espín+espacio) la antisimetría TOTAL puede recaer sobre la parte espín (singlete) o la parte espacial (triplete) — la dicotomía que gobierna el helio y el enlace covalente; (iii) el Hamiltoniano del helio con $V_{ee}$ como término problema.
- Resultado al que llega: la regla **singlete⇒espacial(+), triplete⇒espacial(−)** con los diagramas de niveles; $H_{He}$ con $V_{en}$, $V_{ee}$ etiquetados; el estado base espacial $\Psi=\psi_{100}(r_1)\psi_{100}(r_2)$ (simétrico, singlete) $\propto e^{-2(r_1+r_2)/a_0}$.
- Propósito: pasar de "estadística" a QUÍMICA: el helio es el primer sistema donde la antisimetría decide la estructura.

## C. Reconstrucción del desarrollo de la clase
1. **Cierre de la caja (3) (pág. 1):** para $n\ne n'$: $\langle(x_1-x_2)^2\rangle=\langle\Delta x^2\rangle_d\mp2|\langle x\rangle_{nn'}|^2$ con las etiquetas **Bosons (−: más cerca = atractiva)** / **Fermions (+: más lejos = repulsiva)** (flecha roja al ∓). Para $n=n'$: bosones = distinguibles; **fermiones = 0** (el estado no existe).
2. **Espín + espacio (pág. 2):** "to describe completely the state of an electron, we must consider both its spin state and its spatial distribution": $\Psi(\vec r)\chi(s)$ — **Singlet** $\chi(s_1,s_2)=\frac{|↑↓\rangle-|↓↑\rangle}{\sqrt2}=|0\,0\rangle$ **antisimétrico** ⇒ $\Psi(\vec r_1,\vec r_2)$ **simétrica**; **Triplet** $\{|11\rangle,|10\rangle,|1,-1\rangle\}$ **simétrico** ⇒ $\Psi$ **antisimétrica** (anotación manuscrita por cada caso). **Diagramas de niveles**: singlet con dos electrones en el mismo nivel $n$ (↑↓ en $n$); triplet $|11\rangle$/$|1,-1\rangle$/$|10\rangle$ con un electrón en $n$ y otro en $n+1$ (flechas ↑↑, ↓↓, ↑↓ — anotaciones "this"/"this" señalando las dos configuraciones de $|10\rangle$).
3. **[Figura puente XPS] (pág. 3):** diagrama de niveles de un sólido: nivel de vacío $\phi_{vac}$, $\varepsilon_F$ (nivel de Fermi — primera aparición del concepto, prepara L46/L47), niveles ocupados con ↑↓, el $1s$ abajo; fotón $\hbar\omega$ incidente que expulsa un electrón con K.E. → **$\phi_{vac}-E_{1s}=\hbar\omega_{XPS}-K.E.$** (espectroscopía de fotoemisión). [Aside de física de materiales — extra-Griffiths.]
4. **[Pantalla compartida del libro] (pág. 4):** captura de la p. 201 del PDF de Griffiths (§5.2.1 Helium): $H=\{-\frac{\hbar^2}{2m}\nabla_1^2-\frac{1}{4\pi\epsilon_0}\frac{2e^2}{r_1}\}+\{-\frac{\hbar^2}{2m}\nabla_2^2-\frac{1}{4\pi\epsilon_0}\frac{2e^2}{r_2}\}+\frac{1}{4\pi\epsilon_0}\frac{e^2}{|\vec r_1-\vec r_2|}$ [Ec. 5.27 del libro] — con el término final **encerrado en recuadro amarillo y la anotación manuscrita en rojo "$V_{ee}(\vec r_1,\vec r_2)$"**; "It is this last term that causes all the problems"; si se IGNORA, separa: $\psi(\vec r_1,\vec r_2)=\psi_{nlm}(\vec r_1)\psi_{n'l'm'}(\vec r_2)$ [5.28] con $a_0/2$ y $4\times$ Bohr. *(⚠ NOTA CRÍTICA: los números [5.27]/[5.28]/[5.29] que aparecen aquí son ECUACIONES de la sección del helio del libro — NO confundir con los PROBLEMAS 5.27/5.29/5.30 de la Assignment 6 del examen; son coincidencia numérica de dos numeraciones distintas.)*
5. **El helio a mano (pág. 5):** $\mathcal H(\vec r_1,\vec r_2)=-\frac{\hbar^2}{2m}\nabla_1^2-\frac{\hbar^2}{2m}\nabla_2^2-\frac{Ze^2}{4\pi\epsilon_0r_1}-\frac{Ze^2}{4\pi\epsilon_0r_2}+\frac{e^2}{4\pi\epsilon_0|\vec r_1-\vec r_2|}$, $\mathcal H_{He}$ con $Z=2$ — llaves: "K.E. electron 1/2", "$V_{en}$ 1st/2nd electron-nucleus attractive", "$V_{ee}$ electron-electron repulsive"; diagrama con núcleo $+2e$ y $\vec r_1,\vec r_2,\vec r_1-\vec r_2$ ("He atom"). Reorganizado como **dos Hamiltonianos hidrogenoides ($Z=2$) + repulsión** ("hydrogenic atom (Z=2) hamiltonian"). $\Psi(\vec r_1,\vec r_2)=\psi_{nlm}(\vec r_1)\psi_{n'l'm'}(\vec r_2)$ (simétrica) "in singlet state"; estado base: $\chi(s)=|0\,0\rangle$ singlete *(transcrito "|100⟩" — errata)*, $\psi_{100}(r)=\frac{Z^{3/2}}{\sqrt{\pi a_0^3}}e^{-Zr/a_0}$ ("1s" — el exponente con Z) ⇒ $\Psi(\vec r_1,\vec r_2)=\psi_{100}(r_1)\psi_{100}(r_2)=\frac{Z^3}{\pi a_0^3}e^{-2(r_1+r_2)/a_0}\overset{Z=2}{=}\frac{8\,e^{-2(r_1+r_2)/a_0}}{\pi a_0^3}$. *(Errata de transcripción: en $\psi_{100}$ se perdió el Z del exponente; la línea final con $e^{-2(\cdot)}$ confirma que es $e^{-Zr/a_0}$.)*

## D. Comparación con Griffiths
- Cap./sección: §5.1.2 (cierre) + §5.2.1 (arranque) — la clase ESTÁ CONSTRUIDA SOBRE el libro literalmente (pantalla compartida de la p. 201 del PDF 1.ª ed.).
- **Coincidencias:** el desarrollo del helio ($V_{ee}$ como problema, hidrogenoides $Z=2$, $\psi_{100}$) es el del libro; singlete/triplete ↔ espacial simétrica/antisimétrica es la discusión del libro (pp. 190–192, incluida la conexión con el enlace covalente).
- **Diferencias:**
  1. **XPS (pág. 3):** fotoemisión, $\varepsilon_F$, $\phi_{vac}$ — NO está en Griffiths (física de superficie/materiales del profesor — y ANTICIPA el nivel de Fermi de L46/L47: pedagógicamente preparatorio).
  2. El profesor etiqueta los términos del H del helio con nombres físicos ($V_{en}$, $V_{ee}$) — el libro los describe en prosa; la anatomía etiquetada conecta con el Coulomb many-body de L27 (MISMA notación).
  3. La regla espín↔espacio la da con diagramas de niveles con flechas de espín — más visual que el libro.
- Confianza: **alta** (con la pantalla del libro como evidencia directa de edición).

## E. Metodología del profesor (aportes de ESTA clase)
- **El libro proyectado en pantalla y anotado EN VIVO** (recuadro amarillo sobre $V_{ee}$ + anotación manuscrita en rojo) — el profesor usa el PDF del libro como pizarrón extendido [misma práctica que L30 con el Schaum's; ahora con el propio Griffiths — y queda registrado QUÉ página (201)].
- **Estructura "cierre de caso pendiente → puente visual (XPS) → tema nuevo (He)"** — la sesión corta (5 págs.) es un pivote entre capítulos.
- **Anatomía del Hamiltoniano con llaves** ($V_{en}$, $V_{ee}$) — transferencia de notación many-body entre L27 y el cap. 5.
- **Diagramas de niveles con flechas de espín** para singlete/triplete — el lenguaje de "ocupación" que luego será el llenado de bandas de L46.
- El humor del profesor: caricaturas didácticas (L39: personaje señalando la banda d; L46: el peine para el delta-comb).

## F. Importancia para el examen
- **P3 — DIRECTA (cierre del fundamento):** la regla **singlete⇒espacial simétrica / triplete⇒espacial antisimétrica** es la instrucción OPERATIVA que conecta espín con la antisimetría total — pregunta típica del oral P3: "¿por qué el estado base del helio es singlete con espacial simétrica?" (porque la espacial simétrica permite ambos electrones en 1s minimizando la energía; la espín debe compensar).
- **P1/P2 — complementaria** (el H del helio reutiliza todo el cap. 4: hidrogenoides con $Z=2$).
- **Cadena evaluable:** antisimetría total ⇒ (espín antisim ↔ espacial sim) / (espín sim ↔ espacial antisim) ⇒ helio base = $\psi_{100}(r_1)\psi_{100}(r_2)$ singlete.
- **Señales para las tareas:** el helio de §5.2.1 es el contexto de varios problemas 5.2x; $\varepsilon_F$ y el diagrama de ocupación preparan 5.30 (Fermi energy 2D); ver el aviso de numeración (ecuaciones vs problemas) en §C.4.
- ⚠ Erratas de transcripción marcadas: "|100⟩" (singlete) = $|0\,0\rangle$; $e^{-r/a_0}$ debe ser $e^{-Zr/a_0}$ (confirmado por la línea $Z=2$); "Interpolater" (ortografía del profesor). Ninguna afecta el análisis.
