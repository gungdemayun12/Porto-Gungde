/**
 * IntroLoader — tirai intro ber-brand saat halaman pertama dimuat.
 *
 * Empat balok 3D (BoxLoader) berjalan sebagai penanda proses, lalu nama dan
 * peran tampil tenang di bawahnya sebelum dua panel membuka untuk menampilkan
 * halaman. Warna diambil dari token tema supaya menyatu, tanpa glow.
 *
 * Dilewati sepenuhnya saat prefers-reduced-motion, mengunci scroll selama
 * tayang, dan menahan animasi masuk Hero lewat `html.intro-active` supaya
 * gerakan pembukaannya tidak terbuang di balik tirai.
 */
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLang } from '../../hooks/useLang';
import BoxLoader from './BoxLoader';

const EASE = [0.16, 1, 0.3, 1];
const HOLD_MS = 1300;
const MOBILE_HOLD_MS = 1000;

export default function IntroLoader({ onComplete }) {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reduceMotion);
  const doneRef = useRef(onComplete);

  useEffect(() => {
    doneRef.current = onComplete;
  }, [onComplete]);

  const name = t.hero.name;
  const role = `${t.hero.roleLead} & ${t.hero.roleEmphasis}`;

  useEffect(() => {
    if (reduceMotion) {
      doneRef.current?.();
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add('intro-active');

    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const timer = window.setTimeout(() => setVisible(false), isMobile ? MOBILE_HOLD_MS : HOLD_MS);

    return () => {
      window.clearTimeout(timer);
      root.classList.remove('intro-active');
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence onExitComplete={() => doneRef.current?.()}>
      {visible && (
        <motion.div
          key="intro"
          className="intro-loader"
          role="status"
          aria-live="polite"
          aria-label={`${name}, ${role}`}
        >
          <motion.span
            className="intro-loader__panel intro-loader__panel--top"
            aria-hidden="true"
            exit={{ y: '-101%', transition: { duration: 0.62, ease: EASE, delay: 0.12 } }}
          />
          <motion.span
            className="intro-loader__panel intro-loader__panel--bottom"
            aria-hidden="true"
            exit={{ y: '101%', transition: { duration: 0.62, ease: EASE, delay: 0.12 } }}
          />

          <motion.div
            className="intro-loader__content"
            exit={{ opacity: 0, transition: { duration: 0.18, ease: EASE } }}
          >
            <motion.span
              className="intro-loader__eyebrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.5, ease: EASE } }}
            >
              {t.hero.location}
            </motion.span>

            <motion.div
              className="intro-loader__mark"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { duration: 0.7, ease: EASE, delay: 0.08 },
              }}
            >
              <BoxLoader />
            </motion.div>

            <motion.span
              className="intro-loader__name"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.24 } }}
            >
              {name}
            </motion.span>

            <motion.span
              className="intro-loader__role"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.4 } }}
            >
              {role}
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
