# 2.8.2 Native Release Edition
- Package ID tetap id.sch.tunaskartini.situnas; frontend sumber tidak diubah.
- Android assembleRelease + bundleRelease, penandatanganan dengan key permanen milik sekolah dan pemeriksaan fingerprint.
- Version code otomatis, checksums APK/AAB/EXE, ekspor sertifikat publik.
- Dukungan challenge kepemilikan package opsional.
- GitHub Actions checkout/setup-node/setup-java v5; Windows NSIS dipertahankan.
- Panduan signing, konfigurasi secrets dan distribusi terbatas. Tidak ada migrasi database.
- Belum diuji build aktual runner, perangkat fisik atau verifikasi developer.
