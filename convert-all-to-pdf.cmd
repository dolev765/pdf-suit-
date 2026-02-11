@echo off
setlocal
cd /d "%~dp0"

echo Converting entire project to code documentation PDF...
node generate-dossier-pdf.js --code --source . --output .\Settlement-Project-Code-Documentation.pdf
if errorlevel 1 (
  echo PDF generation failed.
  exit /b %errorlevel%
)

if not exist "Settlement-Project-Code-Documentation.pdf" (
  echo PDF generation did not produce Settlement-Project-Code-Documentation.pdf
  exit /b 1
)

dir "Settlement-Project-Code-Documentation.pdf"
echo NOTE: This PDF contains code files, not rendered HTML output.

endlocal
