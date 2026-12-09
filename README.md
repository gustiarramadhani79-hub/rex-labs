# REX LABS

Situs statis (HTML, CSS, JavaScript biasa) untuk membagikan aplikasi REX LABS. Tanpa build, tanpa pelacak, font di-host sendiri.

## Memasang di GitHub Pages
1. Repo harus **publik** (akun Free tidak bisa Pages untuk repo privat).
2. Settings, Pages, Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)`, Save.
3. Alamat situs: `https://USERNAME.github.io/NAMA-REPO/`.

## Mengunggah APK
1. Taruh file di folder `downloads/` dengan nama persis `GLASSY-Keyboard-1.0.0-rc17.apk`.
2. Setelah Pages terbit, tombol Unduh aktif sendiri (situs mengecek file dengan permintaan HEAD). Jika file tidak ada, tombol tampil "Belum tersedia".
3. Cek checksum SHA-256 file yang diunggah: harus `e516a82145ddcaf04884c617379b688ef1eb7953423dd1f0d40c326f91c50f7c`.

## Mengubah isi
Semua data aplikasi ada di `src/data/apps.js` (versi, ukuran, checksum, fitur, riwayat perubahan, tangkapan layar). Menambah aplikasi = menambah satu objek di `REX_APPS`. Email kontak diisi di `REX_SITE.contact` (misal `"mailto:nama@contoh.com"`); selama `null`, bagian kontak tidak ditampilkan.

## Lisensi font
Inter, Crimson Text, dan Anonymous Pro berlisensi SIL OFL 1.1. Lihat `assets/fonts/LICENSES.txt`.
