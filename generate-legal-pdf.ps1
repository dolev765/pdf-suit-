[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"

Write-Host "Generating legal dossier PDF (Playwright)..." -ForegroundColor Yellow
node .\generate-dossier-pdf.js

if ($LASTEXITCODE -ne 0) {
    Write-Host "Legal PDF generation failed." -ForegroundColor Red
    exit $LASTEXITCODE
}

$pdf = Get-Item "Gerichtsdossier-Power-Dossier.pdf"
Write-Host "`nPDF generated: $($pdf.FullName)" -ForegroundColor Green
Write-Host "Size (bytes): $($pdf.Length)" -ForegroundColor Green
