@echo off
REM ============================================================
REM  QuantumNeo - Push manual: Lote 2 (conocimiento) + Fase 2 (app)
REM  Preparado por el asistente - 2026-12-09
REM  Estrategia: varios commits pequenos y varios pushes.
REM
REM  ANTES DE EJECUTAR edita las 2 rutas de abajo (REPO y PDFS).
REM  REPO = tu clon local del repositorio quantum
REM  PDFS = carpeta de tu PC con los 16 PDF del curso
REM        (lote 2: 18p y 19..27 - lote 3: 28, 29, 30, 30p, 31, 32)
REM ============================================================

set "REPO=C:\Users\TU_USUARIO\Documents\quantum"
set "PDFS=C:\Users\TU_USUARIO\Documents\pdfs-curso"
set "PKG=%~dp0"

cd /d "%REPO%"
if errorlevel 1 (echo ERROR: no existe %REPO% - edita la variable REPO & pause & exit /b 1)

echo.
echo === 0. Sincronizando con el remoto ===
git pull origin main

echo === 1. Copiando archivos de conocimiento (Lote 2) ===
robocopy "%PKG%statistical-knowledge" "statistical-knowledge" /E /NJH /NJS /NDL /NFL >nul
if errorlevel 8 (echo ERROR copiando statistical-knowledge & pause & exit /b 1)

echo === 2. Copiando archivos de la Fase 2 (app) ===
robocopy "%PKG%src" "src" /E /NJH /NJS /NDL /NFL >nul
if errorlevel 8 (echo ERROR copiando src & pause & exit /b 1)

echo === 3. Commit: notas del Lote 2 (1/3) ===
git add statistical-knowledge/notes/NOTA_18P.md statistical-knowledge/notes/NOTA_19.md statistical-knowledge/notes/NOTA_20.md statistical-knowledge/notes/NOTA_21.md
git commit -m "knowledge: Lote 2 - notas (1/3): NOTA_18P (McQuarrie ch.18), NOTA_19, NOTA_20, NOTA_21 (analisis plantilla A-F)"

echo === 4. Commit: notas del Lote 2 (2/3) ===
git add statistical-knowledge/notes/NOTA_22.md statistical-knowledge/notes/NOTA_23.md statistical-knowledge/notes/NOTA_24.md
git commit -m "knowledge: Lote 2 - notas (2/3): NOTA_22 (Blackbody), NOTA_23 (BE/FD), NOTA_24 (Debye)"

echo === 5. Commit: notas del Lote 2 (3/3) ===
git add statistical-knowledge/notes/NOTA_25.md statistical-knowledge/notes/NOTA_26.md statistical-knowledge/notes/NOTA_27.md
git commit -m "knowledge: Lote 2 - notas (3/3): NOTA_25 (Reminder GC), NOTA_26 (Fermi Gas), NOTA_27 (Heat Capacity of Metals)"

echo === 6. Commit: transcripciones VLM del Lote 2 ===
git add statistical-knowledge/transcripts/TRANS-L2-N18P.md statistical-knowledge/transcripts/TRANS-L2-N19.md statistical-knowledge/transcripts/TRANS-L2-N20.md statistical-knowledge/transcripts/TRANS-L2-N21.md statistical-knowledge/transcripts/TRANS-L2-N22.md statistical-knowledge/transcripts/TRANS-L2-N23.md statistical-knowledge/transcripts/TRANS-L2-N24.md statistical-knowledge/transcripts/TRANS-L2-N25.md statistical-knowledge/transcripts/TRANS-L2-N26.md statistical-knowledge/transcripts/TRANS-L2-N27.md
git commit -m "knowledge: Lote 2 - transcripciones VLM (10): TRANS-L2-N18P..N27 (117 paginas)"

git push origin main

echo === 7. Commit: Fase 2 - datos sm-topics ===
git add src/data/sm-topics/
git commit -m "fase 2 (m. estadistica): datos sm-topics - tipos, indice y partes A-C (sm-13..sm-18a, Lote 1)"

echo === 8. Commit: Fase 2 - vista y progreso ===
git add src/components/sm-topics-view.tsx src/lib/sm-progress.ts
git commit -m "fase 2 (m. estadistica): vista de las notas del curso + progreso sm"

echo === 9. Commit: Fase 2 - integracion ===
git add src/lib/recently-viewed.ts src/lib/store.ts src/data/subjects.ts src/app/page.tsx src/components/sidebar.tsx src/components/subject-stats-home.tsx
git commit -m "fase 2 (m. estadistica): integracion - store, router, sidebar y home de Fisica Estadistica"

git push origin main

echo === 10. Copiando PDFs originales a _raw ===
if not exist "statistical-knowledge\_raw\lote-2" mkdir "statistical-knowledge\_raw\lote-2"
if not exist "statistical-knowledge\_raw\lote-3" mkdir "statistical-knowledge\_raw\lote-3"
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
if exist "%PDFS%\28 Paramagnetism.pdf" (copy /y "%PDFS%\28 Paramagnetism.pdf" "statistical-knowledge\_raw\lote-3\" >nul) else (echo AVISO: no encuentro: 28 Paramagnetism.pdf)
if exist "%PDFS%\29 The Idel Bose Gas Revisited.pdf" (copy /y "%PDFS%\29 The Idel Bose Gas Revisited.pdf" "statistical-knowledge\_raw\lote-3\" >nul) else (echo AVISO: no encuentro: 29 The Idel Bose Gas Revisited.pdf)
if exist "%PDFS%\30 Bose Gas and Bose Einstein Condensation.pdf" (copy /y "%PDFS%\30 Bose Gas and Bose Einstein Condensation.pdf" "statistical-knowledge\_raw\lote-3\" >nul) else (echo AVISO: no encuentro: 30 Bose Gas and Bose Einstein Condensation.pdf)
if exist "%PDFS%\30 p 2019-Mathew Schwartz Bose Einstein Condensate Harvard.pdf" (copy /y "%PDFS%\30 p 2019-Mathew Schwartz Bose Einstein Condensate Harvard.pdf" "statistical-knowledge\_raw\lote-3\" >nul) else (echo AVISO: no encuentro: 30 p 2019-Mathew Schwartz Bose Einstein Condensate Harvard.pdf)
if exist "%PDFS%\31 Heat Capacity and Phase Transtion BEC.pdf" (copy /y "%PDFS%\31 Heat Capacity and Phase Transtion BEC.pdf" "statistical-knowledge\_raw\lote-3\" >nul) else (echo AVISO: no encuentro: 31 Heat Capacity and Phase Transtion BEC.pdf)
if exist "%PDFS%\32 Density Matrix.pdf" (copy /y "%PDFS%\32 Density Matrix.pdf" "statistical-knowledge\_raw\lote-3\" >nul) else (echo AVISO: no encuentro: 32 Density Matrix.pdf)

echo === 11. Commit: PDFs lotes 2 y 3 ===
git add statistical-knowledge/_raw/lote-2 statistical-knowledge/_raw/lote-3
git commit -m "raw: PDFs originales - lote 2 (10 archivos) y lote 3 (6 archivos)"

echo === 12. Fix de la ruta anidada del lote 1 ===
if exist "statistical-knowledge\statistical-knowledge\_raw\lote-1" (
  git mv "statistical-knowledge\statistical-knowledge\_raw\lote-1" "statistical-knowledge\_raw\lote-1"
  if not errorlevel 1 (
    rmdir /s /q "statistical-knowledge\statistical-knowledge"
    git add -A
    git commit -m "fix: _raw/lote-1 a su ruta correcta (elimina la carpeta anidada statistical-knowledge/statistical-knowledge)"
  )
) else (echo Ya no existe la ruta anidada - nada que corregir)

echo === 13. Push final ===
git push origin main
if errorlevel 1 (
  echo.
  echo El push fue rechazado (el asistente subio cosas nuevas mientras tanto).
  echo Recuperacion automatica:
  git pull --rebase origin main
  git push origin main
)

echo.
echo ============================================================
echo  LISTO. Verifica en https://github.com/NeoDirac/quantum
echo  Vercel redesplegara quantumneo.vercel.app en 1-3 minutos.
echo  Despues: git pull origin main  (para traer el Lote 3 que
echo  subira el asistente por el plugin de GitHub).
echo ============================================================
pause
