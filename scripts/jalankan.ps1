# =============================================================
# Menjalankan Tangga Ilmu lewat Docker (Windows PowerShell).
#   .\scripts\jalankan.ps1 dev     -> mode pengembangan (hot reload)
#   .\scripts\jalankan.ps1 prod    -> mode produksi (Nginx)
#   .\scripts\jalankan.ps1 stop    -> menghentikan aplikasi
#   .\scripts\jalankan.ps1 logs    -> melihat log
#
# Jika muncul error "running scripts is disabled", jalankan sekali:
#   Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
# =============================================================
param(
  [ValidateSet("dev", "prod", "stop", "logs")]
  [string]$Mode = "dev"
)
$ErrorActionPreference = "Stop"

# Pindah ke folder utama proyek.
Set-Location (Join-Path $PSScriptRoot "..")

if ($Mode -eq "stop") { docker compose --profile dev --profile prod down; exit }
if ($Mode -eq "logs") { docker compose --profile dev --profile prod logs -f --tail 100; exit }

docker info *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Docker belum berjalan. Buka aplikasi Docker Desktop dulu, lalu coba lagi." -ForegroundColor Red
  exit 1
}

if (-not (Test-Path .env)) { Copy-Item .env.example .env }

# 1. Hentikan container lama agar portnya kembali kosong.
docker compose --profile dev --profile prod down --remove-orphans *> $null

# Mengembalikan $true jika port sedang dipakai program lain.
function Test-PortTerpakai([int]$Port) {
  try {
    $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $Port)
    $listener.Start()
    $listener.Stop()
    return $false
  } catch {
    return $true
  }
}

# 2. Tentukan port.
$isiEnv = Get-Content .env
$baris = $isiEnv | Where-Object { $_ -match '^APP_PORT=' } | Select-Object -Last 1
$portSaatIni = 0
if ($baris) { [int]::TryParse(($baris -split '=')[1].Trim(), [ref]$portSaatIni) | Out-Null }

if ($portSaatIni -gt 9000 -and -not (Test-PortTerpakai $portSaatIni)) {
  $port = $portSaatIni
} else {
  $port = 9080
  while (Test-PortTerpakai $port) {
    $port++
    if ($port -gt 9999) { Write-Host "Tidak menemukan port kosong 9080-9999." -ForegroundColor Red; exit 1 }
  }
}

# 3. Tulis ke .env.
if ($baris) {
  $isiEnv = $isiEnv | ForEach-Object { if ($_ -match '^APP_PORT=') { "APP_PORT=$port" } else { $_ } }
} else {
  $isiEnv += "APP_PORT=$port"
}
# Buat kata sandi database acak jika belum ada.
if (-not ($isiEnv | Where-Object { $_ -match '^DB_PASSWORD=.+' })) {
  $sandi = -join ((1..32) | ForEach-Object { '{0:x}' -f (Get-Random -Maximum 16) })
  $isiEnv = @($isiEnv | Where-Object { $_ -notmatch '^DB_PASSWORD=' }) + "DB_PASSWORD=$sandi"
}
Set-Content -Path .env -Value $isiEnv -Encoding ascii

Write-Host "Menjalankan Tangga Ilmu (mode $Mode) di port $port ..."
docker compose --profile $Mode up --build -d
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$ipLan = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
  Where-Object { $_.IPAddress -notmatch '^(127\.|169\.254\.)' -and $_.PrefixOrigin -ne 'WellKnown' } |
  Select-Object -First 1).IPAddress

Write-Host ""
Write-Host "Siap! Buka di browser:" -ForegroundColor Green
Write-Host "   Laptop : http://localhost:$port"
if ($ipLan) { Write-Host "   HP     : http://${ipLan}:$port  (HP harus di WiFi yang sama)" }
Write-Host ""
Write-Host "   Lihat log : .\scripts\jalankan.ps1 logs    Hentikan : .\scripts\jalankan.ps1 stop"
