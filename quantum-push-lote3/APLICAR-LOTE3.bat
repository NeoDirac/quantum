@echo off
REM ============================================================
REM  QuantumNeo - Push manual: LOTE 3 completo (conocimiento)
REM  Preparado por el asistente - 2026-12-09
REM
REM  Este script ABSORBE y OBSOLETA a APLICAR-AUDITORIA.bat:
REM  incluye su paso A (restaurar transcripts de referencia del
REM  Lote 2), su paso B para el lote 3 (los 6 PDF van DENTRO del
REM  paquete), su paso C (PDFs del lote-1 en su ruta correcta +
REM  eliminar la carpeta anidada). Lo UNICO que sigue necesitando
REM  tu carpeta local PDFS son los 10 PDF del LOTE 2.
REM
REM  ANTES DE EJECUTAR edita las 2 rutas de abajo (REPO y PDFS).
REM  REPO = tu clon local del repositorio quantum
REM  PDFS = carpeta de tu PC con los 10 PDF del LOTE 2
REM        (18p, 19, 20, 21, 22, 23, 24, 25, 26, 27)
REM        Si no los quieres subir ahora, pon igual la ruta y el
REM        paso I avisara sin detener nada.
REM ============================================================

set "REPO=C:\Users\Usuario\Documents\GitHub\quantum"
set "PDFS=C:\Users\Usuario\Desktop\Statistical physics"
set "PKG=%~dp0"

cd /d "%REPO%"
if errorlevel 1 (echo ERROR: no existe %REPO% - edita la variable REPO & pause & exit /b 1)

echo.
echo === 0. Sincronizando con el remoto ===
git pull origin main

echo === A. Copiando el paquete completo (Lote 3 + restauracion L2 + raw) ===
robocopy "%PKG%statistical-knowledge" "statistical-knowledge" /E /NJH /NJS /NDL /NFL >nul
if errorlevel 8 (echo ERROR copiando statistical-knowledge & pause & exit /b 1)

echo === B. Commit: transcripts de REFERENCIA del Lote 2 (paso A de la auditoria) ===
git add statistical-knowledge/transcripts/TRANS-L2-N18P.md statistical-knowledge/transcripts/TRANS-L2-N19.md statistical-knowledge/transcripts/TRANS-L2-N20.md statistical-knowledge/transcripts/TRANS-L2-N21.md statistical-knowledge/transcripts/TRANS-L2-N22.md statistical-knowledge/transcripts/TRANS-L2-N23.md statistical-knowledge/transcripts/TRANS-L2-N24.md statistical-knowledge/transcripts/TRANS-L2-N25.md statistical-knowledge/transcripts/TRANS-L2-N26.md statistical-knowledge/transcripts/TRANS-L2-N27.md
git commit -m "auditoria: restaura transcripts de referencia del Lote 2 (originales con MD5, 7abed21) - decision en LOTE2_AUDIT.md"
if errorlevel 1 (echo AVISO: nada que commitear - ya estaban restaurados)

echo === C. Commit: notas del Lote 3 (1/2) ===
git add statistical-knowledge/notes/NOTA_28.md statistical-knowledge/notes/NOTA_29.md statistical-knowledge/notes/NOTA_30.md
git commit -m "knowledge: Lote 3 - notas (1/2): NOTA_28 (Paramagnetism: Curie vs Pauli), NOTA_29 (Idel Bose Gas Revisited), NOTA_30 (BEC: polilogaritmos, T_c, fraccion de condensado)"
if errorlevel 1 (echo AVISO: nada que commitear en C)

echo === D. Commit: notas del Lote 3 (2/2) ===
git add statistical-knowledge/notes/NOTA_30P.md statistical-knowledge/notes/NOTA_31.md statistical-knowledge/notes/NOTA_32.md
git commit -m "knowledge: Lote 3 - notas (2/2): NOTA_30P (Schwartz Harvard 2019), NOTA_31 (Heat Capacity y transicion BEC), NOTA_32 (Density Matrix - re-fundacion del canonico)"
if errorlevel 1 (echo AVISO: nada que commitear en D)

echo === E. Commit: transcripciones VLM del Lote 3 ===
git add statistical-knowledge/transcripts/TRANS-L3-N28.md statistical-knowledge/transcripts/TRANS-L3-N29.md statistical-knowledge/transcripts/TRANS-L3-N30.md statistical-knowledge/transcripts/TRANS-L3-N30P.md statistical-knowledge/transcripts/TRANS-L3-N31.md statistical-knowledge/transcripts/TRANS-L3-N32.md
git commit -m "knowledge: Lote 3 - transcripciones VLM (6): TRANS-L3-N28..N32 (46 paginas, MD5 por PDF)"
if errorlevel 1 (echo AVISO: nada que commitear en E)

echo === F. Commit: indices, topics, sintesis y log ===
git add statistical-knowledge/NOTES_INDEX.md statistical-knowledge/MASTER_INDEX.md statistical-knowledge/MASTER_KNOWLEDGE.md statistical-knowledge/PROFESSOR_METHODOLOGY.md statistical-knowledge/DIDACTIC_ORIENTATION.md statistical-knowledge/README.md statistical-knowledge/topics/PARAMAGNETISM.md statistical-knowledge/topics/QUANTUM_GASES_AND_BEC.md statistical-knowledge/topics/DENSITY_MATRIX.md statistical-knowledge/LOTE3_PROGRESO.md
git commit -m "knowledge: Lote 3 - indices y sintesis: NOTES_INDEX +6 filas, MASTER_INDEX (Lote 3 cerrado), topics +3 (PARAMAGNETISM, QUANTUM_GASES_AND_BEC, DENSITY_MATRIX), metodologia y orientacion didactica"
if errorlevel 1 (echo AVISO: nada que commitear en F)

echo === G. Commit: PDFs originales (lote-3 dentro del paquete + lote-1 en su ruta) ===
git add statistical-knowledge/_raw/lote-3 statistical-knowledge/_raw/lote-1
git commit -m "raw: PDFs originales - lote 3 (6 archivos, subidos por el asistente desde upload) y lote 1 en su ruta correcta _raw/lote-1"
if errorlevel 1 (echo AVISO: nada que commitear en G)

echo === H. Fix de la ruta anidada del lote 1 (paso C de la auditoria) ===
if exist "statistical-knowledge\statistical-knowledge\_raw\lote-1" (
  rmdir /s /q "statistical-knowledge\statistical-knowledge"
  git add -A
  git commit -m "fix: elimina la carpeta anidada statistical-knowledge/statistical-knowledge (los PDF del lote 1 ya estan en _raw/lote-1)"
) else (echo Ya no existe la ruta anidada - nada que corregir)

echo === I. Commit: PDFs del LOTE 2 (desde tu carpeta PDFS) ===
if not exist "statistical-knowledge\_raw\lote-2" mkdir "statistical-knowledge\_raw\lote-2"
if exist "%PDFS%\18 p McQuarrie Ch 18 Canonical Partition Function.pdf" (copy /y "%PDFS%\18 p McQuarrie Ch 18 Canonical Partition Function.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 18 p McQuarrie Ch 18 Canonical Partition Function.pdf)
if exist "%PDFS%\19 Considerations on Distributions.pdf" (copy /y "%PDFS%\19 Considerations on Distributions.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 19 Considerations on Distributions.pdf)
if exist "%PDFS%\20 Einsteins Model Heat Capacity Crystal.pdf" (copy /y "%PDFS%\20 Einsteins Model Heat Capacity Crystal.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 20 Einsteins Model Heat Capacity Crystal.pdf)
if exist "%PDFS%\21 Quamtun Statistics Problems.pdf" (copy /y "%PDFS%\21 Quamtun Statistics Problems.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 21 Quamtun Statistics Problems.pdf)
if exist "%PDFS%\22 Blackbody Radiation.pdf" (copy /y "%PDFS%\22 Blackbody Radiation.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 22 Blackbody Radiation.pdf)
if exist "%PDFS%\23 Bose Einstein Fermi Dirac Statistics.pdf" (copy /y "%PDFS%\23 Bose Einstein Fermi Dirac Statistics.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 23 Bose Einstein Fermi Dirac Statistics.pdf)
if exist "%PDFS%\24 The Debye Model for Crystals.pdf" (copy /y "%PDFS%\24 The Debye Model for Crystals.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 24 The Debye Model for Crystals.pdf)
if exist "%PDFS%\25 Grand Canonical Partition Function Reminder.pdf" (copy /y "%PDFS%\25 Grand Canonical Partition Function Reminder.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 25 Grand Canonical Partition Function Reminder.pdf)
if exist "%PDFS%\26 The Ideal Fermi Gas.pdf" (copy /y "%PDFS%\26 The Ideal Fermi Gas.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 26 The Ideal Fermi Gas.pdf)
if exist "%PDFS%\27 The Heat Capacity of Metals.pdf" (copy /y "%PDFS%\27 The Heat Capacity of Metals.pdf" "statistical-knowledge\_raw\lote-2\" >nul) else (echo AVISO: no encuentro: 27 The Heat Capacity of Metals.pdf)
git add statistical-knowledge/_raw/lote-2
git commit -m "raw: PDFs originales - lote 2 (10 archivos)"
if errorlevel 1 (echo AVISO: nada que commitear en I - ya estaban o no se encontro ninguno)

echo === J. Push final ===
git push origin main
if errorlevel 1 (
  echo.
  echo El push fue rechazado. Recuperacion automatica:
  git pull --rebase origin main
  git push origin main
)

echo.
echo ============================================================
echo  LISTO. Verifica en https://github.com/NeoDirac/quantum
echo  Commits creados: restauracion L2, notas L3 (x2),
echo  transcripciones L3, indices+topics, raw lote-3+lote-1,
echo  fix ruta anidada, raw lote-2.
echo  Despues avisa al asistente para verificar el push.
echo ============================================================
pause
