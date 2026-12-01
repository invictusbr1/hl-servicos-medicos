import { MARQUEE_ITEMS } from '../data/clinicData';

export function MarqueeBand() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Especialidades e exames da HL Serviços Médicos"
      className="marquee-wrapper overflow-hidden border-y border-sky-border bg-navy py-3.5"
    >
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="text-xs font-semibold tracking-[0.2em] text-sky-100 uppercase sm:text-[13px]">
              {item}
            </span>
            <span aria-hidden="true" className="text-xs text-cyan-med">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
