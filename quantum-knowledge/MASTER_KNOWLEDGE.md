# Conocimiento maestro acumulativo

**Actualizado:** 2026-12-06 (cierre del Grupo 3 · 18 Lectures: 26–30, 34–44, 46, 47)

**Regla:** síntesis, NO transcripción. Conceptos, relaciones, resultados y
procedimientos fundamentales, con referencia a las Lectures para el detalle.

## 0. Marco del curso (L26–L47)

- El curso recorrió GRIFFITHS caps. 4 (3D → hidrógeno → momento angular → espín) y 5 (partículas idénticas → átomos → sólidos → estadística) con un eje computacional propio (Assignment 4: solver TISE) y un sesgo de computación cuántica (Bloch, Hadamard, phase gate, bit/phase flip — L37–L38, "Bell state" — L40) y de física de materiales (XPS, $\varepsilon_F$ — L44; bandas, Planck — L46/L47).
- **El curso TERMINÓ el 3-dic (L47) con la review del examen** (7-dic, caps. 4+5, tarea 5.27/5.29/5.30 al final).
- **Convención del profesor (crítica):** φ = ángulo POLAR, θ = AZIMUTAL (Griffiths al revés).
- Nomenclatura propia: "Bohr Hamiltonian", "Bohr–Oppenheimer", "Lamor", "asymmetric" (por antisymmetric), "bulk-centered" (por body-centered).
- Unidades atómicas nativas: $a_0=\hbar=e=m_e=4\pi\epsilon_0=1$; Ha = 2 Ryd; E₁ = −Ryd = −13.6 eV. Anclas: 1836 mₑ, $N_A\sim10^{23}$, 0.529177 Å, 27.211386 eV.
- **El profesor comparte el PDF del libro (1.ª ed.) en pantalla** (L44 p. 201; L47 p. 228) — mismo archivo que el usuario.

## 1. Formalismo (cap. 3)

- Dirac completo: $|\ell m\rangle$, proyección, valores esperados, probabilidades (L37–L40).
- **La técnica maestra del profesor:** $\langle\Psi|[A,\mathcal H]|\Psi\rangle=0$ con hermiticidad — usada con $L_z$ (L36), **P** (L42) y **D** (L46) — tres contextos, una sola maquinaria (transferible al oral).
- Conmutadores paso a paso; $L_\pm^\dagger=L_\mp$ (no hermíticos).
- Medición y colapso; doble verificación de resultados (probabilidades vs matriz, L38; dos rutas para $[P,H]$, L42).
- **Hamiltonianos por tramos en el tiempo** (L39/L40: el imán SG se enciende/apaga) y evolución por fases de energía.

## 2. Mecánica cuántica en 3D (P1)

- (Sin cambios respecto del Grupo 1 — ver L27/L28/L34/L36.) Separabilidad $\Psi=RY$; cuantización de $m$ por monodromía; $Y_\ell^m$; $u=rR$ con barrera centrífuga; $[L^2,L_z]=0$; escalera; $|nlm\rangle$ autoestados comunes.
- **Nuevo (L35, Grupo 3) — autovalores por escalera completos:** $[L_z,L_\pm]=\pm\hbar L_\pm$ → $L_z(L_\pm|\ell m\rangle)=\hbar(m\pm1)(L_\pm|\ell m\rangle)$ → extremos ($L_+|\ell\ell\rangle=L_-|\ell,-\ell\rangle=0$) → $\boxed{L^2|\ell m\rangle=\hbar^2\ell(\ell+1)|\ell m\rangle}$ → conteo $N=2\ell$ ⇒ $\ell\in\{0,\frac12,1,\frac32,\ldots\}$, $m\in\{-\ell,\ldots,\ell\}$ ($2\ell+1$ estados — germen de la degeneración $n^2$); tabla bosones(enteros)/fermiones(semi-enteros); conservación $\frac{d\langle\vec L\rangle}{dt}=0$ en autoestado de $L^2,L_z$ (i.e. $V(r)$) por ortogonalidad $\langle\ell m|\ell,m\pm1\rangle=0$.
- **Nuevo (L46):** periodicidad como simetría — $V(x+L)=V(x)$ → $[D,\mathcal H]=0$ → $D|\Psi\rangle=e^{ik_xL_x}|\Psi\rangle$ → **Bloch** — el mismo patrón lógico de la monodromía de L28 ("la simetría fija la forma de la solución").

## 3. Átomo de hidrógeno (P2)

- (Sin cambios — L27–L30.) Cadena: BO → TISE$_\rho$ → asintóticos → ansatz → Frobenius → recursión → $\rho_0=2n$ → $E_n=-Ryd/n^2$ → $\Psi_{nlm}$.
- **Tercera grabación de L29 (TRANS-19):** misma cadena con más detalle algebraico — la sustitución del ansatz expandida en 9 términos reagrupados en $v,v',v''$; confirma la derivación.

## 4. Partículas idénticas (P3) — TEMA COMPLETO RECIBIDO (Grupo 2)

- **§5.1 sistemas de dos partículas (L41):** $\mathcal H_N=-\frac{\hbar^2}{2m}\sum_n\nabla_n^2+V$; $\rho=|\Psi|^2$; para $V(\vec r_1-\vec r_2)$: $\vec r=\vec r_1-\vec r_2$, $\vec R$ CM, $\mu=\frac{m_1m_2}{m_1+m_2}$; **regla de la cadena completa** $\vec\nabla_{r_1}=\frac{\mu}{m_2}\vec\nabla_R+\vec\nabla_r$ (términos cruzados se cancelan) → TISE separada $-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2-\frac{\hbar^2}{2\mu}\nabla_r^2+V(r)$ → $\chi(\vec R)$ libre + $\phi(\vec r)$ con masa $\mu$.
- **Distinguibles** $\Psi_a(\vec r_1)\Psi_b(\vec r_2)$; **idénticas** $\Psi_\pm=A[\Psi_a(\vec r_1)\Psi_b(\vec r_2)\pm\Psi_a(\vec r_2)\Psi_b(\vec r_1)]$ (L41 pág. final).
- **§5.1.1 el operador de intercambio (L42):** fase general $e^{i\theta}$ → $[P,\mathcal H]=0$ (dos vías) → $P^2=\mathbb1$ → $\lambda=\pm1$ → $\theta=n\pi$; **bosones λ=+1, fermiones λ=−1**; normalización con $\delta_{ab}$: $\Psi_+ =\frac{\psi_a(\vec r_1)\psi_b(\vec r_2)+\psi_a(\vec r_2)\psi_b(\vec r_1)}{\sqrt{2(1+\delta_{ab})}}$; $\Psi_-$ con $(1-\delta_{ab})$; $a=b$: bosones OK ($A=1/2$), **fermiones = estado vacío (Pauli)** — "solo dos electrones ↑↓ comparten nivel".
- **Pozo infinito a dos partículas (L43):** $\Psi_{nn'}$ ± → $E_{nn'}=(n^2+n'^2)E_1$; **fermiones: $\Psi_{11}=0$ → base real $E_{12}=5E_1$ degenerado**; $\Psi_{21}=-\Psi_{12}$ (misma función física).
- **Fuerzas de intercambio (L43–L44):** $\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_n+\langle x^2\rangle_{n'}-2\langle x\rangle_n\langle x\rangle_{n'}\mp2|\langle x\rangle_{nn'}|^2$ — **bosones − (atractiva), fermiones + (repulsiva)**; $n=n'$: fermiones 0.
- **Espín⊗espacio (L44):** electrón completo $\Psi(\vec r)\chi(s)$ — **singlete (espín antisim) ⇒ espacial SIMÉTRICA; triplete (espín sim) ⇒ espacial ANTISIMÉTRICA** (los diagramas de niveles ↑↓ de ocupación).
- **Helio (L44, §5.2.1):** $H_{He}=\{$hidrogenoide $Z=2\}+\{$hidrogenoide $Z=2\}+V_{ee}$ (el término problema); base: $\psi_{100}(r_1)\psi_{100}(r_2)=\frac{8e^{-2(r_1+r_2)/a_0}}{\pi a_0^3}$ (singlete, simétrica); $a_0\to a_0/2$, $E\to4\times$ Bohr si se ignora $V_{ee}$.

## 5. Espín y matrices de Pauli (Grupo 1 + L39/L40 nuevos)

- (Grupo 1 — L37/L38.) $S_\pm|s,m_s\rangle=\hbar\sqrt{s(s+1)-m_s(m_s\pm1)}|s,m_s\pm1\rangle$; espín-½, Pauli, autovectores de $S_x,S_y$, medición.
- **Nuevo L39 (§4.4.2):** $\vec\mu=\gamma\vec S$; $\mathcal H_B=-\gamma B_0S_z$ → $E_\pm=\mp\gamma B_0\hbar/2$; TDSE → fases opuestas $\alpha e^{+i\gamma B_0t/2},\beta e^{-i\gamma B_0t/2}$ → $\langle S_x\rangle=\frac\hbar2\sin\varphi\cos(\gamma B_0t)$, $\langle S_y\rangle=-\frac\hbar2\sin\varphi\sin(\gamma B_0t)$, $\langle S_z\rangle=\frac\hbar2\cos\varphi$ → **precesión de Larmor $\omega=\gamma B_0$**.
- **Stern-Gerlach (L39/L40):** $\vec F=\vec\nabla(\gamma\vec S\cdot\vec B)$; inhomogeneidad $\vec B=(-\alpha x,0,\alpha z+B_0)$ con $\nabla\cdot B=0$; $2s+1$ haces; **Ag $4d^{10}5s^1$** (plata: banda d llena + 1 e⁻ 5s ⇒ s=½); **impulso del imán: $\langle p_z\rangle_\uparrow=+\frac{\hbar\gamma\alpha\tau}2$** (recuadro) — el haz se separa por momento, con el "kink" de fase del tramo $0\le t\le\tau$.
- **Adición de dos espines ½ (L40, Ec. 4.178):** base producto 4 estados; $S_z$ total $m=1,0,0,-1$; **$S_-|11\rangle=\hbar(|↓↑\rangle+|↑↓\rangle)$ construye $|10\rangle$**; $|00\rangle=\frac{|↑↓\rangle-|↓↑\rangle}{\sqrt2}$; $\vec S^2=S_1^2+S_2^2+2\vec S_1\cdot\vec S_2$ con $\vec S_1\cdot\vec S_2|10\rangle=\frac{\hbar^2}4|10\rangle$, $\vec S_1\cdot\vec S_2|00\rangle=-\frac{3\hbar^2}4|00\rangle$ → **S=1 triplete / S=0 singlete** (el profesor los llama "Bell State / Maximally Entangled").

## 6. Mecánica estadística cuántica (§5.4 — NUEVO, Grupo 2)

- **Las tres distribuciones (L47, Ec. 5.102 del libro en pantalla):** $n(\epsilon)=e^{-(\epsilon-\mu)/k_BT}$ (Maxwell-Boltzmann, distinguibles) · $\frac1{e^{(\epsilon-\mu)/k_BT}+1}$ (Fermi-Dirac, fermiones) · $\frac1{e^{(\epsilon-\mu)/k_BT}-1}$ (Bose-Einstein, bosones). $\mu$ = Fermi energy (anotación del profesor); $n(\epsilon)$ = occupation; $T\to0$: Fermi-Dirac → escalón.
- **Cuerpo negro (L47):** fotones: $E=\hbar\omega$, $k=\omega/c$, **s=1, m=±1**, número NO conservado ⇒ μ=0; $N_\omega=\frac{d_k}{e^{\hbar\omega/k_BT}-1}$ con **densidad de estados $d_k=\frac{V}{2\pi^2}k^2dk=\frac{V}{2\pi^2}\frac{\omega^2}{c^3}d\omega$** → **espectro de Planck $\rho(\omega)=\frac{\omega^2}{2\pi^2c^3}\frac1{e^{\hbar\omega/k_BT}-1}$** (recuadro amarillo; régimen $\omega^3$ a bajas y $e^{-\hbar\omega/k_BT}$ a altas).
- **Bandas (L46/L47):** Bloch $\psi(x+L)=e^{ik_xL}\psi(x)$ demostrado con $D$; $k_x=\frac{2\pi n}{N_A L}$; δ-comb: $\psi=A\cos kx+B\sin kx$ entre deltas + **kink** $\psi'|_{0^+}-\psi'|_{0^-}=-\frac{2m\alpha}{\hbar^2}\psi(0)$ → **$\cos(KL)=\cos(kL)-\frac{m\alpha}{\hbar^2k}\sin(kL)=\cos z-\beta\,\mathrm{sinc}(z)$** con $\beta=\frac{m\alpha L}{\hbar^2}$ → bandas donde $|f(z)|\le1$.

## 7. Relaciones transversales detectadas

- **Tarea 5 del app = Lectures 34–38** (4.39/4.41/4.43/4.46/4.48/4.53) — ver Grupo 1.
- **Assignment 6 del examen = 5.27/5.29/5.30 ← Lectures del Grupo 2:** 5.27 ← L47 (Planck + cambio de variable a λ + maximizar); 5.29 ← L42/L43 (conteo con repetición: distinguibles $3^3$, bosones combinación con repetición, fermiones sin repetición); 5.30 ← L43/L46/L47 (llenado 2 por nivel, $k$ cuantizado, $\varepsilon_F$).
- El hilo numérico (L26) ↔ imágenes periódicas ↔ celda unitaria ↔ bandas (L46): el Assignment 4 era la antesala computacional de §5.3.
- **La técnica $\langle[A,H]\rangle=0$ con hermiticidad** une L36 (L_z), L42 (P), L46 (D) — UNA herramienta, tres capítulos.
- El vocabulario de "ocupación de niveles con ↑↓" recorre L39 (Ag 5s¹) → L44 (singlete/triplete, XPS, $\varepsilon_F$) → L46/L47 (llenado de bandas, Fermi) → 5.30.
- Cadena pedagógica: nada se postula — cada estructura se GANA (conmutadores/asintóticos/escalera/simetría).

## 8. Pendientes (para pedir al usuario)

- **L31–L33, L35, L45** (huecos) — contenido probable: normalización N + degeneración n² (L31–L33), refuerzo (L35), tabla periódica §5.2.2 (L45).
- Cualquier Lecture ≥ 48 (¿habrá post-examen?).
- **El examen es el 2026-12-07** — prioridad absoluta de uso de este conocimiento: preparación de P1/P2/P3 y las tres tareas.
