# TEMA — Ensembles: microcanónico, canónico y gran canónico (Notas 16, 17, 18a)

**Actualizado:** 2026-12-09 (Lote 1) · **Notas de procedencia:** 16, 17 (apuntes del profesor), 18a (McQuarrie ch. 17 — material de referencia) · **Referencias de libro detectadas:** McQuarrie (& Simon), Greiner

## El hilo conductor del bloque

1. **El concepto (Nota 16, pág. 1):** ensemble = colección (mental o virtual) de un número MUY grande de sistemas réplicas; ejemplo V,N,E aislado → el ensemble AV, AN, AE; equiprobabilidad de los Ω(E) estados; «calculamos el promedio de ensemble y lo igualamos a la propiedad termodinámica» — **el puente ergódico del curso**.
2. **Microcanónico (Nota 16, pág. 2):** V, N, E fijos; S=k ln Ω; la entropía de Gibbs S=−k∑pᵢ log pᵢ citada; la equivalencia de ensembles enunciada («cuando N→∞ todas las propiedades coinciden» — sin prueba).
3. **Canónico (Nota 16, págs. 2–7):** sistemas a T fija (no aislados); tabla estado/energía/ocupación a_j con Σa=A, ΣaU=U («el ensemble canónico TOTAL es un sistema aislado»); W(a)=A!/∏aᵢ!; la probabilidad Pᵢ como promedio sobre distribuciones; **maximización con Lagrange + Stirling** ⇒ a*_j=e^{−α'}e^{−βU_j} ⇒ **P_j=e^{−βU_j}/∑e^{−βU_j}**; Q(N,V,T) definida («Canonical Partition Function»); β=1/kT; las conexiones U=kT²∂lnQ/∂T, P=kT∂lnQ/∂V, S=k ln Q+kT∂lnQ/∂T, U=TS+PV.
4. **Gran canónico (Nota 17):** paredes permeables ⇒ N variable por sistema; doble índice a_{Nj}; TRES restricciones (Σa=A, ΣaU=U, ΣaN=𝒩); W({a_Nj})=A!/∏∏(a_Nj)!; «siguiendo los mismos pasos» ⇒ a*_{Nj}=e^{−α}e^{−βU_{Nj}}e^{−γN}; **Ξ(V,T,μ)=∑∑e^{−βU_{Nj}}e^{−γN}**; Ū=−∂lnΞ/∂β, P̄=(1/β)∂lnΞ/∂V, N̄=−∂lnΞ/∂γ; el desarrollo de Legendre completo (agregar d(βŪ)+d(γN̄) a ambos lados) ⇒ β=1/kT, γ=−μ/kT ⇒ **S=k ln Ξ+U/T−μN/T** ⇒ **pV=kT ln Ξ**.
5. **La tabla-síntesis (Nota 17, págs. 8–9):** los TRES ensembles en paralelo — Ω/Q/Ξ con sus potenciales (S, F=−kT ln Q, pV=kT ln Ξ) y todas las recetas de derivadas — la página integradora del bloque.
6. **La versión del libro (18a):** la deducción funcional e^{βE} (§17-1: f(E₁−E₃)=f(E₁−E₂)f(E₂−E₃) ⇒ e^{βE}); p_j, Q, ⟨E⟩=−∂lnQ/∂β (17.20); los ejemplos aplicados (protón, O₂, diamante, van der Waals); la factorización q^N y q^N/N!.

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| Definición de ensemble | colección mental de A réplicas | Nota 16 pág. 1 |
| Número de configuraciones | $W(\vec a)=A!/\prod_i a_i!$ | Nota 16 pág. 4; 17 pág. 3 (doble índice) |
| **Distribución canónica** | $P_j=\frac{e^{-\beta U_j}}{\sum_je^{-\beta U_j}}$ | Nota 16 pág. 6 |
| **Q canónica** | $Q(N,V,T)=\sum_je^{-U_j(N,V)/kT}$ | Nota 16 pág. 7 (recuadrado); 18a ec. 17.14 |
| Identificaciones | $\beta=1/kT$; $\gamma=-\mu/kT$ | Nota 16 pág. 7; 17 pág. 8 |
| Conexiones canónicas | $U=kT^2\partial_T\ln Q$, $p=kT\partial_V\ln Q$, $S=k\ln Q+kT\partial_T\ln Q$, $F=-kT\ln Q$, $\mu=-kT\partial_N\ln Q$ | Nota 16 pág. 7; 17 pág. 9 (tabla) |
| **Ξ gran canónica** | $\Xi(V,T,\mu)=\sum_N\sum_je^{-\beta U_{Nj}}e^{-\gamma N}$ | Nota 17 pág. 5 |
| Promedios Ξ | $\bar U=-\partial_\beta\ln\Xi$, $\bar P=\frac1\beta\partial_V\ln\Xi$, $\bar N=-\partial_\gamma\ln\Xi$ | Nota 17 págs. 5–6 |
| **Gran potencial** | $pV=kT\ln\Xi$; $d(pV)=SdT+Nd\mu+pdV$ | Nota 17 pág. 9 |
| Derivadas microcanónicas | $\frac1{kT}=\partial_U\ln\Omega$, $\frac P{kT}=\partial_V\ln\Omega$, $-\frac\mu{kT}=\partial_N\ln\Omega$ | Nota 17 pág. 8 |
| Deducción del libro | $f(E_1-E_3)=f(E_1-E_2)f(E_2-E_3)\Rightarrow f=e^{\beta E}$ | 18a §17-1 (págs. 2–4) |
| Energía media (libro) | $\langle E\rangle=-\partial_\beta\ln Q=k_BT^2\partial_T\ln Q$ | 18a ec. 17.20/17.21 |
| Presión (libro) | $\langle P\rangle=kT\partial_V\ln Q$ | 18a ec. 17.32 |

## El patrón del bloque (tres ensembles = una sola maquinaria)

- **El algoritmo repetido:** restricciones → W(a) multinomial → maximizar ln W con multiplicadores (α, β, γ) → distribución exponencial → normalizar = función de partición → promedios como derivadas → identificación de parámetros con la Termodinámica.
- La equivalencia de los tres (N→∞) se enuncia en 16 pág. 2 y la matemática de las fluctuaciones (1/√N) está en 14p pág. 13 y 18a problema 17-38.
- 18a §17-6/7 (factorización, N!, criterio 17.40) es la fuente impresa que la Nota 18 re-dicta manuscrita.

## Lagunas conscientes (para Fase 2; NO inventadas)

- La equivalencia de ensembles se enuncia sin prueba (la web la motivará con 1/√N, marcada como complemento).
- La S canónica llega en la tabla de 17 (pág. 9) sin desarrollo previo en 16 — el desarrollo con F llega vía 18a (cap. del libro).
- El desarrollo de dU del ensemble como trabajo reversible (17 pág. 7: «we replace it just by p dV») — hipótesis implícita.
