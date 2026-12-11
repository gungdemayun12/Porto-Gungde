import Icon from '../ui/Icon';
import { useLang } from '../../hooks/useLang';

const NAV_LINKS = [
  { id: 'about', en: 'About', id_: 'Tentang' },
  { id: 'projects', en: 'Projects', id_: 'Proyek' },
  { id: 'arcade', en: 'Arcade', id_: 'Arcade' },
  { id: 'experience', en: 'Experience', id_: 'Pengalaman' },
  { id: 'contact', en: 'Contact', id_: 'Kontak' },
];

export default function Footer() {
  const { t, lang } = useLang();
  const isId = lang === 'id';

  return (
    <footer style={{ background: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container-main py-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <a href="/#hero" className="inline-flex items-center gap-3 min-h-11 self-start" aria-label={isId ? 'Gungdev, kembali ke atas' : 'Gungdev, back to top'}>
            <img src="/favicon.svg" alt="" width="32" height="32" className="h-8 w-8" />
            <span className="font-bold text-text text-[0.95rem]">gungdev</span>
          </a>
          <nav aria-label={isId ? 'Navigasi footer' : 'Footer navigation'}>
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {NAV_LINKS.map(({ id, en, id_ }) => (
                <li key={id}>
                  <a href={`/#${id}`} className="inline-flex items-center min-h-11 text-sm text-muted hover:text-text transition-colors">
                    {isId ? id_ : en}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ borderTop: '1px solid var(--color-border)' }}>
          <p className="text-xs text-muted">© {new Date().getFullYear()} Gungde Mayun. {t.footer.rights}</p>
          <a href="/#hero" className="inline-flex items-center gap-2 min-h-11 text-xs text-muted hover:text-text transition-colors self-start">
            {t.footer.backToTop}
            <Icon className="fa-solid fa-arrow-up" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
