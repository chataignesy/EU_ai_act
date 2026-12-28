# Syncs data/mrm_v1_to_v2_diff.json -> data/mrm_v1_to_v2_diff.js for offline file:// viewing.
$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootDir = Split-Path -Parent $scriptDir
$jsonPath = Join-Path $rootDir "data\mrm_v1_to_v2_diff.json"
$jsPath = Join-Path $rootDir "data\mrm_v1_to_v2_diff.js"

if (-not (Test-Path $jsonPath)) {
    throw "Source JSON not found: $jsonPath"
}

$raw = Get-Content -Raw -Encoding UTF8 $jsonPath
# Validate JSON parses cleanly before emitting JS bundle
$null = $raw | ConvertFrom-Json

$header = "// Auto-generated from data/mrm_v1_to_v2_diff.json via scripts/sync_data.ps1 — do not edit manually.`n"
$content = $header + "window.MRM_DIFF_DATA = " + $raw.Trim() + ";`n"

[System.IO.File]::WriteAllText($jsPath, $content, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "Synced $jsonPath -> $jsPath ($((Get-Item $jsPath).Length) bytes)"
