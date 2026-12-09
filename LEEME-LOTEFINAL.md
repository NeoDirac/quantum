# Push manual — LOTE FINAL (material de evaluación: syllabus + midterm + HW + práctica)

**Fecha:** 2026-12-09 · **Base:** tu `origin/main` actual (`12d27f3` o posterior — el Lote 3 quedó aplicado y verificado; hiciste TODO bien, incluida la limpieza del zip extraído).

## Qué contiene este paquete

| Bloque | Archivos | Contenido |
|---|---|---|
| **Análisis de evaluación** | `assessments/EVAL_SYLLABUS.md` … (10) | 9 análisis por documento + **`EVAL_STYLE.md`** (la síntesis: estilo del profesor, pronóstico del final con probabilidades, plan de práctica priorizado) |
| **Transcripciones** | `transcripts/TRANS-LF-*.md` (9) | Transcripción VLM fiel con LaTeX, 89/89 págs., MD5 por PDF en cabecera |
| **PDFs originales** | `_raw/lote-final/*.pdf` (9) | Los 9 PDF que subiste, intactos (el del midterm renombrado a Unicode NFC — contenido byte-idéntico, MD5 igual; tu Windows lo muestra bien así) |
| **Índices** | `MASTER_INDEX`, `README`, `NOTES_INDEX`, `PROFESSOR_METHODOLOGY` (§10), `DIDACTIC_ORIENTATION` | Estado global: Lote Final cerrado, fila FINAL en la tabla de lotes, fila Lote 3 corregida con tus commits reales |
| **Log de progreso** | `LOTEFINAL_PROGRESO.md` | Bitácora persistente de la sesión (anti-amnesia) |

## Cómo aplicarlo (tu método habitual, PowerShell — sin .bat)

El zip está armado para extraerlo DIRECTO sobre la raíz de tu clon (los archivos ya van en sus rutas `statistical-knowledge/...`):

```powershell
# 1. En tu repo local (ajusta la ruta):
cd C:\ruta\a\quantum
git pull

# 2. Extrae el zip DIRECTO sobre el repo (tu comando de siempre):
Expand-Archive -Path "$env:USERPROFILE\Downloads\quantum-push-lotefinal.zip" -DestinationPath . -Force

# 3. Commits (4, agrupados como el Lote 3; o haz 1 solo si prefieres):
git add statistical-knowledge/assessments statistical-knowledge/transcripts
git commit -m "knowledge: Lote Final - analisis de evaluacion (9 EVAL + sintesis EVAL_STYLE) y transcripciones VLM (9, 89 pags.)"

git add "statistical-knowledge/_raw/lote-final"
git commit -m "raw: PDFs originales - lote final (9: syllabus, midterm sem2-2025, HW4, HW5, tarea5 resuelta x2, study problems 5/6, BEC)"

git add statistical-knowledge/MASTER_INDEX.md statistical-knowledge/README.md statistical-knowledge/NOTES_INDEX.md statistical-knowledge/PROFESSOR_METHODOLOGY.md statistical-knowledge/DIDACTIC_ORIENTATION.md
git commit -m "knowledge: indices - registro del Lote Final (estilo de evaluacion, metodologia §10, orientacion didactica)"

git add statistical-knowledge/LOTEFINAL_PROGRESO.md
git commit -m "log: bitacora de sesion del Lote Final (anti-amnesia)"

# 4. Push:
git push
```

**Si el push se rechaza** (raro, nadie más toca el repo): `git pull --rebase` y `git push` de nuevo. Los archivos no colisionan con nada.

**Alternativa GitHub Desktop:** extrae el zip como en el paso 2, y en Desktop verás los cambios listos → escribe el mensaje de commit → Commit → Push origin.

## Lo que importa del análisis (10 líneas — el detalle en cada EVAL y en EVAL_STYLE.md)

1. **El syllabus mapea TODO:** tus notas 13–32 = temas 15–33 del programa (U2–U5). Las notas 1–12 que faltan SON la Unidad 1 (termodinámica clásica) — por eso nunca las tuviste.
2. **El FINAL EXAM cae tras el tema 33 (matriz densidad = Nota 32):** cubre el segundo tramo, **notas 16–32**, con el peso fuerte en gases cuánticos (Fermi/Bose/BEC).
3. **El midterm real (sem2-2025, el de Daniela) REPRODUCE la clase:** su P4 ES la tabla de la Nota 14; su P3 ES la cadena 13→13p→13pp→15 completa. **Estudiar las notas ES estudiar el examen.**
4. **El HW5 es el mejor pronóstico del final** (10 problemas «show that»: 5 Fermi + 5 Bose/BEC, título propio del profesor). Pronóstico #1: gas de Fermi a T=0 + Sommerfeld; #2: T_c con ζ(3/2)=2.612 + fracción de condensado + U bajo T_c.
5. **El hueco del N! de Gibbs apareció EN el midterm real:** el recuadro final lleva V/N sin derivarlo — saber cerrar ese hueco es ventaja directa.
6. **El verbo del profesor es SHOW:** el resultado se da en el enunciado; se evalúa la ruta desde el ensemble. Sub-preguntas en escalera (Q → U → C_V), datos limpios (349 K, +47.1 kJ, T_F≈8×10⁴ K).
7. **Naturaleza documentada por pieza (regla de honestidad):** syllabus + midterm + HW4/HW5 = evidencia auténtica del profesor. Tarea5 resuelta = tu solucionario (sesión previa del proyecto, 10/10 del HW5). Study 5 = material tuyo con cierre de IA visible. Study 6 = «elaborated by EV Ludena with the help of Copilot» (lo declara el propio documento). BEC Study = atribuido al profe, nivel Tong, con una errata verificada («U = 32PV» = 3/2 sin barra).
8. **Los study problems son metodología OFICIAL** (el syllabus los declara: «problems with answers are made available») — los tres sets son el banco de práctica legítimo.
9. **Plan de práctica priorizado (EVAL_STYLE §5):** HW5 desnudo → las 3 cadenas canónicas (25 pág. 4, 30, 31) en 20 min cada una → los 10 rápidos del Study 6 → el BEC Study para el nivel techo (mínimo problemas 1, 3, 5, 8) → simulacro 4×5 pts en 90 min.
10. **La Fase 2 ya tiene base completa** para un módulo de preparación de examen (las 5 lagunas didácticas del material de práctica quedaron registradas en DIDACTIC_ORIENTATION).

## El detalle técnico del midterm

Tu `SP Midterm Daniela López .pdf` llegó con el nombre en Unicode «descompuesto» (NFD — así lo exporta iOS). En el repo va normalizado (NFC): **el contenido no cambia ni un byte** (MD5 igual: `4dc91acb…`), solo la forma de codificar la «ó» del nombre. En tu PC se verá idéntico.
