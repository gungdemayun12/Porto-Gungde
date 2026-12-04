/**
 * Navbar — navigasi utama floating luxury island
 * Desain modern, glassmorphism dengan aksen emas mewah,
 * logo monogram eksklusif, navigasi aktif, dan tombol hamburger animasi.
 */
import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ThemeToggle from '../ui/ThemeToggle';
import LangToggle from '../ui/LangToggle';
import Button from '../ui/Button';
import { useLang } from '../../hooks/useLang';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import MobileMenu from './MobileMenu';
import './Navbar.css';

// ID section untuk navigasi dan highlight aktif
const NAV_SECTIONS = ['about', 'projects', 'arcade', 'experience', 'contact'];

// Tinggi header tetap + sedikit ruang napas saat melompat ke section.
const HEADER_OFFSET = 96;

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

  // Deteksi scroll untuk transisi header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lompat ke section. Bila section ada di beranda lain (misalnya pengunjung
  // sedang membuka detail proyek), kembali ke beranda lewat hash.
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

  // Lock body scroll saat mobile menu aktif tanpa layout jump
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
      <header className={`site-header fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-4 px-4 sm:px-6 ${isScrolled ? 'is-scrolled' : ''}`}>
        <nav
          className={`site-nav container-main max-w-6xl mx-auto rounded-[2px] px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between ${isScrolled ? 'is-scrolled' : ''}`}
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo & Monogram Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              goToTop();
            }}
            className="brand-link flex items-center gap-2 sm:gap-3 group min-h-11"
          >
            <div className="brand-mark relative h-10 w-10 shrink-0">
              <img
                src="/favicon.svg"
                width="40"
                height="40"
                alt="Gungdev logo"
                className="brand-logo h-full w-full object-contain"
              />
            </div>
            {/* Nama Brand — hanya tampil bila ruang navbar cukup lega (>=430px),
                agar tidak pernah bertabrakan dengan tombol kontrol di kanan. */}
            <div className="hidden min-[430px]:flex flex-col">
              <span className="brand-name font-heading font-semibold text-text text-sm tracking-wide transition-colors duration-300 group-hover:text-gold-text sm:text-base">
                GUNGDEV<span className="text-gold font-serif">.</span>
              </span>
              <span className="text-[10px] font-mono text-muted tracking-widest uppercase -mt-0.5 hidden xl:block font-medium">
                {t.hero.role}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="nav-links hidden min-[1120px]:flex items-center gap-0.5 px-2.5 py-1.5 rounded-[2px] border">
            {NAV_SECTIONS.map((id) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-link__label">{navLabels[id]}</span>
                </button>
              );
            })}
          </div>

          {/* Action Hub Desktop */}
          <div className="hidden min-[1120px]:flex items-center gap-2.5">
            <LangToggle compact />
            <ThemeToggle />

            {/* Tombol Hubungi / Hire Me */}
            <Button
              variant="primary"
              onClick={() => scrollTo('contact')}
              className="nav-cta text-xs py-2 px-4.5 cursor-pointer flex items-center gap-2 shadow-xs"
            >
              <i className="nav-cta__icon fa-solid fa-paper-plane text-xs" aria-hidden="true" />
              <span>{t.nav.hireMe}</span>
            </Button>
          </div>

          {/* Mobile Right Controls: Lang, Theme, & Animated Hamburger */}
          <div className="flex min-[1120px]:hidden items-center gap-2">
            <LangToggle compact />
            <ThemeToggle />

            {/* Hamburger — morph halus ke X */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="chrome-button relative w-11 h-11 rounded-[2px] border border-border bg-surface/90
                flex items-center justify-center text-text
                hover:border-gold hover:bg-gold/10
                transition-[border-color,background-color,transform] duration-400
                ease-[cubic-bezier(0.16,1,0.3,1)]
                cursor-pointer active:scale-95 shadow-xs"
            >
              <span className="relative block w-5 h-3.5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 block h-[1.5px] w-5 rounded-full bg-current origin-center
                    transition-[transform,background-color] duration-400
                    ease-[cubic-bezier(0.16,1,0.3,1)]
                    ${mobileMenuOpen ? 'translate-y-[6.5px] rotate-45 !bg-gold' : ''}`}
                />
                <span
                  className={`absolute left-0 top-1/2 -translate-y-1/2 block h-[1.5px] w-3.5 rounded-full bg-gold
                    transition-[opacity,transform] duration-300
                    ease-[cubic-bezier(0.16,1,0.3,1)]
                    ${mobileMenuOpen ? 'opacity-0 scale-x-50' : 'opacity-100 scale-x-100'}`}
                />
                <span
                  className={`absolute left-0 bottom-0 block h-[1.5px] w-5 rounded-full bg-current origin-center
                    transition-[transform,background-color] duration-400
                    ease-[cubic-bezier(0.16,1,0.3,1)]
                    ${mobileMenuOpen ? '-translate-y-[6.5px] -rotate-45 !bg-gold' : ''}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Luxury Mobile Menu Overlay */}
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