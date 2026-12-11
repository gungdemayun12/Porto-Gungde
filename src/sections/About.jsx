/**
 * About: portrait, short bio, two service notes.
 * Decoration removed: no offset frame, icon boxes, or stat cards.
 */
import gungdePhoto from '../assets/gung.webp';
import { useLang } from '../hooks/useLang';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projectCounts } from '../data/stats';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import SectionTitle from '../components/ui/SectionTitle';

const STAT_ITEMS = [
  { value: `${projectCounts.total}`, label: { en: 'Projects shipped', id: 'Proyek selesai' } },
  { value: `${projectCounts.mobile}`, label: { en: 'Android apps', id: 'Aplikasi Android' } },
];

// Ikon per bahasa/teknologi. Brand resmi dipakai bila tersedia (lewat Icon),
// sisanya memakai ikon bermakna yang setara: MySQL = basis data, SEO = kaca
// pembesar, Tailwind = ikon CSS3 yang telah dipetakan di Icon.jsx.
const SKILLS = [
  { name: 'React', icon: 'fa-brands fa-react' },
  { name: 'JavaScript', icon: 'fa-brands fa-js' },
  { name: 'Laravel', icon: 'fa-brands fa-laravel' },
  { name: 'PHP', icon: 'fa-brands fa-php' },
  { name: 'MySQL', icon: 'fa-solid fa-database' },
  { name: 'WordPress', icon: 'fa-brands fa-wordpress' },
  { name: 'Tailwind', icon: 'fa-brands fa-css3-alt' },
  { name: 'SEO', icon: 'fa-solid fa-magnifying-glass' },
];

// Ikon untuk tag di kartu layanan, memakai peta yang sama seperti SKILLS.
const TAG_ICONS = {
  React: 'fa-brands fa-react',
  Laravel: 'fa-brands fa-laravel',
  MySQL: 'fa-solid fa-database',
  SEO: 'fa-solid fa-magnifying-glass',
  'Google Ads': 'fa-brands fa-google',
  Analytics: 'fa-solid fa-chart-line',
};

export default function About() {
  const { lang } = useLang();
  const isId = lang === 'id';

  const photoRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });
  const copyRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  const services = [
    {
      index: '01',
      title: isId ? 'Pengembangan web' : 'Web development',
      body: isId
        ? 'Website cepat dan responsif di atas struktur yang rapi, dengan performa dan aksesibilitas yang dijaga sejak baris kode pertama.'
        : 'Fast, responsive websites on a clean structure, with performance and accessibility kept in check from the first line of code.',
      tags: ['React', 'Laravel', 'MySQL'],
    },
    {
      index: '02',
      title: isId ? 'Pemasaran digital' : 'Digital marketing',
      body: isId
        ? 'Pencarian, SEO lokal, dan kampanye bertarget yang menempatkan bisnis Anda di depan orang yang siap membeli.'
        : 'Search, local SEO, and targeted campaigns that put your business in front of people who are ready to buy.',
      tags: ['SEO', 'Google Ads', 'Analytics'],
    },
  ];

  return (
    <section id="about" className="section-padding" aria-label="About">
      <div className="container-main">
        <SectionTitle
          index="02"
          label={isId ? 'Tentang' : 'About'}
          title={isId ? 'Dibangun untuk performa, dirancang untuk ditemukan.' : 'Built to perform, made to be found.'}
          subtitle={isId
            ? 'Web developer sekaligus digital marketer dari Bali — saya menangani pembangunan dan pertumbuhannya, agar website tidak sekadar tayang, tapi bekerja.'
            : 'A web developer and digital marketer from Bali — I handle both the build and the growth, so a website does not just go live, it works.'}
        />

        <div className="about-grid">
          {/* Portrait */}
          <div ref={photoRef} className="sr-fade-up about-portrait">
            <div className="about-portrait__frame">
              <img
                src={gungdePhoto}
                alt="Gungde Mayun, web developer dan digital marketing"
                width="550"
                height="900"
                className="about-portrait__img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="about-portrait__caption">
              <span className="about-portrait__name">Gungde Mayun</span>
              <span className="about-portrait__meta">Batubulan, Bali</span>
            </div>

            <dl className="about-stats">
              {STAT_ITEMS.map((item) => (
                <div key={item.label.en} className="about-stat">
                  <dd>{item.value}</dd>
                  <dt>{isId ? item.label.id : item.label.en}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Copy */}
          <div ref={copyRef} className="sr-fade-up about-copy">
            <p className="about-lede">
              {isId
                ? 'Saya web developer yang berbasis di Bali. Saya membangun website modern, cepat, dan responsif — lalu mendukungnya dengan strategi pemasaran digital yang jelas.'
                : 'I am a web developer based in Bali. I build modern, fast, and responsive websites — then back them with a clear digital marketing strategy.'}
            </p>
            <p>
              {isId
                ? 'Setiap proyek berjalan transparan: kita tentukan ruang lingkup bersama, menyusun desain, lalu merapikan performa dan SEO menjelang rilis.'
                : 'Every project runs transparently: we scope it together, shape the design, then tune performance and SEO before launch.'}
            </p>

            <div className="about-services">
              {services.map((service) => (
                <article key={service.index} className="about-service">
                  <span className="about-service__index">{service.index}</span>
                  <div>
                    <h3 className="about-service__title">{service.title}</h3>
                    <p className="about-service__body">{service.body}</p>
                    <ul className="about-service__tags">
                      {service.tags.map((tag) => (
                        <li key={tag}>
                          {TAG_ICONS[tag] && (
                            <Icon className={`${TAG_ICONS[tag]} about-chip__icon`} />
                          )}
                          <span>{tag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <ul className="about-skills" aria-label={isId ? 'Keahlian' : 'Skills'}>
              {SKILLS.map((skill) => (
                <li key={skill.name}>
                  <Icon className={`${skill.icon} about-chip__icon`} />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>

            <div className="about-actions">
              <Button
                variant="primary"
                href="#contact"
                className="about-btn"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{isId ? 'Mulai proyek' : 'Start a project'}</span>
                <Icon className="fa-solid fa-arrow-up-right about-btn__icon" aria-hidden="true" />
              </Button>

              <Button
                variant="outline"
                href="#projects"
                className="about-btn"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{isId ? 'Lihat karya' : 'View work'}</span>
                <Icon className="fa-solid fa-arrow-right about-btn__icon" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
