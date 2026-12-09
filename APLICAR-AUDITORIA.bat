@echo off
REM ============================================================
REM  QuantumNeo - Auditoria de recuperacion (3.a cuenta) - 2026-12-09
REM  Operaciones LOCALES que el plugin de GitHub no puede hacer
REM  (restaurar versiones de git y mover archivos BINARIOS PDF).
REM
REM  Hace 3 cosas (todas seguras y audables):
REM    (A) Restaura los 10 transcripts de REFERENCIA del Lote 2
REM        (los originales con MD5 del commit 7abed21) sobre los
REM        actuales (la version alternativa sin MD5).
REM    (B) Sube los 16 PDF originales a _raw/lote-2 y _raw/lote-3.
REM    (C) Corrige la ruta anidada statistical-knowledge/statistical-knowledge/_raw/lote-1
REM        (la mueve a _raw/lote-1 con git mv).
REM
REM  ANTES DE EJECUTAR edita las 2 rutas de abajo (REPO y PDFS).
REM  REPO = tu clon local del repositorio quantum
REM  PDFS = carpeta de tu PC con los 16 PDF del curso
REM        (lote 2: 18p y 19..27 - lote 3: 28, 29, 30, 30p, 31, 32)
REM ============================================================

set "REPO=C:\Users\TU_USUARIO\Documents\quantum"
set "PDFS=C:\Users\TU_USUARIO\Documents\pdfs-curso"

cd /d "%REPO%"
if errorlevel 1 (echo ERROR: no existe %REPO% - edita la variable REPO & pause & exit /b 1)

echo.
echo === 0. Sincronizando con el remoto ===
git pull origin main

echo === A. Restaurar transcripts de REFERENCIA del Lote 2 ===
echo     (version original con MD5, commit 7abed21 - ver statistical-knowledge/LOTE2_AUDIT.md)
git checkout 7abed21 -- statistical-knowledge/transcripts/
git add statistical-knowledge/transcripts/
git commit -m "auditoria: restaura transcripts de referencia del Lote 2 (originales con MD5, 7abed21) - decision documentada en LOTE2_AUDIT.md"
if errorlevel 1 (echo AVISO: nada que commitear en el paso A)

echo === B. Copiando los 16 PDF originales a _raw ===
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

git add statistical-knowledge/_raw/lote-2 statistical-knowledge/_raw/lote-3
git commit -m "raw: PDFs originales - lote 2 (10 archivos) y lote 3 (6 archivos)"
if errorlevel 1 (echo AVISO: nada que commitear en el paso B)

echo === C. Fix de la ruta anidada del lote 1 ===
if exist "statistical-knowledge\statistical-knowledge\_raw\lote-1" (
  git mv "statistical-knowledge\statistical-knowledge\_raw\lote-1" "statistical-knowledge\_raw\lote-1"
  if not errorlevel 1 (
    rmdir /s /q "statistical-knowledge\statistical-knowledge"
    git add -A
    git commit -m "fix: _raw/lote-1 a su ruta correcta (elimina la carpeta anidada statistical-knowledge/statistical-knowledge)"
  )
) else (echo Ya no existe la ruta anidada - nada que corregir)

echo === D. Push final ===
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
echo  Despues avisa al asistente: los PDF del lote 3 quedaron
 echo  en _raw/lote-3 listos para re-analizar.
echo ============================================================
pause
