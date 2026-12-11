/**
 * MobileMenu: quiet full-height drawer.
 * Large serif labels, hairline dividers, no decoration.
 */
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLang } from '../../hooks/useLang';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CONTACT, whatsappLink } from '../../data/contact';
import Icon from '../ui/Icon';
import Button from '../ui/Button';
import LangToggle from '../ui/LangToggle';
import ThemeToggle from '../ui/ThemeToggle';

const EASE = [0.16, 1, 0.3, 1];
const EASE_OUT = [0.22, 1, 0.36, 1];

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.28, ease: EASE_OUT } },
};

const panelVariants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { duration: 0.42, ease: EASE } },
  exit: { x: '100%', transition: { duration: 0.32, ease: EASE_OUT } },
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export default function MobileMenu({
  isOpen,
  onClose,
  sections,
  navLabels,
  activeSection,
  scrollTo,
}) {
  const { t, lang } = useLang();
  const prefersReduced = useReducedMotion();
  const isId = lang === 'id';

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleNavClick = (id) => {
    onClose();
    window.setTimeout(() => scrollTo(id), prefersReduced ? 0 : 340);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="menu-backdrop"
            variants={prefersReduced ? undefined : backdropVariants}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/40"
            aria-hidden="true"
          />

          <motion.aside
            key="menu-panel"
            variants={prefersReduced ? undefined : panelVariants}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed top-0 right-0 bottom-0 z-[101] flex w-full max-w-[92vw] flex-col border-l border-border bg-bg sm:w-[400px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4 sm:px-7">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  window.setTimeout(() => scrollTo('hero'), 0);
                }}
                className="brand-link"
              >
                <img src="/favicon.svg" width="26" height="26" alt="" className="brand-logo" />
                <span className="brand-word">gungdev</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="chrome-button"
              >
                <Icon className="fa-solid fa-xmark text-base" aria-hidden="true" />
              </button>
            </div>

            {/* Links */}
            <motion.nav
              className="flex-1 overflow-y-auto px-6 py-8 sm:px-7"
              variants={prefersReduced ? undefined : listVariants}
              initial="hidden"
              animate="visible"
              aria-label="Sections"
            >
              <p className="mb-5 font-mono text-[0.625rem] tracking-[0.18em] text-muted uppercase">
                {isId ? 'Navigasi' : 'Navigation'}
              </p>

              <ul>
                {sections.map((id, index) => {
                  const isActive = activeSection === id;
                  return (
                    <motion.li
                      key={id}
                      variants={prefersReduced ? undefined : itemVariants}
                      className="border-b border-border last:border-b-0"
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(id)}
                        className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[0.625rem] text-muted">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`font-serif text-[2rem] leading-none transition-colors ${
                              isActive ? 'text-gold-text' : 'text-text group-hover:text-gold-text'
                            }`}
                          >
                            {navLabels[id]}
                          </span>
                        </span>
                        <Icon
                          className={`fa-solid fa-arrow-up-right text-[0.65rem] transition-opacity ${
                            isActive ? 'text-gold opacity-100' : 'text-muted opacity-0 group-hover:opacity-100'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>

            {/* Footer */}
            <div className="border-t border-border px-6 py-5 sm:px-7">
              <Button
                variant="primary"
                onClick={() => handleNavClick('contact')}
                className="w-full justify-center"
              >
                <span>{t.nav.hireMe}</span>
                <Icon className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Button>

              <div className="mt-4 flex items-center justify-between">
                <LangToggle />
                <ThemeToggle showLabel />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
                <a
                  href={whatsappLink(
                    isId
                      ? 'Halo Gungde, saya tertarik bekerja sama dengan Anda.'
                      : "Hi Gungde, I'm interested in working with you."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-text"
                >
                  <Icon className="fa-brands fa-whatsapp text-sm" aria-hidden="true" />
                  <span>{CONTACT.whatsappDisplay}</span>
                </a>

                <div className="flex items-center gap-1">
                  {[
                    { href: CONTACT.github, label: 'GitHub', icon: 'fa-brands fa-github' },
                    { href: CONTACT.linkedin, label: 'LinkedIn', icon: 'fa-brands fa-linkedin' },
                    { href: CONTACT.instagram, label: 'Instagram', icon: 'fa-brands fa-instagram' },
                  ].map(({ href, label, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="chrome-button"
                    >
                      <Icon className={`${icon} text-xs`} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <p className="mt-3 flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.12em] text-muted uppercase">
                <Icon className="fa-solid fa-location-dot text-[0.65rem]" aria-hidden="true" />
                {CONTACT.location}
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
