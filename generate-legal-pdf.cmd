@echo off
setlocal
cd /d "%~dp0"

echo Generating legal dossier PDF (Playwright)...
node generate-dossier-pdf.js
if errorlevel 1 (
  echo Legal PDF generation failed.
  exit /b %errorlevel%
)

if not exist "Gerichtsdossier-Power-Dossier.pdf" (
  echo Expected output not found: Gerichtsdossier-Power-Dossier.pdf
  exit /b 1
)

dir "Gerichtsdossier-Power-Dossier.pdf"
echo Legal dossier PDF generated successfully.

endlocal
