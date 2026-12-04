/**
 * SectionTitle — dual-mode safe editorial heading component.
 * CSS vars for all colors — crisp and visible in both light and dark mode.
 */
export default function SectionTitle({ title, subtitle, label, size = 'default', className = '' }) {
  const compact = size === 'sm';

  return (
    <div className={`${compact ? 'mb-8 lg:mb-10' : 'mb-12 lg:mb-16'} ${className}`}>
      {/* Eyebrow label */}
      {label && (
        <div className="flex items-center gap-3 mb-4">
          <span
            className="h-px w-8"
            style={{ background: 'linear-gradient(90deg, var(--color-gold), color-mix(in srgb, var(--color-gold) 30%, transparent))' }}
          />
          <span
            className="font-mono text-xs font-medium tracking-wide"
            style={{ color: 'var(--color-gold-text)' }}
          >
            {label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()}
          </span>
        </div>
      )}

      {/* Title + subtitle layout */}
      <div
        className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-16 ${compact ? 'pb-6 sm:pb-8' : 'pb-8 sm:pb-10'}`}
        style={{ borderBottom: '1px solid var(--color-border)' }}
      >
        <div className="lg:max-w-xl">
          <h2
            className={
              compact
                ? 'text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.03em]'
                : 'text-3xl sm:text-[2.4rem] lg:text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.035em]'
            }
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
          >
            {title}
          </h2>
        </div>

        {subtitle && (
          <div className="lg:max-w-sm lg:text-right">
            <p
              className="text-base leading-relaxed max-w-[52ch]"
              style={{ color: 'var(--color-muted)' }}
            >
              {subtitle}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}