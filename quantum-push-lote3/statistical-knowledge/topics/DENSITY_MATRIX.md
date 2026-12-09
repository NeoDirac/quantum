# TEMA — La matriz densidad y el ensemble canónico cuántico (Nota 32)

**Actualizado:** 2026-12-09 (cierre del Lote 3) · **Notas de procedencia:** 32 (nota única del tema — ÚLTIMA nota recibida, 27-5-2025) · **El tema integra:** la RE-FUNDACIÓN operatorial de todo el formalismo canónico del curso (16, 18a, 18p): la función de partición deja de ser «contar microestados» y pasa a ser una traza de operadores, y el ensemble queda definido por un operador $\hat\rho$.

## El hilo conductor del bloque

1. **La motivación (32 pág. 1):** «the density matrix formalism … allows a more general treatment of systems … both ideal and non-ideal» — el empalme EXPLÍCITO con el cierre de la 31 («requires techniques … which include interactions»): la herramienta con la que la ME toca lo que el gas ideal no pudo.
2. **El estado puro (32 págs. 1–3):** autoestados de Ĥ, notación de Dirac, N partículas con espín $\Psi_i(\vec r_1s_1\dots\vec r_Ns_N)$ · el proyector **$\rho_i^N=|\Psi_i\rangle\langle\Psi_i|$** · **la idempotencia $(\rho_i^N)^2=\rho_i^N$** — el detector algebraico de pureza.
3. **La mezcla (32 pág. 3):** $\rho^N=\sum_i\omega_i|\Psi_i\rangle\langle\Psi_i|$, $\sum\omega_i=1$ — la mezcla clásica de estados cuánticos: la puerta al ensemble.
4. **La representación matricial (32 págs. 4–5):** base $\{|\Phi_j\rangle\}$: $(\rho_i)_{jk}=a_j^i(a_k^i)^*$ · **Tr ρ = 1** (recuadrado) · **⟨A⟩ = Tr[ρA]** — la fórmula-eje.
5. **El puente QM→ME (32 págs. 6–8):** la escalera $\hat H^n\Psi_j=E_j^n\Psi_j$ ⇒ **$e^{-\beta\hat H}\Psi_j=e^{-\beta E_j}\Psi_j$** (la exponencial del operador actúa sobre el autovalor) ⇒ $Q=\sum_je^{-\beta E_j}=\sum_j(e^{-\beta\hat H})_{jj}=$ **$\mathrm{Tr}(e^{-\beta\hat H})$** — con la **invarianza de la traza ante cambio de base DEMOSTRADA** (la δ_{kl} de la 18/19 reciclada).
6. **El cierre (32 págs. 9–10):** los promedios $\bar M=\frac{\mathrm{Tr}(\hat Me^{-\beta\hat H})}{\mathrm{Tr}(e^{-\beta\hat H})}$ → «Identifying»: **$\hat\rho_{can}=\frac{e^{-\beta\hat H}}{\mathrm{Tr}(e^{-\beta\hat H})}$**, **$\bar M=\mathrm{Tr}[\hat M\hat\rho]$**.

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| Operador densidad (puro) | $\rho_i^N=\|\Psi_i\rangle\langle\Psi_i\|$ | Nota 32 pág. 2 |
| **Idempotencia (pureza)** | $(\rho_i^N)^2=\rho_i^N$ — solo estados puros | Nota 32 pág. 3 |
| Mezcla | $\rho^N=\sum_i\omega_i\rho_i^N$, $\sum\omega_i=1$ | Nota 32 pág. 3 |
| Elementos matriciales | $(\rho_i)_{jk}=a_j^i(a_k^i)^*$ | Nota 32 pág. 5 (sin el asterisco en el original) |
| **Normalización** | $\mathrm{Tr}\,\rho=1$ | Nota 32 pág. 5 (recuadrado) |
| **Valor esperado** | $\langle A\rangle=\mathrm{Tr}[\rho A]$ | Nota 32 pág. 5 |
| Exponencial del operador | $e^{-\beta\hat H}\Psi_j=e^{-\beta E_j}\Psi_j$ | Nota 32 pág. 6 (la serie) |
| **Q canónica cuántica** | $Q=\mathrm{Tr}(e^{-\beta\hat H})$ | Nota 32 pág. 7 (invariante, pág. 8) |
| Promedios | $\mathrm{Tr}(\hat Me^{-\beta\hat H})$ | Nota 32 pág. 9 |
| **ρ̂ canónica** | $\hat\rho=\frac{e^{-\beta\hat H}}{\mathrm{Tr}(e^{-\beta\hat H})}$ | Nota 32 pág. 10 |
| **Ley de promedios** | $\bar M=\mathrm{Tr}[\hat M\hat\rho]$ | Nota 32 pág. 10 |

## Conexiones transversales

- Con **ENSEMBLES**: la Q de la 16 y las q/Ξ de 18/23/25 tienen ahora su lectura doble — contar microestados ↔ traza de operador; la re-lectura operatorial de TODO el curso es un eje de Fase 2.
- Con **PARAMAGNETISM**: el ejercicio integrador natural: $\hat\rho$ del espín ½ en campo B reproduce $M=\mu_BN\tanh(\beta\mu_BB)$ (la 28 re-derivada por la 32).
- Con **QUANTUM_GASES_AND_BEC**: el bloque Bose entero puede re-escribirse en el lenguaje ρ̂ gran-canónica ($e^{-\beta(\hat H-\mu\hat N)}/\Xi$) — NO está en la nota del profesor: marcar como complemento.
- Huecos conscientes (a marcar en Fase 2, NO inventar): la ρ̂ gran-canónica; la ρ reducida y los sistemas no ideales (la motivación queda como promesa); la dimensión infinita del espacio de Hilbert (la nota asume M finito «by convenience»).
