$ErrorActionPreference = 'Stop'
if (-not (Get-Command keytool -ErrorAction SilentlyContinue)) { throw 'Install JDK 21 dan pastikan keytool ada di PATH.' }
$dir = Join-Path $HOME 'SITUNAS-SIGNING-PRIVATE'
New-Item -ItemType Directory -Force $dir | Out-Null
$ks = Join-Path $dir 'situnas-release.p12'
$cert = Join-Path $dir 'situnas-public-cert.der'
if (Test-Path $ks) { throw 'Keystore sudah ada. Jangan membuat ulang. Gunakan keystore lama.' }
& keytool -genkeypair -storetype PKCS12 -keystore $ks -alias situnas -keyalg RSA -keysize 3072 -validity 10000 -dname 'CN=SITUNAS, O=TK Tunas Kartini, C=ID'
if ($LASTEXITCODE -ne 0) { throw 'Pembuatan keystore gagal.' }
& keytool -exportcert -keystore $ks -alias situnas -file $cert
if ($LASTEXITCODE -ne 0) { throw 'Ekspor sertifikat gagal. Gunakan keystore yang sudah dibuat, jangan hapus.' }
$hash = (Get-FileHash $cert -Algorithm SHA256).Hash
Write-Host "ANDROID_CERT_SHA256: $hash"
Write-Host "Folder privat: $dir"
Write-Host 'Backup keystore dan password di tempat aman. Jangan unggah ke repository.'
