/**
 * Navbar: premium editorial header.
 * Hairline bar, premium wordmark, section links with active state,
 * borderless controls, square button for contact.
 */
import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import ThemeToggle from '../ui/ThemeToggle';
import LangToggle from '../ui/LangToggle';
import Icon from '../ui/Icon';
import { useLang } from '../../hooks/useLang';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import MobileMenu from './MobileMenu';
import './Navbar.css';

const NAV_SECTIONS = ['about', 'projects', 'arcade', 'experience', 'contact'];

// Tinggi header tetap + sedikit ruang napas saat melompat ke section.
const HEADER_OFFSET = 96;

const NAV_ICONS = {
  about: 'fa-solid fa-user',
  projects: 'fa-solid fa-briefcase',
  arcade: 'fa-solid fa-gamepad',
  experience: 'fa-solid fa-chart-line',
  contact: 'fa-solid fa-envelope',
};

export default function Navbar() {
  const { t } = useLang();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Halaman detail proyek tidak punya section beranda; "Proyek" tetap
  // disorot karena pengunjung sedang berada di dalam daftar proyek.
  const fallbackSection = pathname.startsWith('/projects/') ? 'projects' : '';
  const activeSection = useScrollSpy(NAV_SECTIONS, { fallback: fallbackSection });

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Garis progres tipis di dasar header, mengikuti posisi scroll halaman.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback(
    (sectionId) => {
      setMobileMenuOpen(false);

      const el = document.getElementById(sectionId);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        return;
      }

      navigate(`/#${sectionId}`);
    },
    [navigate]
  );

  const goToTop = useCallback(() => {
    if (pathname !== '/') {
      navigate('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate, pathname]);

  // Lock body scroll saat mobile menu aktif tanpa layout jump.
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      document.body.style.touchAction = '';
      return;
    }

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    if (scrollbar > 0) {
      document.body.style.paddingRight = `${scrollbar}px`;
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);

  const navLabels = {
    about: t.nav.about,
    projects: t.nav.projects,
    arcade: 'Arcade',
    experience: t.nav.experience,
    contact: t.nav.contact,
  };

  return (
    <>
      <header className={`site-header fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="site-bar container-main">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              goToTop();
            }}
            className="brand-link"
            aria-label="Gungdev, back to top"
          >
            <img
              src="/favicon.svg"
              width="30"
              height="30"
              alt=""
              className="brand-logo"
            />
            <span className="brand-word">gungdev</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_SECTIONS.map((id) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <Icon className={`${NAV_ICONS[id]} nav-link__icon`} aria-hidden="true" />
                  {navLabels[id]}
                </button>
              );
            })}
          </nav>

          <div className="site-actions">
            <LangToggle compact />
            <ThemeToggle />

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="nav-contact"
            >
              <span>{t.nav.hireMe}</span>
              <Icon className="fa-solid fa-arrow-up-right nav-contact__icon" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className={`menu-btn ${mobileMenuOpen ? 'is-open' : ''}`}
            >
              <span className="menu-btn__line" aria-hidden="true" />
              <span className="menu-btn__line" aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.span
          className="site-progress"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        sections={NAV_SECTIONS}
        navLabels={navLabels}
        activeSection={activeSection}
        scrollTo={scrollTo}
      />
    </>
  );
}
