/**
 * Experience: two quiet timelines for work and education.
 * Plain column labels, hairline rail, no icon boxes.
 */
import Icon from '../components/ui/Icon';
import SectionTitle from '../components/ui/SectionTitle';
import { useLang } from '../hooks/useLang';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { experienceData } from '../data/experience';

const EDUCATION = [
  {
    year: '2024 – Present',
    yearId: '2024 – Sekarang',
    institution: {
      en: 'Institut Bisnis dan Teknologi Indonesia (INSTIKI)',
      id: 'Institut Bisnis dan Teknologi Indonesia (INSTIKI)',
    },
    field: { en: 'Information Technology', id: 'Teknologi Informasi' },
    description: {
      en: 'Currently pursuing higher education in Information Technology, building a broader understanding of computing and how technology can be applied to solve practical problems.',
      id: 'Sedang menempuh pendidikan tinggi di bidang Teknologi Informasi untuk memperluas pemahaman tentang komputasi dan penerapan teknologi dalam menyelesaikan kebutuhan nyata.',
    },
    location: 'Indonesia',
  },
];

function TimelineEntry({ year, title, meta, body, location, last = false }) {
  return (
    <li className={`xp-entry ${last ? 'is-last' : ''}`}>
      <span className="xp-entry__dot" aria-hidden="true" />
      <span className="xp-entry__year">{year}</span>
      <h3 className="xp-entry__title">{title}</h3>
      <p className="xp-entry__meta">{meta}</p>
      <p className="xp-entry__body">{body}</p>
      {location && (
        <p className="xp-entry__location">
          <Icon className="fa-solid fa-location-dot" aria-hidden="true" />
          {location}
        </p>
      )}
    </li>
  );
}

function Column({ label, children }) {
  return (
    <div>
      <div className="xp-col-head">
        <span>{label}</span>
        <span className="xp-col-head__rule" aria-hidden="true" />
      </div>
      <ul className="xp-list">{children}</ul>
    </div>
  );
}

export default function Experience() {
  const { lang } = useLang();
  const isId = lang === 'id';
  const workRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });
  const eduRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  return (
    <section id="experience" className="section-padding" aria-label="Experience">
      <div className="container-main">
        <SectionTitle
          index="04"
          label={isId ? 'Perjalanan' : 'Journey'}
          title={isId ? 'Pengalaman & pendidikan.' : 'Experience & education.'}
          subtitle={isId
            ? 'Pengalaman kerja sebagai web developer dan digital marketer, berdampingan dengan pendidikan formal.'
            : 'Professional work as a web developer and digital marketer, alongside formal education.'}
        />

        <div className="xp-grid">
          <div ref={workRef} className="sr-fade-up">
            <Column label={isId ? 'Pengalaman kerja' : 'Work experience'}>
              {experienceData.map((item, i) => (
                <TimelineEntry
                  key={`${item.year}-${i}`}
                  year={isId ? item.yearId : item.year}
                  title={item.role[lang] || item.role.en}
                  meta={item.company[lang] || item.company.en}
                  body={item.description[lang] || item.description.en}
                  location={item.location}
                  last={i === experienceData.length - 1}
                />
              ))}
            </Column>
          </div>

          <div ref={eduRef} className="sr-fade-up">
            <Column label={isId ? 'Pendidikan' : 'Education'}>
              {EDUCATION.map((item, i) => (
                <TimelineEntry
                  key={i}
                  year={isId ? item.yearId : item.year}
                  title={item.institution[lang] || item.institution.en}
                  meta={item.field[lang] || item.field.en}
                  body={item.description[lang] || item.description.en}
                  location={item.location}
                  last={i === EDUCATION.length - 1}
                />
              ))}
            </Column>
          </div>
        </div>
      </div>
    </section>
  );
}
