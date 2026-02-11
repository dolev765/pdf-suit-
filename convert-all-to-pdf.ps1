# Convert entire project to PDF using git2pdf
# Run this script to generate a PDF of all code files in the project

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"

Write-Host "Converting entire project to PDF..." -ForegroundColor Yellow
node .\generate-dossier-pdf.js --code --source . --output .\Settlement-Project-Code-Documentation.pdf

if ($LASTEXITCODE -ne 0) {
    Write-Host "PDF generation failed." -ForegroundColor Red
    exit $LASTEXITCODE
}

$pdf = Get-Item "Settlement-Project-Code-Documentation.pdf"

Write-Host "`nPDF generated: $($pdf.FullName)" -ForegroundColor Green
Write-Host "Size (bytes): $($pdf.Length)" -ForegroundColor Green
Write-Host "`nNOTE: This PDF contains CODE files only, not the rendered HTML dossier." -ForegroundColor Yellow
Write-Host "For the visual HTML dossier PDF with images, use: node generate-dossier-pdf.js --visual" -ForegroundColor Yellow
