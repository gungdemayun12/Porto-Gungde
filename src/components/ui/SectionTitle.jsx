/**
 * SectionTitle: editorial section header.
 * A quiet index + label meta row, then a serif title with an optional
 * right-aligned subtitle. Styling lives in styles/index.css (.section-head).
 */
export default function SectionTitle({
  title,
  subtitle,
  label,
  index,
  size = 'default',
  className = '',
}) {
  const compact = size === 'sm';

  return (
    <header className={`section-head ${compact ? 'section-head--sm' : ''} ${className}`.trim()}>
      {(index || label) && (
        <div className="section-head__meta">
          {index && <span className="section-head__index">{index}</span>}
          {label && <span className="section-head__label">{label}</span>}
          <span className="section-head__rule" aria-hidden="true" />
        </div>
      )}

      <div className="section-head__row">
        <h2 className="section-head__title">{title}</h2>
        {subtitle && <p className="section-head__subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}
