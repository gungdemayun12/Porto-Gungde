# ReceiptKu — Dokumentasi Lengkap, Arsitektur, & Rincian Fitur Aplikasi

**ReceiptKu** (dikembangkan dengan identitas *Powered by AGM Digital*) adalah aplikasi web (*Progressive Web App*) berbasis **React 19 + Vite 8** yang dirancang sebagai **pembuat struk kasir custom dan sistem cetak langsung ke printer thermal Bluetooth (`58 mm` & `80 mm`)**.

Aplikasi ini dibangun dengan filosofi **zero-server, privacy-first, dan offline-first**: seluruh data transaksi, profil toko, logo, pengaturan tampilan, hingga riwayat 100 struk disimpan sepenuhnya di perangkat pengguna (`localStorage`), tanpa akun, tanpa login, tanpa database server, dan tanpa biaya langganan.

---

## 1. Tujuan & Masalah Nyata yang Diselesaikan

1. **Menggantikan aplikasi POS berbayar bagi UMKM yang hanya butuh cetak struk:**
   Banyak warung, kafe, kedai minuman, laundry, toko buah, hingga loket tiket wisata tidak memerlukan sistem stok/akuntansi yang berat — mereka hanya butuh membuat struk rapi, fleksibel, dan bisa langsung dicetak ke printer thermal Bluetooth dari HP Android atau laptop.
2. **Mengatasi keterbatasan dialog cetak browser (`window.print`):**
   Mencetak struk kasir lewat dialog cetak browser sering memotong kertas secara tidak pas atau menyertakan header/footer browser. ReceiptKu berkomunikasi **langsung ke printer thermal** melalui **Web Bluetooth API** menggunakan protokol biner **ESC/POS**.
3. **Memberikan kebebasan kustomisasi penuh tanpa memaksa format baku:**
   Setiap kolom di formulir bersifat opsional, pajak dimulai dari `0%` (bukan langsung memaksa `11%`), semua 26 label teks di struk dapat diubah bahasanya langsung di tempat, dan pengguna bebas menambah baris penutup (*custom footer*) dengan perataan serta urutan sendiri.

---

## 2. Alur Kerja Pengguna (User Flow) & Struktur 3 Panel

Aplikasi dibagi menjadi **3 panel utama** (dipilih lewat tab di *app bar* maupun bilah navigasi bawah khusus mobile `.mobile-bar`):

1. **Panel 1 — Input Data (`step === 'input'`):**
   Formulir terstruktur yang terdiri dari 5 bagian (*Profil toko*, *Data transaksi & pelanggan*, *Barang dan jasa*, *Pembayaran & perhitungan*, *Penutup struk*). Perubahan data otomatis tersimpan ke `localStorage` dengan *debounce* `350 ms`.
2. **Panel 2 — Preview & Cetak (`step === 'preview'`):**
   Menampilkan pratinjau struk sesuai ukuran kertas asli, panel status & koneksi printer Bluetooth, tombol **`Cetak ke printer`**, tombol **`Simpan gambar PNG`**, ringkasan spesifikasi struk, serta pintasan keyboard **`Ctrl/Cmd + P`**.
   - **Smart Empty-State Preview:** Saat form masih kosong (`isReceiptEmpty()`), pratinjau otomatis menampilkan contoh struk lengkap (*Toko Berkah Jaya*) agar pengguna baru langsung memahami bentuk hasil akhirnya. Tombol **`Cetak ke printer`** memblokir pencetakan contoh kosong dan mengarahkan ke form input, sedangkan **`Simpan gambar PNG`** tetap diizinkan untuk keperluan uji desain.
3. **Panel 3 — Pengaturan (`step === 'settings'`):**
   Halaman konfigurasi mendalam yang dibagi ke dalam **6 sub-tab** (*Tampilan*, *Tata letak*, *Isi struk*, *Cetak & QR*, *Label*, *Riwayat & data*).

Navigasi antar panel menyimpan posisi scroll masing-masing tab (`scrollMemory`) sehingga pengguna yang berpindah dari *Input* ke *Preview* lalu kembali lagi akan mendarat di posisi gulir terakhirnya.

---

## 3. Arsitektur & Kecanggihan Teknis (*Engineering Highlights*)

### A. Arsitektur *Single Receipt Tree* (`src/lib/receipt.js`)
Alih-alih menulis logika tata letak struk secara terpisah untuk layar, gambar, dan printer (yang sering membuat perhitungan atau baris tidak sinkron), ReceiptKu membangun **satu pohon data (*node tree*)** melalui fungsi `buildReceipt({ header, items, bill, settings, totals, logoImage })`.

Jenis node yang dihasilkan meliputi:
- `logo`, `center`, `note`, `rule`, `kv`, `indent`, `between`, `tableHead`, `item`, `qr`, `barcode`, dan `emoticon`.

Satu pohon data ini dikonsumsi langsung oleh seluruh jalur keluaran:
- **Pratinjau Layar:** dirender menjadi DOM oleh `ReceiptPaper.jsx`.
- **Ekspor Gambar PNG:** dirender dari DOM yang sama oleh `receiptToPngBlob()` di `src/lib/output.js`.
- **Cetak Printer Thermal:** diterjemahkan menjadi aliran byte perintah **ESC/POS** oleh `buildEscPos()` di `src/lib/bluetooth.js`.

### B. Mesin ESC/POS & Komunikasi Web Bluetooth (`src/lib/bluetooth.js`)
Seluruh komunikasi perangkat keras ditangani murni di sisi klien tanpa driver tambahan:

1. **Manajemen Koneksi GATT (`PrinterConnection`):**
   - Menjaga satu koneksi Bluetooth aktif selama sesi halaman agar kasir tidak perlu melakukan *re-pairing* setiap kali mencetak.
   - Melakukan *auto-probing* terhadap **5 profil layanan GATT printer thermal** yang umum di pasaran (termasuk `000018f0-...`, `0000ff00-...`, `0000ffe0-...`, `49535343-...`, dan `e7810a71-...` seperti pada EPPOS, Xprinter, RPP02N, Goojprt, dan Iware), serta *fallback scan* ke semua karakteristik *writable* jika printer memakai UUID lain.
   - Mendeteksi dukungan `writeWithoutResponse` vs `writeValue` secara otomatis.
   - Memantau event `gattserverdisconnected` dan menyinkronkan indikator koneksi di header bar secara berkala.

2. **Chunked BLE Streaming & Anti-Buffer-Overflow:**
   - Perangkat BLE memiliki batas ukuran paket (*MTU*) yang ketat. Mengirim ratusan hingga ribuan byte sekaligus dapat membuat *buffer* internal printer kecil meluap dan cetakan terpotong di tengah.
   - `PrinterConnection.write()` memecah payload menjadi potongan **`100 byte` (`CHUNK = 100`)** dengan jeda terukur (`20 ms` untuk teks biasa dan `50 ms` saat mendeteksi header raster bitmap `GS v 0`), serta mengirimkan progres persentase (`0–100%`) ke UI secara *real-time*.

3. **Perintah ESC/POS Lengkap:**
   - **Lebar Karakter Fisik:** `58 mm` = **32 karakter/baris**, `80 mm` = **48 karakter/baris**. Fungsi `wrapText()`, `padBetween()`, dan `centerText()` menghitung perataan serta pembungkusan kata berdasarkan lebar kolom tersebut.
   - **Skala & Penekanan Teks:** Mendukung `ESC @` (init), `ESC a` (kiri/tengah/kanan), `ESC E` (bold), `ESC M` (Font A normal vs Font B kecil saat `fontSize <= 10`), dan `GS ! n` (`sizeNormal`, `sizeDoubleH`, `sizeDouble`, `sizeTriple`).
   - **Kontrol Ukuran Nama Toko Terpisah (`printSize` & `lockSize`):** Nama toko memiliki pemetaan skala cetak independen (`Normal` → `sizeNormal` + Bold, `Sedang` → `sizeDoubleH` + Bold, `Besar` → `sizeDouble` + Bold) sehingga tidak terpengaruh pengaturan ukuran huruf isi struk.
   - **Native QR Code (`GS ( k`):** Mencetak QR Model 2 langsung di printer dengan tingkat koreksi kesalahan (*L/M/Q/H*) dan ukuran modul yang tajam.
   - **Native Code128 Barcode (`GS k`):** Mencetak barcode Code128 lengkap dengan teks HRI di bawahnya.
   - **Rasterisasi Logo & Ikon ke Bitmap 1-Bit (`GS v 0`):**
     - `imageToBitmap()` menggambar logo ke `<canvas>`, menskalakan proporsional maksimal 60% lebar dot kertas (`384 dot` pada `58 mm`, `576 dot` pada `80 mm`), meratakan lebar ke kelipatan 8 bit, mengisi latar putih untuk PNG transparan, dan mengonversi luminansi piksel menjadi bitmap 1-bit hitam-putih (`GS v 0`).
     - `iconToBitmap()` menggambar ikon vektor (*smile, heart, coffee, thumb*) pada kanvas `48×48 px` memakai primitif Canvas 2D sebelum dikonversi ke `GS v 0`.
   - **Character Folding Aman CP437/CP850 (`toPrinterText`):** Printer thermal standar akan mencetak karakter sampah jika menerima simbol Unicode/emoji. Tabel `FOLD` otomatis mengubah simbol tipografi (`×`, `—`, `•`, `→`, `Rp`, dll.) dan puluhan emoji umum menjadi padanan ASCII yang terbaca (seperti `:)`, `<3`, `*`, `+1`).
   - **Pemotong Kertas & Laci Kasir:** Mendukung perintah potong kertas (`GS V 0x41 0x10`) dan pembuka laci kasir RJ11 (`ESC p`).

### C. Ekspor Gambar PNG 3x dengan CORS Font Embedding (`src/lib/output.js`)
- `receiptToPngBlob()` memakai `html-to-image` pada **`pixelRatio: 3`** dengan latar putih bersih dan tanpa bayangan kotak.
- **Solusi `SecurityError` Google Fonts:** `html-to-image` secara default membaca `document.styleSheets[i].cssRules`, yang diblokir browser untuk stylesheet lintas origin (Google Fonts CDN). `getFontEmbedCss()` mengambil CSS stylesheet tersebut langsung via `fetch(..., { mode: 'cors' })`, mengekstrak aturan `@font-face`, lalu menyisipkannya ke `fontEmbedCSS` agar jenis huruf struk tetap akurat di file PNG hasil unduhan.

### D. Pratinjau Skala Kertas Responsif (`ReceiptFit` di `src/components/ReceiptRail.jsx`)
- Lebar kertas struk di layar (`220 px` untuk `58 mm`, `300 px` untuk `80 mm`, `440 px` untuk `A5 / lebar`) tidak boleh mengecil secara CSS *flex/grid* karena akan merusak *line-wrapping* struk.
- `ReceiptFit` memantau ukuran kontainer dan isi struk menggunakan **`ResizeObserver`**, menghitung rasio `Math.min(1, avail / naturalWidth)`, lalu menerapkan `transform: scale(scale)` dengan `transformOrigin: 'top left'` sambil menjaga tinggi ruang kontainer (`inner.offsetHeight * scale`) agar guliran halaman tetap presisi di layar HP maupun desktop.

### E. Kalkulator Transaksi & Validasi (`src/lib/format.js`)
- **Urutan Hitungan Presisi (`computeTotals`):**
  1. Subtotal = jumlah seluruh `(qty * harga) - potongan per item` (potongan item mendukung nominal `Rp` atau `%` yang dibatasi maksimal sebesar harga kotor baris).
  2. Diskon nota (`Rp` atau `%`) dipotong dari subtotal.
  3. Biaya layanan (`Rp` atau `%`) dan Pajak (`Rp` atau `%`) dihitung dari nominal setelah diskon nota.
  4. Pembulatan (`roundToStep`) diterapkan di akhir ke kelipatan `Rp100`, `Rp500`, atau `Rp1.000`, dan selisih pembulatannya dicatat agar penjumlahan seluruh baris struk selalu sama persis dengan total akhir.
- **Konverter `terbilang()`:** Mengubah nominal angka bulat hingga skala **Triliun** menjadi kalimat terbilang Bahasa Indonesia baku.
- **Generator Kode Acak Murni:**
  - `generateReceiptNumber(prefix)` menghasilkan nomor berawalan bebas dengan digit angka acak murni (`PREFIX/6-angka/2-angka`, contoh: `DW/314427/85`) tanpa tanggal/jam.
  - `randomReceiptCode()` menghasilkan kode alfanumerik `XXXX-XXXX` menggunakan alfabet tanpa karakter mirip (`0/O`, `1/I/L`) agar mudah dibaca lisan maupun ditulis tangan.
  - `randomQrCode()` menghasilkan kode acak 12 karakter (`XXXX-XXXX-XXXX`).

### F. Persistensi Lokal, Migrasi, & PWA Offline-First (`src/lib/storage.js`, `public/sw.js`)
- Menyimpan seluruh sesi di `localStorage` (`nota-app-v2`), profil toko terpisah (`nota-profile-v2`), serta riwayat transaksi hingga **100 struk** (`nota-history-v2`).
- Memiliki fungsi migrasi satu kali (`migrateLegacy`) dari struktur lama `receipt-generator-v1` ke skema v2 agar data pengguna lama tidak hilang.
- **Service Worker (`public/sw.js`):** Menggunakan strategi *network-first* untuk navigasi HTML (fallback ke shell cache saat offline) dan *cache-first* untuk aset statis asal yang sama, sehingga aplikasi tetap bisa dibuka dan digunakan mencetak di toko yang sinyalnya lemah atau mati internet.
- **Pre-Paint Theme Script (`index.html`):** Membaca tema dari `localStorage` dan `prefers-color-scheme` sebelum React dimuat agar tidak terjadi kedipan terang/gelap (*FOUC*).

---

## 4. Rincian Lengkap Fitur per Bagian

### 1. Input Data — Profil Toko (`src/sections/StoreSection.jsx`)
- **Nama toko** (wajib saat cetak, maks. 60 karakter) + **Dropdown Ukuran Nama Toko** di sebelah kanannya (`Normal`, `Sedang`, `Besar`).
- **Teks di bawah nama toko** (`storeSubheading`, multi-baris, maks. 160 karakter): kolom bebas tanpa label untuk slogan, cabang, atau keterangan tambahan.
- **Alamat toko** (multi-baris, maks. 200 karakter).
- **Nomor telepon** & **Nomor telepon kedua** (validasi format telepon).
- **Email toko** (validasi format email), **Situs web** (validasi URL), dan **NPWP** (validasi 15 digit angka).
- **Baris tambahan di bawah alamat** (`headerExtra`, mendukung multi-baris dan otomatis deduplikasi baris kembar dengan alamat).
- **Logo toko:** Upload PNG/JPG maks. `2 MB` (disimpan sebagai Data URL), pilihan **4 bentuk** (*Kotak, Membulat, Bulat, Kapsul*), **3 ukuran** (*Kecil 64px, Sedang 96px, Besar 128px*), atau **Logo Teks** jika tidak memakai gambar.

### 2. Input Data — Transaksi & Pelanggan (`src/sections/TransactionSection.jsx`)
- **Nomor struk** + tombol **`Buat`** (format angka acak berawalan, mis. `INV/314427/85`) & **`Acak`** (kode huruf-angka acak), serta kolom **Awalan nomor** (maks. 8 huruf kapital).
- **Tanggal & waktu** (`datetime-local`) + tombol **`Sekarang`** untuk isi waktu saat ini.
- **Nama kasir** (maks. 40 karakter).
- **Jenis pesanan** (15 pilihan: *Makanan, Minuman, Buah, Sayur, Kue & Roti, Sembako, Obat & Kesehatan, Kosmetik, Pakaian, Elektronik, ATK, Jasa, Laundry, Retail, Lainnya*).
- **Nomor meja** (numerik maks. 2 digit) & **Tipe pesanan** (*Dine In, Take Away, Delivery, Drive Thru, Pick Up*).
- **Judul struk** (tercetak tebal di tengah, mis. `STRUK PEMBELIAN`).
- **Pelanggan:** Nama, Nomor HP (validasi nomor Indonesia), dan Alamat multi-baris.

### 3. Input Data — Barang dan Jasa (`src/sections/ItemsSection.jsx`)
- Tambah/hapus baris barang secara dinamis + ringkasan total baris otomatis.
- **Nama barang** (maks. 80 karakter).
- **Jumlah (`qty`)** dengan tombol stepper `-` / `+` atau ketik langsung (`1–9999`).
- **Satuan:** Opsi **`Tanpa satuan`** (mencetak mis. `1 × 20.000`) plus **33 pilihan satuan** yang dikelompokkan ke 6 kategori (*Satuan, Berat, Volume, Kemasan, Panjang, Jasa*).
- **Harga satuan** (`MoneyInput` dengan pemisah ribuan otomatis).
- **Detail lanjutan per barang (collapsible):** Potongan harga (`Rp` atau `%`), Kode SKU (otomatis huruf kapital), dan Catatan barang.

### 4. Input Data — Pembayaran & Perhitungan (`src/sections/PaymentSection.jsx`)
- **Diskon nota** (`Rp` / `%`), **Pajak** (`%` / `Rp`) + **Nama pajak custom** (mis. `PPN`, `PB1`), **Biaya layanan** (`%` / `Rp`) + nama layanan custom.
- **Pembulatan total** dengan pilihan kelipatan `Rp100`, `Rp500`, atau `Rp1.000`.
- **Metode pembayaran** (8 pilihan: *Tunai, Cash, QRIS, Kartu Debit, Kartu Kredit, Transfer Bank, E-Wallet, Bayar di Tempat*).
- **Uang dibayar** + tombol nominal cepat (**Uang pas** dan hingga 4 saran pecahan uang yang dihitung dinamis dari total tagihan).
- Perhitungan otomatis **Kembalian** atau peringatan **Kurang bayar**, serta sakelar **Cetak kalimat terbilang di struk**.

### 5. Input Data — Penutup Struk (`src/sections/FooterSection.jsx`)
- **Nomor antrean** (maks. 8 karakter) + tombol generator **`Acak`**.
- **Poin loyalitas**, **Media sosial**, **Kata sandi WiFi**, **Catatan** (multi-baris miring), dan **Footer standar** (multi-baris).
- **Baris footer bebas (`customLines`):** Tambah baris tanpa batas, atur **urutan naik/turun**, **perataan (Kiri / Tengah / Kanan)**, dan **Tebal (Bold)** per baris.
- **Ucapan terima kasih** dengan opsi aktif/nonaktif dan teks kustom.

### 6. Halaman Pengaturan — 6 Tab (`src/pages/SettingsPage.jsx`)
1. **Tampilan:** Tema aplikasi (*Terang, Gelap, Ikuti HP*), 5 pilihan font monospace (*Courier Prime, Space Mono, Inconsolata, Share Tech Mono, VT323*), ukuran huruf (`9–18 px`), ketebalan (`Normal, Tebal sedang, Tebal`), dan 5 warna tinta preset + *color picker* bebas.
2. **Tata Letak:** 4 gaya tata letak barang (*Klasik, Tabel, Ringkas, Tegas*) lengkap dengan *mini-preview* interaktif `58 mm` vs `80 mm`, serta 4 gaya garis pemisah (*Putus-putus, Ganda, Titik, Penuh*).
3. **Isi Struk:** 11 sakelar visibilitas bagian struk (*Kasir, Pelanggan, Jenis pesanan, Nomor meja, Dine In/Take Away, Metode pembayaran, Kembalian, Terbilang, SKU barang, Catatan barang, Logo toko*) + pengaturan ikon opsional (*Senyum, Hati, Kopi, Jempol*, posisi atas/bawah, warna).
4. **Cetak & QR:**
   - Ukuran kertas (`58 mm`, `80 mm`, `A5 / lebar`) & Margin kertas (`0–10 mm`).
   - **Kode QR:** Isi data + tombol **`Buat`** (kode acak), **Teks di atas QR** & **Teks di bawah QR** (multi-baris tanpa batas karakter), ukuran (`100 / 132 / 168 px`), tingkat koreksi (`L / M / Q / H`), warna QR, dan bingkai.
   - **Barcode:** Isi kode + tombol **`Acak`**, **Teks di atas barcode**, dan **Teks di bawah barcode**.
5. **Label Struk (`src/lib/labels.js`):** Ubah **26 label tercetak** di struk secara bebas (juga bisa diedit langsung lewat ikon pensil pada label di form input), dilengkapi tombol preset **Bahasa Indonesia (Bawaan)** dan **Bahasa Inggris** satu klik.
6. **Riwayat & Data:**
   - **Simpan profil toko** (agar data toko & pengaturan tetap terbawa saat klik *Transaksi baru*).
   - **Ekspor & Impor JSON** untuk backup/pindah perangkat.
   - **Riwayat 100 struk** dengan kolom pencarian (nomor struk, nama toko, pelanggan), filter tanggal (*Semua* / *Hari ini*), muat ulang ke form, dan hapus per item atau kosongkan semua.
   - **Reset semua data** dengan modal konfirmasi.

---

## 5. Tech Stack & Struktur Kode

- **Frontend:** React `19.2.7`, Vite `8.1.5`
- **Ikon:** `@fortawesome/react-fontawesome`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/free-brands-svg-icons`
- **QR & Ekspor Gambar:** `qrcode.react`, `html-to-image`
- **Integrasi Hardware:** Web Bluetooth API (ESC/POS)
- **Penyimpanan & Offline:** `localStorage`, Web App Manifest, Service Worker

```text
receipt-generator/
├── index.html                  # Shell HTML, pre-paint theme script, Google Fonts
├── public/
│   ├── manifest.webmanifest    # Konfigurasi PWA (standalone, ikon, tema)
│   ├── sw.js                   # Service worker offline-first
│   └── favicon.svg / logo.svg  # Ikon aplikasi
├── scripts/
│   └── make-icons.mjs          # Generator ikon PWA 192px & 512px
└── src/
    ├── App.jsx                 # State root, persistensi debounced, navigasi 3 tab, shortcut Ctrl+P
    ├── index.css & App.css     # Design system, token warna, dark mode, responsif & print CSS
    ├── components/
    │   ├── ui.jsx              # Komponen UI reusable (Field, TextInput, MoneyInput, Select, Check, Modal, Alert)
    │   ├── ReceiptPaper.jsx    # Perender DOM tunggal untuk pratinjau & ekspor PNG
    │   ├── ReceiptRail.jsx     # Panel Preview & Cetak + ReceiptFit (ResizeObserver scaling)
    │   └── BluetoothPanel.jsx  # UI koneksi printer Web Bluetooth & Uji Cetak
    ├── lib/
    │   ├── receipt.js          # buildReceipt(): pembangun satu pohon data struk
    │   ├── bluetooth.js        # PrinterConnection & buildEscPos(): driver ESC/POS Web Bluetooth
    │   ├── output.js           # receiptToPngBlob() 3x & buildPrinterPayload()
    │   ├── format.js           # Kalkulator, terbilang, validasi, generator kode acak, konstanta domain
    │   ├── labels.js           # 26 label kustom + preset ID/EN
    │   ├── placeholders.js     # Contoh struk awal saat form kosong
    │   └── storage.js          # Skema localStorage v2, migrasi v1, profil, riwayat 100 struk
    ├── sections/
    │   ├── StoreSection.jsx
    │   ├── TransactionSection.jsx
    │   ├── ItemsSection.jsx
    │   ├── PaymentSection.jsx
    │   └── FooterSection.jsx
    └── pages/
        └── SettingsPage.jsx    # Halaman pengaturan 6 tab
```
