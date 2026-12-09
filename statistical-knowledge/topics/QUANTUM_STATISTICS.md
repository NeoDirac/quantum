# TEMA — Estadísticas cuánticas: Maxwell-Boltzmann, Bose-Einstein, Fermi-Dirac (Notas 18, 18a)

**Actualizado:** 2026-12-09 (Lote 1) · **Notas de procedencia:** 18 (apunte del profesor), 18a (McQuarrie ch. 17 §17-6/17-7 — material de referencia) · **Cruce con la MQ del usuario (Griffiths §5.1/§5.4):** solo como PRERREQUISITO citado, no desarrollado aquí.

## El hilo conductor del bloque

1. **El problema de origen (Nota 18, pág. 1):** aplicar el canónico exige {E_j(N,V)} — la ecuación de Schrödinger de N cuerpos es insoluble en general (H no separable). La salida: la SIMETRÍA de Ψ (fermiones: antisimétrica; bosones: simétrica) + el conteo de ocupaciones.
2. **El conteo tocable — tablas 2 partículas × 3 niveles (Nota 18, págs. 2–3):**
   - **Maxwell-Boltzmann** (distinguibles, sin restricción): 9 microestados = 3².
   - **Bose-Einstein** (idénticas, sin límite de ocupación): 6 = combinación con repetición.
   - **Fermi-Dirac** (idénticas, Pauli): 3 = combinación sin repetición.
   - El contraste 9/6/3 es la lección — mismo patrón que el problema 5.29 de Griffiths (MQ del usuario) y que los Examples 17-5/17-6 y Problems 17-24..17-27 de 18a.
3. **La factorización (Nota 18, págs. 4–5; 18a §17-6/17-8):** H suma de un cuerpo ⇒ Q=q_aq_bq_c; distinguibles ⇒ Q=q^N («el problema de N cuerpos se reduce al de 1 cuerpo»); la factorización molecular **q=q_trans·q_rot·q_vib·q_elec** (18a §17-8 con las fórmulas explícitas de cada factor).
4. **La restricción fermiónica y el 1/N! (Nota 18, pág. 6; 18a §17-7):** antisimetría ⇒ índices no independientes; indistinguibles ⇒ N! reordenamientos son EL MISMO estado ⇒ **Q=q^N/N!** — válido cuando «el número de niveles es mucho mayor que N» (el criterio 17.40 de 18a con su tabla 17.1: He líquido y electrones en metales como contraejemplos; N₂ a 20°C: 1.23×10⁻⁷).
5. **El formalismo unificado por pesos (Nota 18, pág. 7):** para configuraciones de ocupación {n_k}:
   - $g^{MB}\{n_k\}=\frac1{\prod n_k!}$ · $g^B\{n_k\}=1$ · $g^{FD}\{n_k\}=1$ si cada n_k∈{0,1} (0 en otro caso)
   - **Canónico:** $\varphi=\sum_{\{n_k\}}g\,e^{-\beta\sum n_k\varepsilon_k}$ · **Gran canónico:** $\Xi=\sum_{\{n_k\}}g\,e^{-\beta\sum n_k(\varepsilon_k-\mu)}$
6. **Las tres funciones de partición gran canónicas (Nota 18, págs. 8–9):**
   - **BE** (n_k=0,1,2,…): serie geométrica ⇒ $\Xi^{BE}=\prod_k(1-e^{-\beta(\varepsilon_k-\mu)})^{-1}$
   - **FD** (n_k∈{0,1}): $\Xi^{FD}=\prod_k(1+e^{-\beta(\varepsilon_k-\mu)})$
   - **MB** (con 1/n_k!): $\Xi^{MB}=\prod_k\sum_{n_k}\frac1{n_k!}[e^{-\beta(\varepsilon_k-\mu)}]^{n_k}$ — la nota se corta aquí (la suma e^{e^{−β(ε−μ)}} no llega a escribirse).
7. **El aviso del libro (18a §17-7):** «decimos que las partículas obedecen ESTADÍSTICA DE BOLTZMANN cuando vale 17.38» — el nombre del régimen clásico.

## Ecuaciones y resultados clave (con procedencia)

| Resultado | Forma | Procedencia |
|---|---|---|
| Simetrías de Ψ | fermiones: antisimétrica; bosones: simétrica | Nota 18 pág. 1 (citada de QM) |
| Conteos 2×3 | MB: 9 · BE: 6 · FD: 3 | Nota 18 págs. 2–3 (tablas) |
| Factorización distinguibles | $Q=q_aq_bq_c$; $Q=q^N$ | Nota 18 págs. 4–5; 18a ec. 17.33/17.35 |
| Factorización molecular | $q=q_{trans}q_{rot}q_{vib}q_{elec}$ | Nota 18 pág. 5; 18a §17-8 (ec. 17.46) |
| **Indistinguibles** | $Q=\frac{q^N}{N!}$ | Nota 18 pág. 6; 18a ec. 17.38 |
| Criterio clásico | $\frac NV(\frac{h^2}{8mk_BT})^{3/2}\ll1$ | 18a ec. 17.40 + tabla 17.1 |
| Pesos estadísticos | $g^{MB}=\frac1{\prod n_k!}$; $g^B=1$; $g^{FD}=\mathbb 1[n_k\le1]$ | Nota 18 pág. 7 |
| Formalismo unificado | $\varphi=\sum g\,e^{-\beta\sum n_k\varepsilon_k}$; $\Xi=\sum g\,e^{-\beta\sum n_k(\varepsilon_k-\mu)}$ | Nota 18 pág. 7 |
| **Ξ^BE** | $\prod_k(1-e^{-\beta(\varepsilon_k-\mu)})^{-1}$ | Nota 18 pág. 8 |
| **Ξ^FD** | $\prod_k(1+e^{-\beta(\varepsilon_k-\mu)})$ | Nota 18 pág. 9 |
| Ξ^MB (en construcción) | $\prod_k\sum\frac1{n_k!}e^{-n_k\beta(\varepsilon_k-\mu)}$ | Nota 18 pág. 9 (cierre) |
| Probabilidades de ocupación | $P\{n_k\}=\frac1\Xi g\{n_k\}e^{-\beta\sum n_k(\varepsilon_k-\mu)}$ | Nota 18 pág. 8 |

## Cruce con las otras asignaturas y bloques

- **Con la MQ del usuario (Griffiths §5.1/§5.4):** el punto de partida (simetría Ψ) es exactamente lo que el usuario ya estudió (Lectures 41–44 de quantum-knowledge; la ec. 5.102 de las tres distribuciones). AQUÍ solo se registra el cruce; el desarrollo estadístico es lo nuevo.
- **Con las Notas 16/17:** la Ξ de la pág. 7 ES la Ξ gran canónica de la Nota 17, reordenada por ocupaciones — el bloque 16-17-18 es una sola construcción.
- **Con 14:** el peso g^MB=1/∏n_k! es la multinomial de la Nota 14 reciclada al nivel de ocupaciones.

## Lagunas conscientes (para Fase 2; NO inventadas)

- **Las distribuciones de ocupación ⟨n_k⟩** (1/(e^{β(ε−μ)}∓1)) NO aparecen en el lote — derivables de las Ξ pero no desarrolladas por el profesor todavía; NO anticiparlas como contenido dado.
- La Ξ^MB queda incompleta (la nota termina en el producto; la exponencial final e^{e^{−β(ε−μ)}} no se escribe).
- La ec. 5.102 de Griffiths (distribuciones de FD/BE/MB como n(ε)) — conocida por el usuario de MQ — no se cita en el lote.
