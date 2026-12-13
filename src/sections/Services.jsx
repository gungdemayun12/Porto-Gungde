/**
 * Services — indexed cards without icon boxes.
 * Rewritten with semantic CSS classes; Tailwind utility chains removed.
 */
import SectionTitle from '../components/ui/SectionTitle';
import { useLang } from '../hooks/useLang';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { servicesData } from '../data/services';

export default function Services() {
  const { t, lang } = useLang();
  const gridRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  return (
    <section id="services" className="section-padding" aria-label="Services">
      <div className="container-main">
        <SectionTitle
          title={t.services.sectionTitle}
          subtitle={t.services.sectionSubtitle}
        />

        <div ref={gridRef} className="services-grid sr-stagger">
          {servicesData.map((service, i) => {
            const title = service.title[lang] || service.title.en;
            const description = service.description[lang] || service.description.en;
            const idx = String(i + 1).padStart(2, '0');

            return (
              <article key={service.id} className="service-card">
                <span className="service-card__index">{idx}</span>
                <h3 className="service-card__title">{title}</h3>
                <p className="service-card__desc">{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
