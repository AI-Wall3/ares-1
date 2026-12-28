param([switch]$Run, [switch]$NoLabModules, [ValidateSet("HY10")][string]$Generation = "HY10")
$ErrorActionPreference = "Stop"
$dir = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$file = "ares1_labor_$($Generation.ToLowerInvariant()).html"
$srvPy = Join-Path $dir "duo_server.py"
if (-not (Test-Path -LiteralPath $srvPy)) { Write-Error "duo_server.py fehlt in $dir" }
$html = Join-Path $dir $file
if (-not (Test-Path -LiteralPath $html)) { Write-Error "Datei nicht gefunden: $html" }

$webPort = 8080
$origin = "http://127.0.0.1:$webPort"
$url = "$origin/$file"

function Test-Url([string]$u) {
    try {
        $r = Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
        return ($r.StatusCode -eq 200)
    } catch { return $false }
}

function Stop-Servers {
    foreach ($proc in @($web)) {
        if ($proc -and -not $proc.HasExited) {
            Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
        }
    }
}

try {
    $tags = Invoke-RestMethod -Uri "http://127.0.0.1:11434/api/tags" -TimeoutSec 3
    $names = @($tags.models | ForEach-Object { $_.name })
    if ($names.Count -lt 2) {
        Write-Warning "Fuer das Duo sind zwei verschiedene lokale Ollama-Modelle erforderlich."
    } else {
        Write-Host ("Ollama-Modelle: " + ($names -join ", "))
    }
} catch {
    Write-Warning "Ollama nicht erreichbar (http://127.0.0.1:11434). Das Labor kann ohne Duo starten."
}

$pythonExe = (Get-Command python -ErrorAction Stop).Source

if ((Test-Url "$origin/duo/list") -and (Test-Url $url)) {
    if ($Run -or $NoLabModules) { Write-Warning "Der laufende Labordienst behaelt seine Startoptionen." }
    Start-Process $url
    return
}

Write-Host "Starte duo_server.py (Webserver + Duo-Speicher) auf $origin ..."
$webArgs = @(('"{0}"' -f $srvPy), "--port", "$webPort", "--dir", ('"{0}"' -f $dir))
if ($Run) { $webArgs += "--run"; Write-Warning "Test-Ausfuehrung AN: Duo-Code wird lokal ausgefuehrt (AST-Gate, keine echte Experimentelle-Forschungsumgebung)." }
if (-not $NoLabModules) {
    $webArgs += "--lab-modules"
    Write-Host "Labormodule AN: .js-Dateien werden mit node --check geprueft und erst nachts aktiviert."
} else {
    Write-Warning "Labormodule AUS (--NoLabModules)."
}
$web = Start-Process -FilePath $pythonExe -ArgumentList $webArgs -WorkingDirectory $dir -WindowStyle Hidden -PassThru

$webOK = $false
for ($i = 0; $i -lt 30 -and -not $web.HasExited; $i++) {
    $webOK = (Test-Url "$origin/duo/list") -and (Test-Url $url)
    if ($webOK) { break }
    Start-Sleep -Milliseconds 500
}

if (-not $webOK) {
    Stop-Servers
    throw "Labordienst unter $origin ist nicht bereit."
}

Write-Host ""
Write-Host "FERTIG: $url"
Write-Host ""

Start-Process $url

try {
    while (-not $web.HasExited) { Start-Sleep -Seconds 5 }
}
finally {
    Write-Host "Stoppe Server ..."
    Stop-Servers
}
