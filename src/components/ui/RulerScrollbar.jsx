/**
 * RulerScrollbar — a vertical ruler that measures how deep the visitor has
 * scrolled. Ticks run every 1%, numbered labels every 5%, and a dark marker
 * carries the live percentage (for example 022%).
 *
 * The rail is fixed to the right edge of the viewport, so it follows every
 * scrollable page: home, project details, and the 404 page alike.
 */
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../../hooks/useLang';
import './RulerScrollbar.css';

const TICKS = Array.from({ length: 101 }, (_, index) => index);
const LABELS = TICKS.filter((tick) => tick % 5 === 0);

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const readMaxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

const formatPercent = (value) =>
  String(Math.round(value * 100)).padStart(3, '0');

const RulerScale = memo(function RulerScale() {
  return (
    <>
      <span className="ruler-scrollbar__rail" aria-hidden="true" />
      <span className="ruler-scrollbar__ticks" aria-hidden="true">
        {TICKS.map((tick) => (
          <span
            key={tick}
            className={
              tick % 5 === 0
                ? 'ruler-scrollbar__tick is-major'
                : 'ruler-scrollbar__tick'
            }
            style={{ top: `${tick}%` }}
          />
        ))}
      </span>
      <span className="ruler-scrollbar__labels" aria-hidden="true">
        {LABELS.map((tick) => (
          <span
            key={tick}
            className="ruler-scrollbar__label"
            style={{ top: `${tick}%` }}
          >
            {String(tick).padStart(2, '0')}
          </span>
        ))}
      </span>
    </>
  );
});

export default function RulerScrollbar() {
  const { lang } = useLang();
  const [ratio, setRatio] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);

  // Track the real scroll position on every animation frame that follows a
  // scroll, resize, or document-height change.
  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      const maxScroll = readMaxScroll();
      const next = maxScroll > 1 ? clamp01(window.scrollY / maxScroll) : 0;

      setRatio((prev) => (Math.abs(prev - next) < 0.0005 ? prev : next));
      setIsActive((prev) => {
        const active = maxScroll > 1;
        return prev === active ? prev : active;
      });
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(read);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    // Lazy sections, fonts, and images change the page height after mount.
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (observer) observer.observe(document.body);

    const settle = window.setTimeout(schedule, 250);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (observer) observer.disconnect();
      window.clearTimeout(settle);
    };
  }, []);

  const scrollToRatio = useCallback((nextRatio) => {
    const clamped = clamp01(nextRatio);
    // 'instant' bypasses the global `scroll-behavior: smooth`, so dragging
    // the ruler stays glued to the pointer instead of easing behind it.
    window.scrollTo({ top: clamped * readMaxScroll(), behavior: 'instant' });
    setRatio(clamped);
  }, []);

  const ratioFromPointer = useCallback((clientY) => {
    const track = trackRef.current;
    if (!track) return null;
    const rect = track.getBoundingClientRect();
    if (rect.height === 0) return null;
    return clamp01((clientY - rect.top) / rect.height);
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const next = ratioFromPointer(event.clientY);
    if (next === null) return;

    draggingRef.current = true;
    event.currentTarget.focus?.({ preventScroll: true });
    event.currentTarget.setPointerCapture?.(event.pointerId);
    event.preventDefault();
    scrollToRatio(next);
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    const next = ratioFromPointer(event.clientY);
    if (next === null) return;
    event.preventDefault();
    scrollToRatio(next);
  };

  const stopDragging = (event) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const target = event.currentTarget;
    if (target.hasPointerCapture?.(event.pointerId)) {
      target.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event) => {
    const maxScroll = readMaxScroll();
    if (maxScroll <= 1) return;

    const current = window.scrollY;
    const step = maxScroll / 100;
    let target;

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        target = current + (event.shiftKey ? step * 5 : step);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        target = current - (event.shiftKey ? step * 5 : step);
        break;
      case 'PageDown':
        target = current + window.innerHeight * 0.9;
        break;
      case 'PageUp':
        target = current - window.innerHeight * 0.9;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = maxScroll;
        break;
      default:
        return;
    }

    event.preventDefault();
    window.scrollTo({
      top: Math.min(maxScroll, Math.max(0, target)),
      // The ruler is a measuring tool: keyboard steps should land exactly
      // where the marker says, without the page easing behind it.
      behavior: 'instant',
    });
  };

  const percent = Math.round(ratio * 100);
  const label = lang === 'id' ? 'Kedalaman gulir' : 'Scroll depth';

  return (
    <div className={`ruler-scrollbar${isActive ? ' is-active' : ''}`} aria-hidden={!isActive}>
      <div
        ref={trackRef}
        className="ruler-scrollbar__track"
        role="slider"
        tabIndex={isActive ? 0 : -1}
        aria-label={label}
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${percent}%`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onLostPointerCapture={() => {
          draggingRef.current = false;
        }}
        onKeyDown={handleKeyDown}
      >
        <RulerScale />
        <span
          className="ruler-scrollbar__thumb"
          style={{ top: `${ratio * 100}%` }}
          aria-hidden="true"
        >
          <span className="ruler-scrollbar__thumb-label">{formatPercent(ratio)}%</span>
        </span>
      </div>
    </div>
  );
}
