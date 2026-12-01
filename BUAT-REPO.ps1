$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
function Invoke-Checked { param([string]$Program,[string[]]$Arguments) & $Program @Arguments; if ($LASTEXITCODE -ne 0) { throw "$Program gagal (exit $LASTEXITCODE). Periksa pesan di atas." } }
foreach ($cmd in @('git','gh')) { if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) { throw "Instal $cmd terlebih dahulu." } }
if (Test-Path .git) { throw 'Folder sudah merupakan repository. Gunakan hasil ekstraksi baru.' }
foreach ($file in @('.github/workflows/build-installers.yml','scripts/prepare.cjs','scripts/test.cjs','scripts/configure-android.cjs','source/scanner.html','package.json','main.cjs','capacitor.config.json')) { if (-not (Test-Path $file -PathType Leaf)) { throw "File tidak ditemukan: $file" } }
Invoke-Checked 'gh' @('auth','status','--hostname','github.com')
$owner = (& gh api user --jq .login).Trim()
if ($LASTEXITCODE -ne 0 -or -not $owner) { throw 'Tidak dapat membaca akun GitHub.' }
$repo = 'situnas-installer'
$full = "$owner/$repo"
$api = (Read-Host 'Masukkan URL Web App Google Apps Script SITUNAS yang berakhiran /exec').Trim()
if ($api -cnotmatch '^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec$') { throw 'URL API tidak valid.' }
Write-Host "Repository PRIVATE baru: $full"
Invoke-Checked 'git' @('init','-b','main')
Invoke-Checked 'git' @('add','.')
Invoke-Checked 'git' @('commit','-m','Initialize SITUNAS native installer build')
Invoke-Checked 'gh' @('repo','create',$full,'--private')
Invoke-Checked 'gh' @('variable','set','SITUNAS_API','--repo',$full,'--body',$api)
Invoke-Checked 'git' @('remote','add','origin',"https://github.com/$full.git")
Invoke-Checked 'gh' @('auth','setup-git')
Invoke-Checked 'git' @('push','-u','origin','main')
Write-Host "Source berhasil di-push. Buka https://github.com/$full/actions untuk melihat build."
Start-Process "https://github.com/$full/actions"
