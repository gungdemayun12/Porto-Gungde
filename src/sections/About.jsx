/**
 * About: portrait, short bio, two service notes.
 * Decoration removed: no offset frame, icon boxes, or stat cards.
 */
import gungdePhoto from '../assets/gung.webp';
import { useLang } from '../hooks/useLang';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projectCounts } from '../data/stats';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';

const STAT_ITEMS = [
  { value: `${projectCounts.total}`, label: { en: 'Projects shipped', id: 'Proyek selesai' } },
  { value: `${projectCounts.mobile}`, label: { en: 'Android apps', id: 'Aplikasi Android' } },
];

const SKILLS = [
  'React',
  'JavaScript',
  'Laravel',
  'PHP',
  'MySQL',
  'WordPress',
  'Tailwind',
  'SEO',
];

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
        ? 'Website modern yang cepat dan responsif, dibangun dengan struktur rapi dan performa yang dijaga.'
        : 'Modern, fast, and responsive websites built on a clean structure with performance kept in check.',
      tags: ['React', 'Laravel', 'MySQL'],
    },
    {
      index: '02',
      title: isId ? 'Pemasaran digital' : 'Digital marketing',
      body: isId
        ? 'Strategi pemasaran, SEO lokal, dan kampanye bertarget untuk menjangkau audiens yang tepat.'
        : 'Marketing strategy, local SEO, and targeted campaigns that reach the right audience.',
      tags: ['SEO', 'Google Ads', 'Analytics'],
    },
  ];

  return (
    <section id="about" className="section-padding" aria-label="About">
      <div className="container-main">
        <SectionTitle
          index="02"
          label={isId ? 'Tentang' : 'About'}
          title={isId ? "Developer dengan naluri pemasar." : "A developer with a marketer's eye."}
          subtitle={isId
            ? 'Saya membangun website sekaligus memikirkan bagaimana orang menemukan dan menggunakannya.'
            : 'I build websites, and think about how people find and use them.'}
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
                ? 'Saya web developer dari Bali yang membangun website modern, cepat, dan responsif, lalu membantu strategi pemasaran digital di belakangnya.'
                : 'I am a web developer based in Bali, building modern, fast, and responsive websites, backed by a clear digital marketing strategy.'}
            </p>
            <p>
              {isId
                ? 'Setiap proyek dikerjakan secara transparan: menentukan ruang lingkup, menyusun struktur desain, hingga merapikan performa dan SEO sebelum rilis.'
                : 'Every project is handled transparently, from scoping and design structure through to performance and SEO before launch.'}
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
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <ul className="about-skills" aria-label={isId ? 'Keahlian' : 'Skills'}>
              {SKILLS.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>

            <div className="about-actions">
              <Button
                variant="primary"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{isId ? 'Hubungi saya' : 'Get in touch'}</span>
              </Button>

              <Button
                variant="outline"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{isId ? 'Lihat proyek' : 'View projects'}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
