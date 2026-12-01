# SITUNAS 2.8.1 — GitHub Actions EXE & APK

## Setup sekali oleh developer
1. Buat repository PRIVATE GitHub, branch main. Jangan gunakan repository GitHub Pages publik. Ekstrak ZIP, unggah isi folder (termasuk .github/workflows/build-installers.yml) ke root repository. GitHub web upload kadang melewatkan folder tersembunyi; gunakan Git CLI atau GitHub Desktop dan pastikan workflow terlihat.
2. Repository Settings > Secrets and variables > Actions > Variables > New repository variable. Name: SITUNAS_API. Value: URL Google Apps Script deployment /exec yang sebenarnya (bukan /dev). URL ini bukan rahasia dan tertanam pada installer; jangan masukkan password/token QR.
3. Actions > Build SITUNAS EXE and APK > Run workflow > main > Run workflow. Push perubahan source pada main juga memicu build otomatis. Apabila build awal gagal karena variabel belum tersedia, jalankan ulang setelah konfigurasi.
4. Buka run yang sukses, bagian Artifacts, unduh SITUNAS-Windows-EXE dan SITUNAS-Android-APK. Ekstrak ZIP artifact dari GitHub, jalankan EXE atau APK. Pengguna hanya mengisi username/password.

## Hasil dan keterbatasan
- Windows x64 NSIS, unsigned; SmartScreen bisa memperingatkan. Jangan menonaktifkan proteksi; tandatangani resmi sebelum distribusi.
- Android APK debug signed untuk uji internal saja. Kunci debug runner dapat berubah antar-build; untuk distribusi dan update stabil, gunakan release keystore tetap yang disimpan sebagai GitHub secret, bukan dalam repo. Jangan uninstall versi lama tanpa memahami konsekuensi data lokal.
- Tidak ada publikasi release otomatis; artifacts tersimpan 14 hari dan hanya untuk pemegang akses repo. Tidak ada iOS build dalam paket ini.
- Source frontend V2.8.1 privat, backend sengaja tidak disertakan karena sudah dideploy terpisah. Backend dan database produksi tidak diubah. URL API belum diberikan; developer perlu mengatur variable sekali. Jangan memasukkan dokumen siswa atau kredensial pada repo.
- Versi dependensi mengikuti package.json asli; lockfile belum tersedia. Buat dan review lockfile serta audit dependensi sebelum rilis resmi. GitHub Actions belum dijalankan; build dan instalasi perangkat belum diverifikasi. Uji login, CORS, kamera QR dan izin runtime, Remote Scanner, unduhan/print, WA link, logout, Family dan kalender pada endpoint uji sebelum produksi. Android manifest memiliki izin kamera, namun runtime izin WebView belum diuji. Tidak ada perubahan pada kode database.

## Git CLI (opsional)
Di dalam folder hasil ekstrak:
```
git init -b main
git add .
git commit -m "Add SITUNAS automated installer builds"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```
Gunakan repo private kosong milik Anda; ganti USERNAME/REPO. Untuk repo yang sudah ada, clone lalu salin file ke branch terpisah dan tinjau perubahan.
