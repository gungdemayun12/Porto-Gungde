/**
 * TranslatingOverlay — penanda tenang saat bahasa diganti.
 *
 * Bukan panel spinner: seluruh layar ditutup warna latar supaya teks tidak
 * berkedip saat bertukar, dengan satu baris tipis dan kode bahasa di tengah.
 * Tanpa glow, kubus, backdrop-blur, atau persentase palsu.
 */
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Icon from './Icon';
import './TranslatingOverlay.css';

const EASE = [0.16, 1, 0.3, 1];

export default function TranslatingOverlay({ show, from = 'en', to = 'id' }) {
  const reduceMotion = useReducedMotion();
  const isId = to === 'id';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="translating"
          role="status"
          aria-live="polite"
          aria-label={isId ? 'Menerjemahkan ke Bahasa Indonesia' : 'Translating to English'}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.12 : 0.26, ease: EASE }}
        >
          <div className="translating__inner">
            <span className="translating__eyebrow">
              {isId ? 'Menerjemahkan' : 'Translating'}
            </span>

            <div className="translating__langs" aria-hidden="true">
              <span className="translating__lang translating__lang--from">{from.toUpperCase()}</span>
              <Icon className="fa-solid fa-arrow-right-long translating__arrow" />
              <span className="translating__lang translating__lang--to">{to.toUpperCase()}</span>
            </div>

            <span className="translating__bar" aria-hidden="true">
              <motion.span
                className="translating__bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0.24 : 0.84, ease: EASE }}
              />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
