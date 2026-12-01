import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Gauge,
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  SERVICES,
  buildWhatsAppUrl,
  type MedicalService,
  type ServiceCategory,
} from '../data/clinicData';

const TABS: readonly { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos (9)' },
  { id: 'consultas', label: 'Consultas' },
  { id: 'cardiologia', label: 'Cardiologia & Coração' },
  { id: 'exames', label: 'Exames & Diagnóstico' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function ServiceIcon({ iconKey }: { iconKey: MedicalService['iconKey'] }) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'heart':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'scan':
      return <ScanLine className={cls} aria-hidden="true" />;
    case 'activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('todos');
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    activeTab === 'todos'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeTab);

  return (
    <section id="servicos" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho e Filtros */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-royal uppercase">
              Nossos serviços
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-navy sm:text-5xl">
              Consultas e exames para cuidar da sua saúde por inteiro.
            </h2>
            <p className="mt-3 text-base text-slate-muted">
              Escolha a especialidade ou o exame desejado e agende diretamente pelo
              WhatsApp com nossa equipe em Xerém.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar serviços médicos"
            className="inline-flex shrink-0 flex-wrap gap-1.5 rounded-2xl border border-sky-border bg-sky-soft/70 p-1.5 lg:flex-nowrap lg:rounded-full"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive ? 'text-white' : 'text-navy/80 hover:text-navy'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hl-service-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-royal shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Grid de Serviços */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, idx) => (
            <motion.article
              key={service.id}
              layout
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE }}
              className="group flex flex-col justify-between rounded-2xl border border-sky-border/85 bg-surface p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-royal/50 hover:shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-soft text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                    <ServiceIcon iconKey={service.iconKey} />
                  </div>
                  {service.highlight ? (
                    <span className="rounded-full bg-sky-soft px-3 py-1 text-[11px] font-semibold text-royal">
                      {service.highlight}
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-slate-muted">
                      {service.categoryLabel}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-navy">
                  {service.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-sky-border/60 pt-4">
                <a
                  href={buildWhatsAppUrl(
                    `Olá! Gostaria de agendar "${service.name}" na HL Serviços Médicos e confirmar horários e convênios.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors group-hover:text-navy"
                >
                  Agendar {service.name}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
