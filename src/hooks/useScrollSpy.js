/**
 * useScrollSpy — real-time active-section tracking.
 *
 * The old navbar relied on IntersectionObserver with a narrow rootMargin, so
 * the highlighted item only changed while a section crossed that band and
 * could stay stale between sections. This hook instead reads the actual
 * vertical position on every scroll frame and picks the last section whose
 * top has passed a reading line near the top of the viewport.
 *
 * It also re-measures after lazy sections mount or the route changes, and
 * snaps to the final section when the page reaches the bottom (short final
 * sections would otherwise never cross the reading line).
 */
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Where the "you are here" line sits, as a ratio of the viewport height.
const READING_LINE = 0.34;
// Treat the last couple of pixels as the bottom to absorb sub-pixel rounding.
const BOTTOM_SNAP = 2;

export function useScrollSpy(sectionIds, { fallback = '' } = {}) {
  const { pathname } = useLocation();
  const [activeSection, setActiveSection] = useState(fallback);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const root = document.documentElement;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const atBottom = maxScroll > 0 && window.scrollY >= maxScroll - BOTTOM_SNAP;
      const line = window.innerHeight * READING_LINE;

      const sections = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id, top: rect.top };
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      let next = fallback;

      if (sections.length > 0) {
        if (atBottom) {
          next = sections[sections.length - 1].id;
        } else {
          for (const section of sections) {
            if (section.top <= line) next = section.id;
            else break;
          }
        }
      }

      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);

    // Lazy sections change the document height after mount; re-measure when
    // the body grows or shrinks.
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (observer) observer.observe(document.body);

    // A short delayed pass covers fonts/images settling right after a route
    // change, before the ResizeObserver has fired.
    const settle = window.setTimeout(schedule, 250);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      if (observer) observer.disconnect();
      window.clearTimeout(settle);
    };
  }, [pathname, fallback, sectionIds]);

  return activeSection;
}
