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
    version: "1.0.0-rc17",
    versionCode: 30,
    fileSize: "1,86 MB",
    fileBytes: 1858065,
    androidCompatibility: "Android 8.0+",
    lastUpdated: "2026-12-09",
    icon: "assets/apps/glassy-icon.svg",
    downloadUrl: "downloads/GLASSY-Keyboard-1.0.0-rc17.apk",
    fileName: "GLASSY-Keyboard-1.0.0-rc17.apk",
    sha256: "e516a82145ddcaf04884c617379b688ef1eb7953423dd1f0d40c326f91c50f7c",
    featured: true,
    screenshots: [
      { src: "assets/apps/screens/glassy-test.jpg", alt: "Halaman utama GLASSY Keyboard dengan langkah pengaturan dan kolom uji ketik" },
      { src: "assets/apps/screens/glassy-sound.jpg", alt: "Halaman suara ketik dengan lima suara bawaan" },
      { src: "assets/apps/screens/glassy-look.jpg", alt: "Halaman tampilan dengan pratinjau keyboard, latar foto, dan font" },
      { src: "assets/apps/screens/glassy-welcome.jpg", alt: "Animasi pembuka: ikon aplikasi lalu teks WELCOME to GLASSY KEYBOARD" },
    ],
    screenshotNote: "Tangkapan layar dari emulator Android 15, versi uji coba awal. Tampilan terbaru sedikit berbeda.",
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
      "Antarmuka dalam bahasa Indonesia dan Inggris, dengan animasi cair pada menu.",
    ],
    changelog: [
      { version: "1.0.0-rc17", date: "2026-12-09", notes: "Direct Boot: keyboard bisa menyala sebelum layar dibuka. Saran kata berikutnya (rc16)." },
      { version: "1.0.0-rc15", date: "2026-12-08", notes: "Build pertama yang ditandatangani dengan kunci rilis. Update berikutnya bisa menimpa langsung." },
      { version: "1.0.0-rc14", date: "2026-12-08", notes: "Build rilis yang dioptimalkan dan lebih kecil." },
      { version: "1.0.0-rc10 sampai rc13", date: "2026-12-08", notes: "Animasi pembuka, bar menu yang kenyal, dan perpindahan halaman yang lebih ringan." },
    ],
  },
];
