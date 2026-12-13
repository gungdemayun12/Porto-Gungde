/**
 * Hero — editorial magazine layout.
 *
 * Satu layar penuh vertikal:
 * - Badge di kiri atas, tepat di bawah navbar (tidak ada gap kosong)
 * - Nama raksasa tumbuh dari bawah, mengisi ruang tengah-bawah
 * - Divider row: peran + tahun
 * - Ticker strip: proyek berjalan horizontal
 * - Blok bawah: deskripsi + CTA kiri, meta kanan
 *
 * Dials: ENERGY 3 / RHYTHM 2 / MOTION 2
 */
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { whatsappLink } from '../data/contact';
import { useLang } from '../hooks/useLang';
import './Hero.css';

/** Proyek untuk ticker strip */
const TICKER_ITEMS = [
  { label: 'Bali Play Golf' },
  { label: 'Ubud Day Trip' },
  { label: 'Casa Luma' },
  { label: 'Zeisa Spa Seminyak' },
  { label: 'Meru Jewelry' },
  { label: 'ReceiptKu' },
  { label: 'Bali Bruce Tours' },
  { label: 'GungDev Chatbot' },
  { label: 'Kakluna Bali Trans' },
  { label: 'Undangan Digital' },
];

function TickerSep() {
  return <span className="hero__ticker-sep" aria-hidden="true" />;
}

function TickerSet() {
  return (
    <span className="hero__ticker-set" aria-hidden="true">
      {TICKER_ITEMS.map((item, i) => (
        <span key={i} className="hero__ticker-item">
          {item.label}
          <TickerSep />
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t } = useLang();
  const waLink = whatsappLink(t.contact.whatsappTemplate);

  /* Pisah nama: "Gungde Mayun" → first="Gungde", last="Mayun" */
  const [firstName, ...restParts] = t.hero.name.split(' ');
  const lastName = restParts.join(' ');

  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">

      {/* Dot grid background */}
      <div className="hero__dots" aria-hidden="true" />

      {/* Accent line diagonal */}
      <div className="hero__accent-line" aria-hidden="true" />

      <div className="hero__inner">

        {/* Badge / eyebrow — tepat di bawah navbar */}
        <div className="hero__eyebrow">
          <span className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            {t.hero.badge}
          </span>
        </div>

        {/* Spacer fleksibel — mendorong nama ke bawah */}
        <div className="hero__spacer" aria-hidden="true" />

        {/* Headline: nama kecil di atas, nama besar serif italic di bawah */}
        <h1 id="hero-heading" className="hero__title" aria-label={t.hero.name}>
          <span className="hero__title-top">{firstName}</span>
          <span className="hero__title-main">{lastName}</span>
        </h1>

        {/* Divider row: peran + tahun */}
        <div className="hero__divider" aria-hidden="true">
          <span className="hero__role">{t.hero.roleLead}</span>
          <span className="hero__role-sep" />
          <span className="hero__role">{t.hero.roleEmphasis}</span>
          <span className="hero__year">© {new Date().getFullYear()}</span>
        </div>

        {/* Ticker strip — proyek-proyek berjalan */}
        <div className="hero__ticker-wrap" aria-label="Selected projects">
          <div className="hero__ticker">
            {/* Dua set untuk infinite loop */}
            <TickerSet />
            <TickerSet />
          </div>
        </div>

        {/* Blok bawah: deskripsi + CTA kiri, meta kanan */}
        <div className="hero__bottom">
          <div>
            <p className="hero__desc">
              {t.hero.description}
            </p>
            <div className="hero__actions">
              <Button variant="primary" href="#projects" className="hero-btn">
                {t.hero.ctaPrimary}
                <Icon className="fa-solid fa-arrow-right hero-btn__icon" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn"
              >
                {t.hero.ctaSecondary}
                <Icon className="fa-brands fa-whatsapp hero-btn__icon" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Meta stack: lokasi + proyek terbaru */}
          <div className="hero__meta-stack">
            <span className="hero__meta-item">
              <Icon className="fa-solid fa-location-dot hero__meta-icon" aria-hidden="true" />
              {t.hero.location}
            </span>
            <a
              href={t.hero.latestProjectHref}
              className="hero__meta-item"
            >
              <Icon className="fa-solid fa-arrow-up-right-from-square hero__meta-icon" aria-hidden="true" />
              {t.hero.latestProject}
            </a>
          </div>
        </div>

      </div>

      {/* Scroll cue */}
      <div className="hero__scroll-cue" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </div>

    </section>
  );
}
