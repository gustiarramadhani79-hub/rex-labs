/*
 * The one place where the website's content about the studio and its applications lives.
 * To add an application, copy an entry of REX_APPS and change it. Nothing else needs to change.
 *
 * downloadUrl:
 *   - The page checks that the file really exists before it offers the download. If the file is
 *     missing the visitor sees "Belum tersedia" instead of a link that goes nowhere.
 *   - A path like "downloads/NAME.apk" means a file inside this same website. Upload the APK there.
 *   - Set it to null to show an application as not yet downloadable.
 * sha256: the checksum of the exact APK file, so visitors can verify what they downloaded.
 */
window.REX_SITE = {
  name: "REX LABS",
  tagline: "SOFTWARE, WITHOUT THE NOISE.",
  studio: "Independent Software Studio",
  developer: "REX LABS",
  // Contact is left empty on purpose: nothing is invented. Put an address or link here when there is one.
  contact: "https://www.tiktok.com/@rexfemboy",
  contactLabel: "TikTok @rexfemboy",
};

window.REX_APPS = [
  {
    id: "glassy-keyboard",
    name: "GLASSY Keyboard",
    tagline: "Keyboard pribadi, offline, dengan tampilan kaca.",
    description:
      "GLASSY Keyboard adalah keyboard Android yang bekerja sepenuhnya di perangkat. Tidak punya izin internet, tidak merekam ketikan, dan tidak mengirim apa pun ke mana pun. Tampilannya bisa diatur sesuai selera: kaca bening, foto sendiri sebagai latar, font, dan suara ketik.",
    category: "Keyboard",
    status: "Versi uji coba",
    version: "1.0.0-rc18",
    versionCode: 31,
    fileSize: "1,86 MB",
    fileBytes: 1858069,
    androidCompatibility: "Android 8.0+",
    lastUpdated: "2026-12-10",
    icon: "assets/apps/glassy-icon.svg",
    downloadUrl: "downloads/GLASSY-Keyboard-1.0.0-rc18.apk",
    fileName: "GLASSY-Keyboard-1.0.0-rc18.apk",
    sha256: "3430696507779cbaa774be4974934340ed231d3eb7a5697a81f8100d44622fd3",
    featured: true,
    screenshots: [
      { src: "assets/apps/screens/glassy-test.jpg", alt: "Halaman utama GLASSY Keyboard rc18 dengan langkah pengaturan, kolom uji ketik, dan menu bawah" },
      { src: "assets/apps/screens/glassy-sound.jpg", alt: "Halaman suara ketik dengan pengatur volume dan lima suara bawaan" },
      { src: "assets/apps/screens/glassy-look.jpg", alt: "Halaman tampilan dengan pratinjau keyboard, latar foto, kaca bening, dan font" },
      { src: "assets/apps/screens/glassy-welcome.jpg", alt: "Animasi pembuka: ikon aplikasi lalu teks WELCOME to GLASSY KEYBOARD" },
    ],
    screenshotNote: "Tiga tangkapan layar pertama dari HP asli (Oppo A38, Android 15) dengan versi rc18. Animasi pembuka dari emulator versi awal.",
    features: [
      "Bekerja offline. Tidak meminta izin internet sama sekali.",
      "Tidak merekam ketikan dan tidak mengirim teks yang kamu ketik.",
      "Tampilan kaca: kaca bening, tema terang dan gelap, atau foto sendiri sebagai latar yang bisa dipotong dulu.",
      "Lima suara ketik bawaan, atau impor suara sendiri (maksimal 1 detik dan 500 KB).",
      "Gaya font, ketebalan, dan font sendiri (.ttf, .otf, atau .zip dari dafont).",
      "Saran kata bahasa Indonesia dan Inggris, dan saran kata berikutnya dari tabel tetap yang tidak belajar dari ketikanmu.",
      "Panel emoji, tombol koma yang ditahan menjadi emoji, dan simbol yang tertata seperti keyboard bawaan.",
      "Riwayat clipboard bersifat pilihan: mati sampai kamu menyalakannya.",
      "Bisa menyala setelah HP restart, sebelum layar dibuka (Direct Boot), dengan pengaturan bawaan.",
      "Antarmuka dalam bahasa Indonesia dan Inggris, dengan animasi menu yang halus dan tanpa pantulan.",
    ],
    changelog: [
      { version: "1.0.0-rc18", date: "2026-12-10", notes: "Tampilan baru yang lebih tenang (kaca gelap, ikon garis, kartu berkelompok) dan animasi menu yang lebih halus dan pelan. Kunci tanda tangan diganti: rc17 harus di-uninstall dulu sebelum memasang rc18 (pengaturan akan hilang). Update berikutnya bisa menimpa langsung." },
      { version: "1.0.0-rc18", date: "2026-12-09", notes: "Direct Boot: keyboard bisa menyala sebelum layar dibuka. Saran kata berikutnya (rc16)." },
      { version: "1.0.0-rc15", date: "2026-12-08", notes: "Build pertama yang ditandatangani dengan kunci rilis. Update berikutnya bisa menimpa langsung." },
      { version: "1.0.0-rc14", date: "2026-12-08", notes: "Build rilis yang dioptimalkan dan lebih kecil." },
      { version: "1.0.0-rc10 sampai rc13", date: "2026-12-08", notes: "Animasi pembuka, bar menu yang kenyal, dan perpindahan halaman yang lebih ringan." },
    ],
  },
];
