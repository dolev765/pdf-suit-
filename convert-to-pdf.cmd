@echo off
setlocal
cd /d "%~dp0"

echo Converting dossier-generation folder to code documentation PDF...
node generate-dossier-pdf.js --code
if errorlevel 1 (
  echo PDF generation failed.
  exit /b %errorlevel%
)

if not exist "Dossier-Generation-Code-Documentation.pdf" (
  echo PDF generation did not produce Dossier-Generation-Code-Documentation.pdf
  exit /b 1
)

dir "Dossier-Generation-Code-Documentation.pdf"
echo NOTE: This PDF contains code files, not rendered HTML output.
echo For visual dossier rendering, run: node generate-dossier-pdf.js --visual

endlocal
