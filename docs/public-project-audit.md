# Audit proyek publik

Audit awal: 2 Desember 2026, dengan bukti DOM dan skrip tersimpan di direktori sementara sesi. Pemeriksaan lanjutan: 3 Desember 2026. Browser Chromium terlihat, viewport situs 1440 × 1000. Cakupan data: **11** entri liveUrl non-private (termasuk chatbot), bukan 12. Entri mobile dan private tidak diubah.

## Hasil integrasi dan pengujian

- Integrasi akhir mencakup 79 JPEG terkurasi pada 11 situs, masing-masing 4–12 gambar, termasuk tampilan mobile situs bisnis dan empat scene chatbot. Turunan WebP card/detail dibuat dengan pipeline yang ada.
- 13 Desember 2026: entri `receipt-generator` diganti dengan ReceiptKu (https://receipt-ku.vercel.app/). Slug dipertahankan agar URL detail tetap stabil. Copy EN/ID ditulis langsung di `src/data/projects.js` dari dokumentasi aplikasi, dan override audit di `publicProjectCopy.js` dihapus. Galeri berisi 16 capture baru (desktop 1440 × 1000, mobile 390 × 844 pada 2x) yang menggantikan empat capture lama; aset `receipt generator1 (1–5)` beserta turunannya dihapus. `npm run images`, `npm run lint`, dan `npm run build` lulus.
- Alur booking Bali Charming Tours, Bali Bruce Tours, dan Mai Kebali Tour diperiksa pada mesin booking online enam tahap: Product List, Product Details, Shopping Cart, Booking Details, Payment, dan Finish. Charming dan Bruce diuji hingga layar Booking Details/Payment; halaman detail Mai diperiksa dengan tanggal reservasi dan harga IDR. Tidak ada data pribadi, reservasi, atau pembayaran yang dikirim.
- Copy EN/ID seluruh 11 proyek publik diganti melalui override terpisah `src/data/publicProjectCopy.js`. Pemetaan gambar ada di `src/data/publicProjectImages.js`; UI tidak diubah.
- Pada 3 Desember 2026, seluruh 11 deskripsi ditinjau ulang terhadap teks live dan disamakan panjangnya (detail EN 104–125 kata, ID 93–117 kata). Form reservasi Bali Play Golf dan Meru berada di halaman detail lapangan/kelas, bukan beranda; Kak Luna memakai daftar harga transfer per destinasi, bukan pembagian zona. Charming, Bruce, dan Mai memakai checkout online enam tahap; pada Mai 25 dari 30 halaman tur menautkan checkout, lima tur berbasis penawaran memakai WhatsApp, dan jalur WhatsApp langsung tetap tersedia.
- `npm run build` lulus, dengan peringatan ukuran chunk Three.js yang sudah ada.
- ESLint untuk ketiga file data yang disentuh lulus.
- Audit awal mencatat 44 kombinasi halaman detail (11 proyek × EN/ID × desktop 1440 dan mobile 390). Validasi ulang sesi lanjutan sempat gagal karena alamat localhost tidak sesuai binding IPv4, penantian networkidle, dan timeout klik Next. Retry memakai 127.0.0.1, load, serta aktivasi Next lewat keyboard. Hasil akhir dicatat di bagian validasi lanjutan.
- Link eksternal dibaca dari halaman; tidak menguji pengiriman WhatsApp maupun deploy produksi.
- Retry Bali Bruce (35 URL) dan Mai Kebali (34 URL) berhasil membaca semua URL dalam batch tersebut. Error awal adalah keterbatasan otomasi, bukan situs dinyatakan tidak tersedia.

## Validasi lanjutan

- Dua skrip pemeriksaan lokal selesai: seluruh 44 kombinasi detail EN/ID pada 1440 dan 390 piksel tanpa gambar rusak atau overflow horizontal. Galeri dibuka, Next diaktifkan lewat Enter, dan Escape dijalankan pada setiap kombinasi.
- Percobaan membuka `/projects` ternyata menuju 404, bukan halaman kartu. Pemeriksaan kartu diperbaiki ke `/#projects` pada mobile 390; 18 elemen gambar ditemukan dan screenshot diperiksa. Pemeriksaan ini juga menemukan ID `projects` ganda yang sudah ada; layout/source UI tidak disentuh. Pemeriksaan 44 kombinasi di atas berlaku untuk halaman detail, bukan seluruh kartu.
- `npm run images`, `npm run build`, serta ESLint ketiga file data lulus. Build masih memperingatkan ukuran chunk Three.js.
- Galeri terpasang menggunakan 79 gambar, dengan 5 layar alur booking pada masing-masing situs dengan mesin booking online. Beberapa capture tambahan disimpan sebagai bukti, bukan ditampilkan. Layout komponen tidak diubah.
- Cart dan layar Booking Details/Payment berhasil diamati pada Bali Charming Tours dan Bali Bruce Tours tanpa submit. Checkout Mai Kebali Tour diperiksa pada halaman detail produk dengan tanggal reservasi dan harga IDR, tanpa menambahkan item ke keranjang. Situs lain berakhir pada formulir permintaan, tautan WhatsApp, atau mesin booking pihak ketiga yang tidak diuji sampai transaksi.
- Mai Kebali Tour memakai checkout online enam tahap pada 25 dari 30 halaman tur; lima tur berbasis penawaran tetap lewat WhatsApp, dan header serta halaman kontak menyediakan jalur WhatsApp langsung. Harga pengalaman tertentu ditampilkan sebagai "Request a Quote".
- Deploy produksi belum diperiksa.

## Metode dan batas keselamatan

Halaman dibuka melalui browser nyata. Teks, tautan, dan kontrol DOM dibaca; screenshot merupakan tangkapan situs asli, bukan mockup. Pemeriksaan halaman inti mengikuti tautan navigasi dan detail yang ditemukan di beranda, bukan crawl seluruh artikel. Browser challenge awal berhasil lewat setelah menunggu. Beberapa kunjungan awal gagal karena evaluasi DOM terlalu cepat; kegagalan otomasi tidak membuktikan situs offline. Percobaan ulang dicatat terpisah.

Tidak ada booking, pembayaran, pesan WhatsApp, kontak, RSVP, pesan AI, login, atau data pribadi yang dikirim. Tautan WhatsApp dibaca tanpa membuka aplikasi atau menekan kirim. Label secure/instant payment pada situs tidak dianggap bukti keamanan atau pembayaran berfungsi. Backend, SEO, performa bisnis, dan hasil layanan tidak diverifikasi.

Foto dipilih dari hero, katalog, rincian, formulir, dan galeri. Pada pemeriksaan lanjutan, seluruh 11 beranda dibuka kembali pada 390 × 844 tanpa overflow horizontal terdeteksi. Capture mobile Ubud masih memperlihatkan intro sehingga tidak dimasukkan ke galeri. Chatbot memakai capture baru workspace, menu model, panel kuota yang selesai dimuat, dan mobile. Tidak ada percakapan baru yang dikirim. Contact sheet desktop dan mobile diperiksa secara visual.

## bali-bruce-tours

Situs: https://balibrucetours.com/

### URL yang diperiksa

- https://balibrucetours.com/ : konten dibaca
- https://balibrucetours.com/about-bali-bruce-tours/ : konten dibaca
- https://balibrucetours.com/tour-packages/ : konten dibaca
- https://balibrucetours.com/bali-activities-tour/ : konten dibaca
- https://balibrucetours.com/bali-watersport-benoa/ : konten dibaca
- https://balibrucetours.com/bali-beach-sunrise-horse-riding-adventure/ : konten dibaca
- https://balibrucetours.com/lovina-sunrise-dolphin-watching-snorkeling-tour/ : konten dibaca
- https://balibrucetours.com/mount-batur-sunrise-jeep-exploration/ : konten dibaca
- https://balibrucetours.com/mount-batur-summit-sunrise-trekking/ : konten dibaca
- https://balibrucetours.com/ayung-white-water-rafting/ : konten dibaca
- https://balibrucetours.com/ubud-atv-adventure-ride/ : konten dibaca
- https://balibrucetours.com/telaga-waja-river-rafting/ : konten dibaca
- https://balibrucetours.com/bali-full-day-tour/ : konten dibaca
- https://balibrucetours.com/south-bali-cultural-sunset-tour/ : konten dibaca
- https://balibrucetours.com/north-central-bali-scenic-highlights/ : konten dibaca
- https://balibrucetours.com/gate-of-heaven-east-bali-tour/ : konten dibaca
- https://balibrucetours.com/unesco-world-heritage-sunset-tour/ : konten dibaca
- https://balibrucetours.com/ubud-cultural-nature-tour/ : konten dibaca
- https://balibrucetours.com/nusa-penida-tour/ : konten dibaca
- https://balibrucetours.com/east-nusa-penida-full-day-tour/ : konten dibaca
- https://balibrucetours.com/west-nusa-penida-explorer-snorkeling-adventure/ : konten dibaca
- https://balibrucetours.com/west-nusa-penida-full-day-tours/ : konten dibaca
- https://balibrucetours.com/express-fast-boat-ticket-bali-gili-trawangan/ : konten dibaca
- https://balibrucetours.com/category/fast-boat-tickets/ : konten dibaca
- https://balibrucetours.com/labuan-bajo-komodo-tour/ : konten dibaca
- https://balibrucetours.com/wae-rebo-tour-2-days-1-night/ : konten dibaca
- https://balibrucetours.com/kelimutu-tour-2-day-1-night/ : konten dibaca
- https://balibrucetours.com/komodo-tour-from-labuan-bajo-2-days-1-night/ : konten dibaca
- https://balibrucetours.com/private-komodo-tour-cruise-from-bali-4-days-3-nights/ : konten dibaca
- https://balibrucetours.com/2-day-komodo-getaway-departing-from-bali/ : konten dibaca
- https://balibrucetours.com/one-day-ultimate-komodo-escape-from-bali/ : konten dibaca
- https://balibrucetours.com/komodo-grand-voyage-4-days-from-lombok/ : konten dibaca
- https://balibrucetours.com/bali-bruce-tours-gallery/ : konten dibaca
- https://balibrucetours.com/contact-bali-bruce-tours/ : konten dibaca
- https://balibrucetours.com/terms-condition/ : konten dibaca

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- 15 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.
- Mesin booking: `https://bes.hybridbooking.com/balibrucetours/booking/rsv/detail/RCE9661/Bali-Watersport-Benoa/?470520cc6beb7f3c166d1240ce245f41` (dialihkan ke `besact.hybridbooking.com`). Bilah tahap: Product List → Product Details → Shopping Cart → Booking Details → Payment → Finish.
- Tanggal 2026-12-04 dipilih. Kalender menampilkan Package A–F dengan tarif harian; Package A IDR 1.200.000/pax. Dua peserta ditambahkan, total keranjang IDR 2.400.000.
- Keranjang berisi tanggal, paket, jumlah peserta, layanan penjemputan opsional, dan tombol Proceed to Checkout. Layar Booking Details/Payment menampilkan formulir nama, email, negara, telepon, serta pilihan pembayaran. Formulir dibiarkan kosong dan tidak dikirim.
- Konfirmasi, ketersediaan real-time, pemrosesan pembayaran, dan email tidak diuji.

### Bukti tampilan

- `public/images/project/web/audit-bali-bruce-tours-bali-activities-tour.jpg`
- `public/images/project/web/audit-bali-bruce-tours-bali-beach-sunrise-horse-riding-adventure.jpg`
- `public/images/project/web/audit-bali-bruce-tours-bali-watersport-benoa.jpg`
- `public/images/project/web/audit-bali-bruce-tours-booking-calendar.jpg`
- `public/images/project/web/audit-bali-bruce-tours-booking-cart.jpg`
- `public/images/project/web/audit-bali-bruce-tours-booking-detail.jpg`
- `public/images/project/web/audit-bali-bruce-tours-booking-details.jpg`
- `public/images/project/web/audit-bali-bruce-tours-booking-price.jpg`
- `public/images/project/web/audit-bali-bruce-tours-home.jpg`
- `public/images/project/web/audit-bali-bruce-tours-tour-packages.jpg`

## bali-charming-tours

Situs: https://balicharmingtours.com/

### URL yang diperiksa

- https://balicharmingtours.com/ : konten dibaca
- https://balicharmingtours.com/about-us-2/ : konten dibaca
- https://balicharmingtours.com/bali-full-day-tour/ : konten dibaca
- https://balicharmingtours.com/nusa-penida-tour/ : konten dibaca
- https://balicharmingtours.com/bali-activities-tour/ : konten dibaca
- https://balicharmingtours.com/private-car-charter/ : konten dibaca
- https://balicharmingtours.com/gallery/ : kunjungan tidak selesai; page.goto: Timeout 35000ms exceeded.
- https://balicharmingtours.com/terms-conditions/ : konten dibaca
- https://balicharmingtours.com/contact-us/ : konten dibaca
- https://balicharmingtours.com/nusa-penida-mix-trip-east-and-west/ : konten dibaca
- https://balicharmingtours.com/west-nusa-penida-manta-snorkeling-tour/ : konten dibaca
- https://balicharmingtours.com/nusa-penida-west-coast-highlights-tour/ : konten dibaca
- https://balicharmingtours.com/east-nusa-penida-discovery-tour/ : konten dibaca
- https://balicharmingtours.com/bali-double-thrill-atv-rafting-swing-combo/ : konten dibaca
- https://balicharmingtours.com/ubud-cycling-countryside-tour/ : konten dibaca
- https://balicharmingtours.com/kintamani-volcano-nature-full-day-tour/ : konten dibaca
- https://balicharmingtours.com/ubud-cultural-rice-terrace-swing-full-day-tour/ : konten dibaca
- https://balicharmingtours.com/lovina-dolphin-watching-north-bali-scenic-tour/ : konten dibaca
- https://balicharmingtours.com/bali-river-tubing-adventure-tour/ : konten dibaca
- https://balicharmingtours.com/the-best-of-bedugul-majestic-tanah-lot-tour/ : konten dibaca
- https://balicharmingtours.com/ubud-scenic-highlights-waterfall-tour/ : konten dibaca
- https://balicharmingtours.com/south-bali-cultural-sunset-wonders-tour/ : konten dibaca
- https://balicharmingtours.com/gate-of-heaven-east-bali-wonders-tour/ : konten dibaca
- https://balicharmingtours.com/blue-lagoon-snorkeling-atv-quad-bike-combo-tour/ : konten dibaca
- https://balicharmingtours.com/mount-batur-4wd-jeep-sunrise-tour/ : konten dibaca
- https://balicharmingtours.com/mount-batur-sunrise-hike-volcano-hot-spring-experience/ : konten dibaca

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- 5 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.
- Mesin booking: `https://bes.hybridbooking.com/balicharmingtours/booking/rsv/detail/BCR2314/Nusa-Penida-Mix-Trip-East-and-West/?470520cc6beb7f3c166d1240ce245f41` (dialihkan ke `besact.hybridbooking.com`). Bilah tahap: Product List → Product Details → Shopping Cart → Booking Details → Payment → Finish.
- Tanggal 2026-12-04 dipilih dari kalender ketersediaan; tarif IDR 1.170.000/pax, minimum 2 orang. Dua peserta dewasa ditambahkan dan total keranjang menjadi IDR 2.340.000.
- Keranjang menampilkan tanggal, produk, jumlah peserta, layanan penjemputan, total, dan tombol Proceed to Checkout. Layar Booking Details/Payment menampilkan formulir tamu serta pilihan kartu kredit, transfer ATM, Alfa, PayPal, OVO, QRIS, dan ShopeePay. Formulir dibiarkan kosong dan tidak dikirim.
- Konfirmasi, ketersediaan real-time, pemrosesan pembayaran, dan email tidak diuji.

### Bukti tampilan

- `public/images/project/web/audit-bali-charming-tours-bali-activities-tour.jpg`
- `public/images/project/web/audit-bali-charming-tours-booking-calendar.jpg`
- `public/images/project/web/audit-bali-charming-tours-booking-cart.jpg`
- `public/images/project/web/audit-bali-charming-tours-booking-detail.jpg`
- `public/images/project/web/audit-bali-charming-tours-booking-details.jpg`
- `public/images/project/web/audit-bali-charming-tours-booking-price.jpg`
- `public/images/project/web/audit-bali-charming-tours-home.jpg`
- `public/images/project/web/audit-bali-charming-tours-nusa-penida-mix-trip-east-and-west.jpg`
- `public/images/project/web/audit-bali-charming-tours-nusa-penida-tour.jpg`
- `public/images/project/web/audit-bali-charming-tours-private-car-charter.jpg`
- `public/images/project/web/audit-bali-charming-tours-west-nusa-penida-manta-snorkeling-tour.jpg`

## bali-play-golf

Situs: https://baliplaygolf.com/

### URL yang diperiksa

- https://baliplaygolf.com/ : konten dibaca
- https://baliplaygolf.com/full-packages/ : konten dibaca
- https://baliplaygolf.com/bukit-pandawa-golf/ : konten dibaca
- https://baliplaygolf.com/bali-handara-golf/ : konten dibaca
- https://baliplaygolf.com/new-kuta-golf-bali/ : konten dibaca
- https://baliplaygolf.com/about-us/ : konten dibaca
- https://baliplaygolf.com/contact-us/ : konten dibaca
- https://baliplaygolf.com/term-conditions/ : konten dibaca

### Langkah dan batas

- https://baliplaygolf.com/bukit-pandawa-golf/: Selected golfpackage: NEW KUTA GOLF
- https://baliplaygolf.com/bukit-pandawa-golf/: Selected date 2026-12-20
- https://baliplaygolf.com/bukit-pandawa-golf/: Set first participant count to 2
- Formulir tanggal ditemukan. Kolom identitas dibiarkan kosong; tidak menekan submit. Konfirmasi, email, pembayaran, dan stok waktu tidak diuji.
- 9 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.

### Bukti tampilan

- `public/images/project/web/audit-bali-play-golf-bali-handara-golf.jpg`
- `public/images/project/web/audit-bali-play-golf-booking-form.jpg`
- `public/images/project/web/audit-bali-play-golf-bukit-pandawa-golf.jpg`
- `public/images/project/web/audit-bali-play-golf-home.jpg`
- `public/images/project/web/audit-bali-play-golf-new-kuta-golf-bali.jpg`

## gungdev-ai-chatbot

Situs: https://gungdevchatbot.vercel.app/

### URL yang diperiksa

- https://gungdevchatbot.vercel.app/ : konten dibaca

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- Layar tamu, kuota, sidebar, saran prompt, dan kontrol model diamati. Klik model pada audit awal timeout. Pemeriksaan lanjutan berhasil membuka menu Otomatis dengan lima pilihan unggulan dan tombol Lihat semua model berlabel 27; ini bukan verifikasi eksekusi model. Panel Penggunaan & kuota dibuka dan selesai dimuat. Tidak mengirim pesan. Klaim provider, fallback, file processing, keamanan, dan keberhasilan ekspor dihapus dari copy yang ditampilkan.
- Screenshot baru: `audit-gungdev-ai-chatbot-workspace.jpg`, `audit-gungdev-ai-chatbot-models.jpg`, `audit-gungdev-ai-chatbot-usage.jpg`, dan `audit-gungdev-ai-chatbot-mobile.jpg` di `public/images/project/web/`.

### Bukti tampilan



## kakluna-bali-trans

Situs: https://kaklunabalitrans.com/

### URL yang diperiksa

- https://kaklunabalitrans.com/ : konten dibaca
- https://kaklunabalitrans.com/bali-fullday-tour/ : konten dibaca
- https://kaklunabalitrans.com/bali-activities-tour/ : konten dibaca
- https://kaklunabalitrans.com/nusa-penida-tour/ : konten dibaca
- https://kaklunabalitrans.com/airport-transfer/ : konten dibaca
- https://kaklunabalitrans.com/gallery/ : konten dibaca
- https://kaklunabalitrans.com/contact-us/ : konten dibaca
- https://kaklunabalitrans.com/bali-bedugul-tanah-lot-sunset-tour/ : konten dibaca
- https://kaklunabalitrans.com/bali-sacred-temples-heritage-tour/ : konten dibaca
- https://kaklunabalitrans.com/bali-dolphin-watching-coastal-tour/ : konten dibaca
- https://kaklunabalitrans.com/kintamani-volcano-cultural-heritage-tour/ : konten dibaca
- https://kaklunabalitrans.com/south-bali-cultural-coastal-wonders-tour/ : konten dibaca
- https://kaklunabalitrans.com/unesco-cultural-heritage-sunset-temple-tour/ : konten dibaca
- https://kaklunabalitrans.com/bali-atv-quad-bike-river-rafting-tour/ : konten dibaca
- https://kaklunabalitrans.com/bali-atv-quad-bike-cliff-swing-tour/ : konten dibaca
- https://kaklunabalitrans.com/ubud-countryside-cycling-tour/ : konten dibaca
- https://kaklunabalitrans.com/benoa-watersport-south-bali-beach-tour/ : konten dibaca
- https://kaklunabalitrans.com/bali-river-tubing-adventure/ : konten dibaca
- https://kaklunabalitrans.com/ubud-atv-quad-bike-adventure/ : konten dibaca
- https://kaklunabalitrans.com/nusa-penida-combination-east-west-island-tour/ : konten dibaca
- https://kaklunabalitrans.com/nusa-penida-scenic-east-island-exploration/ : konten dibaca
- https://kaklunabalitrans.com/ultimate-nusa-penida-west-island-tour/ : konten dibaca
- https://kaklunabalitrans.com/nusa-penida-manta-snorkeling-west-island-tour/ : konten dibaca
- https://kaklunabalitrans.com/tour-package/ : konten dibaca

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- 28 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.

### Bukti tampilan

- `public/images/project/web/audit-kakluna-bali-trans-airport-transfer.jpg`
- `public/images/project/web/audit-kakluna-bali-trans-bali-activities-tour.jpg`
- `public/images/project/web/audit-kakluna-bali-trans-bali-bedugul-tanah-lot-sunset-tour.jpg`
- `public/images/project/web/audit-kakluna-bali-trans-gallery.jpg`
- `public/images/project/web/audit-kakluna-bali-trans-home.jpg`
- `public/images/project/web/audit-kakluna-bali-trans-nusa-penida-tour.jpg`

## maikebali-tour

Situs: https://maikebalitour.com/

### URL yang diperiksa

- https://maikebalitour.com/ : konten dibaca
- https://maikebalitour.com/about-us/ : konten dibaca
- https://maikebalitour.com/bali-tour-package/ : konten dibaca
- https://maikebalitour.com/gallery/ : konten dibaca
- https://maikebalitour.com/terms-and-conditions/ : konten dibaca
- https://maikebalitour.com/articles/ : konten dibaca
- https://maikebalitour.com/contact-us/ : konten dibaca
- https://maikebalitour.com/sala-sacred-waterfall-blessing-customizable-tour/ : konten dibaca
- https://maikebalitour.com/balinese-wedding-ceremony/ : konten dibaca
- https://maikebalitour.com/ubud-cycling-tour-stone-carver-home-lunch/ : konten dibaca
- https://maikebalitour.com/first-timers-balinese-healer-mengening-cleansing/ : konten dibaca
- https://maikebalitour.com/private-priest-blessing-purification-at-a-temple/ : konten dibaca
- https://maikebalitour.com/kintamani-morning-downhill-cycling/ : konten dibaca
- https://maikebalitour.com/lempuyang-gate-of-heaven-tour-bali/ : konten dibaca
- https://maikebalitour.com/kintamani-sunrise-downhill-cycling-waterfall/ : konten dibaca
- https://maikebalitour.com/best-of-jatiluwih-scenic-rice-terrace-and-temple/ : konten dibaca
- https://maikebalitour.com/tanah-lot-temple-scenic-hidden-waterfall-tour/ : konten dibaca
- https://maikebalitour.com/bali-zoo-waterfall-and-temple-private-tour/ : konten dibaca
- https://maikebalitour.com/bali-bird-park-ubud-cultural-heritage-tour/ : konten dibaca
- https://maikebalitour.com/lovina-sunrise-dolphin-tour/ : konten dibaca
- https://maikebalitour.com/besakih-mother-temple-waterfall-tour/ : konten dibaca
- https://maikebalitour.com/uluwatu-tour-sunset-kecak-dance/ : konten dibaca
- https://maikebalitour.com/authentic-balinese-cooking-class-local-market-tour/ : konten dibaca
- https://maikebalitour.com/munduk-jungle-trek-lake-canoeing-tour/ : konten dibaca
- https://maikebalitour.com/benoa-water-sport-south-bali-discovery-tour/ : konten dibaca
- https://maikebalitour.com/morning-ubud-ayung-river-rafting-experience/ : konten dibaca
- https://maikebalitour.com/blue-lagoon-snorkeling-waterfall-tour/ : konten dibaca
- https://maikebalitour.com/ubud-atv-jungle-adventure-bali-bird-park/ : konten dibaca
- https://maikebalitour.com/west-nusa-penida-snorkeling-trip/ : konten dibaca
- https://maikebalitour.com/west-nusa-penida-tour/ : konten dibaca
- https://maikebalitour.com/ubud-night-street-food-tour/ : konten dibaca
- https://maikebalitour.com/denpasar-city-shore-excursion-from-benoa-port/ : konten dibaca
- https://maikebalitour.com/discover-ubud-private-shore-excursion-from-benoa-port/ : konten dibaca
- https://maikebalitour.com/cancellation-policy/ : konten dibaca
- https://besact.hybridbooking.com/maikebalitour/booking/rsv/detail/MKT3420/Kintamani-Morning-Downhill-Cycling-Waterfall : checkout online dibaca

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- 14 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.
- Katalog `bali-tour-package` memakai kolom pencarian dan delapan tab kategori. Kartu tur menampilkan harga awal atau ajakan penawaran.
- 25 dari 30 halaman tur menautkan Book Now ke checkout online dengan bilah enam tahap: Product List, Product Details, Shopping Cart, Booking Details, Payment, dan Finish. Halaman Kintamani menampilkan kolom Reserve Date, itinerary, serta harga dewasa IDR 950.000 dan anak IDR 400.000.
- Lima pengalaman berbasis penawaran, termasuk `balinese-wedding-ceremony`, tetap memakai WhatsApp dengan pesan permintaan penawaran. Header dan halaman kontak menyediakan jalur WhatsApp langsung.
- Checkout diperiksa pada halaman detail produk tanpa menambahkan item ke keranjang; konfirmasi dan pembayaran tidak diuji.

### Bukti tampilan

- `public/images/project/web/audit-maikebali-tour-bali-tour-package.jpg`
- `public/images/project/web/audit-maikebali-tour-balinese-wedding-ceremony.jpg`
- `public/images/project/web/audit-maikebali-tour-contact.jpg`
- `public/images/project/web/audit-maikebali-tour-gallery.jpg`
- `public/images/project/web/audit-maikebali-tour-home.jpg`
- `public/images/project/web/audit-maikebali-tour-quote-request.jpg`
- `public/images/project/web/audit-maikebali-tour-sala-sacred-waterfall-blessing-customizable-tour.jpg`
- `public/images/project/web/audit-maikebali-tour-tour-list.jpg`

## meru-jewelry-classes

Situs: https://merujewelryclasses.com/

### URL yang diperiksa

- https://merujewelryclasses.com/ : konten dibaca
- https://merujewelryclasses.com/packages/ : konten dibaca
- https://merujewelryclasses.com/intro-to-silversmithing-1-pax-jewelry-making-class/ : konten dibaca
- https://merujewelryclasses.com/couples-silversmithing-class-2-people/ : konten dibaca
- https://merujewelryclasses.com/family-package-4-people/ : konten dibaca
- https://merujewelryclasses.com/big-group-package-up-to-10-poeple/ : konten dibaca
- https://merujewelryclasses.com/brass-with-gold-plating/ : konten dibaca
- https://merujewelryclasses.com/intro-to-silversmithing-full-day-jewelry-making-class/ : konten dibaca
- https://merujewelryclasses.com/additional-gemstones/ : konten dibaca
- https://merujewelryclasses.com/additional-gold-plated/ : konten dibaca
- https://merujewelryclasses.com/gallery/ : konten dibaca
- https://merujewelryclasses.com/articles/ : konten dibaca
- https://merujewelryclasses.com/contact-us/ : konten dibaca

### Langkah dan batas

- https://merujewelryclasses.com/intro-to-silversmithing-1-pax-jewelry-making-class/: Selected silverclass: Intro to Silversmithing 1 Pax Jewelry Making Class
- https://merujewelryclasses.com/intro-to-silversmithing-1-pax-jewelry-making-class/: Selected activity: 09:00 AM
- https://merujewelryclasses.com/intro-to-silversmithing-1-pax-jewelry-making-class/: Selected date 2026-12-20
- https://merujewelryclasses.com/intro-to-silversmithing-1-pax-jewelry-making-class/: Set first participant count to 2
- Formulir tanggal ditemukan. Kolom identitas dibiarkan kosong; tidak menekan submit. Konfirmasi, email, pembayaran, dan stok waktu tidak diuji.
- 14 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.

### Bukti tampilan

- `public/images/project/web/audit-meru-jewelry-classes-booking-form.jpg`
- `public/images/project/web/audit-meru-jewelry-classes-brass-with-gold-plating.jpg`
- `public/images/project/web/audit-meru-jewelry-classes-couples-silversmithing-class-2-people.jpg`
- `public/images/project/web/audit-meru-jewelry-classes-family-package-4-people.jpg`
- `public/images/project/web/audit-meru-jewelry-classes-home.jpg`
- `public/images/project/web/audit-meru-jewelry-classes-intro-to-silversmithing-1-pax-jewelry-making-class.jpg`

## receipt-generator

Situs: https://receipt-ku.vercel.app/

### URL yang diperiksa

- https://receipt-ku.vercel.app/ : konten dibaca
- https://receipt-ku.vercel.app/ : tab Input data, Preview & Cetak, dan Pengaturan (enam sub-tab) dibuka

### Langkah dan batas

- Data uji diisi langsung di formulir: toko Kopi Senja, tiga barang, diskon Rp10.000, PB1 10%, biaya layanan 5%, bayar Rp200.000, total Rp162.150, kembalian Rp37.850. QR berisi https://kopisenja.id/menu, barcode aktif, nomor antrean A-012.
- Pratinjau kertas 58 mm dan 80 mm diambil, termasuk tema terang, tema gelap, dan tampilan seluler 390 px.
- Tiga struk disimpan untuk menampilkan riwayat, lalu formulir dikembalikan ke data uji. Tidak ada printer Bluetooth yang dihubungkan dan tidak ada cetak fisik, ekspor PNG, ekspor/impor JSON, maupun reset data yang dijalankan.
- Cetak ESC/POS, kompatibilitas Web Bluetooth, dan hasil ekspor gambar tidak diklaim teruji; bagian tersebut dijelaskan dari dokumentasi aplikasi.

### Bukti tampilan

- `public/images/project/web/audit-receipt-generator-preview.jpg`
- `public/images/project/web/audit-receipt-generator-summary.jpg`
- `public/images/project/web/audit-receipt-generator-store.jpg`
- `public/images/project/web/audit-receipt-generator-items.jpg`
- `public/images/project/web/audit-receipt-generator-payment.jpg`
- `public/images/project/web/audit-receipt-generator-footer.jpg`
- `public/images/project/web/audit-receipt-generator-paper-80.jpg`
- `public/images/project/web/audit-receipt-generator-dark-theme.jpg`
- `public/images/project/web/audit-receipt-generator-settings-theme.jpg`
- `public/images/project/web/audit-receipt-generator-settings-layout.jpg`
- `public/images/project/web/audit-receipt-generator-settings-content.jpg`
- `public/images/project/web/audit-receipt-generator-settings-paper.jpg`
- `public/images/project/web/audit-receipt-generator-settings-qr.jpg`
- `public/images/project/web/audit-receipt-generator-settings-history.jpg`
- `public/images/project/web/audit-receipt-generator-mobile.jpg`
- `public/images/project/web/audit-receipt-generator-mobile-preview.jpg`

## ubud-digital-creative

Situs: https://ubuddigitalcreative.artsyanaid.com/

### URL yang diperiksa

- https://ubuddigitalcreative.artsyanaid.com/ : konten dibaca
- https://ubuddigitalcreative.artsyanaid.com/portofolio/ : konten dibaca
- https://ubuddigitalcreative.artsyanaid.com/our-service/ : konten dibaca
- https://ubuddigitalcreative.artsyanaid.com/our-client/ : konten dibaca
- https://ubuddigitalcreative.artsyanaid.com/photo-studio/ : konten dibaca
- https://ubuddigitalcreative.artsyanaid.com/terms-and-condition/ : konten dibaca
- https://ubuddigitalcreative.artsyanaid.com/about-us/ : konten dibaca
- https://ubuddigitalcreative.artsyanaid.com/contact-us/ : konten dibaca

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- 5 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.

### Bukti tampilan

- `public/images/project/web/audit-ubud-digital-creative-home.jpg`
- `public/images/project/web/audit-ubud-digital-creative-portfolio.jpg`
- `public/images/project/web/audit-ubud-digital-creative-services.jpg`
- `public/images/project/web/audit-ubud-digital-creative-workflow.jpg`

## undangan-digital-sony-dan-dewi

Situs: https://nainvitation.my.id/sonyodandewi/

### URL yang diperiksa

- https://nainvitation.my.id/sonyodandewi/ : konten dibaca

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- Buka Undangan diklik; bagian mempelai, event, dan galeri dibuka. Buku tamu menampilkan “Busted!”. Tanggal kalender link berbeda dari tanggal acara yang tampil. Tidak menguji RSVP atau hadiah.

### Bukti tampilan

- `public/images/project/web/audit-undangan-digital-sony-dan-dewi-event.jpg`
- `public/images/project/web/audit-undangan-digital-sony-dan-dewi-galeri.jpg`
- `public/images/project/web/audit-undangan-digital-sony-dan-dewi-home.jpg`
- `public/images/project/web/audit-undangan-digital-sony-dan-dewi-mempelai.jpg`
- `public/images/project/web/audit-undangan-digital-sony-dan-dewi-opened.jpg`

## zeisa-spa-seminyak-bali

Situs: https://zeisaspaseminyakbali.com/

### URL yang diperiksa

- https://zeisaspaseminyakbali.com/ : konten dibaca
- https://zeisaspaseminyakbali.com/treatment/ : konten dibaca
- https://zeisaspaseminyakbali.com/gallery/ : konten dibaca
- https://zeisaspaseminyakbali.com/contact-zeisa-spa/ : kunjungan tidak selesai; page.goto: Timeout 35000ms exceeded.

### Langkah dan batas

- Navigasi dan tujuan tautan diperiksa. Tidak ada formulir transaksi yang dikirim.
- 24 variasi tautan WhatsApp ditemukan; tujuan dan teks awal dibaca, tanpa pengiriman.
- Pesan perawatan menyebut nama treatment, tidak selalu durasi/harga. Header dan konten memakai nomor WhatsApp berbeda; tujuan tidak diseragamkan oleh audit.

### Bukti tampilan

- `public/images/project/web/audit-zeisa-spa-seminyak-bali-gallery.jpg`
- `public/images/project/web/audit-zeisa-spa-seminyak-bali-home.jpg`
- `public/images/project/web/audit-zeisa-spa-seminyak-bali-massage-menu.jpg`
- `public/images/project/web/audit-zeisa-spa-seminyak-bali-packages.jpg`
- `public/images/project/web/audit-zeisa-spa-seminyak-bali-treatments.jpg`
