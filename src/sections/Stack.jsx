/**
 * Stack — tech stack with marquee rows and category grid.
 * Rewritten to use semantic CSS classes instead of Tailwind utility chains.
 */
import { useLang } from '../hooks/useLang';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/ui/SectionTitle';
import { stackData } from '../data/stack';
import {
  SiReact, SiJavascript, SiTailwindcss, SiHtml5, SiCss,
  SiLaravel, SiPhp, SiMysql, SiPostman,
  SiOpenjdk, SiAndroid, SiFirebase,
  SiWordpress, SiElementor, SiWoocommerce,
  SiGit, SiLinux, SiN8N, SiGoogleads, SiGooglesearchconsole,
} from 'react-icons/si';

const iconMap = {
  SiReact, SiJavascript, SiTailwindcss, SiHtml5, SiCss,
  SiCss3: SiCss,
  SiLaravel, SiPhp, SiMysql, SiPostman,
  SiOpenjdk, SiAndroid, SiFirebase,
  SiWordpress, SiElementor, SiWoocommerce,
  SiGit, SiLinux,
  SiN8N,
  SiGoogleads,
  SiGooglesearchconsole,
};

/** One tech item with icon + name */
function TechItem({ tech }) {
  const IconComp = iconMap[tech.icon];
  return (
    <div className="stack-tech-item">
      {IconComp ? (
        <IconComp size={22} style={{ color: tech.color }} aria-hidden="true" />
      ) : null}
      <span>{tech.name}</span>
    </div>
  );
}

/** Marquee row — duplicated for infinite loop */
function MarqueeRow({ items, direction = 'left' }) {
  const doubled = [...items, ...items];
  return (
    <div className="stack-marquee-wrap">
      <div className={`stack-marquee-row stack-marquee-row--${direction}`}>
        {doubled.map((tech, i) => {
          const IconComp = iconMap[tech.icon];
          return (
            <span key={`${tech.name}-${i}`} className="stack-marquee-item">
              {IconComp ? <IconComp size={14} style={{ color: tech.color }} aria-hidden="true" /> : null}
              {tech.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function Stack() {
  const { t } = useLang();
  const gridRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  const row1 = [...stackData.frontend, ...stackData.backend, ...stackData.mobile];
  const row2 = [...stackData.cms, ...stackData.tools];

  const categoryNames = {
    frontend: t.stack.categories.frontend,
    backend: t.stack.categories.backend,
    mobile: t.stack.categories.mobile,
    cms: t.stack.categories.cms,
    tools: t.stack.categories.tools,
  };

  return (
    <section id="stack" className="section-padding" aria-label="Tech Stack">
      <div className="container-main">
        <SectionTitle
          title={t.stack.sectionTitle}
          subtitle={t.stack.sectionSubtitle}
        />

        {/* Marquee rows */}
        <MarqueeRow items={row1} direction="left" />
        <MarqueeRow items={row2} direction="right" />

        {/* Category grid */}
        <div ref={gridRef} className="stack-category-grid sr-stagger">
          {Object.entries(stackData).map(([category, techs]) => (
            <div key={category}>
              <p className="stack-category__label">
                <span className="stack-category__dot" aria-hidden="true" />
                {categoryNames[category]}
              </p>
              <div className="stack-tech-grid">
                {techs.map((tech) => (
                  <TechItem key={tech.name} tech={tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
