/**
 * LangToggle — plain "ID / EN" switch, no box.
 */
import { useLang } from '../../hooks/useLang';

export default function LangToggle() {
  const { lang, setLang, isTranslating } = useLang();

  return (
    <div
      role="group"
      aria-label="Language"
      aria-busy={isTranslating}
      className="lang-toggle"
    >
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-label="Bahasa Indonesia"
        aria-pressed={lang === 'id'}
        disabled={isTranslating}
        className="lang-toggle__btn disabled:cursor-wait disabled:opacity-60"
      >
        ID
      </button>
      <span className="lang-toggle__sep" aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-label="English"
        aria-pressed={lang === 'en'}
        disabled={isTranslating}
        className="lang-toggle__btn disabled:cursor-wait disabled:opacity-60"
      >
        EN
      </button>
    </div>
  );
}
