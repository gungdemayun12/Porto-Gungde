/**
 * Footer: penutup editorial yang tenang.
 * Blok identitas + tagline, kolom navigasi, kolom kontak, dan bilah hak cipta.
 */
import Icon from '../ui/Icon';
import { useLang } from '../../hooks/useLang';
import { CONTACT, whatsappLink } from '../../data/contact';

const NAV_LINKS = [
  { id: 'about', labelKey: 'about' },
  { id: 'projects', labelKey: 'projects' },
  { id: 'arcade', label: null },
  { id: 'experience', labelKey: 'experience' },
  { id: 'contact', labelKey: 'contact' },
];

const SOCIALS = [
  { href: CONTACT.github, label: 'GitHub', icon: 'fa-brands fa-github' },
  { href: CONTACT.linkedin, label: 'LinkedIn', icon: 'fa-brands fa-linkedin' },
  { href: CONTACT.instagram, label: 'Instagram', icon: 'fa-brands fa-instagram' },
];

export default function Footer() {
  const { t, lang } = useLang();
  const isId = lang === 'id';

  return (
    <footer className="site-footer">
      <div className="container-main">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a
              href="/#hero"
              className="brand-link"
              aria-label={isId ? 'Gungdev, kembali ke atas' : 'Gungdev, back to top'}
            >
              <img src="/favicon.svg" width="30" height="30" alt="" className="brand-logo" />
              <span className="brand-word">gungdev</span>
            </a>
            <p className="site-footer__tagline">{t.footer.tagline}</p>
            <p className="site-footer__meta">
              <Icon className="fa-solid fa-location-dot" aria-hidden="true" />
              {t.hero.location}
            </p>
          </div>

          <div className="site-footer__cols">
            <nav className="site-footer__col" aria-label={isId ? 'Navigasi' : 'Navigation'}>
              <p className="site-footer__col-title">{isId ? 'Navigasi' : 'Navigation'}</p>
              <ul className="site-footer__list">
                {NAV_LINKS.map(({ id, labelKey }) => (
                  <li key={id}>
                    <a href={`/#${id}`} className="site-footer__link">
                      {labelKey ? t.nav[labelKey] : 'Arcade'}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="site-footer__col">
              <p className="site-footer__col-title">{isId ? 'Kontak' : 'Contact'}</p>
              <ul className="site-footer__list">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="site-footer__link">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink(
                      isId
                        ? 'Halo Gungde, saya ingin mendiskusikan sebuah proyek.'
                        : 'Hi Gungde, I would like to discuss a project.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__link"
                  >
                    {CONTACT.whatsappDisplay}
                  </a>
                </li>
              </ul>

              <ul className="site-footer__socials">
                {SOCIALS.map(({ href, label, icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="site-footer__social"
                    >
                      <Icon className={icon} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {new Date().getFullYear()} Gungde Mayun. {t.footer.rights}
          </p>
          <a href="/#hero" className="site-footer__top-link">
            {t.footer.backToTop}
            <Icon className="fa-solid fa-arrow-up" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
