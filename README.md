# SITUNAS V2.8.2 — Native Release Edition

Pembaruan repository installer yang telah berhasil build V2.8.1. Gunakan repository privat yang sama agar nomor workflow terus meningkat. Tidak perlu mengubah Google Apps Script atau database. Frontend sumber identik dengan paket sebelumnya; hanya konfigurasi build diubah.

## 1. Buat keystore sekali saja (Windows)
Install JDK 21 (https://adoptium.net/), pastikan `keytool -help` berfungsi di PowerShell. Ekstrak ZIP, buka PowerShell di folder hasil ekstrak, jalankan:

```powershell
powershell -NoProfile -ExecutionPolicy RemoteSigned -File .\BUAT-KEYSTORE.ps1
```

Masukkan password kuat (simpan di password manager). PKCS12 menggunakan password kunci yang sama dengan password penyimpanan. File `situnas-release.p12` disimpan di `%USERPROFILE%\SITUNAS-SIGNING-PRIVATE`, bukan folder Git. Alias `situnas`. Script menolak menimpa keystore. Simpan dua backup terenkripsi di lokasi terpisah. Jangan membuat ulang untuk setiap build. Jika telah memiliki release key resmi, gunakan key tersebut dan sesuaikan alias serta fingerprint, bukan membuat key baru.

## 2. Upload source
Gunakan GitHub Desktop, clone repository installer yang sudah berhasil, salin isi ZIP ke root repo, timpa file build lama. Jangan hapus repo lama atau mengganti package name. Jangan commit keystore, password, atau file base64. Commit dan push setelah konfigurasi secrets siap (push juga memicu build).

## 3. Atur GitHub Secrets dan Variables
Settings > Secrets and variables > Actions.
Pada tab Secrets, pilih New repository secret untuk masing-masing:
- ANDROID_KEYSTORE_BASE64: jalankan `powershell -NoProfile -ExecutionPolicy RemoteSigned -File .\SALIN-KEYSTORE-BASE64.ps1` lalu tempel clipboard pada secret. Hapus clipboard segera (`Set-Clipboard -Value ""`). Base64 bukan enkripsi.
- ANDROID_KEYSTORE_PASSWORD: password keystore.
- ANDROID_KEY_ALIAS: situnas.
- ANDROID_KEY_PASSWORD: password kunci (sama dengan password keystore PKCS12 yang dibuat script).
Pada tab Variables, pilih New repository variable:
- ANDROID_CERT_SHA256: SHA-256 sertifikat publik yang ditampilkan script (64 digit heksadesimal, boleh dengan titik dua).
- SITUNAS_API: pertahankan URL Apps Script `/exec` yang sudah digunakan. URL ini ditanam dalam installer dan bukan secret; backend tetap harus mengautentikasi setiap permintaan.

Opsional secret ADI_REGISTRATION_PROPERTIES: isi lengkap file challenge dari Android Developer Console apabila diminta, bukan sekadar token tanpa nama field. Workflow menaruhnya dalam `assets/adi-registration.properties`. Setelah verifikasi berhasil, hapus secret dan build ulang sebelum distribusi. Jangan mendistribusikan APK challenge.

## 4. Build
Actions > Build SITUNAS EXE and APK > Run workflow > main > Run workflow. Jika push sudah memulai workflow, cukup buka run terbaru. Windows menghasilkan EXE, Android menghasilkan APK release dan AAB. Kedua job terpisah. Jika Android gagal, periksa tahap Sign and verify release; jangan gunakan debug APK sebagai solusi distribusi. Download Artifacts setelah sukses. Verifikasi checksum dan fingerprint. Windows belum code-signed. AAB bukan installer langsung.

Version code = 208020000 + run_number * 100 + run_attempt. Gunakan workflow dan repo yang sama, jangan distribusikan hasil run lama yang dijalankan ulang setelah run baru. Bila migrasi repo atau workflow, sesuaikan basis angka agar lebih tinggi dari versi terakhir yang didistribusikan. Version name 2.8.2.

## 5. Registrasi Android
Lihat PANDUAN_VERIFIKASI_ANDROID.md. Signed APK saja tidak cukup untuk mengatasi blokir developer tidak terverifikasi. Package ID `id.sch.tunaskartini.situnas` tetap. APK debug lama yang sudah terpasang tidak bisa di-update langsung dengan release key berbeda; backup pekerjaan lokal, pastikan data tersinkron dan uninstall debug sebelum memasang release pertama. Database server tidak dihapus oleh uninstall. Setelah itu gunakan release key sama untuk update. Jangan hapus perlindungan Android.

## 6. Uji operasional
Uji pemasangan dan login pada HP terdaftar serta Windows, API otomatis, kamera, Remote Scanner, kalender, Family, pencetakan dan unduhan, sebelum penggunaan rutin. Tidak ada perubahan produksi. Lihat HASIL_UJI.txt untuk cakupan pengujian aktual; build GitHub belum dijalankan dalam sesi ini.
