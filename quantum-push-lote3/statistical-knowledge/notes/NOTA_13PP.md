# NOTA 13pp — The Gamma Function (La función Gamma)

**Lote de recepción:** 1 · **Archivo origen:** `13 pp The Gamma Function.pdf` (3 págs.) · **Fecha de clase:** Sept 2025 · **Analizada:** 2026-12-09
**Estado:** completa (con errata de transcripción marcada en §C.3) · **Transcripción VLM:** `transcripts/TRANS-L1-N13PP.md`

## A. Identificación

- Número original de Nota: **13pp** (el profesor la marca «13"» — segunda prima de la 13; cabecera «The Γ (Gamma) function — Sept 2025»).
- Título: **The Gamma Function**.
- Tema único: la función Γ(z) — definición integral, propiedad de recursión Γ(z+1)=zΓ(z) (demostrada por partes), valores Γ(n+1)=n!, Γ(1/2)=√π y la fórmula de Γ(n+1/2).
- Es la NOTA HERRAMIENTA del bloque 13: prepara las Γ(N/2) y Γ(3N/2+1) que la Nota 13p necesita para el volumen de la N-esfera y la Φ(E) de N partículas.

## B. Objetivo pedagógico

- Punto de partida: la necesidad, surgida en 13/13p, de evaluar integrales $S_N$ y volúmenes que dependen de $\Gamma$ — el profesor extrae la herramienta y la desarrolla limpia en una nota aparte.
- Conocimiento previo: integración por partes; la gaussiana $\int e^{-x^2}dx=\sqrt\pi$ (que ya apareció en 13 pág. 11 como «the trick»).
- Qué quiere demostrar: (i) definición y convergencia básica de Γ(z); (ii) la recursión Γ(z+1)=zΓ(z) por integración por partes explícita; (iii) los valores especiales: Γ(1)=1, Γ(n+1)=n!, Γ(1/2)=√π; (iv) la escalera de medios enteros Γ(n+1/2).
- Resultado al que llega: las tres identidades que permiten evaluar cualquier Γ que aparece en Física Estadística en este curso.
- Propósito: que el estudiante pueda manipular con soltura las Γ del volumen de la N-esfera (Nota 13p) y de Φ(E) del gas ideal (Nota 15).

## C. Reconstrucción del contenido académico

### C.1. Definición y recursión (pág. 1)
- Definición:
  $$\Gamma(z)=\int_0^\infty e^{-t}\,t^{z-1}\,dt$$
- «Properties. When $z-n$ is an integer…» (introducción informal; la propiedad relevante para el curso es la recursión):
  $$\Gamma(z+1)=z\,\Gamma(z)$$
- Derivación EXPLÍCITA por partes (el profesor la hace completa, con el paso del límite):
  $$\Gamma(z+1)=\int_0^\infty e^{-t}t^zdt=-t^ze^{-t}\Big]_0^\infty+z\int_0^\infty t^{z-1}e^{-t}dt$$
  con $\lim_{t\to\infty}(-t^ze^{-t})=0$ y el término de frontera en 0 también nulo ⇒ $\Gamma(z+1)=z\,\Gamma(z)$.
- Valor base (recuadrado):
  $$\boxed{\Gamma(1)=\int_0^\infty e^{-t}dt=\left[-e^{-t}\right]_0^\infty=1}$$
- Consecuencia inmediata: $\Gamma(n)=(n-1)!$.

### C.2. Enteros y Γ(1/2) (pág. 2)
- Escalera de enteros: $\Gamma(2)=1\cdot\Gamma(1)=1$; $\Gamma(3)=2\Gamma(2)=2\times1$; $\Gamma(4)=3\Gamma(3)=3\times2\times1$ ⇒
  $$\Gamma(n+1)=n!$$
- **Γ(1/2) — cálculo completo (pág. 2):**
  $$\Gamma\!\left(\tfrac12\right)=\int_0^\infty e^{-t}t^{-1/2}dt=\int_0^\infty\frac{e^{-t}}{\sqrt t}dt$$
  con la sustitución $t=x^2$, $x=\sqrt t$, $dt=2x\,dx=2t^{1/2}dx$:
  $$=2\int_0^\infty e^{-x^2}dx=\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$$
  (usa el valor de la integral gaussiana; el paso $2\int_0^\infty=\int_{-\infty}^{\infty}$ por paridad — implícito).
- «Prove» (encargo escrito por el profesor, pág. 2):
  $$\Gamma\!\left(n+\tfrac12\right)=\frac{1\cdot3\cdots(2n-1)}{2^n}\,\Gamma\!\left(\tfrac12\right)$$
  y la forma compacta: $\Gamma(n+\tfrac12)=\frac{(2n)!}{2^n n!}\sqrt\pi$.

### C.3. La escalera de medios enteros (págs. 2–3)
- Aplicación reiterada de la recursión con $z$ semi-entero:
  $$\Gamma\!\left(\tfrac{2n+1}{2}\right)=\frac{2n-1}{2}\,\Gamma\!\left(\tfrac{2n-1}{2}\right)=\frac{2n-1}{2}\cdot\frac{2n-3}{2}\,\Gamma\!\left(\tfrac{2n-3}{2}\right)\cdots$$
- «Expanding further… the last term will have $\frac{2n-(2n-1)}{2}=\frac12$» (pág. 3) — la escalera termina en Γ(1/2):
  $$\Gamma\!\left(n+\tfrac12\right)=\frac{1\cdot3\cdot\ldots\cdot(2n-1)}{2^n}\,\Gamma\!\left(\tfrac12\right)$$
- Última línea de la nota: $=\frac{(2n)!}{2^{2n}}\sqrt\pi$ (⚠ transcripción dudosa — ver errata: la identidad estándar es $\frac{(2n)!}{2^{2n}n!}\sqrt\pi$ o equivalentemente $\frac{(2n-1)!!}{2^n}\sqrt\pi$; como el $n!$ falta en la transcripción, se marca para re-verificación contra el original).
- Página 3 termina con línea horizontal y espacio en blanco — fin de la nota.

## D. Relaciones con el resto del curso

- **Herramienta pura al servicio de:**
  - **Nota 13p** (págs. 5–8): $S_N=\frac{2\pi^{N/2}}{\Gamma(N/2)}$ y $V_N=\frac{\pi^{N/2}a^N}{\Gamma(N/2)(N/2)}$ — usan Γ(N/2);
  - **Nota 13p pág. 4:** $\Phi(E)=\frac{1}{\Gamma(N+1)\Gamma(3N/2+1)}(\cdots)^{3N/2}$ para N partículas;
  - **Nota 15** (entropy of ideal gas): la Ω del gas ideal lleva Γ(3N/2) y Γ(N+1) (factor N! / indistinguibilidad cuando llegue).
- Prerrequisitos: solo cálculo (integración por partes, sustitución, paridad de la gaussiana).
- Duplicaciones: ninguna. Continuidad: la gaussiana $\int e^{-x^2}=\sqrt\pi$ ya era «the trick» de la Nota 13 pág. 11 — aquí se integra formalmente al aparato Γ.

## E. Metodología del profesor (aportes de ESTA nota)

- **Notas-herramienta separadas:** cuando el aparato matemático se vuelve denso, el profesor lo aísla en una nota propia («The Gamma Function») con numeración ligada (13") — el curso alterna física / matemáticas de apoyo, como en MQ alternaba teoría/repaso.
- **Demostración completa, no citada:** la recursión por partes se hace entera, incluido el manejo del límite $\lim_{t\to\infty}t^ze^{-t}=0$ — el profesor quiere que el procedimiento sea reproducible en un examen.
- **Encargos explícitos escritos en el apunte:** «Prove $\Gamma(n+\frac12)=\ldots$» — deja la demostración como ejercicio en clase (pág. 2) y la desarrolla en la pág. 3 — patrón «anunciar → asignar → desarrollar».
- **Recuadros para valores-base:** Γ(1)=1 recuadrado — los resultados que hay que memorizar van en caja.
- **Grafía:** usa cancelaciones visibles ($\cancel{t^{1/2}}$ en la sustitución de Γ(1/2)) — álgebra visible.

## F. Orientación didáctica para la Fase 2

**Qué se estudia:** la función Gamma como calculadora de factoriales generalizados — la herramienta que hace manejable el conteo de microestados en dimensiones enormes (3N).

**Lagunas didácticas detectadas:**
1. **Qué ES z:** el apunte no discute el dominio (z>0 para la integral) ni la extensión a complejos — la web debe dar al menos el dominio real positivo y por qué la integral converge.
2. **Motivación física:** la nota es matemática pura; en la web conviene abrir con «¿por qué un físico de estadística necesita Γ? → porque los volúmenes de N-esferas la traen» (con el vínculo navegable a 13p).
3. **El puente con Stirling:** N! con N~10²³ exige la aproximación de Stirling — NO aparece en este lote; anticipar que será tema posterior (el profesor la usará al evaluar S del gas ideal en Nota 15: ln N! ≈ N ln N − N). Marcar como "esperable" — NO inventarlo como contenido dado.
4. **Γ(1/2) y la gaussiana:** el paso $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$ se usa sin prueba en esta nota (era «the trick» de la Nota 13) — en la web, un repaso del cálculo de la gaussiana (polar) cierra el círculo.
5. **Relación Γ ↔ factorial ↔ permutaciones:** al implementar, mostrar la tríada: Γ(n+1)=n! = número de ordenaciones de n objetos — conecta con el conteo combinatorio que la asignatura usará después.

**Ejercicios representativos a preparar:**
1. Demostrar Γ(z+1)=zΓ(z) por partes (copia guiada del apunte, con el paso del límite como pregunta intermedia).
2. Calcular Γ(1/2) completo y verificar la fórmula de Γ(n+1/2) para n=1,2,3 (Γ(3/2)=√π/2, Γ(5/2)=3√π/4, Γ(7/2)=15√π/8).
3. «Prove» el encargo del profesor (pág. 2) por inducción — versión examen del apunte.
4. Aplicación puente: usar Γ(N/2) para escribir el volumen de la N-esfera con N=100 y estimar órdenes de magnitud (enlaza con 13p).

**Conceptos que requerán desarrollo progresivo:** aproximación de Stirling (pendiente — probable en Nota 15), concepto de "factorial de 10²³" (intuición de magnitudes), la constante de Euler-Mascheroni NO aparece (no inventar).
