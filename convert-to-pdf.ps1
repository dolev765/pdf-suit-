# Convert dossier-generation folder to PDF using the node entrypoint.
# This uses git2pdf with hardened defaults and validates output existence.
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"

Write-Host "Converting dossier-generation folder to code documentation PDF..." -ForegroundColor Yellow
node .\generate-dossier-pdf.js --code

if ($LASTEXITCODE -ne 0) {
    Write-Host "PDF generation failed." -ForegroundColor Red
    exit $LASTEXITCODE
}

$pdf = Get-Item "Dossier-Generation-Code-Documentation.pdf"
Write-Host "`nPDF generated: $($pdf.FullName)" -ForegroundColor Green
Write-Host "Size (bytes): $($pdf.Length)" -ForegroundColor Green
Write-Host "`nNOTE: This PDF contains CODE files only, not rendered HTML output." -ForegroundColor Yellow
Write-Host "For the visual dossier PDF with images/layout, use: node generate-dossier-pdf.js --visual" -ForegroundColor Yellow
