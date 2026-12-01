# Verifikasi developer Android dan distribusi terbatas

Sumber resmi (diperiksa 1 Desember 2026):
- https://developer.android.com/developer-verification/guides/android-developer-console
- https://developer.android.com/developer-verification/guides/faq
- https://developer.android.com/developer-verification/guides/limited-distribution
- https://developer.android.com/build/building-cmdline

1. Buka Android Developer Console dari https://developer.android.com/developer-verification dan masuk menggunakan akun Google yang dimiliki pihak sekolah berwenang.
2. Pilih jenis akun sesuai kelayakan dan skala distribusi. Limited Distribution tersedia tanpa biaya dan tanpa verifikasi identitas resmi untuk penggunaan yang memenuhi persyaratan, maksimal 50 perangkat tertentu menurut FAQ resmi. Batas tersebut adalah perangkat, bukan pengguna. Untuk penyebaran lebih luas gunakan full distribution sesuai ketentuan konsol.
3. Buat release key melalui BUAT-KEYSTORE.ps1, atur GitHub Secrets, build dan unduh artifact Android. Buka CERTIFICATE_SHA256.txt. Jangan mengunggah private key ke konsol.
4. Di halaman Packages, daftarkan `id.sch.tunaskartini.situnas` dan fingerprint sertifikat SHA-256. Untuk package yang pernah terlihat Android, konsol mungkin meminta bukti kepemilikan. Jika package tidak memenuhi syarat registrasi dengan key baru, ikuti prosedur permohonan/peninjauan; jangan mengubah ID secara otomatis.
5. Jika konsol memberikan challenge file `adi-registration.properties`, masukkan seluruh isi file itu sebagai secret ADI_REGISTRATION_PROPERTIES, jalankan build baru dan unggah APK challenge ke konsol. Setelah terverifikasi, hapus secret dan build APK distribusi bersih. Ikuti petunjuk konsol jika format challenge berbeda.
6. Tunggu status registrasi resmi. Untuk limited distribution, gunakan proses undangan/link/QR dari konsol, dengan persetujuan pada perangkat dan registrasi perangkat sebagaimana diminta. QR registrasi perangkat bukan QR absensi SITUNAS.
7. Uji install APK bersih pada perangkat yang telah diotorisasi. Jangan menonaktifkan Play Protect. Distribusi kepada guru/wali hanya setelah uji akses data dan fungsi. AAB untuk Play Console bukan APK yang dipasang langsung. Jika beralih ke Play App Signing, rencanakan kesinambungan signing key agar update kompatibel.

Status akun, persetujuan package dan otorisasi perangkat tidak dapat diselesaikan oleh workflow build saja. Tidak ada registrasi developer yang dilakukan pada sesi ini.
