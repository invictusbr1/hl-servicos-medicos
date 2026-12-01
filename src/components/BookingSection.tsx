import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CalendarClock, MessageCircle, ShieldCheck, User } from 'lucide-react';
import { CARE_PILLARS, SERVICES, buildWhatsAppUrl } from '../data/clinicData';

const COVERAGE_OPTIONS = ['Plano de Saúde', 'Particular'] as const;
const SHIFT_OPTIONS = ['Manhã', 'Tarde', 'Qualquer horário'] as const;
const EASE = [0.22, 1, 0.36, 1] as const;

export function BookingSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0]?.name ?? 'Cardiologia');
  const [coverage, setCoverage] = useState<(typeof COVERAGE_OPTIONS)[number]>('Plano de Saúde');
  const [planName, setPlanName] = useState('');
  const [shift, setShift] = useState<(typeof SHIFT_OPTIONS)[number]>('Manhã');
  const [patientName, setPatientName] = useState('');

  const customMessage = [
    `Olá! Vim pelo site da HL Serviços Médicos e gostaria de agendar um atendimento.`,
    `• Serviço: ${selectedService}`,
    `• Modalidade: ${coverage}${coverage === 'Plano de Saúde' && planName.trim() ? ` (${planName.trim()})` : ''}`,
    `• Turno de preferência: ${shift}`,
    patientName.trim() ? `• Paciente: ${patientName.trim()}` : null,
    `Podem confirmar os horários disponíveis?`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section
      id="agendar"
      className="border-y border-sky-border bg-sky-soft/65 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho + Pilares */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-[0.22em] text-royal uppercase">
            Prevenção em primeiro lugar
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-navy sm:text-5xl">
            Não espere adoecer para procurar um médico.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-muted">
            Cuidar da saúde com regularidade traz tranquilidade para você e sua família.
            Veja como funciona o atendimento na HL Serviços Médicos.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CARE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
              className="rounded-2xl border border-sky-border bg-surface p-7 shadow-xs transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-soft text-sm font-bold text-royal">
                {pillar.number}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-navy">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Agendador Rápido para WhatsApp */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mt-10 rounded-3xl border border-sky-border bg-surface p-6 shadow-md sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-royal uppercase">
                Agendamento rápido e sem burocracia
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-navy sm:text-3xl">
                Prepare sua mensagem de agendamento
              </h3>
              <p className="mt-2 text-sm text-slate-muted">
                Selecione o exame ou consulta abaixo para abrir o WhatsApp com tudo
                organizado. Nenhum dado pessoal é armazenado por este site.
              </p>

              {/* Seletor de serviço */}
              <div className="mt-6">
                <label className="block">
                  <span className="text-xs font-bold tracking-wide text-navy uppercase">
                    Consulta ou exame desejado
                  </span>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sky-border bg-pearl px-4 py-3 text-sm font-medium text-navy transition-colors focus:border-royal focus:bg-surface"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Modalidade e Turno */}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-navy uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                    Modalidade
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {COVERAGE_OPTIONS.map((opt) => {
                      const active = coverage === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCoverage(opt)}
                          aria-pressed={active}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                            active
                              ? 'bg-royal text-white shadow-xs'
                              : 'border border-sky-border bg-pearl text-navy hover:border-royal/60'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-navy uppercase">
                    <CalendarClock className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                    Turno preferido
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SHIFT_OPTIONS.map((opt) => {
                      const active = shift === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setShift(opt)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                            active
                              ? 'bg-navy text-white shadow-xs'
                              : 'border border-sky-border bg-pearl text-navy hover:border-navy/60'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Campos opcionais */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {coverage === 'Plano de Saúde' && (
                  <label className="block">
                    <span className="text-xs font-bold tracking-wide text-navy uppercase">
                      Nome do plano (opcional)
                    </span>
                    <input
                      type="text"
                      value={planName}
                      onChange={(e) => setPlanName(e.target.value)}
                      placeholder="Ex.: Amil, Bradesco, Unimed..."
                      className="mt-1.5 w-full rounded-xl border border-sky-border bg-pearl px-4 py-2.5 text-sm text-navy placeholder:text-slate-muted/60 focus:border-royal focus:bg-surface"
                    />
                  </label>
                )}

                <label className={coverage === 'Plano de Saúde' ? 'block' : 'block sm:col-span-2'}>
                  <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-navy uppercase">
                    <User className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                    Seu nome (opcional)
                  </span>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Como prefere ser chamado(a)?"
                    className="mt-1.5 w-full rounded-xl border border-sky-border bg-pearl px-4 py-2.5 text-sm text-navy placeholder:text-slate-muted/60 focus:border-royal focus:bg-surface"
                  />
                </label>
              </div>
            </div>

            {/* Prévia e Botão WhatsApp */}
            <div className="flex flex-col justify-between rounded-2xl border border-sky-border bg-pearl p-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-royal uppercase">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Prévia da mensagem
                </div>
                <p className="mt-3 whitespace-pre-line rounded-xl border border-sky-border/80 bg-surface p-4 text-xs leading-relaxed text-slate-ink sm:text-sm">
                  {customMessage}
                </p>
              </div>

              <div className="mt-5">
                <a
                  href={buildWhatsAppUrl(customMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-navy hover:shadow-lg"
                >
                  Enviar agendamento no WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-3 text-center text-xs text-slate-muted">
                  A confirmação do horário é feita diretamente com a recepção.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
