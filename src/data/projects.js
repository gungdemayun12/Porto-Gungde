/**
 * Data proyek portfolio — website bisnis, sistem pemesanan, dan aplikasi web internal.
 * Setiap proyek dilengkapi galeri tangkapan layar, spesifikasi teknis, dan ringkasan fitur.
 */

import { publicProjectCopy } from './publicProjectCopy';
import { publicProjectImages } from './publicProjectImages';

const resolveCategory = (item) => {
  if (item.mobileApp) return 'Mobile App';
  if (item.privateSystem) return 'Private System';
  return 'Web';
};

// ---------------------------------------------------------------------------
// PIPELINE GAMBAR
// File sumber tetap JPEG di /images/project/web/ (maks 1600px). Turunan WebP
// yang ringan dibuat oleh `npm run images` dan disimpan di
// /images/project/opt/ dengan dua ukuran:
//
//   -card.webp    → 640px, untuk thumbnail kartu proyek (rata-rata ±16 KB)
//   -detail.webp  → 1200px, untuk hero & galeri halaman detail
//
// Pemetaan dilakukan dari daftar proyek yang sebenarnya dipakai, jadi bundle
// tidak perlu memuat manifest gambar yang tidak terpakai.
// ---------------------------------------------------------------------------

const slugifyFile = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Nama dasar file dari sebuah path gambar proyek, mis. "balicharming (1)". */
const imageBaseName = (src) => {
  if (!src || !src.includes('/images/project/')) return null;
  let file = src.split('/').pop();
  if (!file) return null;
  try {
    file = decodeURIComponent(file);
  } catch {
    // Biarkan apa adanya bila escape sequence tidak valid.
  }
  return slugifyFile(file.replace(/\.(png|jpe?g|webp)$/i, ''));
};

const optimizedImage = (src, size) => {
  const base = imageBaseName(src);
  return base ? `/images/project/opt/${base}-${size}.webp` : src || null;
};

// Fallback untuk proyek yang gambarnya belum punya turunan WebP.
const toWebImage = (src) =>
  src && src.includes('/images/project/')
    ? src.replace('/images/project/', '/images/project/web/').replace(/\.(png|jpe?g)$/i, '.jpg')
    : src;

const project = (data) => {
  const item = { ...data, ...publicProjectCopy[data.slug], ...publicProjectImages[data.slug] };
  delete item.stack;
  const category = resolveCategory(item);
  const webThumb = toWebImage(item.thumbnail || null);
  const webGallery = Array.isArray(item.gallery) ? item.gallery.map(toWebImage) : item.gallery;
  return {
    year: item.year || 2025,
    ...item,
    thumbnail: webThumb,
    gallery: webGallery,
    // Turunan ringan untuk tampilan kartu & halaman detail.
    coverThumb: optimizedImage(item.thumbnail, 'card') || webThumb,
    galleryDetail: Array.isArray(webGallery)
      ? webGallery.map((src) => optimizedImage(src, 'detail') || src)
      : webGallery,
    category,
    displayCategory: category,
    title: { en: item.name, id: item.name },
    summary: { en: item.summaryEn, id: item.summaryId },
    detail: { en: item.detailEn, id: item.detailId },
    results: { en: item.resultsEn, id: item.resultsId },
    role: typeof item.role === 'object' ? item.role : { en: item.role || 'Web Developer', id: item.role || 'Web Developer' },
  };
};

export const projectsData = [
  project({
    slug: 'run-track',
    name: 'Run Track',
    location: 'Bali, Indonesia',
    role: { en: 'Android App Developer', id: 'Android App Developer' },
    year: 2026,
    mobileApp: true,
    icon: '/images/project/opt/runtrack-icon-icon.webp',
    accent: '#FD520F',
    downloadUrl: '/downloads/runtrack.apk',
    downloadFileName: 'RunTrack.apk',
    downloadSize: '16.9 MB',
    appMeta: {
      platform: 'Android',
      format: 'APK',
      size: '16.9 MB',
      tracking: 'GPS',
    },
    downloadBlurb: {
      en: 'Download the APK and experience the full run-tracking flow — live GPS map, real-time metrics, and post-run summaries — on an Android phone.',
      id: 'Unduh berkas APK dan rasakan langsung alur pelacakan lari, peta GPS, serta ringkasan sesi di ponsel Android.',
    },
    downloadChips: {
      en: [
        { icon: 'fa-brands fa-android', label: 'Android' },
        { icon: 'fa-solid fa-file-arrow-down', label: 'APK' },
        { icon: 'fa-solid fa-weight-hanging', label: '16.9 MB' },
        { icon: 'fa-solid fa-location-crosshairs', label: 'GPS Tracking' },
      ],
      id: [
        { icon: 'fa-brands fa-android', label: 'Android' },
        { icon: 'fa-solid fa-file-arrow-down', label: 'APK' },
        { icon: 'fa-solid fa-weight-hanging', label: '16.9 MB' },
        { icon: 'fa-solid fa-location-crosshairs', label: 'Pelacakan GPS' },
      ],
    },
    installSteps: {
      en: [
        'Tap Download App and wait for the APK file to finish downloading.',
        'Open the file, then allow "Install unknown apps" for your browser if Android asks.',
        'Launch Run Track, grant GPS permission, and start your first run.',
      ],
      id: [
        'Ketuk Unduh Aplikasi dan tunggu berkas APK selesai diunduh.',
        'Buka berkasnya, lalu izinkan "Instal aplikasi tidak dikenal" untuk browser jika diminta Android.',
        'Jalankan Run Track, berikan izin GPS, dan mulai sesi lari pertama Anda.',
      ],
    },
    downloadNote: {
      en: 'The APK is shared for hands-on testing. Make sure your Android device has GPS enabled.',
      id: 'Berkas APK dibagikan untuk pengujian langsung. Pastikan perangkat Android memiliki GPS aktif.',
    },
    summaryEn: 'A native Java Android running app with foreground GPS tracking, offline-first activity storage, split summaries, shareable run cards, and weekly training goals backed by Firebase sync.',
    summaryId: 'Aplikasi lari Android native berbasis Java dengan pelacakan GPS foreground, penyimpanan aktivitas offline-first, ringkasan split, kartu lari untuk dibagikan, dan target latihan mingguan dengan sinkronisasi Firebase.',
    detailEn: 'Run Track is a native Android running application built in Java for Android 8.1 and later, with a minimum SDK of 27. It brings GPS recording, activity review, and weekly training progress into one workflow. The map uses osmdroid with Esri street, satellite, and topographic layers, giving runners different ways to view their surroundings and recorded routes without presenting the app as a navigation service.\n\nDuring a session, a foreground service receives location updates through Fused Location and filters GPS samples before using them for tracking. The dashboard presents distance, active duration, average pace, speed, MET-estimated calories, and elevation. Manual pause and resume sit alongside auto-pause and auto-lap, while a countdown and voice feedback support the recording flow. Notification controls provide another way to manage an active session without returning to the main screen. Calorie values are estimates rather than measurements from a heart-rate sensor.\n\nActivity storage follows an offline-first approach with Room, while Firestore handles cloud synchronization. A cloud pull retrieves at most 200 activities, a practical boundary rather than an unlimited history download. Firebase Realtime Database carries live location points separately from saved activity synchronization. Email and Google authentication, a web password-reset flow, and profile image storage through Firebase Storage complete the account features. Settings expose themes, distance units, and GPS modes so users can adjust the presentation and recording configuration.\n\nAfter recording, runners can search, filter, and sort their activity history, move entries to trash, and restore them when needed. Session details include kilometer or mile splits with the fastest split highlighted. Exportable run cards are available as PNG, JPG, or PDF for sharing a compact activity summary. Weekly goals, charts, streaks, personal records, and 11 locally computed badges turn saved sessions into a training overview. These views focus on reviewing recorded activity and consistency, rather than making coaching or fitness-outcome claims.\n\nThe implementation has clear limits. Privacy trimming applies only to the final saved route and does not remove points already uploaded through the live channel. There is no heart-rate sensor integration or route navigation. Validation is limited to basic tests and startup checks, not field verification of GPS accuracy, battery use, or tracking reliability across devices. The downloadable APK provides a way to explore the implemented flow on an Android phone, with those boundaries stated explicitly.',
    detailId: 'Run Track adalah aplikasi lari Android native yang dikembangkan dengan Java untuk Android 8.1 ke atas, dengan minimum SDK 27. Aplikasi ini menyatukan pencatatan GPS, peninjauan aktivitas, dan perkembangan latihan mingguan dalam satu alur. Peta menggunakan osmdroid dengan lapisan jalan, satelit, dan topografi dari Esri, sehingga pelari dapat memilih tampilan lingkungan dan rute yang direkam tanpa menjadikan aplikasi ini sebagai layanan navigasi.\n\nSelama sesi berlangsung, foreground service menerima pembaruan lokasi melalui Fused Location dan menyaring sampel GPS sebelum memakainya untuk pelacakan. Dashboard menampilkan jarak, durasi aktif, pace rata-rata, kecepatan, estimasi kalori berbasis MET, dan elevasi. Jeda dan lanjutkan secara manual tersedia bersama auto-pause dan auto-lap, sementara hitung mundur serta panduan suara mendukung alur perekaman. Kontrol pada notifikasi menyediakan cara lain untuk mengelola sesi aktif tanpa kembali ke layar utama. Nilai kalori merupakan estimasi, bukan hasil pengukuran dari sensor detak jantung.\n\nPenyimpanan aktivitas menggunakan pendekatan offline-first dengan Room, sedangkan Firestore menangani sinkronisasi cloud. Setiap penarikan data cloud mengambil maksimal 200 aktivitas, sehingga tidak diposisikan sebagai unduhan seluruh riwayat tanpa batas. Firebase Realtime Database mengirim titik lokasi langsung melalui jalur terpisah dari sinkronisasi aktivitas tersimpan. Autentikasi email dan Google, alur reset kata sandi melalui web, serta penyimpanan foto profil melalui Firebase Storage melengkapi fitur akun. Pengaturan menyediakan pilihan tema, satuan jarak, dan mode GPS untuk menyesuaikan tampilan serta konfigurasi perekaman.\n\nSetelah merekam, pelari dapat mencari, memfilter, dan mengurutkan riwayat aktivitas, memindahkan entri ke sampah, serta memulihkannya bila diperlukan. Detail sesi menyajikan split kilometer atau mil dengan penanda pada split tercepat. Kartu ringkasan lari dapat diekspor sebagai PNG, JPG, atau PDF untuk membagikan hasil aktivitas secara ringkas. Target mingguan, grafik, streak, rekor pribadi, dan 11 lencana yang dihitung secara lokal menyusun gambaran latihan dari sesi tersimpan. Tampilan ini membantu meninjau catatan aktivitas dan konsistensi, bukan memberikan klaim kepelatihan atau menjanjikan hasil kebugaran tertentu.\n\nImplementasi ini memiliki batasan yang jelas. Pemangkasan rute untuk privasi hanya berlaku pada rute akhir yang disimpan dan tidak menghapus titik yang sudah diunggah melalui jalur langsung. Integrasi sensor detak jantung dan navigasi rute tidak tersedia. Validasi terbatas pada pengujian dasar serta pemeriksaan startup, bukan verifikasi lapangan atas akurasi GPS, konsumsi baterai, atau keandalan pelacakan di berbagai perangkat. APK yang tersedia memungkinkan alur implementasi dicoba pada ponsel Android dengan tetap memperhatikan batasan tersebut.',
    resultsEn: [
      'Foreground Fused Location tracking with GPS filtering and three Esri map layers',
      'Distance, active duration, average pace, speed, MET-estimated calories, and elevation',
      'Pause, resume, auto-pause, auto-lap, voice feedback, countdown, and notification controls',
      'Offline-first Room storage, Firestore sync, and separate Realtime Database live points',
      'Searchable activity history with filters, sorting, trash, and restore',
      'Kilometer or mile splits with fastest highlighting and PNG, JPG, or PDF run cards',
      'Weekly goals, charts, streaks, personal records, and 11 locally computed badges',
      'Email and Google sign-in, web password reset, profile images, themes, units, and GPS modes',
    ],
    resultsId: [
      'Pelacakan foreground Fused Location dengan penyaringan GPS dan tiga lapisan peta Esri',
      'Jarak, durasi aktif, pace rata-rata, kecepatan, estimasi kalori MET, dan elevasi',
      'Jeda, lanjutkan, auto-pause, auto-lap, panduan suara, hitung mundur, dan kontrol notifikasi',
      'Penyimpanan Room offline-first, sinkronisasi Firestore, dan titik langsung di Realtime Database',
      'Pencarian riwayat aktivitas dengan filter, pengurutan, sampah, dan pemulihan',
      'Split kilometer atau mil dengan penanda tercepat serta kartu lari PNG, JPG, atau PDF',
      'Target mingguan, grafik, streak, rekor pribadi, dan 11 lencana yang dihitung lokal',
      'Masuk email dan Google, reset kata sandi web, foto profil, tema, satuan, dan mode GPS',
    ],
  }),

  project({
    slug: 'catatku',
    name: 'CatatKu',
    location: 'Bali, Indonesia',
    role: { en: 'Android App Developer', id: 'Android App Developer' },
    year: 2026,
    mobileApp: true,
    icon: '/images/project/opt/catatku-icon.webp',
    thumbnail: '/images/project/catatku.png',
    accent: '#0F9B8E',
    appTheme: 'notes',
    downloadUrl: '/downloads/catatku.apk',
    downloadFileName: 'CatatKu-2.0-release.apk',
    downloadSize: '11.36 MB',
    appMeta: {
      platform: 'Android',
      format: 'APK',
      size: '11.36 MB',
      version: '2.0',
      minAndroid: '8.0 (API 26)',
    },
    downloadBlurb: {
      en: 'Download the signed release APK and try the full CatatKu experience — tasks, subtasks, wallets, budgets, recurring bills, and CSV/PDF reports — on an Android phone.',
      id: 'Unduh APK release yang sudah ditandatangani dan coba langsung pengalaman CatatKu — tugas, subtask, dompet, anggaran, tagihan berulang, hingga ekspor laporan CSV/PDF — di ponsel Android.',
    },
    downloadChips: {
      en: [
        { icon: 'fa-brands fa-android', label: 'Android 8.0+' },
        { icon: 'fa-solid fa-file-arrow-down', label: 'Signed APK' },
        { icon: 'fa-solid fa-weight-hanging', label: '11.36 MB' },
        { icon: 'fa-solid fa-code-branch', label: 'v2.0' },
        { icon: 'fa-solid fa-cloud', label: 'Firebase Sync' },
      ],
      id: [
        { icon: 'fa-brands fa-android', label: 'Android 8.0+' },
        { icon: 'fa-solid fa-file-arrow-down', label: 'APK Signed' },
        { icon: 'fa-solid fa-weight-hanging', label: '11,36 MB' },
        { icon: 'fa-solid fa-code-branch', label: 'v2.0' },
        { icon: 'fa-solid fa-cloud', label: 'Sinkron Firebase' },
      ],
    },
    installSteps: {
      en: [
        'Tap Download App and wait for the signed APK to finish downloading.',
        'Open the file, then allow "Install unknown apps" for your browser if Android asks.',
        'Launch CatatKu, create an account or sign in with Google, and your data syncs to the cloud.',
      ],
      id: [
        'Ketuk Unduh Aplikasi dan tunggu berkas APK signed selesai diunduh.',
        'Buka berkasnya, lalu izinkan "Instal aplikasi tidak dikenal" untuk browser jika diminta Android.',
        'Jalankan CatatKu, buat akun atau masuk dengan Google, dan data Anda tersinkron ke cloud.',
      ],
    },
    downloadNote: {
      en: 'The APK is the signed v2.0 release, shared for hands-on testing. An internet connection is required for cloud sync and sign-in.',
      id: 'Berkas APK adalah release v2.0 yang sudah ditandatangani, dibagikan untuk pengujian langsung. Koneksi internet diperlukan untuk sinkronisasi cloud dan masuk akun.',
    },
    summaryEn: 'A native Java Android app combining task planning and personal finance records, with recurring tasks, multi-currency wallets, budgets, CSV/PDF reports, and Firebase-backed accounts in English and Indonesian.',
    summaryId: 'Aplikasi Android native berbasis Java yang menggabungkan perencanaan tugas dan pencatatan keuangan pribadi, dengan tugas berulang, dompet multi-mata uang, anggaran, laporan CSV/PDF, serta akun Firebase dalam bahasa Inggris dan Indonesia.',
    detailEn:
      'CatatKu is a native Android application for managing daily tasks and personal finance records within one account. Built in Java with XML layouts and View Binding, it supports Android 8.0 and later through a minimum SDK of 26. Its MVVM structure separates repositories, ViewModels, and LiveData, with Firebase Authentication handling accounts and Firestore storing application data. It uses Firestore rather than a Room database.\n\nTask planning covers categories, priorities, subtasks, and recurring work. Recurring instances use deterministic identifiers, while completion logs are written atomically to keep related completion changes together. Smart lists, search, filters, and bulk actions help users organize work without opening each task individually. Quick Capture supports shorter entry flows, and a calendar and task statistics provide different views of scheduled and completed work. Alarm-based reminders include reboot rescheduling, but delivery remains subject to Android permissions and device battery restrictions rather than a guarantee that every alert arrives on time.\n\nThe finance module records amounts in integer minor units and supports multiple wallets. Transfers use paired entries committed in a batch, and transfer amounts are excluded from spending totals so moving money is not treated as a purchase. Support for 21 currencies uses snapshot exchange rates with online retrieval and a local fallback. Those rates are not guaranteed to be current, an important distinction when reviewing converted totals. This is a personal recordkeeping workflow, not a banking connection or a service for executing financial transactions.\n\nBudgets organize spending limits, while recurring bills and their reminders help track upcoming obligations without making payments. Savings goals and debts have contribution records, but those contributions do not create wallet transactions. Charts summarize recorded finances, and CSV and PDF exports support selected date ranges for spreadsheet review or document sharing. Keeping these boundaries explicit helps users understand which figures represent wallet activity and which belong to separate planning records.\n\nThe interface is available in English and Indonesian with light, dark, and system theme options. Profile photos are stored in Firestore, and account deletion requires reauthentication. Validation comprises 84 unit tests across 13 files; that coverage does not establish device-level behavior, reminder delivery, or end-to-end reliability on physical phones. The downloadable release offers a way to explore the task and finance modules directly, while cloud access, operating-system restrictions, and the distinction between records and real payments remain part of the product scope.',
    detailId:
      'CatatKu adalah aplikasi Android native untuk mengelola tugas harian dan catatan keuangan pribadi melalui satu akun. Dikembangkan menggunakan Java, tata letak XML, dan View Binding, aplikasi ini mendukung Android 8.0 ke atas dengan minimum SDK 26. Struktur MVVM memisahkan repository, ViewModel, dan LiveData, dengan Firebase Authentication untuk akun serta Firestore untuk menyimpan data aplikasi. Penyimpanan menggunakan Firestore, bukan basis data Room.\n\nPerencanaan tugas mencakup kategori, prioritas, subtask, dan pekerjaan berulang. Setiap instans tugas berulang menggunakan identitas deterministik, sedangkan log penyelesaian ditulis secara atomik agar perubahan penyelesaian yang terkait diproses bersama. Daftar pintar, pencarian, filter, dan tindakan massal membantu pengguna mengatur pekerjaan tanpa membuka setiap tugas satu per satu. Quick Capture menyediakan alur pencatatan singkat, sementara kalender dan statistik tugas memberikan sudut pandang berbeda terhadap pekerjaan terjadwal maupun selesai. Pengingat berbasis alarm mencakup penjadwalan ulang setelah reboot, tetapi pengirimannya tetap bergantung pada izin Android dan pembatasan baterai perangkat, bukan jaminan ketepatan setiap notifikasi.\n\nModul keuangan mencatat nominal sebagai bilangan bulat dalam satuan terkecil mata uang dan mendukung beberapa dompet. Transfer menggunakan pasangan entri yang disimpan dalam satu batch, serta dikecualikan dari total pengeluaran agar perpindahan uang tidak dihitung sebagai pembelian. Dukungan 21 mata uang memakai snapshot kurs dengan pengambilan daring dan cadangan lokal. Kurs tersebut tidak selalu mutakhir, sehingga batasan ini perlu diperhatikan saat membaca total hasil konversi. Alur ini ditujukan untuk pencatatan pribadi, bukan koneksi perbankan atau layanan pelaksanaan transaksi keuangan.\n\nAnggaran membantu mengatur batas pengeluaran, sementara tagihan berulang beserta pengingatnya mencatat kewajiban mendatang tanpa menjalankan pembayaran. Target tabungan dan utang memiliki catatan kontribusi, tetapi kontribusi tersebut tidak membuat transaksi dompet. Grafik merangkum keuangan yang telah dicatat, dan ekspor CSV serta PDF mendukung rentang tanggal pilihan untuk peninjauan melalui spreadsheet atau berbagi dokumen. Penjelasan batasan ini membedakan angka yang mewakili aktivitas dompet dari angka yang hanya merupakan bagian dari catatan perencanaan terpisah.\n\nAntarmuka tersedia dalam bahasa Inggris dan Indonesia dengan pilihan tema terang, gelap, serta mengikuti sistem. Foto profil disimpan di Firestore, dan penghapusan akun memerlukan autentikasi ulang. Validasi mencakup 84 unit test dalam 13 file; cakupan tersebut tidak membuktikan perilaku di perangkat, pengiriman pengingat, atau keandalan alur menyeluruh pada ponsel fisik. Rilis yang dapat diunduh menyediakan cara mencoba modul tugas dan keuangan secara langsung, dengan tetap memperhatikan kebutuhan akses cloud, pembatasan sistem operasi, serta perbedaan antara pencatatan dan pembayaran nyata.',
    resultsEn: [
      'Java, XML, and View Binding with MVVM, Firebase Authentication, and Firestore storage',
      'Categories, priorities, subtasks, deterministic recurring tasks, and atomic completion logs',
      'Smart lists, search, filters, bulk actions, Quick Capture, calendar, and task statistics',
      'Alarm reminders with reboot rescheduling, subject to permissions and battery restrictions',
      'Integer minor-unit amounts, multi-wallet batch transfers, and 21 currencies with snapshot rates',
      'Budgets, bill reminders, and separate savings and debt contribution records',
      'Finance charts and CSV/PDF reports for selected date ranges',
      'English/Indonesian UI, light/dark/system themes, reauthenticated deletion, and 84 unit tests in 13 files',
    ],
    resultsId: [
      'Java, XML, dan View Binding dengan MVVM, Firebase Authentication, serta penyimpanan Firestore',
      'Kategori, prioritas, subtask, tugas berulang deterministik, dan log penyelesaian atomik',
      'Daftar pintar, pencarian, filter, tindakan massal, Quick Capture, kalender, dan statistik tugas',
      'Pengingat alarm dengan penjadwalan ulang setelah reboot, bergantung izin dan pembatasan baterai',
      'Nominal integer satuan terkecil, transfer batch antar dompet, dan 21 mata uang dengan snapshot kurs',
      'Anggaran, pengingat tagihan, serta catatan kontribusi tabungan dan utang yang terpisah',
      'Grafik keuangan dan laporan CSV/PDF berdasarkan rentang tanggal pilihan',
      'UI Inggris/Indonesia, tema terang/gelap/sistem, autentikasi ulang penghapusan, dan 84 unit test dalam 13 file',
    ],
  }),

  project({
    slug: 'gungdev-ai-chatbot',
    name: 'GungDev AI',
    location: 'Bali, Indonesia',
    role: { en: 'Full-Stack AI Engineer', id: 'Full-Stack AI Engineer' },
    year: 2026,
    thumbnail: '/images/project/gungdev%20chatbot%20(1).png',
    gallery: [
      '/images/project/gungdev%20chatbot%20(1).png',
      '/images/project/gungdev%20chatbot%20(2).png',
      '/images/project/gungdev%20chatbot%20(6).png',
      '/images/project/gungdev%20chatbot%20(7).png',
      '/images/project/gungdev%20chatbot%20(8).png',
      '/images/project/gungdev%20chatbot%20(9).png',
      '/images/project/gungdev%20chatbot%20(5).png',
      '/images/project/gungdev%20chatbot%20(4).png',
      '/images/project/gungdev%20chatbot%20(3).png',
      '/images/project/gungdev%20chatbot%20(10).png',
    ],
    summaryEn: 'A production Indonesian-language AI assistant with a token-by-token streaming chat, 26 selectable model variants behind one automatic router, vision and file reading, live web research, code and document artifacts, and a quota system with Google sign-in.',
    summaryId: 'Asisten AI berbahasa Indonesia siap pakai dengan jawaban streaming per token, 26 varian model di balik satu router otomatis, pembacaan gambar dan dokumen, riset web langsung, artifact kode dan dokumen, serta sistem kuota dengan masuk akun Google.',
    detailEn:
      'GungDev AI is a web assistant for questions, writing, learning, and code generation. Live testing confirmed text replies, Markdown, HTML artifact previews, and document previews with export controls. Image generation required login. Upload processing, web research, audio, authenticated history, actual export downloads, and all model variants were not tested end to end; descriptions of those features reflect exposed controls and capabilities, not a guarantee of successful execution. Its chat workspace connects to a backend streaming endpoint. The public capabilities endpoint lists the available Gatra 2 variants; backend framework and routing internals are not inferred from the interface.\n\nThe chat experience is built around a persistent sidebar that groups conversations into Today, Yesterday, and Older, with Ctrl+K search, inline rename, pinning, and deletion. Answers stream token by token with a live activity trail — reading your message, thinking, searching the web, weighing the best answer, writing, polishing — and can be stopped mid-flight. Every reply supports copy, regenerate, like or dislike, edit-and-resend, and full Markdown rendering with syntax-highlighted code blocks and one-tap copy per block.\n\nBehind the message box sits a model router. Default mode is Automatic, described by the interface as choosing a variant for the user; its selection strategy was not verified. Twenty-six named variants (Gatra 2 Laras, Lensa, Nalar, Cakrawala, Lentera, Aksara, Panorama, and more) map to real providers including OpenAI, Qwen, DeepSeek, Gemini, Gemma, Nemotron, Kimi, GLM, MiniMax, Cloudflare, and Llama, each labelled with its strength — balanced chat, image reading, deep analysis, long context, code and artifact, fast, or economical. The list is fetched live from the server, so variants can be added without redeploying the front end, and a fallback path keeps chat working when the primary model is busy or rate-limited.\n\nThe assistant is genuinely multimodal. Up to three images per message can be attached for OCR-style questions or UI review, and up to five documents (PDF, DOCX, XLSX, TXT, and more, 4 MB each) can be uploaded and summarised. Password-protected PDFs and invalid Office files are detected and reported rather than silently failing. Web research mode pulls in current sources and shows them under the reply, and the response renders a document artifact with a live A4 preview that can be exported as .docx or .pdf.\n\nCode and design output becomes an artifact as well. When a reply contains a complete HTML, CSS, and JS file, the interface opens a resizable split panel with a syntax-highlighted source view and a live sandboxed preview, so a generated page can be inspected and run without leaving the conversation. There is also a dedicated image-generation mode that turns a description into an illustration, plus voice input through speech recognition and text-to-speech playback of any answer.\n\nProduct polish is where the scope really shows. Eight settings categories cover theme (light, dark, or follow system, applied before first paint with no flash), interface language and AI answer language, text size, nickname, a personalisation context field, answer style and length presets, tone, temperature and max-token sliders, autoscroll, send-on-Enter, and JSON or Markdown export of the entire history. A quota system tracks usage by message count rather than tokens, with a separate image allowance, a guest allowance, a usage panel with a gauge and reset countdown, and daily limits that the front end surfaces honestly instead of failing silently. The interface advertises Google sign-in, account history, and a 60-message allowance per 24 hours. These signed-in flows were not tested. Conversation links are explicitly described as opening on the same device or account, not as public shared conversations. The whole product is a bilingual PWA — installable, offline-aware, with a live Online/Offline indicator that reflects backend health — and every error state (quota exhausted, backend unreachable, rate limited, truncated answer) has a written message in Indonesian instead of a raw failure.',
    detailId:
      'GungDev AI adalah asisten web untuk tanya jawab, menulis, belajar, dan membuat kode. Pengujian langsung memastikan balasan teks, Markdown, pratinjau artifact HTML, serta pratinjau dokumen dengan tombol ekspor. Pembuatan gambar meminta login. Pemrosesan unggahan, riset web, audio, riwayat setelah login, unduhan ekspor, dan seluruh varian model belum diuji sampai selesai; penjelasan fitur tersebut mengacu pada kontrol dan kapabilitas yang tersedia, bukan jaminan keberhasilan eksekusi. Ruang kerja percakapannya terhubung ke endpoint backend untuk jawaban streaming. Endpoint kapabilitas publik mencantumkan pilihan varian Gatra 2; framework backend dan mekanisme routing internal tidak disimpulkan hanya dari antarmukanya.\n\nPengalaman berchat dibangun di sekitar sidebar tetap yang mengelompokkan percakapan menjadi Hari ini, Kemarin, dan Lebih lama, lengkap dengan pencarian Ctrl+K, ganti nama langsung, sematkan, dan hapus. Jawaban mengalir token per token dengan jejak aktivitas langsung—membaca pesan, berpikir, mencari di web, menimbang jawaban terbaik, menulis, dan menyempurnakan—serta dapat dihentikan di tengah jalan. Setiap balasan mendukung salin, regenerasi, suka atau tidak suka, edit lalu kirim ulang, dan render Markdown penuh dengan blok kode ber-highlight serta tombol salin per blok.\n\nDi balik kotak pesan terdapat router model. Mode bawaan adalah Otomatis, yang dijelaskan antarmuka sebagai pemilihan varian untuk pengguna; strategi pemilihannya belum diverifikasi. Dua puluh enam varian bernama (Gatra 2 Laras, Lensa, Nalar, Cakrawala, Lentera, Aksara, Panorama, dan lainnya) terhubung ke penyedia nyata seperti OpenAI, Qwen, DeepSeek, Gemini, Gemma, Nemotron, Kimi, GLM, MiniMax, Cloudflare, dan Llama, masing-masing diberi label keunggulan—obrolan serba bisa, baca gambar, analisis mendalam, konteks panjang, kode dan artifact, cepat, atau hemat. Daftar varian diambil langsung dari server sehingga bisa ditambah tanpa mengubah front end, dan ada jalur cadangan agar obrolan tetap berjalan ketika model utama sibuk atau terkena batas laju.\n\nAsistennya benar-benar multimodal. Hingga tiga gambar per pesan dapat dilampirkan untuk pertanyaan seperti membaca tangkapan layar atau meninjau desain, serta maksimal lima dokumen (PDF, DOCX, XLSX, TXT, dan lainnya, 4 MB per berkas) untuk diringkas. PDF terkunci kata sandi dan berkas Office yang rusak dideteksi lalu dilaporkan, bukan gagal diam-diam. Mode riset web mengambil sumber terkini dan menampilkannya di bawah jawaban, sementara balasan berupa dokumen dirender dengan pratinjau A4 langsung yang dapat diekspor menjadi .docx atau .pdf.\n\nKeluaran kode dan desain pun menjadi artifact. Ketika balasan memuat berkas HTML, CSS, dan JS yang utuh, antarmuka membuka panel terpisah yang bisa diatur lebarnya: satu sisi berisi kode ber-highlight, sisi lain berisi pratinjau live di dalam sandbox, sehingga halaman hasil generate bisa diperiksa dan dijalankan tanpa keluar dari percakapan. Tersedia pula mode khusus pembuat gambar yang mengubah deskripsi menjadi ilustrasi, input suara lewat pengenalan suara, dan pembacaan jawaban dengan text-to-speech.\n\nKematangan produknya terlihat dari kelengkapan detail. Delapan kategori pengaturan mencakup tema (terang, gelap, atau ikuti sistem, diterapkan sebelum render pertama tanpa kedipan), bahasa antarmuka dan bahasa jawaban AI, ukuran teks, nama panggilan, kolom konteks personalisasi, preset gaya dan panjang jawaban, nada, slider variasi serta token maksimum, gulir otomatis, kirim dengan Enter, hingga ekspor seluruh riwayat ke JSON atau Markdown. Sistem kuota menghitung pemakaian dari jumlah pesan—bukan token—dengan jatah gambar terpisah, jatah tamu, panel penggunaan berisi gauge dan hitung mundur reset, serta batas harian yang ditampilkan secara jujur alih-alih gagal diam-diam. Antarmuka menawarkan masuk dengan Google, riwayat akun, dan jatah 60 pesan per 24 jam. Alur setelah login belum diuji. Tautan percakapan dijelaskan sebagai tautan yang dibuka pada perangkat atau akun yang sama, bukan percakapan publik. Seluruh produk adalah PWA dwibahasa—dapat dipasang, sadar kondisi offline, dengan indikator Online/Offline langsung yang mencerminkan kesehatan backend—dan setiap kondisi gagal (kuota habis, backend tak terjangkau, kena batas laju, jawaban terpotong) memiliki pesan berbahasa Indonesia yang jelas, bukan error mentah.',
    resultsEn: [
      'Token-by-token streaming answers with a live activity trail and a stop button',
      'Automatic model routing across 26 named variants from 11+ providers fetched live from the server',
      'Vision input for up to 3 images per message, with strengths labelled per variant',
      'Document reading for up to 5 files (PDF, DOCX, XLSX, TXT) with password-protected and corrupt files detected',
      'Web research mode that attaches and lists its sources under the reply',
      'Code artifacts: syntax-highlighted source beside a live sandboxed preview in a resizable panel',
      'Document artifacts with a live A4 preview and .docx and .pdf export',
      'Image-generation mode, speech-to-text input, and text-to-speech playback of answers',
      'Google sign-in and account-history options; conversation links restricted to the same device or account',
      'Quota and usage panel split between chat messages and image allowance, with reset countdown',
      'Eight-category settings: theme, bilingual UI and AI language, text size, tone, answer style and length, temperature, max tokens',
      'Conversation management with Ctrl+K search, pinning, inline rename, and JSON or Markdown export of the whole history',
      'Installable bilingual PWA with a live backend health indicator and written error states',
    ],
    resultsId: [
      'Jawaban streaming token per token dengan jejak aktivitas langsung dan tombol hentikan',
      'Routing model otomatis ke 26 varian bernama dari 11+ penyedia yang diambil langsung dari server',
      'Input gambar hingga 3 foto per pesan, dengan label keunggulan di setiap varian',
      'Pembacaan dokumen hingga 5 berkas (PDF, DOCX, XLSX, TXT) dengan deteksi PDF terkunci dan berkas rusak',
      'Mode riset web yang melampirkan dan menampilkan daftar sumber di bawah jawaban',
      'Artifact kode: kode ber-highlight berdampingan dengan pratinjau live di panel yang bisa diatur',
      'Artifact dokumen dengan pratinjau A4 langsung serta ekspor .docx dan .pdf',
      'Mode buat gambar, input suara (speech-to-text), dan pembacaan jawaban (text-to-speech)',
      'Opsi masuk Google dan riwayat akun; tautan percakapan untuk perangkat atau akun yang sama',
      'Panel penggunaan dan kuota terpisah antara pesan obrolan dan jatah gambar, lengkap hitung mundur reset',
      'Delapan kategori pengaturan: tema, bahasa antarmuka dan bahasa AI, ukuran teks, nada, gaya dan panjang jawaban, temperature, token maksimum',
      'Manajemen percakapan dengan pencarian Ctrl+K, sematkan, ganti nama, dan ekspor seluruh riwayat ke JSON atau Markdown',
      'PWA dwibahasa yang dapat dipasang, dengan indikator kesehatan backend langsung dan pesan error yang jelas',
    ],
    liveUrl: 'https://gungdevchatbot.vercel.app/',
  }),

  project({
    slug: 'bali-play-golf',
    name: 'Bali Play Golf',
    location: 'Denpasar, Bali',
    role: { en: 'Web Developer & Digital Experience Designer', id: 'Web Developer & Digital Experience Designer' },
    year: 2026,
    thumbnail: '/images/project/baliplaygolf%20(1).png',
    gallery: [
      '/images/project/baliplaygolf%20(1).png',
      '/images/project/baliplaygolf%20(2).png',
      '/images/project/baliplaygolf%20(3).png',
      '/images/project/baliplaygolf%20(4).png',
      '/images/project/baliplaygolf%20(5).png',
      '/images/project/baliplaygolf%20(6).png',
      '/images/project/baliplaygolf%20(7).png',
      '/images/project/baliplaygolf%20(8).png',
    ],
    summaryEn: 'A premium golf tour and tee-time booking website for Bali Play Golf, a licensed local travel operator offering curated packages at New Kuta Golf, Bali Handara Golf, and Bukit Pandawa Golf with instant WhatsApp reservations.',
    summaryId: 'Website pemesanan paket golf premium Bali Play Golf, operator travel lokal berlisensi yang menawarkan paket pilihan ke New Kuta Golf, Bali Handara Golf, dan Bukit Pandawa Golf dengan reservasi WhatsApp instan.',
    detailEn: 'Bali Play Golf is the official booking platform of PT. Bali Travel Plan, a licensed local tour operator based in Denpasar that turns a single round of golf into a complete island experience. The site presents three signature courses: New Kuta Golf, a links-style championship layout perched on limestone cliffs above Dreamland and Balangan beaches; Bali Handara Golf, a legendary 1974 mountain course set nearly 1,400 metres above sea level inside an extinct volcanic crater in Bedugul; and Bukit Pandawa Golf, an 18-hole par-3 course on the cliffs of Kutuh with panoramic Indian Ocean views.\n\nEvery package is documented in detail, including 18-hole green fees, caddie and shared golf cart, player insurance, mineral water, weekend surcharges, private hotel transfers, tee-box categories, course specifications, facilities, awards, and cancellation policies. A real-time search and filter explorer helps visitors compare courses by destination and playing style, while an interactive Bali map, a three-step "Choose → Book → Play" journey, a floating WhatsApp widget, and pre-filled inquiry templates reduce the booking process to a single conversation. The visual identity pairs a fresh fairway-green palette with editorial serif typography, soft organic image frames, and generous white space, echoing the calm of Bali\'s highlands and coastline. Fully responsive and bilingual (English & Indonesian), the site is structured for local SEO so travelling golfers can discover and book their ideal Bali tee time from any device.',
    detailId: 'Bali Play Golf adalah platform pemesanan resmi PT. Bali Travel Plan, operator tur lokal berlisensi di Denpasar yang mengubah satu ronde golf menjadi pengalaman pulau yang utuh. Website ini menampilkan tiga lapangan unggulan: New Kuta Golf, lapangan championship bergaya links di atas tebing batu kapur menghadap Pantai Dreamland dan Balangan; Bali Handara Golf, lapangan pegunungan legendaris tahun 1974 pada ketinggian hampir 1.400 meter di dalam kawah gunung purba Bedugul; serta Bukit Pandawa Golf, lapangan 18 hole par-3 di tebing Kutuh dengan panorama Samudra Hindia.\n\nSetiap paket dijelaskan secara transparan, mulai dari green fee 18 hole, caddy dan golf cart bersama, asuransi pemain, air mineral, tambahan biaya akhir pekan, layanan antar-jemput privat, kategori tee box, spesifikasi lapangan, fasilitas, penghargaan, hingga kebijakan pembatalan. Pencarian dan filter paket real-time membantu pengunjung membandingkan lapangan berdasarkan destinasi dan gaya bermain, dilengkapi peta interaktif Bali, alur pemesanan tiga langkah "Pilih → Pesan → Bermain", widget WhatsApp mengambang, serta template pesan otomatis sehingga proses booking cukup diselesaikan dalam satu percakapan. Identitas visualnya memadukan palet hijau fairway yang segar dengan tipografi serif editorial, bingkai foto organik, dan ruang putih yang lapang, mencerminkan ketenangan dataran tinggi dan garis pantai Bali. Dibangun sepenuhnya responsif dan dwibahasa (Inggris & Indonesia) dengan struktur konten ramah SEO lokal, sehingga pegolf mancanegara mudah menemukan dan memesan tee time impian mereka dari perangkat apa pun.',
    resultsEn: [
      'Curated package explorer with live search and filters for Handara, New Kuta, Bukit Pandawa, cliff courses, solo players, and groups',
      'Transparent course detail pages covering green fees, inclusions, tee boxes, course specifications, awards, and cancellation policies',
      'Three-step booking flow with automated WhatsApp inquiry templates and a persistent floating chat widget',
      'Interactive Bali golf map and structured local SEO content for international golf travellers',
      'Fresh fairway-green visual identity with editorial serif typography, organic framing, and full mobile responsiveness',
    ],
    resultsId: [
      'Eksplorasi paket golf dengan pencarian real-time dan filter Handara, New Kuta, Bukit Pandawa, cliff course, pemain tunggal, hingga grup',
      'Halaman detail lapangan transparan mencakup green fee, fasilitas, tee box, spesifikasi, penghargaan, dan kebijakan pembatalan',
      'Alur pemesanan tiga langkah dengan template pesan WhatsApp otomatis dan tombol chat mengambang yang selalu tersedia',
      'Peta interaktif lapangan golf Bali dan konten terstruktur ramah SEO lokal untuk wisatawan pegolf',
      'Identitas visual hijau fairway segar dengan tipografi serif editorial, bingkai organik, dan responsif penuh di semua perangkat',
    ],
    liveUrl: 'https://baliplaygolf.com/',
  }),

  project({
    slug: 'ubud-digital-creative',
    name: 'Ubud Digital Creative',
    location: 'Ubud, Bali',
    role: { en: 'Full-Stack Developer', id: 'Full-Stack Developer' },
    year: 2025,
    thumbnail: '/images/project/ubuddigitalcreative1%20(1).png',
    gallery: [
      '/images/project/ubuddigitalcreative1%20(1).png',
      '/images/project/ubuddigitalcreative1%20(2).png',
      '/images/project/ubuddigitalcreative1%20(3).png',
      '/images/project/ubuddigitalcreative1%20(4).png',
      '/images/project/ubuddigitalcreative1%20(5).png',
      '/images/project/ubuddigitalcreative1%20(6).png',
      '/images/project/ubuddigitalcreative1%20(7).png',
      '/images/project/ubuddigitalcreative1%20(8).png',
    ],
    summaryEn: 'A high-end visual production studio website in Ubud, Bali, highlighting luxury photography, 4K aerial videography, villa architectural shoots, and content creation for premium brands.',
    summaryId: 'Website studio produksi visual mewah di Ubud, Bali, yang menampilkan layanan fotografi premium, videografi drone 4K, pemotretan arsitektur villa, dan manajemen konten media sosial.',
    detailEn: 'Ubud Digital Creative is a premier creative media and visual production house founded by Gusde Bathya in Ubud, Bali. With over 6+ years of industry experience, 200+ completed projects, and 120+ satisfied international and local clients, the studio specializes in luxury hospitality imagery, villa architectural documentation for Airbnb and Booking.com, commercial brand shoots, drone aerial cinematography, and social media growth strategies.\n\nThe website was engineered to reflect the studio\'s sophisticated dark-luxury aesthetic accented with warm gold tones. Key highlights include an interactive masonry portfolio with high-resolution media previews, structured 4-step creative workflow breakdowns (Brief & Concept, Production Shoot, Color Grading Post-Production, and Cloud Gallery Handover), bilingual localization (English & Indonesian), and an integrated WhatsApp consultation channel for immediate client booking inquiries.',
    detailId: 'Ubud Digital Creative adalah rumah produksi visual dan agensi kreatif terkemuka di Ubud, Bali yang didirikan oleh Gusde Bathya. Dengan pengalaman lebih dari 6 tahun, 200+ proyek terselesaikan, dan 120+ klien puas, studio ini mengkhususkan diri pada fotografi perhotelan mewah, dokumentasi arsitektur villa siap listing Airbnb & Booking.com, pemotretan produk komersial, sinematografi udara (drone), hingga manajemen konten media sosial.\n\nWebsite ini dirancang dengan gaya dark luxury beraksen emas elegan yang memancarkan estetika visual premium. Fitur utama mencakup galeri masonry interaktif dengan resolusi tinggi, alur kerja 4 tahap produksi terstruktur (Brief & Moodboard, Hari Pemotretan, Pascaproduksi & Color Grading, hingga Pengiriman Galeri), dukungan dwibahasa (Inggris & Indonesia), serta integrasi tombol konsultasi WhatsApp untuk mempermudah calon klien memesan sesi pemotretan secara langsung.',
    resultsEn: [
      'High-impact dark luxury aesthetic with interactive masonry media showcase',
      'Full service catalog: Villa Architectural, Aerial Drone, Lifestyle, & Product Shoots',
      'Structured 4-step production roadmap from concept moodboard to final cloud gallery delivery',
      'Direct WhatsApp booking integration with pre-filled service inquiry templates',
    ],
    resultsId: [
      'Desain dark luxury responsif dengan galeri portofolio foto & video interaktif',
      'Katalog layanan lengkap: Arsitektur Villa, Drone Udara, Lifestyle, & Produk Komersial',
      'Visualisasi 4 tahap produksi dari moodboard konsep hingga pengiriman galeri',
      'Integrasi pemesanan WhatsApp cepat dengan format pesan konsultasi instan',
    ],
    liveUrl: 'https://ubuddigitalcreative.artsyanaid.com/',
  }),

  project({
    slug: 'undangan-digital-sony-dan-dewi',
    name: 'Undangan Digital — Sonyo & Dewi',
    location: 'Bali',
    role: { en: 'Frontend & Interactive Web Developer', id: 'Frontend & Interactive Web Developer' },
    year: 2025,
    thumbnail: '/images/project/undangan%20digital%20(1).png',
    gallery: [
      '/images/project/undangan%20digital%20(1).png',
      '/images/project/undangan%20digital%20(2).png',
      '/images/project/undangan%20digital%20(3).png',
      '/images/project/undangan%20digital%20(4).png',
      '/images/project/undangan%20digital%20(5).png',
    ],
    summaryEn: 'An elegant, interactive Balinese Hindu wedding invitation for Sonyo & Dewi, featuring custom guest personalization, ceremony countdown, background audio player, interactive maps, and digital RSVP.',
    summaryId: 'Undangan pernikahan digital adat Bali (Pawiwahan) yang elegan dan interaktif untuk Sonyo & Dewi, dilengkapi personalisasi nama tamu, pemutar musik latar, hitung mundur acara, peta lokasi, dan buku tamu digital.',
    detailEn: 'Designed for the traditional Balinese Hindu wedding (Pawiwahan) of I Nyoman Kerta Wijaya (Sonyo) and Putu Dewi Yuliantari (Dewi), this web-based digital invitation replaces conventional paper cards with an immersive, multimedia experience tailored for mobile devices.\n\nGuests receive personalized invitation links that dynamically display their names on the welcome envelope. Upon clicking "Buka Undangan", smooth page animations unfold alongside traditional ambient background music with play/pause controls. The invitation includes formal Balinese Hindu greetings (Om Swastyastu), bride and groom family ancestry profiles, ceremony and reception schedule with an active countdown timer, Google Maps navigation to the venue, a romantic pre-wedding photo gallery, a digital angpao (cash gift) section with one-click bank account copying, and an interactive RSVP guestbook for blessings and attendance confirmations.',
    detailId: 'Dibuat khusus untuk upacara Pawiwahan (pernikahan adat Hindu Bali) antara I Nyoman Kerta Wijaya (Sonyo) dan Putu Dewi Yuliantari (Dewi), website undangan digital ini menghadirkan pengalaman interaktif kaya media yang menggantikan undangan fisik konvensional, dioptimalkan sempurna untuk layar ponsel.\n\nSetiap tamu menerima tautan personal dengan nama tamu yang tercetak otomatis di layar amplop utama. Saat tombol "Buka Undangan" ditekan, alunan musik latar tradisional mengalun dengan tombol kontrol putar/jeda yang fleksibel. Undangan ini memuat salam Om Swastyastu, profil silsilah keluarga kedua mempelai, jadwal prosesi Pawiwahan dan resepsi lengkap dengan hitung mundur waktu (countdown), navigasi rute Google Maps langsung ke lokasi acara, galeri foto pre-wedding, fitur amplop digital (transfer bank & QRIS sekali klik), serta formulir konfirmasi kehadiran (RSVP) dan ucapan doa restu tamu.',
    resultsEn: [
      'Personalized guest URL routing with animated opening cover ("Buka Undangan")',
      'Ceremony timeline & live countdown timer with calendar reminder integration',
      'Ambient background music player with persistent floating play/pause control',
      'Digital gift envelope with instant account number copy and interactive RSVP guestbook',
    ],
    resultsId: [
      'Personalisasi nama tamu otomatis dengan amplop animasi buka undangan',
      'Jadwal acara Pawiwahan & resepsi lengkap dengan hitung mundur real-time',
      'Pemutar audio musik latar dengan tombol kontrol mengambang yang responsif',
      'Amplop digital salin nomor rekening instan dan buku ucapan doa restu interaktif',
    ],
    liveUrl: 'https://nainvitation.my.id/sonyodandewi/',
  }),

  project({
    slug: 'receipt-generator',
    name: 'Cetak Struk Online — Thermal Receipt Generator',
    role: { en: 'Web Application Engineer', id: 'Web Application Engineer' },
    year: 2025,
    thumbnail: '/images/project/receipt%20generator1%20(1).png',
    gallery: [
      '/images/project/receipt%20generator1%20(1).png',
      '/images/project/receipt%20generator1%20(2).png',
      '/images/project/receipt%20generator1%20(3).png',
      '/images/project/receipt%20generator1%20(4).png',
      '/images/project/receipt%20generator1%20(5).png',
    ],
    summaryEn: 'A comprehensive web-based thermal receipt generator and editor for small businesses, featuring live 58mm/80mm thermal paper preview, customizable logos, dynamic item calculations, and direct Bluetooth ESC/POS printer support.',
    summaryId: 'Aplikasi web pembuat dan editor struk thermal untuk UMKM dan ritel, dilengkapi pratinjau langsung ukuran kertas 58mm/80mm, kustomisasi logo toko, perhitungan harga otomatis, dan koneksi printer Bluetooth thermal.',
    detailEn: 'Cetak Struk Online is a specialized web utility developed to help retail merchants, food stalls, and freelancers design, calculate, and print authentic point-of-sale thermal receipts directly from any browser without requiring expensive POS hardware.\n\nThe application features a clean two-panel interface: an intuitive input control panel on the left and a pixel-accurate thermal receipt simulation on the right. Users can configure store logos (image upload or styled typography), store headers (address, tax ID, phone number), cashier and customer metadata, invoice numbers, and transaction timestamps. The dynamic transaction table auto-calculates line items, quantities, subtotal, discounts, tax (PPN), payment methods (Cash, QRIS, Transfer), and exact change. Built-in layout tools allow instant switching between standard 58mm and 80mm thermal paper widths, monospaced thermal fonts (Courier Prime), dashed or double divider borders, barcode/QR code generation, and direct ESC/POS Bluetooth printing or high-resolution PNG/PDF export.',
    detailId: 'Cetak Struk Online adalah aplikasi utilitas web yang dirancang untuk membantu pemilik UMKM, kedai kopi, toko kelontong, dan bisnis jasa membuat dan mencetak struk kasir thermal berkualitas tinggi langsung dari browser tanpa perlu perangkat kasir mahal.\n\nAplikasi ini mengusung antarmuka dua panel yang ergonomis: form konfigurasi data di sisi kiri dan simulasi struk thermal akurat 1:1 di sisi kanan. Pengguna dapat menyesuaikan identitas toko (unggah logo atau teks khusus), alamat, nomor telepon, nama kasir, nama pelanggan, hingga nomor nota otomatis. Tabel item transaksi secara dinamis menghitung harga satuan, kuantitas, subtotal, diskon, PPN, metode pembayaran tunai/non-tunai, serta uang kembalian. Fitur unggulan mencakup pemilihan lebar kertas struk (58mm dan 80mm), pilihan tipografi font kasir (Courier Prime), garis pemisah struk ("===" / "---"), pembuatan QR code transaksi, serta koneksi cetak langsung ke printer Bluetooth thermal via Web Bluetooth ESC/POS atau ekspor gambar struk.',
    resultsEn: [
      'Live 1:1 thermal receipt preview with 58mm and 80mm paper size toggles',
      'Dynamic transaction calculation with subtotal, multi-tier discounts, tax, and change',
      'Custom store branding with image logo upload, custom headers, and footer notes',
      'Direct ESC/POS Bluetooth thermal printing and instant high-res receipt export',
    ],
    resultsId: [
      'Pratinjau struk thermal 1:1 real-time dengan pilihan ukuran kertas 58mm dan 80mm',
      'Kalkulasi transaksi otomatis untuk subtotal, diskon, PPN, dan kembalian pelanggan',
      'Kustomisasi identitas toko dengan unggah logo gambar, header alamat, dan catatan kaki',
      'Dukungan cetak printer thermal Bluetooth ESC/POS dan ekspor format gambar struk',
    ],
    liveUrl: 'https://receipt-generator-eight-indol.vercel.app/',
  }),

  project({
    slug: 'zeisa-spa-seminyak-bali',
    name: 'Zeisa Spa Seminyak Bali',
    location: 'Seminyak, Bali',
    role: { en: 'Web Developer & SEO Specialist', id: 'Web Developer & SEO Specialist' },
    year: 2025,
    thumbnail: '/images/project/spa1%20(1).png',
    gallery: [
      '/images/project/spa1%20(1).png',
      '/images/project/spa1%20(2).png',
      '/images/project/spa1%20(3).png',
      '/images/project/spa1%20(4).png',
      '/images/project/spa1%20(5).png',
    ],
    summaryEn: 'A serene, editorial spa website in Seminyak, Bali, presenting eleven massage rituals, a dedicated nail menu, and two curated multi-hour packages with transparent 60/90/120-minute pricing, a mobile spa option, and one-tap WhatsApp reservations.',
    summaryId: 'Website spa bernuansa tenang di Seminyak, Bali, yang menyajikan sebelas ritual pijat, menu kuku khusus, dan dua paket terkurasi berdurasi panjang dengan harga transparan 60/90/120 menit, opsi mobile spa, serta reservasi WhatsApp sekali klik.',
    detailEn: 'Zeisa Spa Seminyak is a wellness sanctuary in the heart of Seminyak, Bali, offering authentic Balinese healing therapies, holistic body scrubs, natural facial rejuvenation, nail care, and relaxing couple rituals.\n\nThe site is structured to move a visitor from curiosity to a reservation with very few steps. Treatments are organised into clear groups: eleven massage and body rituals (Balinese, Swedish, Hotstone, Couple, Massage and Scrub, Lomi Lomi, Foot, Deep Tissue, Facial, Traditional, plus aromatherapy add-ons such as coconut oil and aloe vera), a dedicated nail menu of gel and classic manicure-pedicure services, and two curated multi-hour packages—Package I (massage, body scrub, and body mask, two hours) and Package II (which adds a traditional facial, two and a half hours).\n\nEvery treatment is documented with a short explanation of its benefits and a transparent three-tier duration menu at 60, 90, and 120 minutes, so guests know the price before they enquire. A mobile spa option extends selected treatments to private villas, which matters for travellers staying in Seminyak and Canggu. Every booking button opens WhatsApp with the treatment name, duration, and rate already filled in, so the guest only confirms a time—removing the friction of a long enquiry form. The visual identity leans on warm earth tones, editorial serif headings, soft natural textures, and unhurried photography to convey calm before the first treatment is even booked. The site is fully responsive and optimised for local search so travellers looking for a spa in Seminyak can find it easily.',
    detailId: 'Zeisa Spa Seminyak adalah tempat peristirahatan dan perawatan tubuh di pusat Seminyak, Bali, yang menawarkan terapi pijat tradisional Bali, lulur tubuh alami, peremajaan wajah, perawatan kuku, serta ritual relaksasi untuk pasangan.\n\nStruktur situsnya dirancang untuk mengantar pengunjung dari rasa ingin tahu menuju reservasi dalam sedikit langkah. Perawatan dikelompokkan secara jelas: sebelas ritual pijat dan tubuh (Balinese, Swedish, Hotstone, Couple, Massage and Scrub, Lomi Lomi, Foot, Deep Tissue, Facial, Traditional, ditambah opsi aromaterapi seperti coconut oil dan aloe vera), menu kuku khusus berisi layanan manicure-pedicure gel dan klasik, serta dua paket terkurasi berdurasi panjang—Package I (pijat, body scrub, dan body mask, dua jam) dan Package II (menambahkan facial tradisional, dua setengah jam).\n\nSetiap perawatan dijelaskan manfaatnya secara singkat dan dilengkapi daftar harga tiga tingkat durasi yang transparan pada 60, 90, dan 120 menit, sehingga tamu mengetahui tarif sebelum bertanya. Opsi mobile spa memperluas perawatan tertentu ke vila privat, hal yang penting bagi wisatawan yang menginap di Seminyak dan Canggu. Setiap tombol pemesanan membuka WhatsApp dengan nama perawatan, durasi, dan tarif yang sudah terisi otomatis, sehingga tamu cukup mengonfirmasi waktu—menghilangkan hambatan formulir panjang. Identitas visualnya bertumpu pada warna tanah yang hangat, judul serif editorial, tekstur alami yang lembut, dan fotografi yang tidak terburu-buru untuk menghadirkan ketenangan sejak sebelum perawatan dipesan. Situs sepenuhnya responsif dan dioptimalkan untuk pencarian lokal agar wisatawan yang mencari spa di Seminyak mudah menemukannya.',
    resultsEn: [
      'Serene editorial design with warm earth tones tailored for wellness travellers in Seminyak',
      'Treatment catalogue grouped into massage rituals, a dedicated nail menu, and two curated multi-hour packages',
      'Transparent three-tier duration pricing (60/90/120 min) shown before the guest enquires',
      'Mobile spa option extending selected treatments to private villas and hotels',
      'One-tap WhatsApp booking that pre-fills treatment name, duration, and rate',
      'Responsive layout with local SEO for travellers searching for a Seminyak spa',
    ],
    resultsId: [
      'Desain editorial yang menenangkan dengan warna tanah hangat untuk wisatawan wellness di Seminyak',
      'Katalog perawatan terkelompok: ritual pijat, menu kuku khusus, dan dua paket terkurasi berdurasi panjang',
      'Harga transparan tiga tingkat durasi (60/90/120 menit) yang terlihat sebelum tamu bertanya',
      'Opsi mobile spa yang membawa perawatan pilihan ke vila dan hotel privat',
      'Pemesanan WhatsApp sekali klik dengan nama perawatan, durasi, dan tarif yang sudah terisi',
      'Tata letak responsif dengan SEO lokal bagi wisatawan yang mencari spa di Seminyak',
    ],
    liveUrl: 'https://zeisaspaseminyakbali.com/',
  }),

  project({
    slug: 'sari-rasa-qr-ordering',
    name: 'Sari Rasa — QR Food Ordering System',
    location: 'Bali',
    role: { en: 'Full-Stack Software Engineer', id: 'Full-Stack Software Engineer' },
    year: 2026,
    privateSystem: true,
    thumbnail: '/images/project/sarirasa%20(1).png',
    gallery: [
      '/images/project/sarirasa%20(1).png',
      '/images/project/sarirasa%20(2).png',
      '/images/project/sarirasa%20(3).png',
      '/images/project/sarirasa%20(4).png',
      '/images/project/sarirasa%20(5).png',
      '/images/project/sarirasa%20(6).png',
      '/images/project/sarirasa%20(7).png',
      '/images/project/sarirasa%20(8).png',
      '/images/project/sarirasa%20(9).png',
      '/images/project/sarirasa%20(10).png',
      '/images/project/sarirasa%20(11).png',
      '/images/project/sarirasa%20(12).png',
    ],
    summaryEn: 'A private Laravel table-QR ordering system connecting guest carts, cashier confirmation or Midtrans Snap payments, kitchen status tracking, reservations, and role-based restaurant administration.',
    summaryId: 'Sistem pemesanan QR meja privat berbasis Laravel yang menghubungkan keranjang tamu, konfirmasi kasir atau pembayaran Midtrans Snap, status dapur, reservasi, dan administrasi restoran berbasis peran.',
    detailEn: 'Sari Rasa is a private dine-in ordering application built with Laravel 12, PHP 8.2, Blade, Tailwind 4, Vite, Alpine, and Eloquent. Table QR tokens create or reuse three-hour table sessions. Guests provide a name and a normalized WhatsApp number, then browse menus grouped by category with labels, availability, and preparation estimates. A session cart keeps notes separate for otherwise identical items. Checkout snapshots database prices and applies 11% tax.\n\nPayment determines when an order reaches processing. For cashier payment, staff scan the order QR and confirm payment before processing begins. The online route uses Midtrans Snap tokens and verified callbacks, with capture or settlement marking payment before processing. This integration requires valid configuration; the portfolio does not claim that live payments have been verified. Kitchen staff move orders through processing, ready, and completed, while customers track progress through polling. Digital receipts support browser printing, browser PDF output, and PNG export.\n\nOwner, cashier, and kitchen responsibilities are enforced through server middleware. Staff account management, profiles, and notifications support those roles. Dashboards summarize orders, revenue trends, busiest periods, and bestsellers with Chart.js. Menu CRUD and table management include QR regeneration. Table-session closure checks for pending orders, while automatic expiry depends on scheduling the expiry command. Reservations provide public phone-number lookup and staff confirmation or rejection, not automatic assignment of a table.\n\nDate-filtered PDF and Excel reports use DomPDF and PhpSpreadsheet. Report revenue includes processing, ready, and completed orders, a different status scope from the dashboard, so the two views should not be assumed to match. The report dataset is capped at 100 records. These limits matter when reviewing totals or choosing a reporting period, rather than treating an export as an unrestricted record of all restaurant activity.\n\nThe implementation supports polling; although Reverb and Echo event configuration exists, browser event wiring remains unverified, so fully working real-time updates are not claimed. A documented build passed, but the example homepage feature test fails because restaurant_tables is missing in its test setup, and a MySQL-specific migration limits SQLite compatibility. These are documented findings, not fresh test results from this portfolio update. Inventory management and category CRUD are outside the described scope. The showcase therefore focuses on the supported guest-to-kitchen flow and administrative records, with deployment and reporting caveats stated alongside the features.',
    detailId: 'Sari Rasa adalah aplikasi pemesanan makan di tempat yang bersifat privat, dibangun menggunakan Laravel 12, PHP 8.2, Blade, Tailwind 4, Vite, Alpine, dan Eloquent. Token QR meja membuat atau menggunakan kembali sesi meja berdurasi tiga jam. Tamu memasukkan nama dan nomor WhatsApp yang dinormalisasi, lalu melihat menu berdasarkan kategori dengan label, ketersediaan, serta estimasi persiapan. Keranjang sesi memisahkan item yang sama jika catatannya berbeda. Checkout menyimpan snapshot harga dari basis data dan menerapkan pajak 11%.\n\nPembayaran menentukan kapan pesanan mulai diproses. Pada pembayaran kasir, staf memindai QR pesanan dan mengonfirmasi pembayaran sebelum pesanan masuk tahap processing. Jalur daring menggunakan token Midtrans Snap dan verifikasi callback; status capture atau settlement menandai pembayaran sebelum pemrosesan. Integrasi ini membutuhkan konfigurasi yang valid dan tidak diklaim telah terverifikasi melalui pembayaran langsung. Staf dapur memindahkan pesanan dari processing ke ready lalu completed, sementara pelanggan memantau perkembangannya melalui polling. Struk digital mendukung cetak browser, keluaran PDF browser, serta ekspor PNG.\n\nTanggung jawab owner, kasir, dan dapur ditegakkan melalui middleware server. Pengelolaan akun staf, profil, dan notifikasi mendukung pembagian peran tersebut. Dashboard merangkum pesanan, tren pendapatan, waktu tersibuk, serta menu terlaris menggunakan Chart.js. CRUD menu dan pengelolaan meja mencakup regenerasi QR. Penutupan sesi meja memeriksa pesanan yang masih tertunda, sedangkan kedaluwarsa otomatis bergantung pada penjadwalan perintah expiry. Reservasi menyediakan pencarian publik melalui nomor telepon serta konfirmasi atau penolakan oleh staf, bukan alokasi meja otomatis.\n\nLaporan PDF dan Excel dengan filter tanggal menggunakan DomPDF serta PhpSpreadsheet. Pendapatan laporan mencakup pesanan berstatus processing, ready, dan completed. Cakupan statusnya berbeda dari dashboard sehingga angka kedua tampilan tidak boleh diasumsikan selalu sama. Dataset laporan dibatasi hingga 100 catatan. Batasan ini perlu diperhatikan saat membaca total atau memilih periode, bukan menganggap ekspor sebagai seluruh riwayat aktivitas restoran tanpa pembatasan jumlah data.\n\nImplementasi mendukung polling. Konfigurasi event Reverb dan Echo tersedia, tetapi penghubungan event pada browser belum terverifikasi sehingga pembaruan real-time penuh tidak diklaim. Build tercatat berhasil, namun contoh feature test halaman utama gagal karena restaurant_tables tidak tersedia dalam lingkungan pengujiannya. Migrasi khusus MySQL juga membatasi kompatibilitas SQLite. Temuan tersebut berasal dari dokumentasi, bukan hasil pengujian ulang pada pembaruan portofolio ini. Pengelolaan inventaris dan CRUD kategori berada di luar cakupan yang dijelaskan. Portofolio berfokus pada alur tamu hingga dapur dan catatan administrasi yang didukung, dengan batasan penerapan serta pelaporan dinyatakan bersama fitur agar kemampuan sistem tidak disalahartikan.',
    resultsEn: [
      'Table QR tokens with reusable three-hour sessions and guest contact details',
      'Category-based menus, availability, preparation estimates, and item-specific notes',
      'Database price snapshots and 11% tax at checkout',
      'Cashier QR confirmation or configured Midtrans Snap payment callbacks',
      'Kitchen processing, ready, and completed states with customer polling',
      'Digital receipts with browser print/PDF and PNG export',
      'Server-enforced staff roles, menu management, and table-session controls',
      'Staff-reviewed reservations, sales dashboards, and capped PDF/Excel reports',
    ],
    resultsId: [
      'Token QR meja dengan sesi tiga jam yang dapat digunakan kembali dan kontak tamu',
      'Menu per kategori, ketersediaan, estimasi persiapan, dan catatan per item',
      'Snapshot harga basis data dan pajak 11% saat checkout',
      'Konfirmasi QR kasir atau callback pembayaran Midtrans Snap yang dikonfigurasi',
      'Status dapur processing, ready, dan completed dengan polling pelanggan',
      'Struk digital dengan cetak/PDF browser serta ekspor PNG',
      'Peran staf di server, pengelolaan menu, dan kontrol sesi meja',
      'Reservasi ditinjau staf, dashboard penjualan, dan laporan PDF/Excel berbatas data',
    ],
  }),

  project({
    slug: 'warung-lestari-pos',
    name: 'Warung Lestari POS',
    location: 'Bali',
    role: { en: 'Full-Stack Software Engineer', id: 'Full-Stack Software Engineer' },
    year: 2026,
    privateSystem: true,
    thumbnail: '/images/project/warunglestari%20(2).png',
    gallery: [
      '/images/project/warunglestari%20(1).png',
      '/images/project/warunglestari%20(2).png',
      '/images/project/warunglestari%20(9).png',
      '/images/project/warunglestari%20(3).png',
      '/images/project/warunglestari%20(5).png',
      '/images/project/warunglestari%20(4).png',
      '/images/project/warunglestari%20(6).png',
      '/images/project/warunglestari%20(7).png',
      '/images/project/warunglestari%20(8).png',
    ],
    summaryEn: 'A private Laravel POS and administration system for food retail, combining cashier checkout, stock movement records, expense reporting, and daily cash reconciliation with server-enforced permissions.',
    summaryId: 'Sistem POS dan administrasi privat berbasis Laravel untuk ritel makanan, menggabungkan transaksi kasir, catatan mutasi stok, laporan pengeluaran, dan rekonsiliasi kas harian dengan izin yang ditegakkan di server.',
    detailEn: 'Warung Lestari is a private web POS and administration application for food retail. Built with Laravel 12, PHP 8.2, Blade, Eloquent, and JavaScript, it connects checkout, product records, stock movements, expenses, and daily closing. Chart.js supports dashboard charts, while DomPDF and Excel exports provide downloadable records. The interface uses Indonesian and IDR, with light and dark themes for everyday operation.\n\nAdministrators have all permissions. Cashiers retain mandatory POS access, with optional access to other menus and transaction access restricted to their own records. Server middleware enforces these boundaries rather than relying on hidden navigation. User management includes protections for the last administrator. Products carry categories, active status, images, purchase and selling prices, and stock quantities. Manual stock additions and movement logs document changes without implying supplier management or stocktaking workflows.\n\nThe POS supports product search, barcode input from keyboard-style scanners, item notes, quantities, nominal discounts, and tax input. Cash, bank transfer, QRIS, and card are recorded as payment methods only: this application does not integrate a payment gateway or execute those payments. Checkout takes prices from the server and snapshots both purchase and selling prices, preserving the basis for later cost and margin calculations.\n\nA database transaction with lockForUpdate keeps the sale, items, payment record, and stock changes atomic. UUID-based idempotency with a SHA-256 payload hash handles repeated submissions: the same payload returns the previous result, while a different payload using the same key produces a conflict. Transaction history supports filters, browser receipt printing, and PDF/XLSX exports. Administrator cancellation restores stock and prevents repeated cancellation from restoring it again.\n\nDashboards summarize sales, gross figures, expenses, low stock, bestsellers, and charted trends. Reports calculate cost of goods sold (HPP), gross profit, and net profit using paid-status records and expenses. Daily closing compares initial cash plus cash sales minus cash expenses against the physical cash counted, with a unique closing per day. This makes discrepancies visible rather than promising to eliminate them.\n\nFeature tests cover checkout, idempotency, permissions, and closing; they were not run for this portfolio update. The scope is store-level sales and administrative recordkeeping, not supplier purchasing, formal stocktakes, or multi-branch operations. Payment labels describe recorded tender, not externally verified settlement. These boundaries keep the showcase focused on the implemented cashier and reporting workflows.',
    detailId: 'Warung Lestari adalah aplikasi POS dan administrasi privat berbasis web untuk ritel makanan. Dibangun menggunakan Laravel 12, PHP 8.2, Blade, Eloquent, dan JavaScript, aplikasi ini menghubungkan transaksi kasir, data produk, mutasi stok, pengeluaran, serta penutupan kas harian. Chart.js menyajikan grafik dashboard, sedangkan DomPDF dan ekspor Excel menyediakan dokumen yang dapat diunduh. Antarmuka menggunakan bahasa Indonesia dan mata uang IDR, dengan pilihan tema terang maupun gelap untuk operasional sehari-hari.\n\nAdministrator memiliki seluruh izin. Kasir selalu mendapatkan akses POS, sementara akses ke menu lain dapat diberikan secara opsional dan akses transaksi dibatasi pada catatan miliknya sendiri. Middleware server menegakkan batasan tersebut, bukan sekadar menyembunyikan navigasi. Pengelolaan pengguna juga melindungi akun administrator terakhir. Data produk mencakup kategori, status aktif, gambar, harga beli, harga jual, dan jumlah stok. Penambahan stok manual serta log mutasi mendokumentasikan perubahan tanpa menyiratkan adanya pengelolaan pemasok atau alur stock opname.\n\nLayar POS mendukung pencarian produk, masukan barcode dari pemindai yang bekerja seperti keyboard, catatan per item, jumlah barang, diskon nominal, dan masukan pajak. Tunai, transfer bank, QRIS, serta kartu hanya dicatat sebagai metode pembayaran. Aplikasi tidak menghubungkan payment gateway maupun menjalankan pembayaran tersebut. Checkout mengambil harga dari server dan menyimpan snapshot harga beli serta harga jual agar dasar perhitungan biaya dan margin tetap tersedia saat laporan ditinjau kembali.\n\nTransaksi basis data dengan lockForUpdate menyimpan penjualan, item, catatan pembayaran, dan perubahan stok secara atomik. Idempotensi berbasis UUID dengan hash payload SHA-256 menangani pengiriman ulang: payload yang sama mengembalikan hasil sebelumnya, sedangkan payload berbeda dengan kunci sama menghasilkan konflik. Riwayat transaksi menyediakan filter, cetak struk melalui browser, serta ekspor PDF/XLSX. Pembatalan oleh administrator mengembalikan stok dan mencegah pembatalan berulang menambah stok lagi.\n\nDashboard merangkum penjualan, angka bruto, pengeluaran, stok rendah, produk terlaris, dan tren dalam grafik. Laporan menghitung harga pokok penjualan (HPP), laba kotor, serta laba bersih berdasarkan catatan berstatus lunas dan pengeluaran. Daily closing membandingkan kas awal ditambah penjualan tunai dikurangi pengeluaran tunai dengan uang fisik yang dihitung. Setiap hari hanya memiliki satu penutupan. Alur ini memperlihatkan selisih kas, bukan menjamin bahwa selisih tidak akan terjadi.\n\nFeature test mencakup checkout, idempotensi, izin, dan penutupan kas; pengujian tersebut tidak dijalankan untuk pembaruan portofolio ini. Cakupan aplikasi berfokus pada pencatatan penjualan dan administrasi toko, bukan pembelian dari pemasok, stock opname formal, atau operasional banyak cabang. Label pembayaran menunjukkan metode yang dicatat, bukan konfirmasi penyelesaian pembayaran dari layanan eksternal. Batasan ini menjaga penjelasan tetap sesuai dengan alur kasir dan pelaporan yang tersedia.',
    resultsEn: [
      'Server-enforced admin and cashier permissions with own-transaction boundaries',
      'Product categories, price records, manual stock additions, and movement logs',
      'Search and barcode checkout with item notes, discounts, and tax input',
      'Cash, transfer, QRIS, and card recording without gateway integration',
      'Atomic checkout with price snapshots, stock locks, and UUID idempotency',
      'Filtered history, printed receipts, PDF/XLSX exports, and stock-restoring cancellation',
      'Sales charts, low-stock indicators, HPP, and gross/net profit reporting',
      'Daily cash reconciliation with one closing record per day',
    ],
    resultsId: [
      'Izin admin dan kasir di server dengan batas akses transaksi milik sendiri',
      'Kategori produk, catatan harga, penambahan stok manual, dan log mutasi',
      'Checkout pencarian dan barcode dengan catatan item, diskon, dan pajak',
      'Pencatatan tunai, transfer, QRIS, dan kartu tanpa integrasi gateway',
      'Checkout atomik dengan snapshot harga, penguncian stok, dan idempotensi UUID',
      'Filter riwayat, cetak struk, ekspor PDF/XLSX, dan pembatalan yang memulihkan stok',
      'Grafik penjualan, indikator stok rendah, HPP, serta laporan laba kotor/bersih',
      'Rekonsiliasi kas harian dengan satu catatan penutupan per hari',
    ],
  }),

  project({
    slug: 'big-tree-jewelry-classes-pos',
    name: 'Big Tree Jewelry Classes POS',
    location: 'Ubud, Bali',
    role: { en: 'Full-Stack Software Engineer', id: 'Full-Stack Software Engineer' },
    year: 2025,
    privateSystem: true,
    thumbnail: '/images/project/posbigtree%20(2).png',
    gallery: [
      '/images/project/posbigtree%20(1).png',
      '/images/project/posbigtree%20(2).png',
      '/images/project/posbigtree%20(3).png',
      '/images/project/posbigtree%20(4).png',
      '/images/project/posbigtree%20(5).png',
      '/images/project/posbigtree%20(6).png',
      '/images/project/posbigtree%20(7).png',
      '/images/project/posbigtree%20(8).png',
      '/images/project/posbigtree%20(9).png',
      '/images/project/posbigtree%20(10).png',
    ],
    summaryEn: 'A private, multi-branch POS for Big Tree Jewelry Classes, bringing branch sales, class transactions, silver inventory, staff operations, and business reports into one role-managed system.',
    summaryId: 'Sistem POS privat multi-cabang untuk Big Tree Jewelry Classes yang menyatukan penjualan cabang, transaksi kelas, inventaris perak, operasional staf, dan laporan bisnis dalam satu sistem dengan akses berbasis peran.',
    detailEn: 'Built to support Big Tree Jewelry Classes across six branches—Big Tree, Lumbung, Signature, Padi, Alam Ubud, and The Legend—this private system brings key store operations into one POS. The dashboard gives an at-a-glance view of branch sales, transactions, users, and silver stock. Staff can process jewelry-class purchases with participant counts, add-ons, payment details, and online-platform bookings, while managers can review revenue by channel, transactions, daily cash closing and reconciliation, silver inventory and usage, silversmith activity, payroll, and operating expenses. User management shows SUPER_ADMIN and KASIR roles, with access organized around each role’s responsibilities. The ten screenshots in this gallery show the system’s login, multi-branch overview, operational dashboards, reports, and checkout flow. This is a private system, so the portfolio showcases its interface without offering public access.',
    detailId: 'Sistem privat ini dibuat untuk mendukung operasional Big Tree Jewelry Classes di enam cabang—Big Tree, Lumbung, Signature, Padi, Alam Ubud, dan The Legend—dengan berbagai aktivitas toko yang terintegrasi dalam satu POS. Dashboard menyajikan ringkasan penjualan dan transaksi cabang, jumlah pengguna, serta stok perak. Staf dapat memproses pembelian kelas perhiasan dengan mengatur jumlah peserta, add-on, detail pembayaran, dan booking dari platform online. Pengelola dapat meninjau pendapatan berdasarkan kanal, transaksi, closing dan rekonsiliasi kas harian, inventaris serta pemakaian perak, aktivitas silversmith, payroll, dan pengeluaran operasional. Pengelolaan pengguna menampilkan peran SUPER_ADMIN dan KASIR, dengan akses yang disesuaikan terhadap tanggung jawab masing-masing. Sepuluh gambar di galeri memperlihatkan login, ringkasan multi-cabang, dashboard operasional, laporan, dan alur transaksi. Sistem ini bersifat privat, sehingga portofolio menampilkan antarmukanya tanpa menyediakan akses publik.',
    resultsEn: [
      'Unified POS overview for six branches',
      'Class checkout with participant, add-on, payment, and booking details',
      'Role-managed access for SUPER_ADMIN and KASIR',
      'Silver stock, revenue, cash closing, payroll, and expense reports',
    ],
    resultsId: [
      'Ringkasan POS terintegrasi untuk enam cabang',
      'Transaksi kelas dengan detail peserta, add-on, pembayaran, dan booking',
      'Akses berbasis peran SUPER_ADMIN dan KASIR',
      'Laporan stok perak, pendapatan, closing kas, payroll, dan pengeluaran',
    ],
    liveUrl: 'https://pos.bigtreejewelryclasses.com/',
  }),

  project({
    slug: 'casa-luma',
    name: 'Casa Luma — Attendance & Payroll System',
    location: 'Bali, Indonesia',
    role: { en: 'Full-Stack Developer', id: 'Full-Stack Developer' },
    year: 2026,
    privateSystem: true,
    summaryEn: 'An internal attendance and payroll platform for a single company, pairing selfie, geofence, and rotating-QR punches with server-computed lateness and overtime, published shift schedules, approval workflows, hash-chained audit logs, and payroll runs that issue PDF payslips and bank CSV exports.',
    summaryId: 'Platform absensi dan penggajian internal untuk satu perusahaan, memadukan punch selfie, geofence, dan QR berputar dengan perhitungan telat serta lembur di server, jadwal shift terpublikasi, alur persetujuan, audit log berantai hash, dan payroll yang menerbitkan slip PDF serta ekspor CSV bank.',
    detailEn: 'Casa Luma is a single-company attendance and payroll system built with Laravel 12, Inertia 2, React 19, TypeScript, Tailwind 4, and shadcn/ui on MySQL or MariaDB. Rather than one clock-in button, it is a full attendance platform: employees punch from an installable PWA at /m, while the web dashboard covers monitoring, corrections, scheduling, reports, and payroll. Thirty application tables hold organisation data, shifts, schedules, punches, corrections, leave, overtime, shift swaps, period locks, payroll runs, devices, and audit logs. Access is split across five roles — Super Admin, HR Admin, Manager, Employee, and Auditor — with data scoped to self, team, or company. Because this is an internal system, the gallery documents the interface without exposing production access.\n\nEvery punch carries layered evidence. The server measures the Haversine distance to the geofence of the scheduled work location (default 150 m, configurable from 25 to 1,000 m), weighs GPS accuracy and flags anything above 100 m as low accuracy, requires a location QR that rotates every 30 seconds and is HMAC-signed and single-use where the site enables it, binds the request to one of at most two registered devices, rejects clock skew beyond five minutes, and verifies a signed payload. A rule that rejects the punch still records the attempt as rejected. Each attempt carries a UUID idempotency key, so a repeat returns the previous result while a mismatched payload on the same key returns HTTP 409. When connectivity drops, the PWA queues punches in IndexedDB with a ten-item, 24-hour limit; because the sync time is what reaches the server, the queue is never presented as verified offline time.\n\nAttendance maths lives in server actions, not in the interface. Lateness is measured against shift start plus tolerance, early leave against shift end minus tolerance, and overtime only beyond shift end plus tolerance, only once approved, and with a 30-minute minimum. Cross-midnight shifts, break deductions, multiple in/out pairs, and a punch window of two hours before to four hours after the shift are handled explicitly, while daily status — present, late, absent, on leave, holiday, day off, unscheduled — is computed and never entered by hand. Corrections can be filed within seven days and arrive as adjustments that sit beside the original punch instead of overwriting it. Leave, overtime, and shift swaps run through approval chains with conflict and rest checks, published schedules feed the employee PWA, and a period lock stops changes to a closed month.\n\nGovernance is deliberate. TOTP-based MFA is mandatory for Super Admin, HR Admin, and payroll approvers, session identifiers rotate on login and role change, and nobody may approve their own request. Meaningful actions are written to an audit log chained with previous_hash and entry_hash, verified by a scheduled command, and the application exposes no route to edit or delete an entry — a tamper-detection measure rather than immutable storage. Payroll runs only from a locked period and moves from draft to pending to approved; cancelling an approval creates a new revision instead of rewriting history. Gross pay combines prorated base salary, fixed and attendance allowances, and overtime, with deductions for lateness, absence, and unpaid leave, rounded to 100 rupiah, then issued as per-employee PDF payslips and a bank CSV export. The system deliberately stops before PPh 21, BPJS, THR, severance, bank transfers, and face or liveness recognition: it closes the gap on proxy attendance and documents what it sees, without claiming to prevent spoofing outright.',
    detailId: 'Casa Luma adalah sistem absensi dan penggajian untuk satu perusahaan yang dibangun dengan Laravel 12, Inertia 2, React 19, TypeScript, Tailwind 4, dan shadcn/ui di atas MySQL atau MariaDB. Bukan sekadar tombol masuk dan keluar, ini platform kehadiran lengkap: karyawan melakukan punch dari PWA yang dapat dipasang pada route /m, sementara dashboard web menangani pemantauan, koreksi, penjadwalan, laporan, dan payroll. Tiga puluh tabel aplikasi menyimpan data organisasi, shift, jadwal, punch, koreksi, cuti, lembur, tukar shift, kunci periode, payroll run, perangkat, dan audit log. Akses dibagi ke lima peran — Super Admin, HR Admin, Manager, Karyawan, dan Auditor — dengan cakupan data diri sendiri, tim, atau perusahaan. Karena sistem ini bersifat internal, galeri menampilkan antarmukanya tanpa membuka akses produksi.\n\nSetiap punch membawa bukti berlapis. Server menghitung jarak Haversine ke geofence lokasi kerja yang terjadwal (bawaan 150 m, dapat diatur 25–1.000 m), menimbang akurasi GPS dan menandai nilai di atas 100 m sebagai akurasi rendah, mewajibkan QR lokasi yang berputar setiap 30 detik, ditandatangani HMAC, dan sekali pakai bila lokasi mengaktifkannya, mengikat permintaan pada maksimal dua perangkat terdaftar, menolak selisih jam perangkat di atas lima menit, serta memverifikasi payload bertanda tangan. Punch yang ditolak aturan bisnis tetap tercatat sebagai rejected. Tiap percobaan membawa idempotency key UUID, sehingga permintaan ulang mengembalikan hasil sebelumnya sedangkan payload berbeda dengan kunci sama menghasilkan HTTP 409. Saat jaringan putus, PWA mengantrekan punch di IndexedDB dengan batas sepuluh item dan 24 jam; karena waktu sinkronisasi yang dikirim ke server, antrean itu tidak pernah disajikan sebagai rekaman waktu offline yang terverifikasi.\n\nPerhitungan absensi berada di action server, bukan di antarmuka. Keterlambatan diukur terhadap jam mulai shift plus toleransi, pulang cepat terhadap jam selesai minus toleransi, dan lembur hanya setelah melewati jam selesai plus toleransi, hanya bila disetujui, dengan minimum 30 menit. Shift lintas tengah malam, pengurangan waktu istirahat, beberapa pasang masuk/keluar, dan jendela punch dua jam sebelum hingga empat jam sesudah shift ditangani eksplisit, sementara status harian — hadir, telat, absen, cuti, libur, hari istirahat, tidak terjadwal — dihitung sistem dan tidak diisi manual. Koreksi diajukan maksimal tujuh hari dan masuk sebagai adjustment yang berdampingan dengan punch asli, bukan menimpanya. Cuti, lembur, dan tukar shift melewati rantai persetujuan dengan pemeriksaan konflik dan waktu istirahat, jadwal yang dipublikasikan menjadi acuan PWA karyawan, dan kunci periode menghentikan perubahan pada bulan yang sudah ditutup.\n\nTata kelolanya dirancang serius. MFA berbasis TOTP wajib bagi Super Admin, HR Admin, dan penyetuju payroll, identitas sesi diperbarui saat login dan perubahan peran, dan tidak ada yang boleh menyetujui pengajuannya sendiri. Aksi penting ditulis ke audit log yang dirangkai dengan previous_hash dan entry_hash, diverifikasi oleh perintah terjadwal, dan aplikasi tidak menyediakan route untuk mengubah atau menghapus entri — sifatnya mendeteksi manipulasi, bukan penyimpanan immutable. Payroll hanya dibuat dari periode terkunci dan bergerak dari draft ke pending lalu approved; pembatalan persetujuan membuat revisi baru alih-alih menulis ulang riwayat. Gaji bruto menggabungkan gaji pokok prorata, tunjangan tetap, tunjangan kehadiran, dan upah lembur, dengan potongan keterlambatan, absen, dan cuti tidak berbayar, dibulatkan ke 100 rupiah, lalu diterbitkan sebagai slip PDF per karyawan dan ekspor CSV bank. Sistem sengaja berhenti sebelum PPh 21, BPJS, THR, pesangon, transfer bank, serta pengenalan wajah atau liveness: ia menutup celah titip absen dan mendokumentasikan bukti, tanpa mengklaim mampu mencegah pemalsuan sepenuhnya.',
    resultsEn: [
      'Multi-layer punch verification: selfie, geofence, rotating QR, and device binding',
      'Server-side attendance rules for lateness, early leave, overtime, and daily status',
      'Idempotent punch submission with an offline IndexedDB queue and conflict detection',
      'Shift scheduling with conflict detection for cross-midnight shifts and rest gaps',
      'Approval workflows for corrections, leave, overtime, and shift swaps',
      'Role-scoped dashboards and attendance board for five roles',
      'Period-locked payroll with prorated gross, deductions, and PDF payslips',
      'Hash-chained audit log and TOTP MFA with separation of duties',
    ],
    resultsId: [
      'Verifikasi punch berlapis: selfie, geofence, QR berputar, dan pengikatan perangkat',
      'Aturan absensi di server untuk telat, pulang cepat, lembur, dan status harian',
      'Pengiriman punch idempoten dengan antrean offline IndexedDB dan deteksi konflik',
      'Penjadwalan shift dengan deteksi konflik lintas tengah malam dan jeda istirahat',
      'Alur persetujuan untuk koreksi, cuti, lembur, dan tukar shift',
      'Dashboard per peran dan papan kehadiran tim',
      'Payroll terkunci periode dengan gaji prorata, potongan, dan slip PDF',
      'Audit log berantai hash dan MFA TOTP dengan pemisahan tugas',
    ],
  }),

  project({
    slug: 'meru-jewelry-classes',
    name: 'Meru Jewelry Classes Bali',
    location: 'Canggu, Bali',
    role: { en: 'Frontend & Web Developer', id: 'Frontend & Web Developer' },
    year: 2024,
    thumbnail: '/images/project/meru%201%20(1).png',
    gallery: [
      '/images/project/meru%201%20(1).png',
      '/images/project/meru1%20(2).png',
      '/images/project/meru1%20(3).png',
      '/images/project/meru1%20(4).png',
      '/images/project/meru1%20(5).png',
      '/images/project/meru1%20(6).png',
    ],
    summaryEn: 'A premier artisan jewelry workshop platform in Canggu, Bali, featuring an interactive 8-branch studio locator map, a 4-step silversmithing craft guide, tiered course packages, and an instant dual-channel reservation system.',
    summaryId: 'Website resmi studio kerajinan perhiasan perak di Canggu, Bali, dilengkapi peta interaktif 8 cabang studio, panduan visual 4 tahap menenun perak, katalog paket berjenjang, dan alur reservasi terintegrasi.',
    detailEn: 'Meru Jewelry Classes is a leading silversmithing studio and cultural craft workshop located on Jl. Pantai Batu Bolong in Canggu, Bali. The studio offers hands-on jewelry-making sessions where international travelers, couples, and creative enthusiasts craft bespoke silver and brass rings, pendants, and other pieces under the guidance of Balinese master silversmiths.\n\nThe website was architected to deliver a high-converting digital presence tailored for international visitors:\n• Tiered Workshop Packages: Clearly outlines course durations, silver/brass allowances, and transparent IDR pricing—including Intro to Silversmithing (IDR 625K / 1–2 hrs / 1–6g silver, one piece to take home), Brass with Gold Plating (IDR 495K / 1–10g brass plus gold plating), the Couples Silversmithing Class for two (IDR 1.250K / 1–2 hrs, one piece each), the Full Day Silversmithing class (IDR 1.800K / 3–5 hrs / 1–15g silver, up to two designs), a Family Package for four (IDR 2.500K) and a Big Group Package for up to ten people (IDR 625K/person), with optional 24K gold plating (IDR 250K) and gemstone setting (IDR 200K–300K) add-ons.\n• 4-Step Craft Visualizer: Illustrates the authentic hands-on silversmithing journey (Design & Sketch → Shape & Saw → Solder & Assemble → Polish & Buff), giving first-time participants total confidence.\n• Interactive 8-Branch Bali Studio Map: Interactive directory showcasing Meru\'s 8 studio locations across Canggu, Seminyak, Ubud, Sanur, and Uluwatu, complete with addresses, operating hours, and one-tap Google Maps directions.\n• Dual-Channel Booking System: Facilitates frictionless reservations via an interactive online date/slot picker form, paired with automated WhatsApp URL routing pre-populated with package selection and group size.',
    detailId: 'Meru Jewelry Classes adalah studio kerajinan perhiasan perak terkemuka yang berlokasi di Jl. Pantai Batu Bolong, Canggu, Bali. Studio ini menghadirkan pengalaman belajar menempa perhiasan tangan (silversmithing) otentik, di mana para wisatawan mancanegara dan pasangan dapat merancang serta membawa pulang cincin, liontin, atau perhiasan perak dan kuningan buatan sendiri didampingi pengrajin perak master Bali.\n\nPlatform web ini dirancang khusus untuk memenuhi standar wisatawan internasional dengan arsitektur informasi yang terstruktur rapi:\n• Katalog Paket Kursus Berjenjang: Menyajikan informasi transparan mengenai durasi, jatah perak/kuningan, dan tarif kelas—mulai dari Intro to Silversmithing (IDR 625K / 1–2 jam / 1–6 gram perak, satu karya untuk dibawa pulang), Brass with Gold Plating (IDR 495K / 1–10 gram kuningan + sepuh emas), Kelas Couples untuk berdua (IDR 1.250K / 1–2 jam, satu karya per orang), kelas Full Day Silversmithing (IDR 1.800K / 3–5 jam / 1–15 gram perak, hingga dua desain), Family Package untuk empat orang (IDR 2.500K), serta Big Group Package hingga sepuluh orang (IDR 625K/orang), dengan add-on opsional sepuh emas 24K (IDR 250K) dan pemasangan batu permata (IDR 200K–300K).\n• Visualisasi 4 Tahap Pembuatan (Craft Process): Menampilkan alur belajar interaktif (Design & Sketch → Shape & Form → Solder & Join → Polish & Shine) yang memberikan gambaran jelas bagi pemula.\n• Peta Interaktif 8 Cabang Studio di Bali: Direktori studio yang memetakan 8 lokasi workshop Meru di Canggu, Seminyak, Ubud, Sanur, hingga Uluwatu lengkap dengan jam buka dan tautan rute Google Maps langsung.\n• Sistem Reservasi Jalur Ganda (Dual-Channel): Menggabungkan formulir pemesanan online untuk memilih jadwal dan tanggal kelas, dengan tombol WhatsApp instan berformat pesan otomatis sesuai paket yang dipilih.',
    resultsEn: [
      'Interactive 8-branch studio map locator across Canggu, Seminyak, Ubud, Sanur, & Uluwatu',
      'Transparent course tiers (Intro IDR 625K, Brass IDR 495K, Couples IDR 1.250K, Full Day IDR 1.800K, Family IDR 2.500K, Group IDR 625K/pax)',
      'Educational 4-step craft visualizer detailing Design, Shape, Solder, and Polish workflows',
      'Dual-channel booking engine supporting online reservation form and direct WhatsApp URL generator',
      'Verified "Excellent" rating from 34 TripAdvisor guest reviews for international travelers',
      'Optimized mobile-first responsiveness and localized schema markup for Bali tourist SEO',
    ],
    resultsId: [
      'Peta interaktif direktori 8 cabang studio di Canggu, Seminyak, Ubud, Sanur, dan Uluwatu',
      'Katalog tarif kelas transparan (Intro IDR 625K, Brass IDR 495K, Couples IDR 1.250K, Masterclass IDR 1.800K)',
      'Panduan visual 4 tahap pembuatan perhiasan: Mendesain, Membentuk, Menyolder, dan Mengilapkan',
      'Sistem pemesanan jalur ganda dengan formulir jadwal online dan generator pesan WhatsApp otomatis',
      'Integrasi ulasan bintang 5 TripAdvisor & Google Reviews untuk membangun kepercayaan turis global',
      'Desain mobile-first super responsif dan optimasi SEO lokal untuk kata kunci kursus perak Bali',
    ],
    liveUrl: 'https://merujewelryclasses.com/',
  }),

  project({
    slug: 'bali-charming-tours',
    name: 'Bali Charming Tours',
    location: 'Denpasar, Bali',
    role: { en: 'Full-Stack Web Developer', id: 'Full-Stack Web Developer' },
    year: 2024,
    thumbnail: '/images/project/balicharming%20(1).png',
    gallery: [
      '/images/project/balicharming%20(1).png',
      '/images/project/balicharming%20(2).png',
      '/images/project/balicharming%20(3).png',
      '/images/project/balicharming%20(4).png',
      '/images/project/balicharming%20(5).png',
      '/images/project/balicharming%20(6).png',
      '/images/project/balicharming%20(7).png',
      '/images/project/balicharming%20(8).png',
      '/images/project/balicharming%20(9).png',
    ],
    summaryEn: 'A full-scale private Bali tour portal for Bali Charming Tours, running an end-to-end 6-step online booking funnel (Product List → Details → Cart → Booking Details → Payment → Finish), 21-currency support, and rich itineraries for Full Day, Activities, and Nusa Penida tours.',
    summaryId: 'Portal tour privat Bali untuk Bali Charming Tours dengan alur pemesanan online 6 tahap (Product List → Detail → Keranjang → Booking Details → Payment → Finish), dukungan 21 mata uang, dan itinerary rinci untuk tour Full Day, Activities, dan Nusa Penida.',
    detailEn: 'Bali Charming Tours is a private Bali tour operator offering curated Full Day tours, activities, Nusa Penida crossings, and private car charters. Rather than a simple brochure, the site is engineered as a complete self-service booking platform.\n\nReservations run through an integrated booking engine with a clear six-step funnel—Product List → Product Details → Shopping Cart → Booking Details → Payment → Finish—so guests can browse packages, pick a date, review inclusions, enter traveller details, and pay online in one flow. Payment options include Visa, Mastercard, and PayPal, and prices are shown in 21 currencies (IDR plus 20 international currencies), making checkout comfortable for foreign travellers.\n\nEvery tour page is information-dense: a top highlight, a "Highlight & Experience" summary, a day-by-day Itinerary, Notes, clear Inclusion and Exclusion lists, a "Pick Up Area & Time" section, a "What To Bring" checklist, and Important Information, alongside badges for Private Tour, Hotel Pickup, Minimum 2 Persons, and Price per Pax. The catalogue spans Nusa Penida tours (such as the Nusa Penida Mix Trip East & West, West Coast Highlights, and the West & Manta snorkeling combination), Bali Activities (ATV rafting & swing combos, Ubud cycling, river tubing, Mount Batur 4WD jeep sunrise, Blue Lagoon snorkeling), Bali Full Day cultural tours (Kintamani Volcano, Ubud rice terrace & swing, Bedugul & Tanah Lot, Gate of Heaven East Bali), and a private car charter with driver. Trust pillars—trusted experts, private comfort, custom itineraries, and local insight—run throughout, with a WhatsApp line (+62 851-9099-8775) available for quick questions.',
    detailId: 'Bali Charming Tours adalah operator tour privat Bali yang menawarkan tour Full Day, aktivitas, penyeberangan Nusa Penida, dan sewa mobil privat. Alih-alih sekadar brosur, situs ini dirancang sebagai platform pemesanan mandiri yang lengkap.\n\nReservasi berjalan melalui mesin pemesanan terintegrasi dengan alur enam tahap yang jelas—Product List → Product Details → Shopping Cart → Booking Details → Payment → Finish—sehingga tamu dapat menelusuri paket, memilih tanggal, meninjau fasilitas, mengisi data wisatawan, dan membayar online dalam satu alur. Opsi pembayaran mencakup Visa, Mastercard, dan PayPal, dan harga ditampilkan dalam 21 mata uang (IDR plus 20 mata uang internasional), membuat checkout nyaman bagi wisatawan mancanegara.\n\nHalaman setiap tour sangat informatif: highlight utama, ringkasan "Highlight & Experience", Itinerary harian, Notes, daftar Inclusion dan Exclusion yang jelas, bagian "Pick Up Area & Time", ceklis "What To Bring", serta Important Information—dilengkapi badge Private Tour, Hotel Pickup, Minimal 2 Orang, dan Harga per Pax. Katalognya meliputi tour Nusa Penida (seperti Nusa Penida Mix Trip East & West, West Coast Highlights, dan kombinasi West & Manta snorkeling), Bali Activities (ATV rafting & swing combo, Ubud cycling, river tubing, Mount Batur 4WD jeep sunrise, Blue Lagoon snorkeling), tour budaya Full Day (Kintamani Volcano, Ubud rice terrace & swing, Bedugul & Tanah Lot, Gate of Heaven East Bali), hingga private car charter dengan supir. Pilar kepercayaan—tim ahli, kenyamanan privat, itinerary kustom, dan wawasan lokal—ditonjolkan di seluruh situs, dengan jalur WhatsApp (+62 851-9099-8775) untuk pertanyaan cepat.',
    resultsEn: [
      'Complete 6-step online booking funnel (Product List → Details → Cart → Booking Details → Payment → Finish)',
      'Online payment via Visa, Mastercard, and PayPal with prices in 21 currencies (IDR + 20 international)',
      'Rich tour pages with Itinerary, Inclusion/Exclusion, Pick Up Area & Time, and a What To Bring checklist',
      'Full Day, Activities, Nusa Penida, and Private Car Charter catalogue with clear per-pax pricing',
      'Badges and trust pillars: Private Tour, Hotel Pickup, Minimum 2 Persons, and local insight',
      'Direct WhatsApp support line plus detailed guest testimonials for social proof',
    ],
    resultsId: [
      'Alur pemesanan online 6 tahap lengkap (Product List → Detail → Keranjang → Booking Details → Payment → Finish)',
      'Pembayaran online via Visa, Mastercard, dan PayPal dengan harga dalam 21 mata uang (IDR + 20 internasional)',
      'Halaman tour informatif dengan Itinerary, Inclusion/Exclusion, Pick Up Area & Time, dan ceklis What To Bring',
      'Katalog Full Day, Activities, Nusa Penida, dan Private Car Charter dengan harga per pax yang jelas',
      'Badge dan pilar kepercayaan: Private Tour, Hotel Pickup, Minimal 2 Orang, dan wawasan lokal',
      'Jalur dukungan WhatsApp langsung serta testimoni tamu untuk bukti sosial',
    ],
    liveUrl: 'https://balicharmingtours.com/',
  }),

  project({
    slug: 'bali-bruce-tours',
    name: 'Bali Bruce Tours',
    location: 'Denpasar, Bali',
    role: { en: 'Frontend & E-Commerce Developer', id: 'Frontend & E-Commerce Developer' },
    year: 2024,
    thumbnail: '/images/project/balibrucetour%20(1).png',
    gallery: [
      '/images/project/balibrucetour%20(1).png',
      '/images/project/balibrucetour%20(2).png',
      '/images/project/balibrucetour%20(3).png',
      '/images/project/balibrucetour%20(4).png',
      '/images/project/balibrucetour%20(5).png',
      '/images/project/balibrucetour%20(6).png',
    ],
    summaryEn: 'A private Bali and overland tour platform for Bali Bruce Tours, offering day tours, Nusa Penida, Mount Batur jeep and trekking, and Komodo/Wae Rebo/Kelimutu expeditions through an integrated 6-step online booking engine with Visa, Mastercard, and PayPal payment.',
    summaryId: 'Platform tour privat Bali dan overland untuk Bali Bruce Tours yang menawarkan day tour, Nusa Penida, Mount Batur jeep & trekking, hingga ekspedisi Komodo/Wae Rebo/Kelimutu melalui mesin pemesanan online 6 tahap dengan pembayaran Visa, Mastercard, dan PayPal.',
    detailEn: 'Bali Bruce Tours specialises in private Bali experiences and extended overland trips across Indonesia—Nusa Penida, Labuan Bajo & Komodo, Wae Rebo, Kelimutu, plus Mount Batur and a Bali–Gili fast boat service. The site is built around transparency and self-service booking.\n\nLike a full tour operator, it runs an integrated 6-step reservation engine (Product List → Product Details → Shopping Cart → Booking Details → Payment → Finish) with online payment via Visa, Mastercard, and PayPal. Each detail page lays out the Top Highlight, Itinerary, Notes, Inclusion, Exclusion, Pick Up Time & Area, What To Bring, and Important Information, with badges for Private Car, Hotel Pickup, Minimum 2 Persons, and Price. The catalogue covers Bali Full Day tours (Ubud Cultural & Nature, UNESCO World Heritage & Sunset, Gate of Heaven & East Bali, North & Central Bali, South Bali Cultural Sunset), Bali Activities (Ayung and Telaga Waja rafting, Ubud ATV, Mount Batur sunrise jeep and summit trekking, Lovina dolphin watching, horse riding, Benoa watersport), Nusa Penida day tours, express fast boat tickets to Gili Trawangan, and multi-day Labuan Bajo/Komodo cruise packages.\n\nA "Here Are 5 Reasons" section summarises why guests choose Bali Bruce Tours—professional local drivers and guides, a private clean fleet, flexible itineraries, transparent pricing with no hidden fees, and hassle-free all-in packages—while guest testimonials and a gallery build social proof. The site also requires guests to carry valid personal travel insurance before joining any tour. A WhatsApp line (+62 812-3715-5240) handles custom itinerary requests, and the site offers a multi-language switcher (English, German, French, Dutch, Japanese, Chinese, Arabic, and more).',
    detailId: 'Bali Bruce Tours mengkhususkan diri pada pengalaman privat di Bali serta perjalanan overland ke destinasi ikonik Indonesia—Nusa Penida, Labuan Bajo & Komodo, Wae Rebo, Kelimutu, plus Mount Batur dan layanan fast boat Bali–Gili. Situs ini dibangun dengan fokus transparansi dan pemesanan mandiri.\n\nSeperti tour operator lengkap, situs ini menjalankan mesin reservasi terintegrasi 6 tahap (Product List → Product Details → Shopping Cart → Booking Details → Payment → Finish) dengan pembayaran online via Visa, Mastercard, dan PayPal. Setiap halaman detail memuat Top Highlight, Itinerary, Notes, Inclusion, Exclusion, Pick Up Time & Area, What To Bring, dan Important Information, dengan badge Private Car, Hotel Pickup, Minimal 2 Orang, dan Harga. Katalognya mencakup tour Bali Full Day (Ubud Cultural & Nature, UNESCO World Heritage & Sunset, Gate of Heaven & East Bali, North & Central Bali, South Bali Cultural Sunset), Bali Activities (rafting Ayung & Telaga Waja, ATV Ubud, Mount Batur sunrise jeep & summit trekking, Lovina dolphin watching, horse riding, Benoa watersport), day tour Nusa Penida, tiket express fast boat ke Gili Trawangan, hingga paket cruise Labuan Bajo/Komodo multi-hari.\n\nBagian "Here Are 5 Reasons" merangkum alasan tamu memilih Bali Bruce Tours—supir dan pemandu lokal profesional, armada privat yang bersih, itinerary fleksibel, harga transparan tanpa biaya tersembunyi, dan paket all-in yang praktis—dilengkapi testimoni tamu dan galeri sebagai bukti sosial. Situs ini juga mewajibkan tamu membawa asuransi perjalanan pribadi yang valid sebelum mengikuti tour. Jalur WhatsApp (+62 812-3715-5240) menangani permintaan itinerary kustom, dan situsnya menyediakan pemilih multi-bahasa (Inggris, Jerman, Prancis, Belanda, Jepang, Mandarin, Arab, dan lainnya).',
    resultsEn: [
      'Integrated 6-step booking engine (Product List → Details → Cart → Booking Details → Payment → Finish)',
      'Online payment via Visa, Mastercard, and PayPal',
      'Rich detail pages: Itinerary, Inclusion/Exclusion, Pick Up Time & Area, What To Bring, Important Information',
      'Catalog spanning Full Day, Activities, Nusa Penida, Mount Batur jeep/trekking, and Komodo/Wae Rebo/Kelimutu expeditions',
      'Bali–Gili Trawangan fast boat tickets and multi-day overland cruise packages',
      '5-pillar trust section, guest testimonials, and a multi-language site switcher',
    ],
    resultsId: [
      'Mesin pemesanan online 6 tahap terintegrasi (Product List → Detail → Keranjang → Booking Details → Payment → Finish)',
      'Pembayaran online via Visa, Mastercard, dan PayPal',
      'Halaman detail informatif: Itinerary, Inclusion/Exclusion, Pick Up Time & Area, What To Bring, Important Information',
      'Katalog Full Day, Activities, Nusa Penida, Mount Batur jeep/trekking, hingga ekspedisi Komodo/Wae Rebo/Kelimutu',
      'Tiket fast boat Bali–Gili Trawangan dan paket cruise overland multi-hari',
      'Bagian kepercayaan 5 pilar, testimoni tamu, dan pemilih multi-bahasa',
    ],
    liveUrl: 'https://balibrucetours.com/',
  }),

  project({
    slug: 'kakluna-bali-trans',
    name: 'Kakluna Bali Trans',
    location: 'Denpasar, Bali',
    role: { en: 'Frontend & Web Developer', id: 'Frontend & Web Developer' },
    year: 2024,
    thumbnail: '/images/project/kakluna%20(1).png',
    gallery: [
      '/images/project/kakluna%20(1).png',
      '/images/project/kakluna%20(2).png',
      '/images/project/kakluna%20(3).png',
      '/images/project/kakluna%20(4).png',
      '/images/project/kakluna%20(5).png',
      '/images/project/kakluna%20(6).png',
    ],
    summaryEn: 'An island transport and Ngurah Rai Airport transfer website for Kak Luna Bali Trans, organising airport pickups into three colour-coded coverage zones, a transparent per-car fleet rate list (Avanza to Alphard, HiAce, Elf), and a full catalogue of Full Day, Activities, and Nusa Penida tours—backed by 204 guest reviews.',
    summaryId: 'Website transportasi pulau dan antar-jemput Bandara Ngurah Rai milik Kak Luna Bali Trans, dengan pembagian zona jemput bandara berkode warna, daftar tarif armada per mobil yang transparan (Avanza hingga Alphard, HiAce, Elf), serta katalog lengkap tour Full Day, Activities, dan Nusa Penida—didukung 204 ulasan tamu.',
    detailEn: 'Kak Luna Bali Trans is a local Bali transport and tour operator built around three services: airport transfers, full-day sightseeing, and activity and island tours. It positions itself as "crafted by locals", with authentic insights, customised trips, dedicated care, and island expertise.\n\nAirport transfers are organised into three clearly explained, colour-coded coverage zones—Zone 1 (Green) for accommodation closest to Ngurah Rai airport with the quickest transfer times, Zone 2 (Blue) for mid-range destinations further out, and Zone 3 (Orange) for the island\'s furthest, most remote escapes—so travellers immediately understand which fixed rate applies to them.\n\nThe fleet is presented with transparent per-car starting prices and passenger capacity: Toyota Avanza (5 pax, IDR 650K), Toyota Reborn (6 pax, IDR 950K), Toyota Fortuner (6 pax, IDR 1.200K), Toyota Hiace (up to 14 pax, IDR 1.300K), the luxury Toyota Alphard (6 pax, IDR 3.000K), and the Isuzu Elf Short (12–13 pax). Each charter runs up to 10 hours with unlimited fuel and mileage, no deposit, and cash payment when meeting the driver.\n\nBeyond transfers, the site catalogues Full Day, Activities, and Nusa Penida tours with published starting prices—such as the Bali Bedugul & Tanah Lot Sunset Tour, Kintamani Volcano & Cultural Heritage Tour, South Bali Cultural & Coastal Wonders Tour, Ubud Countryside Cycling Tour, the ATV Quad Bike and combo tours, Benoa Watersport, River Tubing, and the Nusa Penida East/West and Manta snorkeling combinations. Trust is reinforced through a "5.0 Excellent" rating based on 204 guest reviews, punctual airport pick-ups, professional local drivers, a private clean fleet, flexible itineraries, and transparent pricing with no hidden fees. A dedicated WhatsApp line keeps the booking process to a single conversation.',
    detailId: 'Kak Luna Bali Trans adalah operator transportasi dan tour lokal Bali yang dibangun di atas tiga layanan: antar-jemput bandara, tour full day, serta tour aktivitas dan antar pulau. Brand ini memposisikan diri sebagai "crafted by locals", dengan wawasan otentik, perjalanan yang bisa dikustomisasi, pelayanan penuh, dan keahlian tentang pulau.\n\nAntar-jemput bandara dibagi ke dalam tiga zona cakupan berkode warna yang dijelaskan gamblang—Zone 1 (Green) untuk akomodasi terdekat dengan Bandara Ngurah Rai dengan waktu tempuh tercepat, Zone 2 (Blue) untuk destinasi jarak menengah, dan Zone 3 (Orange) untuk wilayah paling jauh dan terpencil—sehingga wisatawan langsung paham tarif tetap mana yang berlaku untuk mereka.\n\nDaftar armadanya disajikan dengan harga mulai per mobil dan kapasitas penumpang yang transparan: Toyota Avanza (5 penumpang, IDR 650K), Toyota Reborn (6, IDR 950K), Toyota Fortuner (6, IDR 1.200K), Toyota Hiace (hingga 14, IDR 1.300K), Toyota Alphard mewah (6, IDR 3.000K), dan Isuzu Elf Short (12–13). Setiap sewa mencakup hingga 10 jam tanpa batas jarak dan bahan bakar, tanpa deposit, dan pembayaran tunai saat bertemu supir.\n\nSelain transfer, situs ini mengatalogkan tour Full Day, Activities, dan Nusa Penida dengan harga mulai yang tercantum—seperti Bali Bedugul & Tanah Lot Sunset Tour, Kintamani Volcano & Cultural Heritage Tour, South Bali Cultural & Coastal Wonders Tour, Ubud Countryside Cycling Tour, paket ATV Quad Bike dan kombinasinya, Benoa Watersport, River Tubing, hingga kombinasi Nusa Penida East/West dan Manta snorkeling. Kepercayaan diperkuat rating "5.0 Excellent" berdasarkan 204 ulasan tamu, penjemputan bandara tepat waktu, supir lokal profesional, armada privat yang bersih, itinerary fleksibel, dan harga transparan tanpa biaya tersembunyi. Satu jalur WhatsApp khusus membuat proses pemesanan cukup dalam satu percakapan.',
    resultsEn: [
      'Three colour-coded airport coverage zones (Zone 1 Green, Zone 2 Blue, Zone 3 Orange) with clear fixed rates',
      'Transparent per-car fleet pricing: Avanza, Reborn, Fortuner, Hiace, Alphard, and Elf with passenger capacity',
      'Full catalogue of Full Day, Activities, and Nusa Penida tours with published starting prices',
      '10-hour charter with unlimited fuel and mileage, no deposit, and cash payment on arrival',
      '5.0 "Excellent" rating backed by 204 verified guest reviews',
      'One-tap WhatsApp booking and consultation for personalised itineraries',
    ],
    resultsId: [
      'Tiga zona cakupan bandara berkode warna (Zone 1 Green, Zone 2 Blue, Zone 3 Orange) dengan tarif tetap yang jelas',
      'Tarif armada per mobil transparan: Avanza, Reborn, Fortuner, Hiace, Alphard, dan Elf lengkap kapasitas penumpang',
      'Katalog lengkap tour Full Day, Activities, dan Nusa Penida dengan harga mulai yang tercantum',
      'Sewa 10 jam tanpa batas jarak & bahan bakar, tanpa deposit, bayar tunai saat tiba',
      'Rating 5.0 "Excellent" berdasarkan 204 ulasan tamu terverifikasi',
      'Pemesanan dan konsultasi sekali klik via WhatsApp untuk itinerary yang dipersonalisasi',
    ],
    liveUrl: 'https://kaklunabalitrans.com/',
  }),

  project({
    slug: 'maikebali-tour',
    name: 'Maikebali Tour',
    location: 'Ubud, Bali',
    role: { en: 'Frontend & Web Developer', id: 'Frontend & Web Developer' },
    year: 2024,
    thumbnail: '/images/project/maikebalitour6.png',
    gallery: [
      '/images/project/maikebalitour6.png',
      '/images/project/maikebalitour1%20(2).png',
      '/images/project/maikebalitour1%20(3).png',
      '/images/project/maikebalitour1%20(4).png',
      '/images/project/maikebalitour1%20(1).png',
      '/images/project/maikebalitour7.png',
    ],
    summaryEn: 'A local Bali tour operator platform for Mai Kebali Tour, combining a full online booking engine—live travel calendar, group size, hotel pick-up add-on, and card, PayPal, or bank transfer checkout—with full-day, spiritual, cycling, street-food, wedding, and Nusa Penida catalogue.',
    summaryId: 'Platform operator tur lokal Mai Kebali Tour yang memadukan mesin pemesanan online lengkap—kalender tanggal live, jumlah peserta, tambahan antar-jemput hotel, dan pembayaran kartu, PayPal, atau transfer bank—dengan katalog full day, spiritual, cycling, street food, pernikahan Bali, hingga Nusa Penida.',
    detailEn: 'Mai Kebali Tour is a local tour operator based in Bali, founded by Ngurah Oka—a native Balinese born and raised in Ubud who graduated from a Tourism High School and brings more than 15 years of experience in the tourism industry. Under the motto "Customer Satisfaction is our Goal", the company designs curated experiences together with partner restaurants, activity providers, and travel services.\n\nThe site is built as a self-service booking platform rather than a brochure. A secure checkout flow lets travellers select a package, pick their travel date from a live calendar, enter group size, optionally add hotel pick-up, pay by credit card, PayPal, or local bank transfer, and receive instant booking confirmation together with itinerary updates—while a small deposit secures the date and the balance is settled at the end of the trip. WhatsApp remains available for custom itineraries and quick questions, so guests can choose the channel that suits them.\n\nThe catalogue is organised into clear categories—Bali Full Day Tour, Bali Activities Tour, Nusa Penida Tour, Spiritual Tour, Cycling Tour, Street Food Tour, Shore Excursion, and Balinese Wedding—so visitors can quickly find the experience that matches their trip. Signature itineraries are documented in detail with published starting prices, such as the Sala Sacred Waterfall Blessing & Customizable Tour, the Symbolic Balinese Wedding Ceremony at Puri Tegal Jaya, the Ubud Village Cycling tour through rice fields with a homemade Balinese lunch, the Kintamani morning and sunrise downhill cycling tours, the Lempuyang "Gate of Heaven" tour, the Jatiluwih UNESCO rice-terrace tour, and the Tanah Lot Temple & hidden waterfall tour.\n\nEach package lists what is included, its starting price, and practical highlights, while service guarantees—private car with driver, English-speaking drivers, hotel pickup, air-conditioned vehicles, flexible arrangements, 24/7 support, and secure payment options—are surfaced throughout the site. TripAdvisor guest reviews provide social proof, and a dedicated custom-tour flow lets travellers build their own itinerary.',
    detailId: 'Mai Kebali Tour adalah operator tur lokal yang berbasis di Bali, didirikan oleh Ngurah Oka—seorang Bali asli yang lahir dan besar di Ubud, lulusan SMK Pariwisata dengan pengalaman lebih dari 15 tahun di industri pariwisata. Dengan moto "Customer Satisfaction is our Goal", perusahaan ini merancang pengalaman terkurasi bersama restoran mitra, penyedia aktivitas, dan layanan travel lainnya.\n\nSitus ini dibangun sebagai platform pemesanan mandiri, bukan sekadar brosur. Alur checkout yang aman memungkinkan wisatawan memilih paket, menentukan tanggal perjalanan lewat kalender live, mengisi jumlah peserta, menambahkan antar-jemput hotel sebagai opsi, membayar dengan kartu kredit, PayPal, atau transfer bank lokal, lalu menerima konfirmasi pemesanan instan beserta pembaruan itinerary—dengan deposit kecil untuk mengunci tanggal dan pelunasan di akhir perjalanan. WhatsApp tetap tersedia untuk itinerary kustom dan pertanyaan cepat, sehingga tamu dapat memilih kanal yang paling nyaman.\n\nKatalognya ditata dalam kategori yang jelas—Bali Full Day Tour, Bali Activities Tour, Nusa Penida Tour, Spiritual Tour, Cycling Tour, Street Food Tour, Shore Excursion, dan Balinese Wedding—sehingga pengunjung dapat dengan cepat menemukan pengalaman yang sesuai. Paket andalan dijelaskan secara rinci lengkap dengan harga mulai, seperti Sala Sacred Waterfall Blessing & Customizable Tour, Upacara Pernikahan Bali simbolik di Puri Tegal Jaya, tur bersepeda Desa Ubud menembus sawah dengan makan siang Bali buatan rumah, tur sepeda menurun Kintamani (pagi & sunrise), tur Lempuyang "Gate of Heaven", tur sawah terasering Jatiluwih (situs UNESCO), serta tur Tanah Lot & air terjun tersembunyi.\n\nSetiap paket mencantumkan fasilitas yang termasuk, harga mulai, dan sorotan praktis, sementara jaminan layanan—mobil privat dengan supir, supir berbahasa Inggris, penjemputan hotel, kendaraan ber-AC, jadwal fleksibel, dukungan 24/7, serta opsi pembayaran yang aman—ditampilkan di seluruh situs. Ulasan tamu dari TripAdvisor menjadi bukti sosial, dan alur custom tour memungkinkan wisatawan menyusun itinerary sendiri.',
    resultsEn: [
      'Online booking engine with live travel calendar, group size, and optional hotel pick-up add-on',
      'Secure checkout via credit card, PayPal, or local bank transfer with instant booking confirmation',
      'Category-based catalog covering Full Day, Activities, Nusa Penida, Spiritual, Cycling, Street Food, Shore Excursion, & Wedding tours',
      'Detailed signature itineraries such as the Sala Sacred Waterfall Blessing and the Puri Tegal Jaya Balinese wedding ceremony',
      'Transparent inclusions and published starting prices alongside a "Request a Quote" flow for custom packages',
      'Local operator credibility backed by 15+ years of experience and TripAdvisor guest reviews',
    ],
    resultsId: [
      'Mesin pemesanan online dengan kalender tanggal live, jumlah peserta, dan opsi tambahan antar-jemput hotel',
      'Checkout aman via kartu kredit, PayPal, atau transfer bank lokal dengan konfirmasi pemesanan instan',
      'Katalog berbasis kategori: Full Day, Activities, Nusa Penida, Spiritual, Cycling, Street Food, Shore Excursion, & Wedding',
      'Itinerari andalan yang rinci seperti Sala Sacred Waterfall Blessing dan upacara pernikahan Bali di Puri Tegal Jaya',
      'Fasilitas dan harga mulai yang transparan, serta alur "Request a Quote" untuk paket kustom',
      'Kredibilitas operator lokal dengan pengalaman 15+ tahun dan ulasan tamu TripAdvisor',
    ],
    liveUrl: 'https://maikebalitour.com/',
  }),

  project({
    slug: 'ubud-day-trip',
    name: 'Ubud Day Trip',
    location: 'Ubud, Bali',
    role: { en: 'Web Developer', id: 'Web Developer' },
    year: 2026,
    liveUrl: 'https://ubuddaytrip.com/',
  }),
];

/** Proyek dengan berkas aplikasi yang bisa diunduh pengunjung. */
export const downloadableProjects = projectsData.filter((p) => p.downloadUrl);

// Metadata ringan tetap bisa diimpor dari sini untuk kompatibilitas, tetapi
// komponen yang hanya butuh label kategori sebaiknya mengimpor
// `data/projectMeta` agar tidak ikut memuat data proyek.
export { appAccentVars, projectCategories, CATEGORY_LABELS, categoryLabel } from './projectMeta';

