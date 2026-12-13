/**
 * Projects: editorial project grid.
 * Structure stays the same (thumbnail, category, summary, detail/download);
 * only the chrome is quieter: real screenshots, plain filters, hairline cards.
 */
import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Icon from '../components/ui/Icon';
import SectionTitle from '../components/ui/SectionTitle';
import ProjectModal from '../components/ui/ProjectModal';
import MobileAppPreview from '../components/ui/MobileAppPreview';
import SmartImage from '../components/ui/SmartImage';
import { useLang } from '../hooks/useLang';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projectsData } from '../data/projects';
import { projectCategories, categoryLabel, appAccentVars } from '../data/projectMeta';

const CATEGORY_ICONS = {
  All: 'fa-solid fa-layer-group',
  Web: 'fa-solid fa-globe',
  'Mobile App': 'fa-solid fa-mobile-screen-button',
  'Private System': 'fa-solid fa-lock',
};

function ProjectCard({ project, lang, onClick, index }) {
  const title = project.title[lang] || project.title.en;
  const summary = project.summary[lang] || project.summary.en;
  const isApp = Boolean(project.mobileApp);
  const canDownload = isApp && Boolean(project.downloadUrl);
  const category = categoryLabel(project.category, lang);
  const role = typeof project.role === 'object'
    ? (project.role[lang] || project.role.en)
    : project.role;

  const activate = () => onClick();

  return (
    <article
      className={`project-card ${isApp ? 'project-card--app' : ''}`}
      style={{ ...(isApp ? appAccentVars(project) : {}) }}
      role="button"
      tabIndex={0}
      aria-label={title}
      onClick={activate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      }}
    >
      {/* ── Thumbnail / App Preview ── */}
      <div className="project-card__media">
        {isApp ? (
          <MobileAppPreview
            variant="card"
            theme={project.appTheme}
            appName={project.name}
            icon={project.icon}
          />
        ) : (
          <SmartImage
            src={project.coverThumb || project.thumbnail}
            alt={`${title} preview`}
            wrapperClassName="project-card__image"
          />
        )}

        {/* Category pill top-left */}
        <span className="project-card__cat">{category}</span>

        {/* Year badge top-right */}
        <span className="project-card__year-badge" aria-hidden="true">
          {project.year}
        </span>

        {/* Hover overlay — "View project" call-to-action */}
        <div className="project-card__overlay" aria-hidden="true">
          <span className="project-card__overlay-cta">
            {lang === 'id' ? 'Lihat proyek' : 'View project'}
            <Icon className="fa-solid fa-arrow-up-right" />
          </span>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="project-card__body">
        {/* Index line */}
        <span className="project-card__idx" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>

        <h3 className="project-card__title">{title}</h3>

        <p className="project-card__summary">{summary}</p>

        <div className="project-card__foot">
          <span className="project-card__more">
            {lang === 'id' ? 'Lihat detail' : 'View details'}
            <Icon className="fa-solid fa-arrow-right" aria-hidden="true" />
          </span>

          {canDownload && (
            <a
              href={project.downloadUrl}
              download={project.downloadFileName || 'app.apk'}
              onClick={(e) => e.stopPropagation()}
              className="project-card__apk"
              aria-label={
                lang === 'id'
                  ? `Unduh aplikasi ${project.name}`
                  : `Download the ${project.name} app`
              }
            >
              <Icon className="fa-brands fa-android" aria-hidden="true" />
              APK
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { lang } = useLang();
  const isId = lang === 'id';
  const titleRef = useScrollReveal();
  const filterRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });
  const gridRef = useScrollReveal({ threshold: 0.01, rootMargin: '0px 0px -30px 0px' });
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding" aria-label="Projects">
      <div className="container-main">
        <div ref={titleRef} className="sr-fade-up">
          <SectionTitle
            index="01"
            label={isId ? 'Portofolio' : 'Portfolio'}
            title={isId ? 'Proyek terkini.' : 'Recent projects.'}
            subtitle={isId
              ? 'Website, sistem web, dan aplikasi mobile — masing-masing dibangun dari awal, dari brief pertama hingga rilis.'
              : 'Websites, web systems, and mobile apps — each built end to end, from the first brief to launch.'}
          />
        </div>

        <div ref={filterRef} className="sr-fade-up project-filters">
          {projectCategories.map((cat) => {
            const isActive = activeFilter === cat;
            const count = cat === 'All'
              ? projectsData.length
              : projectsData.filter((p) => p.category === cat).length;
            const iconClass = CATEGORY_ICONS[cat] || 'fa-solid fa-folder';

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`project-filter ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
              >
                <Icon className={`${iconClass} project-filter__icon`} aria-hidden="true" />
                <span>{categoryLabel(cat, lang)}</span>
                <sup>{count}</sup>
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="sr-stagger project-grid">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              lang={lang}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        <p className="project-count">
          {filteredProjects.length} {isId ? 'proyek' : 'projects'}
        </p>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.slug || selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
