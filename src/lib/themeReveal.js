/**
 * themeReveal — pergantian tema gelap ↔ terang.
 *
 * Tema yang masuk terungkap sebagai satu lingkaran bersih yang melebar dari
 * titik tombol yang ditekan, memakai same-document View Transitions. Bila API
 * tidak tersedia atau pengunjung memilih reduced-motion, pemanggil jatuh ke
 * transisi warna singkat. Tanpa pola acak atau jitter.
 */

const DURATION = 620;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// Titik sentuh terakhir, disimpan sebagai fraksi viewport.
let origin = { x: 0.5, y: 0.5 };

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointerdown',
    (event) => {
      origin = {
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
      };
    },
    { passive: true, capture: true }
  );
}

/** Titik sentuh terakhir dalam piksel, dipakai juga oleh fallback. */
export function getPointerOrigin() {
  return {
    x: origin.x * window.innerWidth,
    y: origin.y * window.innerHeight,
  };
}

/** Jari-jari lingkaran sampai sudut terjauh dari titik asal. */
export function revealRadius(x, y) {
  return Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
}

/**
 * Memainkan reveal lingkaran sambil `commit` menukar tema, atau langsung
 * menjalankan `commit` bila peramban tidak bisa menganimasikannya.
 */
export function startThemeReveal(commit) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || typeof document.startViewTransition !== 'function') {
    commit();
    return;
  }

  // Transisi lain sedang berjalan — terapkan langsung, tanpa menumpuk.
  if (root.dataset.themeReveal === '1') {
    commit();
    return;
  }

  let transition;
  try {
    transition = document.startViewTransition(commit);
  } catch {
    commit();
    return;
  }

  root.dataset.themeReveal = '1';
  const done = () => {
    delete root.dataset.themeReveal;
  };

  transition.ready
    .then(() => {
      const { x, y } = getPointerOrigin();
      const radius = revealRadius(x, y);
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: DURATION,
          easing: EASE,
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(done);

  transition.finished.then(done).catch(done);
}

/** True ketika reveal lingkaran akan berjalan (dipakai untuk memilih fallback). */
export function canRevealTheme() {
  return typeof document !== 'undefined'
    && typeof document.startViewTransition === 'function'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
