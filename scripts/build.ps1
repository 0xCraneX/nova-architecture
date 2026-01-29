# build.ps1 - Generate visualization outputs from source markdown
# Usage: .\scripts\build.ps1
#
# Processes two types of source files:
#   - nova-architecture.md -> Markmap HTML (interactive mindmap)
#   - deps-*.md -> Mermaid SVG (dependency diagrams)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$SourceDir = Join-Path $ProjectRoot "source"
$OutputDir = Join-Path $ProjectRoot "output"

Write-Host "Nova Architecture Visualizer - Build Script" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan

# ============================================
# Check for markmap-cli (REQUIRED)
# ============================================
$markmapInstalled = $null
try {
    $markmapInstalled = npm list -g markmap-cli 2>$null
} catch {}

if (-not $markmapInstalled -or $markmapInstalled -match "empty") {
    Write-Host ""
    Write-Host "ERROR: markmap-cli not found." -ForegroundColor Red
    Write-Host "Install it with: npm install -g markmap-cli" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

# ============================================
# Check for mermaid-cli (OPTIONAL - graceful degradation)
# ============================================
$mermaidInstalled = $false
try {
    $mermaidVersion = npx mmdc --version 2>$null
    if ($mermaidVersion) {
        $mermaidInstalled = $true
    }
} catch {}

if (-not $mermaidInstalled) {
    Write-Host ""
    Write-Host "WARNING: mermaid-cli not found. Mermaid files will be skipped." -ForegroundColor Yellow
    Write-Host "Install with: npm install -g @mermaid-js/mermaid-cli" -ForegroundColor Yellow
    Write-Host ""
}

# ============================================
# Ensure output directory exists
# ============================================
if (-not (Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null
}

# ============================================
# Categorize source files
# ============================================
$sourceFiles = Get-ChildItem -Path $SourceDir -Filter "*.md" -ErrorAction SilentlyContinue

if (-not $sourceFiles) {
    Write-Host "No markdown files found in $SourceDir" -ForegroundColor Yellow
    exit 0
}

# Separate files by type
$markmapFiles = @()
$mermaidFiles = @()
$skippedFiles = @()

foreach ($file in $sourceFiles) {
    $baseName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)

    if ($baseName -like "deps-*") {
        # Dependency diagrams -> Mermaid SVG
        $mermaidFiles += $file
    }
    elseif ($baseName -like "test-*") {
        # Test files -> Skip
        $skippedFiles += $file
    }
    else {
        # Everything else (nova-architecture.md) -> Markmap HTML
        $markmapFiles += $file
    }
}

Write-Host ""
Write-Host "File categorization:" -ForegroundColor Green
Write-Host "  Markmap (HTML): $($markmapFiles.Count) file(s)" -ForegroundColor Gray
Write-Host "  Mermaid (SVG):  $($mermaidFiles.Count) file(s)" -ForegroundColor Gray
Write-Host "  Skipped:        $($skippedFiles.Count) file(s)" -ForegroundColor Gray

# ============================================
# Process Markmap files (HTML output)
# ============================================
$markmapGenerated = @()

if ($markmapFiles.Count -gt 0) {
    Write-Host ""
    Write-Host "Processing Markmap files..." -ForegroundColor Green

    foreach ($file in $markmapFiles) {
        $baseName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
        $outputFile = Join-Path $OutputDir "$baseName.html"

        Write-Host "  $($file.Name) -> $baseName.html" -ForegroundColor Gray

        # Generate HTML using markmap-cli
        npx markmap-cli $file.FullName -o $outputFile --no-open 2>$null

        if (Test-Path $outputFile) {
            $markmapGenerated += $outputFile
        }
    }
}

# ============================================
# Process Mermaid files (SVG output)
# ============================================
$mermaidGenerated = @()

if ($mermaidFiles.Count -gt 0 -and $mermaidInstalled) {
    Write-Host ""
    Write-Host "Processing Mermaid files..." -ForegroundColor Green

    foreach ($file in $mermaidFiles) {
        $baseName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
        $outputFile = Join-Path $OutputDir "$baseName.svg"

        Write-Host "  $($file.Name) -> $baseName.svg" -ForegroundColor Gray

        # Generate SVG using mermaid-cli
        # -i: input file, -o: output file, -t: theme, -b: background
        npx mmdc -i $file.FullName -o $outputFile -t default -b white 2>$null

        if (Test-Path $outputFile) {
            $mermaidGenerated += $outputFile
        }
    }
}
elseif ($mermaidFiles.Count -gt 0 -and -not $mermaidInstalled) {
    Write-Host ""
    Write-Host "Skipping $($mermaidFiles.Count) Mermaid file(s) - mermaid-cli not installed" -ForegroundColor Yellow
}

# ============================================
# Summary
# ============================================
Write-Host ""
Write-Host "Build complete!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan

$totalGenerated = $markmapGenerated.Count + $mermaidGenerated.Count
Write-Host "Generated $totalGenerated file(s) in output/" -ForegroundColor Cyan

if ($markmapGenerated.Count -gt 0) {
    Write-Host ""
    Write-Host "Markmap (HTML):" -ForegroundColor Green
    foreach ($f in $markmapGenerated) {
        Write-Host "  - $(Split-Path -Leaf $f)" -ForegroundColor Gray
    }
}

if ($mermaidGenerated.Count -gt 0) {
    Write-Host ""
    Write-Host "Mermaid (SVG):" -ForegroundColor Green
    foreach ($f in $mermaidGenerated) {
        Write-Host "  - $(Split-Path -Leaf $f)" -ForegroundColor Gray
    }
}

if ($skippedFiles.Count -gt 0) {
    Write-Host ""
    Write-Host "Skipped:" -ForegroundColor Yellow
    foreach ($f in $skippedFiles) {
        Write-Host "  - $($f.Name)" -ForegroundColor Gray
    }
}
