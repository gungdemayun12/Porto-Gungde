const images = (slug, scenes) => {
  const gallery = [...scenes, ...(slug === 'ubud-digital-creative' ? [] : ['mobile'])].map((scene) => `/images/project/audit-${slug}-${scene}.jpg`);
  return { thumbnail: gallery[0], gallery };
};

export const publicProjectImages = {
  'gungdev-ai-chatbot': images('gungdev-ai-chatbot', ['workspace', 'models', 'usage']),
  'bali-bruce-tours': images('bali-bruce-tours', ['home', 'tour-packages', 'bali-activities-tour', 'bali-watersport-benoa', 'bali-beach-sunrise-horse-riding-adventure']),
  'maikebali-tour': images('maikebali-tour', ['home', 'bali-tour-package', 'gallery', 'balinese-wedding-ceremony', 'sala-sacred-waterfall-blessing-customizable-tour']),
  'bali-play-golf': images('bali-play-golf', ['home', 'bali-handara-golf', 'bukit-pandawa-golf', 'new-kuta-golf-bali', 'booking-form']),
  'bali-charming-tours': images('bali-charming-tours', ['home', 'nusa-penida-tour', 'bali-activities-tour', 'private-car-charter', 'nusa-penida-mix-trip-east-and-west', 'west-nusa-penida-manta-snorkeling-tour']),
  'kakluna-bali-trans': images('kakluna-bali-trans', ['home', 'airport-transfer', 'bali-activities-tour', 'nusa-penida-tour', 'bali-bedugul-tanah-lot-sunset-tour', 'gallery']),
  'meru-jewelry-classes': images('meru-jewelry-classes', ['home', 'intro-to-silversmithing-1-pax-jewelry-making-class', 'couples-silversmithing-class-2-people', 'family-package-4-people', 'brass-with-gold-plating', 'booking-form']),
  'ubud-digital-creative': images('ubud-digital-creative', ['home', 'services', 'portfolio', 'workflow']),
  'zeisa-spa-seminyak-bali': images('zeisa-spa-seminyak-bali', ['home', 'treatments', 'massage-menu', 'packages', 'gallery']),
  'receipt-generator': images('receipt-generator', ['preview', 'branding', 'transaction', 'items']),
  'undangan-digital-sony-dan-dewi': images('undangan-digital-sony-dan-dewi', ['home', 'opened', 'mempelai', 'event', 'galeri']),
};
