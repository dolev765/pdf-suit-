# FILE: Erzeugt Gerichtsdossier-Power-Dossier.pdf aus Gerichtsdossier-Power-Dossier.html (Edge Headless).
# Nutzt Microsoft Edge im Headless-Modus.
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$baseDir = $PSScriptRoot
$htmlFile = Join-Path $baseDir "Gerichtsdossier-Power-Dossier.html"
$pdfPath = Join-Path $baseDir "Gerichtsdossier-Power-Dossier.pdf"

if (-not (Test-Path -LiteralPath $htmlFile)) {
    Write-Host "Fehler: Gerichtsdossier-Power-Dossier.html nicht gefunden." -ForegroundColor Red
    exit 1
}

$edgePaths = @(
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
)
$edge = $null
foreach ($p in $edgePaths) {
    if (Test-Path $p) { $edge = $p; break }
}

if ($edge) {
    Write-Host "Erzeuge Gerichtsdossier-PDF mit Microsoft Edge..."
    $fileUrl = "file:///" + ($htmlFile -replace '\\', '/')
    $args = @("--headless", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf=$pdfPath", $fileUrl)
    & $edge $args 2>$null
    Start-Sleep -Seconds 6
    if (Test-Path -LiteralPath $pdfPath) {
        Write-Host "PDF gespeichert: $pdfPath" -ForegroundColor Green
        exit 0
    }
}

Write-Host "Hinweis: PDF konnte nicht automatisch erstellt werden." -ForegroundColor Yellow
Write-Host "Bitte oeffnen Sie Gerichtsdossier-Power-Dossier.html im Browser und waehlen Sie Drucken -> Als PDF speichern."
exit 0
