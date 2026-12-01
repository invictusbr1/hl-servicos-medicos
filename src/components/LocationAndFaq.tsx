import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CLINIC, FAQ_ITEMS, buildWhatsAppUrl } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';

const EASE = [0.22, 1, 0.36, 1] as const;

export function LocationAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Localização e Perguntas Frequentes */}
      <section id="localizacao" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.22em] text-royal uppercase">
              Onde estamos & dúvidas
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-navy sm:text-4xl">
              Fácil acesso no coração de Xerém.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
              Fale com nossa recepção pelo WhatsApp ou telefone fixo para consultar
              convênios, horários disponíveis e orientações de preparo para exames.
            </p>

            {/* Cartão de Contatos e Endereço */}
            <div className="mt-6 space-y-4 rounded-2xl border border-sky-border bg-surface p-6 shadow-xs">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-navy">Endereço da Clínica</p>
                  <p className="mt-0.5 text-sm text-slate-muted">{CLINIC.address}</p>
                  <a
                    href={CLINIC.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-royal hover:text-navy"
                  >
                    Abrir rota no Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-sky-border/70" />

              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0 text-cyan-med" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-muted">WhatsApp</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-navy hover:text-royal"
                  >
                    {CLINIC.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-muted">Telefone Fixo</p>
                  <a
                    href={`tel:+${CLINIC.phoneNumber}`}
                    className="text-sm font-bold text-navy hover:text-royal"
                  >
                    {CLINIC.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Instagram className="h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-muted">Instagram Oficial</p>
                  <a
                    href={CLINIC.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-navy hover:text-royal"
                  >
                    {CLINIC.instagramHandle}{' '}
                    <span className="font-normal text-slate-muted">
                      · {CLINIC.followersBadge}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Accordion de FAQ */}
          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  className="overflow-hidden rounded-2xl border border-sky-border bg-surface shadow-2xs transition-colors hover:border-royal/45"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-bold text-navy sm:text-xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-royal transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-sky-border/70 px-6 pt-4 pb-6 text-sm leading-relaxed text-slate-muted sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Banner Final Azul-Marinho com Pulso ECG */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-white shadow-2xl sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-royal/35 blur-3xl"
          />

          <p className="relative z-10 text-xs font-bold tracking-[0.24em] text-sky-300 uppercase">
            Cuide de quem você ama
          </p>
          <h2 className="relative z-10 mx-auto mt-3 max-w-2xl font-display text-3xl leading-tight font-bold text-white sm:text-5xl">
            Aqui conosco, a sua saúde fica em dia.
          </h2>
          <p className="relative z-10 mx-auto mt-4 max-w-lg text-sm leading-relaxed text-sky-100/85 sm:text-base">
            Agende sua consulta ou exame agora mesmo pelo WhatsApp ou telefone fixo.
            Atendemos planos de saúde e particular em Xerém.
          </p>

          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-sky-soft"
            >
              Agendar pelo WhatsApp
              <ArrowUpRight className="h-4 w-4 text-royal" aria-hidden="true" />
            </a>
            <a
              href={CLINIC.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white/15"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Acompanhar no Instagram
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="relative z-10 mt-7 text-xs font-medium tracking-wider text-sky-200/80">
            WhatsApp {CLINIC.whatsappDisplay} · Fixo {CLINIC.phoneDisplay} ·{' '}
            {CLINIC.instagramHandle}
          </p>
        </motion.div>
      </section>

      {/* Rodapé Institucional */}
      <footer className="border-t border-sky-border bg-surface px-4 pt-12 pb-24 sm:px-6 md:pb-20 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <BrandLogo variant="dark" size="sm" />
            <p className="mt-3 text-sm text-slate-muted">{CLINIC.address}</p>
            <p className="mt-1 text-xs text-slate-muted/90">
              Clínica Médica · Cardiologia · Ultrassonografia · Exames Diagnósticos
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 text-xs text-slate-muted md:items-end">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex items-center gap-1.5 font-semibold text-navy underline decoration-sky-border underline-offset-4 transition-colors hover:text-royal"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
              Aviso de Privacidade
            </button>
            <p>© 2026 {CLINIC.name}. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Modal de Privacidade */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hl-privacy-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg rounded-2xl border border-sky-border bg-surface p-6 text-slate-ink shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Fechar aviso de privacidade"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-sky-soft text-navy hover:bg-sky-border/60"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 id="hl-privacy-title" className="font-display text-2xl font-bold text-navy">
                Aviso de Privacidade
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-muted">
                <p>
                  Este site é exclusivamente informativo para apresentar os serviços da{' '}
                  <strong className="text-navy">{CLINIC.name}</strong>.
                </p>
                <p>
                  Não armazenamos dados de pacientes, não utilizamos cookies de
                  rastreamento nem realizamos cadastros médicos nesta página. O
                  agendamento é direcionado diretamente para o WhatsApp oficial{' '}
                  <strong className="text-navy">{CLINIC.whatsappDisplay}</strong> ou
                  telefone <strong className="text-navy">{CLINIC.phoneDisplay}</strong>.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
