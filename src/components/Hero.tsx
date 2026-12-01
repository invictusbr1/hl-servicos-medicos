import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { CLINIC, buildWhatsAppUrl } from '../data/clinicData';

const EASE = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  { icon: HeartPulse, label: 'Cardiologia & ECG' },
  { icon: Stethoscope, label: 'Clínica Médica' },
  { icon: Activity, label: 'Ultrassonografia & Exames' },
] as const;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -24]
  );

  const introDelay = prefersReducedMotion ? 0 : 1.55;

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-surface via-pearl to-sky-soft/55 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8"
    >
      {/* Brilhos ambientais sutis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-royal/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-cyan-med/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Coluna Editorial */}
        <div className="lg:col-span-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: introDelay, ease: EASE }}
            className="mb-5 inline-flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-border bg-sky-soft px-3.5 py-1.5 text-xs font-semibold text-royal">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Atendemos Planos de Saúde e Particular
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-surface px-3 py-1.5 text-xs font-medium text-slate-muted">
              <MapPin className="h-3.5 w-3.5 text-cyan-med" aria-hidden="true" />
              {CLINIC.locationShort}
            </span>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: introDelay + 0.08, ease: EASE }}
            className="text-xs font-bold tracking-[0.22em] text-royal uppercase"
          >
            HL Serviços Médicos
          </motion.p>

          {/* Título com Masked Line Reveal */}
          <h1 className="mt-3 font-display text-4xl leading-[1.06] font-bold tracking-tight text-navy sm:text-5xl lg:text-[60px]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, delay: introDelay + 0.14, ease: EASE }}
              >
                Aqui, a sua saúde
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-royal"
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, delay: introDelay + 0.24, ease: EASE }}
              >
                fica em dia.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: introDelay + 0.34, ease: EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-muted sm:text-lg"
          >
            <strong className="font-semibold text-navy">
              Não espere adoecer para procurar um médico.
            </strong>{' '}
            Consultas em Clínica Médica e Cardiologia, Ultrassonografia, ECG, MAPA, Holter
            e exames laboratoriais com cuidado humano em Xerém.
          </motion.p>

          {/* Chips de especialidades */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: introDelay + 0.42, ease: EASE }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-border/90 bg-surface px-3.5 py-2 text-xs font-semibold text-navy shadow-2xs"
              >
                <Icon className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                {label}
              </span>
            ))}
          </motion.div>

          {/* Botões de Ação */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: introDelay + 0.5, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-navy hover:shadow-lg"
            >
              Agendar pelo WhatsApp
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              href={`tel:+${CLINIC.phoneNumber}`}
              className="inline-flex items-center gap-2 rounded-full border border-sky-border bg-surface px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-royal hover:bg-sky-soft"
            >
              <Phone className="h-4 w-4 text-royal" aria-hidden="true" />
              {CLINIC.phoneDisplay}
            </motion.a>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: introDelay + 0.62 }}
            className="mt-6 border-l-2 border-royal pl-4 text-xs leading-relaxed text-slate-muted sm:text-sm"
          >
            Atendimento na <strong className="text-navy">Estrada de Xerém, 38</strong> ·
            Confirme seu convênio ou horário diretamente com a recepção.
          </motion.p>
        </div>

        {/* Coluna Visual com Fotografia Editorial + Cartão de Pulso ECG */}
        <motion.div
          style={{ y: photoY }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: introDelay + 0.18, ease: EASE }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-royal/20 via-sky-soft to-cyan-med/20 blur-2xl"
            />

            <div className="overflow-hidden rounded-3xl border border-sky-border bg-surface shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="./hero-clinica.jpg"
                  alt="Consultório moderno e acolhedor da HL Serviços Médicos em Xerém"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover brightness-[1.03] contrast-[1.04]"
                />
              </div>

              {/* Barra inferior com pulso ECG animado */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sky-border/70 bg-navy px-5 py-4 text-white sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-med opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-med" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-white">
                      Prevenção, Consultas e Exames
                    </p>
                    <p className="text-[11px] text-sky-200/85">
                      WhatsApp {CLINIC.whatsappDisplay} · Fixo {CLINIC.phoneDisplay}
                    </p>
                  </div>
                </div>

                <a
                  href="#servicos"
                  className="rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-sky-100 transition-colors hover:bg-royal hover:text-white"
                >
                  9 serviços disponíveis ↓
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
