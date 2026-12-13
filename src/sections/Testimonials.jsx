// Refactored: replaced FA icon stars and avatar with HTML entities, removed avatar circle, switched to semantic BEM classes.
import { useState, useEffect, useCallback, useRef } from 'react';
import Icon from '../components/ui/Icon';
import SectionTitle from '../components/ui/SectionTitle';
import { useLang } from '../hooks/useLang';
import { useInView } from '../hooks/useInView';
import { testimonialsData } from '../data/testimonials';

export default function Testimonials() {
  const { t, lang } = useLang();
  const { ref, isInView } = useInView({ triggerOnce: true });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  const total = testimonialsData.length;

  // Auto-play: advances every 5 s unless hovered or touch-paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, total]);

  const goTo = useCallback((idx) => setCurrentIndex(idx), []);

  const goPrev = useCallback(
    () => setCurrentIndex((prev) => (prev - 1 + total) % total),
    [total],
  );

  const goNext = useCallback(
    () => setCurrentIndex((prev) => (prev + 1) % total),
    [total],
  );

  // Swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
    }
  };

  const current = testimonialsData[currentIndex];
  const quote = current.quote[lang] || current.quote.en;
  const role = current.role[lang] || current.role.en;

  return (
    <section
      id="testimonials"
      className="testimonials-section section-padding"
      aria-label="Testimonials"
      ref={ref}
    >
      <div className="container-main">
        <SectionTitle
          title={t.testimonials.sectionTitle}
          subtitle={t.testimonials.sectionSubtitle}
        />

        <div
          className={`testimonials-wrapper${isInView ? ' is-visible' : ''}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Testimonial card */}
          <div className="testimonials-card">
            <span className="testimonials-quote-mark" aria-hidden="true">"</span>

            <blockquote className="testimonials-quote">{quote}</blockquote>

            <div className="testimonials-stars" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }, (_, i) => (
                <span key={i} className="testimonials-star" aria-hidden="true">★</span>
              ))}
            </div>

            <div className="testimonials-author">
              <span className="testimonials-author__name">{current.name}</span>
              <span className="testimonials-author__sep" aria-hidden="true" />
              <span className="testimonials-author__role">{role}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="testimonials-nav">
            <button
              className="testimonials-nav__btn"
              onClick={goPrev}
              aria-label="Previous testimonial"
            >
              <Icon className="fa-solid fa-chevron-left" aria-hidden="true" />
            </button>

            <div className="testimonials-dots" role="tablist" aria-label="Testimonial navigation">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === currentIndex}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`testimonials-dot${i === currentIndex ? ' is-active' : ''}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>

            <button
              className="testimonials-nav__btn"
              onClick={goNext}
              aria-label="Next testimonial"
            >
              <Icon className="fa-solid fa-chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
