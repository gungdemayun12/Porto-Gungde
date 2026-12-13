// Refactored: replaced Tailwind utility chains with semantic BEM classes; added useScrollReveal on section.
import { useState, useEffect, useRef } from 'react';
import { useLang } from '../hooks/useLang';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { statsData } from '../data/stats';

/**
 * CountUpNumber — counts from 0 to `end` when the element enters the viewport.
 * Logic is unchanged from the original; only the output markup uses semantic classes.
 */
function CountUpNumber({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const hasAnimated = useRef(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    if (prefersReduced) {
      setCount(end);
      return;
    }

    const startTime = performance.now();
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration, prefersReduced]);

  return (
    <span ref={ref} className="stats-num">
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useLang();
  const sectionRef = useScrollReveal();

  return (
    <section
      className="stats-section"
      aria-label="Statistics"
      ref={sectionRef}
    >
        <div className="stats-grid">
          {statsData.map((stat) => (
            <div key={stat.key} className="stats-item">
              <CountUpNumber end={stat.value} suffix={stat.suffix} />
              <span className="stats-num__line" aria-hidden="true" />
              <p className="stats-label">{t.stats[stat.key]}</p>
            </div>
          ))}
        </div>
    </section>
  );
}
