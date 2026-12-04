/**
 * HeroLanyard — kartu ID 3D dengan fallback statis yang ringan.
 *
 * Strategi pemuatan (penting untuk performa):
 * 1. Semua perangkat langsung melihat `StaticBadge` (foto + CSS) sehingga
 *    Hero tampil utuh tanpa menunggu WebGL/Three.js.
 * 2. Bundle 3D (three + drei + rapier, ±3 MB) hanya diunduh bila perangkat
 *    layak: WebGL tersedia, bukan perangkat hemat data/lemah, bukan layar
 *    sentuh kecil, dan pengguna tidak meminta reduced-motion.
 * 3. Di layar sentuh, kartu tetap berbentuk 3D secara visual memakai fallback
 *    statis — jadi tampilan mobile konsisten tanpa biaya unduhan besar.
 */
import { lazy, Suspense, useState, useEffect, useRef, Component } from 'react';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';
import Icon from '../ui/Icon';
import StaticBadge from './StaticBadge';
import gungdePhoto from '../../assets/gungde.webp';

const Lanyard3D = lazy(() => import('../ui/Lanyard'));

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn('Lanyard 3D fallback:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/** Placeholder saat kartu 3D sedang dimuat — menjaga tinggi layout. */
function LanyardSkeleton() {
  return <StaticBadge />;
}

export default function HeroLanyard() {
  const { isMobile, isTablet } = useBreakpoint();
  const { shouldUseFallback, webglAvailable, prefersReducedMotion } = useDeviceCapability();

  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Muat 3D untuk semua perangkat yang support WebGL (termasuk mobile).
  // Optimasi: reduced file size, simplified physics, touch-friendly.
  const allow3D =
    webglAvailable && !prefersReducedMotion && !shouldUseFallback;

  // Tunda beberapa saat agar paint pertama (Hero + foto) selesai lebih dulu.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!allow3D) return undefined;

    let idleId;
    let timerId;
    const start = () => setReady(true);
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(start, { timeout: 2200 });
    } else {
      timerId = window.setTimeout(start, 1400);
    }

    return () => {
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
    };
  }, [allow3D]);

  // Jangan buat canvas WebGL saat panggung tidak terlihat.
  useEffect(() => {
    if (!allow3D) return undefined;
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [allow3D]);

  // The stage grows slightly with the card so the enlarged badge still has
  // room for the strap, nameplate and a calm margin on every device.
  const containerHeight = isMobile
    ? '400px'
    : isTablet
      ? '460px'
      : 'clamp(560px, 66vh, 610px)';

  const fallback = (
    <div
      ref={containerRef}
      className="lanyard-container w-full flex items-center justify-center"
      style={{ height: containerHeight, minHeight: containerHeight }}
    >
      <StaticBadge />
    </div>
  );

  if (!allow3D) return fallback;

  return (
    <div
      ref={containerRef}
      className="lanyard-container w-full relative flex flex-col items-center justify-center"
      style={{ height: containerHeight, minHeight: containerHeight }}
    >
      <div className="lanyard-hint absolute top-2 z-20 pointer-events-none flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 border border-gold/35 backdrop-blur-md shadow-xs text-text">
        <Icon className="fa-solid fa-hand-pointer text-xs text-gold" aria-hidden="true" />
        <span className="text-[11px] font-mono uppercase tracking-wider text-gold-text font-bold">
          Drag the card
        </span>
      </div>

      {inView && ready ? (
        <WebGLErrorBoundary fallback={<StaticBadge />}>
          <Suspense fallback={<LanyardSkeleton />}>
            <Lanyard3D
              position={[
                0,
                1.1,
                isMobile ? 10 : isTablet ? 10.5 : 10,
              ]}
              gravity={[0, -40, 0]}
              fov={19}
              transparent
              frontImage={gungdePhoto}
              backImage={gungdePhoto}
              imageFit="cover"
              lanyardWidth={0.82}
            />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <LanyardSkeleton />
      )}
    </div>
  );
}
