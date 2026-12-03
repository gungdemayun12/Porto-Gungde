const images = (slug, scenes) => {
  const allScenes = [...scenes, ...(slug === 'ubud-digital-creative' ? [] : ['mobile'])];
  const gallery = allScenes.map((scene) => `/images/project/audit-${slug}-${scene}.jpg`);
  const labels = {
    'home': ['Homepage', 'Halaman utama'],
    'mobile': ['Mobile layout', 'Tampilan seluler'],
    'workspace': ['Chat workspace', 'Ruang percakapan'],
    'models': ['Model selection', 'Pilihan model'],
    'usage': ['Usage information', 'Informasi penggunaan'],
    'booking-form': ['Reservation enquiry form', 'Formulir permintaan reservasi'],
    'booking-detail': ['Booking product details', 'Rincian produk pemesanan'],
    'booking-calendar': ['Date availability calendar', 'Kalender ketersediaan tanggal'],
    'booking-price': ['Participants and price total', 'Jumlah peserta dan total harga'],
    'booking-cart': ['Shopping cart and checkout total', 'Keranjang dan total checkout'],
    'booking-details': ['Booking details and payment options', 'Rincian pemesanan dan opsi pembayaran'],
    'tour-packages': ['Tour packages', 'Paket wisata'],
    'tour-list': ['Tour catalogue results', 'Hasil katalog tur'],
    'quote-request': ['Quote request and WhatsApp enquiry', 'Permintaan penawaran via WhatsApp'],
    'contact': ['Contact information', 'Informasi kontak'],
    'gallery': ['Photo gallery', 'Galeri foto'],
    'bali-tour-package': ['Bali tour packages', 'Paket wisata Bali'],
    'bali-activities-tour': ['Activities tour', 'Tur aktivitas'],
    'bali-watersport-benoa': ['Watersport package', 'Paket olahraga air'],
    'bali-beach-sunrise-horse-riding-adventure': ['Horse riding tour', 'Tur berkuda pantai'],
    'balinese-wedding-ceremony': ['Wedding ceremony package', 'Paket pernikahan adat'],
    'sala-sacred-waterfall-blessing-customizable-tour': ['Sacred waterfall tour', 'Tur air terjun suci'],
    'bali-handara-golf': ['Handara golf course', 'Lapangan golf Handara'],
    'bukit-pandawa-golf': ['Bukit Pandawa golf', 'Golf Bukit Pandawa'],
    'new-kuta-golf-bali': ['New Kuta golf', 'Golf New Kuta'],
    'nusa-penida-tour': ['Nusa Penida tour', 'Tur Nusa Penida'],
    'private-car-charter': ['Private car charter', 'Sewa mobil pribadi'],
    'nusa-penida-mix-trip-east-and-west': ['East & West Nusa Penida', 'Nusa Penida timur & barat'],
    'west-nusa-penida-manta-snorkeling-tour': ['Manta snorkeling tour', 'Tur snorkeling manta'],
    'airport-transfer': ['Airport transfer', 'Antar-jemput bandara'],
    'bali-bedugul-tanah-lot-sunset-tour': ['Bedugul sunset tour', 'Tur sunset Bedugul'],
    'intro-to-silversmithing-1-pax-jewelry-making-class': ['Silver class', 'Kelas perak'],
    'couples-silversmithing-class-2-people': ['Couples class', 'Kelas pasangan'],
    'family-package-4-people': ['Family package', 'Paket keluarga'],
    'brass-with-gold-plating': ['Gold plating class', 'Kelas lapis emas'],
    'services': ['Service overview', 'Ringkasan layanan'],
    'selected-work': ['Selected work', 'Pilihan karya'],
    'founder': ['Meet the founder', 'Tentang pendiri'],
    'portfolio': ['Portfolio gallery', 'Galeri portofolio'],
    'workflow': ['Working process', 'Proses kerja'],
    'treatments': ['Treatment selection', 'Pilihan perawatan'],
    'massage-menu': ['Massage menu', 'Menu pijat'],
    'packages': ['Spa packages', 'Paket spa'],
    'preview': ['Receipt preview', 'Pratinjau kuitansi'],
    'branding': ['Business branding', 'Identitas usaha'],
    'transaction': ['Transaction details', 'Rincian transaksi'],
    'items': ['Receipt items', 'Item kuitansi'],
    'opened': ['Opened invitation', 'Isi undangan'],
    'mempelai': ['The couple', 'Mempelai'],
    'event': ['Event details', 'Rincian acara'],
    'galeri': ['Wedding gallery', 'Galeri pernikahan'],
  };
  const galleryCaptions = allScenes.map(scene => {
    const fallbackEn = scene.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    const fallbackId = scene.replace(/-/g, ' ');
    const [en, id] = labels[scene] || [`${fallbackEn}: package details`, `${fallbackId}: rincian paket`];
    return { en, id };
  });
  return { thumbnail: gallery[0], gallery, galleryCaptions };
};

export const publicProjectImages = {
  'gungdev-ai-chatbot': images('gungdev-ai-chatbot', ['workspace', 'models', 'usage']),
  'bali-bruce-tours': images('bali-bruce-tours', ['home', 'tour-packages', 'bali-activities-tour', 'bali-watersport-benoa', 'bali-beach-sunrise-horse-riding-adventure', 'booking-detail', 'booking-calendar', 'booking-price', 'booking-cart', 'booking-details']),
  'maikebali-tour': images('maikebali-tour', ['home', 'bali-tour-package', 'tour-list', 'gallery', 'balinese-wedding-ceremony', 'sala-sacred-waterfall-blessing-customizable-tour', 'quote-request', 'contact']),
  'bali-play-golf': images('bali-play-golf', ['home', 'bali-handara-golf', 'bukit-pandawa-golf', 'new-kuta-golf-bali', 'booking-form']),
  'bali-charming-tours': images('bali-charming-tours', ['home', 'nusa-penida-tour', 'bali-activities-tour', 'private-car-charter', 'nusa-penida-mix-trip-east-and-west', 'west-nusa-penida-manta-snorkeling-tour', 'booking-detail', 'booking-calendar', 'booking-price', 'booking-cart', 'booking-details']),
  'kakluna-bali-trans': images('kakluna-bali-trans', ['home', 'airport-transfer', 'bali-activities-tour', 'nusa-penida-tour', 'bali-bedugul-tanah-lot-sunset-tour', 'booking-form']),
  'meru-jewelry-classes': images('meru-jewelry-classes', ['home', 'intro-to-silversmithing-1-pax-jewelry-making-class', 'couples-silversmithing-class-2-people', 'family-package-4-people', 'brass-with-gold-plating', 'booking-form']),
  'ubud-digital-creative': images('ubud-digital-creative', ['home', 'services', 'selected-work', 'founder', 'portfolio', 'workflow']),
  'zeisa-spa-seminyak-bali': images('zeisa-spa-seminyak-bali', ['home', 'treatments', 'massage-menu', 'packages', 'booking-form']),
  'receipt-generator': images('receipt-generator', ['preview', 'branding', 'transaction', 'items']),
  'undangan-digital-sony-dan-dewi': images('undangan-digital-sony-dan-dewi', ['home', 'opened', 'mempelai', 'event', 'galeri']),
};
