# build.ps1 - Generate visualization outputs from source markdown
# Usage: .\scripts\build.ps1

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$SourceDir = Join-Path $ProjectRoot "source"
$OutputDir = Join-Path $ProjectRoot "output"

Write-Host "Nova Architecture Visualizer - Build Script" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan

# Check for markmap-cli
$markmapInstalled = $null
try {
    $markmapInstalled = npm list -g @markmap/cli 2>$null
} catch {}

if (-not $markmapInstalled -or $markmapInstalled -match "empty") {
    Write-Host ""
    Write-Host "ERROR: markmap-cli not found." -ForegroundColor Red
    Write-Host "Install it with: npm install -g markmap-cli" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

# Ensure output directory exists
if (-not (Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null
}

# Find and process source files
$sourceFiles = Get-ChildItem -Path $SourceDir -Filter "*.md" -ErrorAction SilentlyContinue

if (-not $sourceFiles) {
    Write-Host "No markdown files found in $SourceDir" -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Processing source files..." -ForegroundColor Green

$generated = @()
foreach ($file in $sourceFiles) {
    $baseName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
    $outputFile = Join-Path $OutputDir "$baseName.html"

    Write-Host "  $($file.Name) -> $baseName.html" -ForegroundColor Gray

    # Generate HTML using markmap-cli
    npx markmap-cli $file.FullName -o $outputFile --no-open 2>$null

    if (Test-Path $outputFile) {
        $generated += $outputFile
    }
}

Write-Host ""
Write-Host "Build complete!" -ForegroundColor Green
Write-Host "Generated $($generated.Count) file(s) in output/" -ForegroundColor Cyan

foreach ($f in $generated) {
    Write-Host "  - $(Split-Path -Leaf $f)" -ForegroundColor Gray
}
