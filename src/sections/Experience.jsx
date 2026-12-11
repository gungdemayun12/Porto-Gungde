/**
 * Experience: dua timeline terpisah — pengalaman kerja dan pendidikan.
 *
 * Tiap blok punya relnya sendiri yang mengisi mengikuti scroll, jadi kerja
 * dan pendidikan tidak lagi berbagi satu garis. Di ujung isian rel ada titik
 * indikator yang ikut berjalan, sementara simpul dan garis penghubung tiap
 * kartu muncul beranimasi. Di layar lebar keduanya berdampingan; di layar
 * sempit menumpuk. Semua gerak dimatikan saat prefers-reduced-motion.
 */
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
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
      en: 'Pursuing a degree in Information Technology, deepening how computing works and how it can be applied to real problems.',
      id: 'Menempuh pendidikan Teknologi Informasi untuk memperdalam cara kerja komputasi dan penerapannya pada masalah nyata.',
    },
    location: 'Indonesia',
  },
];

/** Satu rel: label di atas, garis yang terisi seiring scroll, kartu di kanannya. */
function TimelineTrack({ label, icon, entries, listRef, trackKey }) {
  const reduceMotion = useReducedMotion();
  const bodyRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ['start 72%', 'end 62%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, mass: 0.4 });
  // Posisi titik indikator, mengikuti ujung isian rel dari atas ke bawah.
  const thumbTop = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <div className="xp-track">
      <p className="xp-track__label">
        <Icon className={`${icon} xp-track__label-icon`} aria-hidden="true" />
        <span>{label}</span>
      </p>

      <div className="xp-track__body" ref={bodyRef}>
        <span className="xp-track__rail" aria-hidden="true">
          <motion.span
            className="xp-track__rail-fill"
            style={reduceMotion ? { scaleY: 1 } : { scaleY: progress }}
          />
          {!reduceMotion && (
            <motion.span className="xp-track__thumb" style={{ top: thumbTop }} />
          )}
        </span>

        <ol ref={listRef} className="xp-track__list sr-stagger">
          {entries.map((entry, i) => (
            <li key={`${trackKey}-${i}`} className="xp-card">
              <span className="xp-card__node" aria-hidden="true" />
              <span className="xp-card__connector" aria-hidden="true" />
              <article className="xp-card__inner">
                <span className="xp-card__year">{entry.year}</span>
                <h3 className="xp-card__title">{entry.title}</h3>
                <p className="xp-card__meta">{entry.meta}</p>
                <p className="xp-card__body">{entry.body}</p>
                {entry.location && (
                  <p className="xp-card__location">
                    <Icon className="fa-solid fa-location-dot" aria-hidden="true" />
                    {entry.location}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Experience() {
  const { lang } = useLang();
  const isId = lang === 'id';

  const workListRef = useScrollReveal({ rootMargin: '0px 0px -60px 0px' });
  const eduListRef = useScrollReveal({ rootMargin: '0px 0px -60px 0px' });

  const workEntries = experienceData.map((item) => ({
    year: isId ? item.yearId : item.year,
    title: item.role[lang] || item.role.en,
    meta: item.company[lang] || item.company.en,
    body: item.description[lang] || item.description.en,
    location: item.location,
  }));

  const eduEntries = EDUCATION.map((item) => ({
    year: isId ? item.yearId : item.year,
    title: item.institution[lang] || item.institution.en,
    meta: item.field[lang] || item.field.en,
    body: item.description[lang] || item.description.en,
    location: item.location,
  }));

  return (
    <section
      id="experience"
      className="section-padding"
      aria-label={isId ? 'Pengalaman & pendidikan' : 'Experience & education'}
    >
      <div className="container-main">
        <SectionTitle
          index="04"
          label={isId ? 'Latar belakang' : 'Background'}
          title={isId ? 'Pengalaman & pendidikan.' : 'Experience & education.'}
          subtitle={isId
            ? 'Pengalaman langsung sebagai web developer dan digital marketer, berdampingan dengan studi formal di bidang teknologi informasi.'
            : 'Hands-on work as a web developer and digital marketer, alongside formal study in information technology.'}
        />

        <div className="xp-grid">
          <TimelineTrack
            trackKey="work"
            label={isId ? 'Pengalaman kerja' : 'Work experience'}
            icon="fa-solid fa-briefcase"
            entries={workEntries}
            listRef={workListRef}
          />
          <TimelineTrack
            trackKey="education"
            label={isId ? 'Pendidikan' : 'Education'}
            icon="fa-solid fa-graduation-cap"
            entries={eduEntries}
            listRef={eduListRef}
          />
        </div>
      </div>
    </section>
  );
}
