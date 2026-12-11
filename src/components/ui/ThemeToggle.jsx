/**
 * ThemeToggle — quiet icon control. Borderless on purpose.
 */
import Icon from './Icon';
import { useTheme } from '../../hooks/useTheme';
import { useLang } from '../../hooks/useLang';

export default function ThemeToggle({ showLabel = false }) {
  const { isDark, setTheme } = useTheme();
  const { lang } = useLang();
  const isId = lang === 'id';

  if (!showLabel) {
    return (
      <button
        type="button"
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-label={isDark
          ? (isId ? 'Beralih ke mode terang' : 'Switch to light mode')
          : (isId ? 'Beralih ke mode gelap' : 'Switch to dark mode')}
        aria-pressed={isDark}
        className="chrome-button"
      >
        <Icon className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-sm`} aria-hidden="true" />
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={isId ? 'Tema warna' : 'Color theme'}
      className="inline-flex items-center gap-1"
    >
      {[
        { theme: 'light', label: isId ? 'Terang' : 'Light', icon: 'fa-sun', name: isId ? 'Mode terang' : 'Light mode' },
        { theme: 'dark', label: isId ? 'Gelap' : 'Dark', icon: 'fa-moon', name: isId ? 'Mode gelap' : 'Dark mode' },
      ].map(({ theme, label, icon, name }) => {
        const selected = (theme === 'dark') === isDark;
        return (
          <button
            key={theme}
            type="button"
            onClick={() => setTheme(theme)}
            aria-label={name}
            aria-pressed={selected}
            className={`inline-flex min-h-11 items-center gap-2 px-2 text-xs font-medium transition-colors ${
              selected ? 'text-[var(--color-text)]' : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'
            }`}
          >
            <Icon className={`fa-solid ${icon} text-xs`} aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
