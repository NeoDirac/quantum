# Push manual — LOTE 3 completo (conocimiento) + auditoría restante

**Fecha:** 2026-12-09 · **Base:** commit `9c418c6` o posterior (el script hace `git pull` primero)

## Qué contiene este paquete

| Bloque | Archivos | Contenido |
|---|---|---|
| **Lote 3 — notas** | `notes/NOTA_28.md` … `NOTA_32.md` (6) | Análisis plantilla A–F de las 6 notas (46 páginas): Paramagnetism (Curie vs Pauli), Ideal Bose Gas Revisited, Bose Gas and BEC, Schwartz Harvard 2019 (30p), Heat Capacity and Phase Transition BEC, Density Matrix (re-fundación del canónico) |
| **Lote 3 — transcripciones** | `transcripts/TRANS-L3-N28.md` … `N32.md` (6) | Transcripción VLM fiel con LaTeX, con MD5 por PDF |
| **Lote 3 — PDFs originales** | `_raw/lote-3/*.pdf` (6) | Los 6 PDF que subiste al asistente, intactos (MD5 verificados) |
| **Lote 3 — índices y síntesis** | `NOTES_INDEX` (+6 filas), `MASTER_INDEX` (Lote 3 cerrado), `MASTER_KNOWLEDGE`, `README`, `PROFESSOR_METHODOLOGY`, `DIDACTIC_ORIENTATION` | Estado global actualizado a 26 notas |
| **Lote 3 — topics** | `topics/PARAMAGNETISM.md`, `QUANTUM_GASES_AND_BEC.md`, `DENSITY_MATRIX.md` (3 nuevos) | Síntesis por tema con procedencia por Nota |
| **Auditoría L2 — paso A** | `transcripts/TRANS-L2-*.md` (10 restaurados) | Los transcripts de REFERENCIA (originales con MD5, commit `7abed21`) sobre los alternativos sin MD5 — decisión de `LOTE2_AUDIT.md` |
| **Auditoría — paso C** | `_raw/lote-1/*.pdf` (10 en ruta correcta) | Los PDF del lote 1 en `_raw/lote-1/` (el script elimina la carpeta anidada) |
| **Log de progreso** | `LOTE3_PROGRESO.md` | Bitácora persistente de la sesión (anti-amnesia para el asistente) |

**No incluye** (lo único que falta del repo): los 10 PDF del **Lote 2** — el paso I del script los copia desde tu carpeta `PDFS` local.

## Cómo usarlo

1. Descomprime el ZIP en cualquier carpeta.
2. Edita `APLICAR-LOTE3.bat` con el Bloc de notas y ajusta las dos rutas:
   - `REPO` → tu clon local de `NeoDirac/quantum`
   - `PDFS` → la carpeta de tu PC con los 10 PDF del Lote 2 (18p, 19–27)
3. Doble clic en `APLICAR-LOTE3.bat`.

El script hace: `git pull` → copia todo → **8 commits** (restauración L2 · notas L3 ×2 ·
transcripciones L3 · índices+topics · raw lote-3+lote-1 · fix ruta anidada · raw lote-2) → push.

## Importante

- **`APLICAR-AUDITORIA.bat` queda OBSOLETO**: todo lo suyo (pasos A, B-lote-3 y C) está
  absorbido aquí. Su único contenido que sigue vivo es la subida de los PDF del Lote 2, que
  este script también hace (paso I).
- **Push rechazado** (si el asistente subió algo mientras tanto): el script hace
  `git pull --rebase` + `git push` automáticamente. Los archivos no colisionan.
- **"no encuentro: \<pdf\>"** en el paso I: revisa que los nombres de tus PDF del Lote 2
  coincidan con los originales (incluidas las erratas del profesor como «Quamtun»).
- **Vercel**: no afecta a la web (solo cambia `statistical-knowledge/`); el redespliegue es
  automático.

## Hallazgos del lote (resumen de 10 líneas — el detalle en cada NOTA)

1. La **28** cierra el bloque Fermi: χ de Pauli **constante** ($\mu_B^2g(\varepsilon_F)$) vs Curie $\propto1/T$ — el mismo $g(\varepsilon_F)$ del C_V lineal.
2. El bloque **29–31** es el ESPEJO Bose del 25–27: misma caja, mismo DOS sin $g_s$, ±1 en el denominador; $pV=\frac23E$, virial **negativo** (los bosones reducen la presión).
3. El curso fluye en **derivaciones continuadas**: la 29 corta en «=» y la 30 completa; la 30 deja $g_{1/2}$ a medias y la 31 lo termina (4.ª y 5.ª vez del patrón).
4. **30**: polilogaritmos $g_n(z)=\sum z^m/m^n$, $\zeta(3/2)=2.612$, $T_c$, $z=1-1/N$, fracción de condensado $1-(T/T_c)^{3/2}$, 1995/Nobel 2001.
5. **30p** (Schwartz Harvard 2019): la MISMA $T_c$ y fracción por la ruta del modelo de 2 estados — con una errata en su Eq. (8) ($(N-1)$ donde va $(N+1)$, verificada contra el impreso).
6. **Discrepancia documentada**: la 30 pág. 8 anexa la Nobel Lecture de Cornell (2002) — NO entregada; el anexo recibido es el Schwartz.
7. **31**: $C_V\propto T^{3/2}\zeta(5/2)$ bajo $T_c$, pico continuo en $T_c$, asíntota $\frac32R$; **«BEC is not a superfluid»** (la superfluidez exige interacciones) — el límite honesto del modelo ideal.
8. **32** (27-5-2025, última recibida): re-funda el canónico como objeto cuántico ($\hat\rho=e^{-\beta\hat H}/\mathrm{Tr}$, $\bar M=\mathrm{Tr}[\hat M\hat\rho]$) con la puerta explícita a sistemas no ideales.
9. **Deslices del profesor verificados visualmente** (primera vez contra la imagen): el $z$ líder ausente en 29 p.4, «z<0» por «z≤1» en 30 p.3, la etiqueta N/V sobre la integral de energía en 29 p.5 — ninguno se propaga a los resultados.
10. El registro perviviente de la 2.ª cuenta era **EXACTO** — ahora respaldado por archivos.
