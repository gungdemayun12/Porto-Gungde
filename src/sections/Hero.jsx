/**
 * Hero — teks di tengah, di atas dinding screenshot proyek.
 * Susunan mengikuti pola galeri bergeser: baris foto nyata, sapuan tengah
 * agar teks tetap terbaca, dua tombol yang memakai komponen situs.
 */
import Button from '../components/ui/Button';
import { whatsappLink } from '../data/contact';
import { useLang } from '../hooks/useLang';
import './Hero.css';

const SHOTS = [
  { src: '/images/project/opt/audit-bali-play-golf-home-card.webp', label: 'Bali Play Golf' },
  { src: '/images/project/opt/audit-ubud-digital-creative-home-card.webp', label: 'Ubud Digital Creative' },
  { src: '/images/project/opt/audit-zeisa-spa-seminyak-bali-home-card.webp', label: 'Zeisa Spa Seminyak' },
  { src: '/images/project/opt/audit-meru-jewelry-classes-home-card.webp', label: 'Meru Jewelry Classes' },
  { src: '/images/project/opt/casa-luma-dashboard-card.webp', label: 'Casa Luma' },
  { src: '/images/project/opt/audit-gungdev-ai-chatbot-workspace-card.webp', label: 'GungDev chatbot' },
  { src: '/images/project/opt/audit-undangan-digital-sony-dan-dewi-home-card.webp', label: 'Undangan digital' },
  { src: '/images/project/opt/audit-kakluna-bali-trans-home-card.webp', label: 'Kakluna Bali Trans' },
  { src: '/images/project/opt/audit-receipt-generator-editor-card.webp', label: 'Cetak struk' },
  { src: '/images/project/opt/audit-bali-bruce-tours-home-card.webp', label: 'Bali Bruce Tours' },
  { src: '/images/project/opt/audit-maikebali-tour-home-card.webp', label: 'Maike Bali Tour' },
  { src: '/images/project/opt/audit-bali-charming-tours-home-card.webp', label: 'Bali Charming Tours' },
];

const POSITIONS = ['16% 20%', '50% 32%', '82% 24%', '28% 70%', '72% 64%', '48% 84%'];
const ZOOMS = [1.04, 1.16, 1.1, 1.2, 1.08, 1.14];
const TILES_PER_ROW = 12;
const ROW_COUNT = 7;

const ROWS = Array.from({ length: ROW_COUNT }, (_, row) => ({
  dir: row % 2 === 0 ? -1 : 1,
  sway: `${18 + row * 4}s`,
  brick: row % 2 === 1,
  tiles: Array.from({ length: TILES_PER_ROW }, (_, index) => {
    const shot = SHOTS[(index + row * 5) % SHOTS.length];
    return {
      ...shot,
      id: `${row}-${index}`,
      pos: POSITIONS[(index + row) % POSITIONS.length],
      zoom: ZOOMS[(index + row * 2) % ZOOMS.length],
    };
  }),
}));

export default function Hero() {
  const { t } = useLang();
  const [firstName, ...restName] = t.hero.name.split(' ');
  const lastName = restName.join(' ');
  const waLink = whatsappLink(t.contact.whatsappTemplate);

  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="hero__gallery" aria-hidden="true">
        {ROWS.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`hero__row${row.brick ? ' hero__row--brick' : ''}`}
            style={{ '--dir': row.dir, '--sway': row.sway }}
          >
            {row.tiles.map((tile) => (
              <figure key={tile.id} className="hero__tile">
                <img
                  src={tile.src}
                  alt=""
                  width="640"
                  height="444"
                  draggable="false"
                  decoding="async"
                  loading={rowIndex < 5 ? 'eager' : 'lazy'}
                  fetchPriority={rowIndex === 0 ? 'high' : 'low'}
                  style={{ '--pos': tile.pos, '--zoom': tile.zoom }}
                />
              </figure>
            ))}
          </div>
        ))}
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-rule" aria-hidden="true" />
          {t.hero.badge}
          <span className="hero__eyebrow-rule" aria-hidden="true" />
        </p>

        <h1 id="hero-heading" className="hero__title" aria-label={t.hero.name}>
          <span className="hero__title-lead">{firstName}</span>
          {lastName ? <span className="hero__title-accent">{lastName}</span> : null}
        </h1>

        <p className="hero__lede">
          {t.hero.roleLead}
          {' & '}
          <em>{t.hero.roleEmphasis}</em>
        </p>

        <p className="hero__desc">{t.hero.description}</p>

        <div className="hero__actions">
          <Button variant="primary" href="#projects">
            {t.hero.ctaPrimary}
          </Button>
          <Button variant="outline" href={waLink} target="_blank" rel="noopener noreferrer">
            {t.hero.ctaSecondary}
          </Button>
        </div>

        <p className="hero__meta">
          <span>{t.hero.location}</span>
          <span className="hero__meta-dot" aria-hidden="true" />
          <a href={t.hero.latestProjectHref}>{t.hero.latestProject}</a>
        </p>
      </div>
    </section>
  );
}
