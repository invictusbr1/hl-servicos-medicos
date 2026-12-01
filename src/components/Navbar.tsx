import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { CLINIC, buildWhatsAppUrl } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { href: '#familia', label: 'Família & Cuidado' },
  { href: '#servicos', label: 'Serviços e Exames' },
  { href: '#agendar', label: 'Agendar' },
  { href: '#localizacao', label: 'Localização' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40">
      {/* Barra superior azul-marinho */}
      <div className="bg-navy px-4 py-2 text-center text-xs font-medium tracking-wide text-sky-100 sm:text-[13px]">
        <p className="mx-auto max-w-6xl truncate">{CLINIC.topBarText}</p>
      </div>

      {/* Navegação principal */}
      <nav
        aria-label="Navegação principal"
        className="border-b border-sky-border/80 bg-surface/92 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#inicio" className="focus-visible:rounded-lg">
            <BrandLogo variant="dark" size="sm" />
          </a>

          {/* Links Desktop */}
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-ink/85 transition-colors hover:text-royal"
              >
                {link.label}
              </a>
            ))}

            <a
              href={`tel:+${CLINIC.phoneNumber}`}
              className="hidden items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-royal lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-royal" aria-hidden="true" />
              {CLINIC.phoneDisplay}
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-md"
            >
              Agendar no WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Botão Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sky-border bg-sky-soft text-navy transition-colors hover:bg-sky-border/40 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Barra de progresso de leitura */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="h-[2.5px] origin-left bg-gradient-to-r from-navy via-royal to-cyan-med"
        />

        {/* Menu Mobile */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden border-t border-sky-border/70 bg-surface md:hidden"
            >
              <div className="flex flex-col gap-3 px-5 py-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-2 text-base font-medium text-slate-ink transition-colors hover:bg-sky-soft"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={`tel:+${CLINIC.phoneNumber}`}
                  className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-navy"
                >
                  <Phone className="h-4 w-4 text-royal" aria-hidden="true" />
                  Fixo: {CLINIC.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-royal px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy"
                >
                  Agendar pelo WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
