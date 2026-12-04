/**
 * Home — halaman beranda (one-page)
 * Hero -> Projects -> About -> Arcade -> Experience -> Contact
 *
 * Performa: hanya Hero yang ikut bundel awal. Section di bawah lipatan dimuat
 * sebagai chunk terpisah saat pengunjung mulai menggulir, sehingga waktu
 * render pertama di mobile tidak menunggu seluruh halaman.
 */
import { lazy, Suspense, useLayoutEffect, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';

const Projects = lazy(() => import('../sections/Projects'));
const About = lazy(() => import('../sections/About'));
const Arcade = lazy(() => import('../sections/TypingGame'));
const Experience = lazy(() => import('../sections/Experience'));
const Contact = lazy(() => import('../sections/Contact'));

/** Placeholder setinggi section agar layout tidak melompat saat chunk dimuat. */
function SectionPlaceholder({ minHeight = '60vh' }) {
  return <div style={{ minHeight }} aria-hidden="true" />;
}

export default function Home() {
  const { hash } = useLocation();

  // Saat pengunjung membuka beranda lewat tautan bersauh (mis. /#projects),
  // section tujuan harus tersedia sebelum scroll dipulihkan.
  const hashNeedsSections = Boolean(hash) && !hash.startsWith('#hero');
  const [shouldLoadRest, setShouldLoadRest] = useState(hashNeedsSections);

  // Muat section lain begitu Hero hampir selesai terlihat, atau saat pengunjung
  // mulai menggulir — mana pun yang lebih dulu.
  useEffect(() => {
    if (shouldLoadRest) return undefined;

    let idleId;
    let timerId;
    const start = () => setShouldLoadRest(true);

    const onScroll = () => {
      if (window.scrollY > 120) start();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(start, { timeout: 2500 });
    } else {
      timerId = window.setTimeout(start, 1800);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
    };
  }, [shouldLoadRest]);

  // Hash bisa berubah saat pengunjung menekan menu dari halaman detail
  // (mis. /#about). Pastikan section beranda ikut dimuat untuk tujuan itu.
  useEffect(() => {
    if (!hashNeedsSections) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShouldLoadRest(true);
  }, [hashNeedsSections]);

  // Land on the requested section (e.g. /#projects after leaving a detail page)
  // before the browser paints, so the route transition never shows a flash.
  // Lazy sections may arrive a moment later, so retry briefly until the target
  // actually exists instead of giving up on the first frame.
  useLayoutEffect(() => {
    if (!hash) return undefined;

    const id = decodeURIComponent(hash.slice(1));
    const deadline = performance.now() + 2500;
    let timer;

    const land = () => {
      const target = document.getElementById(id);
      if (target) {
        // The route transition lifts the incoming page by 14px while it
        // animates in. Measure that offset so the landing point is exact
        // once the transform settles back to zero.
        let routeOffset = 0;
        const routePage = target.closest('.route-transition__page');
        if (routePage) {
          const transform = getComputedStyle(routePage).transform;
          if (transform && transform !== 'none') {
            try {
              routeOffset = new DOMMatrixReadOnly(transform).m42 || 0;
            } catch {
              routeOffset = 0;
            }
          }
        }

        const top = target.getBoundingClientRect().top + window.scrollY - 96 - routeOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
        return;
      }
      if (performance.now() < deadline) {
        timer = window.setTimeout(land, 60);
      }
    };

    land();
    return () => window.clearTimeout(timer);
  }, [hash, shouldLoadRest]);

  return (
    <>
      <Hero />
      {/* Placeholder berjangkar: tujuan #projects & kawan-kawan tetap bisa
          ditemukan sebelum chunk section-nya selesai diunduh. */}
      <div id="projects" className="section-deferred">
        {shouldLoadRest && (
          <Suspense fallback={<SectionPlaceholder minHeight="140vh" />}>
            <Projects />
            <About />
            <Arcade />
            <Experience />
            <Contact />
          </Suspense>
        )}
      </div>
    </>
  );
}
