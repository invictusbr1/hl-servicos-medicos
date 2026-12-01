import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;
const EASE_EXIT = [0.76, 0, 0.24, 1] as const;

export function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1850);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ecg-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-4%' }}
          transition={{ duration: 0.75, ease: EASE_EXIT }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-navy-deep px-6 text-white"
        >
          {/* Halo azul clínico ao fundo */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(29,99,184,0.36) 0%, rgba(14,165,164,0.12) 40%, rgba(7,25,48,0.98) 78%)',
            }}
          />

          {/* Linha de Eletrocardiograma (ECG) animada atravessando o fundo */}
          <svg
            viewBox="0 0 1200 180"
            fill="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 w-full -translate-y-1/2 opacity-45"
          >
            <motion.path
              d="M0 90 H360 L395 90 L415 62 L435 120 L460 22 L485 150 L508 75 L525 90 H670 L695 90 L712 68 L728 112 L748 34 L768 142 L788 78 L805 90 H1200"
              stroke="url(#ecg-grad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: [0.2, 1, 0.7] }}
              transition={{ duration: 1.45, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="ecg-grad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1d63b8" stopOpacity="0" />
                <stop offset="0.35" stopColor="#60a5fa" />
                <stop offset="0.55" stopColor="#2dd4bf" />
                <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Apresentação da Marca */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: EASE_CINEMA }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <BrandLogo variant="light" size="lg" />

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE_CINEMA }}
              className="mt-5 h-[1.5px] w-36 origin-center bg-gradient-to-r from-transparent via-sky-300 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65, ease: EASE_CINEMA }}
              className="mt-3 text-xs font-medium tracking-[0.24em] text-sky-200 uppercase"
            >
              Aqui, a sua saúde fica em dia
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
