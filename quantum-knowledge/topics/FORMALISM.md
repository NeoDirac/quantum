# FORMALISMO (cap. 3 de Griffiths + método general)

**Actualizado:** 2026-12-06 (Grupo 1: L34, L36–L38 · Grupo 2: L39–L44, L46, L47)

## Síntesis acumulativa

El formalismo NO se impartió como Lecture propia en este grupo (no hubo "cap. 3"
nuevo), pero las Lectures 34–38 lo usan intensamente y revelan cómo el profesor
lo maneja:

- **Notación de Dirac como idioma nativo:** $|\ell m\rangle$, $|\Psi\rangle\to|\varphi\rangle=L_\pm|\Psi\rangle$,
  bras/kets, $\langle Y_\ell^m|Y_{\ell'}^{m'}\rangle$ (L28, L34, L36, L37).
- **Conmutadores (el corazón del curso):**
  - Definición aplicada a operadores diferenciales con expansiones completas (L34).
  - **Cascada ladrillo:** $[A,BC]=[A,B]C+B[A,C]$ aplicada a mano para construir
    $[L_z,r^2]$, $[L_z,p^2]$, $[L_z,H]$ desde $[L_z,x]$, $[L_z,p]$ (L36).
  - Consecuencia conceptual: no-conmutar ⇒ no comparten autoestados ⇒ límite de
    medición simultánea (L34); conmutar ⇒ autoestados comunes (L36: H, L², L_z).
- **Hermiticidad:** observables hermíticos ($L_x,L_y$); $L_\pm$ NO hermíticos,
  $(L_\pm)^\dagger=L_\mp$ (L37).
- **Valores esperados y probabilidades:** $\langle S\rangle=\sum_n\lambda_np_n$ y
  verificación cruzada con $\langle\chi|S|\chi\rangle$ (L38 — el profesor exige
  ambos métodos); $\langle X|X\rangle$ para normalización (L38).
- **Polinomio característico** para espectros: $\det|S_i-\lambda I|=0$ (L38).
- **Medición secuencial y colapso:** medir $S_x$ tras $S_z$ destruye la información
  previa (L38, tabla de secuencias).
- **Regla de correspondencia del pizarrón del profesor:** resultados-box (amarillo)
  vs camino (colores de anotación); "Idea:" para los pasos conceptuales.

## Ecuaciones y procedimientos clave

1. $[A,BC]=[A,B]C+B[A,C]$ — la técnica ladrillo que el profesor aplica siempre a mano.
2. $\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2|\langle L_z\rangle|$ — incertidumbre aplicada.
3. Espectro por determinante; probabilidades por proyección; valor esperado por
   ambos métodos.

## Aportes por Lecture

| Lecture | Aporte | Fecha de análisis |
|---|---|---|
| 34 | Conmutadores completos; incertidumbre; compatibilidad | 2026-12-06 |
| 36 | Cascada de conmutadores hasta [Lz,H]=0; adjuntos | 2026-12-06 |
| 37 | Hermiticidad de L± (no), adjuntos; ladder algebra | 2026-12-06 |
| 38 | Medición: espectro→probabilidades→⟨S⟩ (doble método); colapso | 2026-12-06 |

## Conexión con la plataforma Quantum

- Las técnicas aquí registradas son las que la plataforma ya enseña en Tarea 5
  (4.39–4.53): las derivaciones pueden reforzarse con el estilo literal del
  profesor (cascadas, "Idea:", doble verificación).

## NUEVO Grupo 2 (L39–L47)

- **La técnica maestra transferida a tres capítulos:** $\langle\Psi|[A,\mathcal H]|\Psi\rangle=E(\langle A\rangle-\langle A\rangle)=0$ con hermiticidad, para probar $[A,\mathcal H]=0$ — usada con $L_z$ (L36), **$P$ intercambio (L42, con DOS rutas: directa y con bras)** y **$D$ desplazamiento (L46, "$D=D^\dagger$ since displacement is an observable")**. La cuantización por simetría: $A^2=\mathbb1\Rightarrow\lambda=\pm1$ (P) y $|\lambda|^2=1\Rightarrow\lambda=e^{ik_xL}$ (D) — **la cuarta vía de obtención de autovalores del profesor** (junto a polinomio característico L38, Frobenius L29/L30, escalera L37).
- **Hamiltonianos por tramos temporales (L39/L40):** $\mathcal H(t)=0\to-\gamma(B_0+\alpha z)S_z\to0$ ("it just turns on & off") — evolución con fases de energía $e^{-iEt/\hbar}$ por tramos; el "estado preparado" inicial.
- **TDSE resuelto por proyección con bras de la base** (L39: $\langle\chi_+|$, $\langle\chi_-|$ → $\alpha(t)$, $\beta(t)$) — el template reusable.
- **Normalización con $\delta_{ab}$** y expansión de 4 términos con productos escalares etiquetados (L42, L43) — el bra-ket como álgebra visible.
- **Doble/triple verificación** llevada al extremo: L40 verifica singlete/triplete por TRES rutas (escalera, $\vec S^2$, $\vec S_1\cdot\vec S_2$ con Pauli por componentes).
- **"QED" con símbolo $\square$** (L46) — el registro formal de cierre de demostración en pizarrón.

## Lagunas / por verificar

- Cap. 3 como Lecture propia (autoestados degenerados, CSCO, teorema espectral):
  no recibida — probablemente impartida antes de L26 (primer registro disponible).
- "2ND Quantization" (L37 p6): ambiguo — sin verificar.
