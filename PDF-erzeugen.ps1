# FILE: Erzeugt Verbraucherschutz-Verstossbericht.pdf via Edge Headless. Siehe FILE-INDEX.txt
# Verbraucherschutz-Verstossbericht als PDF erzeugen
# Nutzt Microsoft Edge im Headless-Modus (falls vorhanden).
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$baseDir = $PSScriptRoot
$htmlFile = Get-ChildItem -Path $baseDir -Filter "Verbraucherschutz*.html" | Select-Object -First 1
$htmlPath = $htmlFile.FullName
# ASCII-safe PDF name so Edge headless does not mangle it
$pdfPath  = Join-Path $baseDir "Verbraucherschutz-Verstossbericht.pdf"

if (-not $htmlPath -or -not (Test-Path -LiteralPath $htmlPath)) {
    Write-Host "Fehler: HTML-Bericht nicht gefunden." -ForegroundColor Red
    exit 1
}

# Edge typischerweise hier
$edgePaths = @(
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
)
$edge = $null
foreach ($p in $edgePaths) {
    if (Test-Path $p) { $edge = $p; break }
}

if ($edge) {
    Write-Host "Erzeuge PDF mit Microsoft Edge..."
    $fileUrl = "file:///" + ($htmlPath -replace '\\', '/')
    $args = @("--headless", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf=$pdfPath", $fileUrl)
    & $edge $args 2>$null
    Start-Sleep -Seconds 6
    if (Test-Path -LiteralPath $pdfPath) {
        Write-Host "PDF gespeichert: $pdfPath" -ForegroundColor Green
        exit 0
    }
}

Write-Host "Hinweis: PDF konnte nicht automatisch erstellt werden." -ForegroundColor Yellow
Write-Host "Bitte oeffnen Sie Verbraucherschutz-Verstoßbericht.html im Browser und waehlen Sie Drucken -> Als PDF speichern."
Write-Host "Siehe auch: PDF-ANLEITUNG.txt"
exit 0
