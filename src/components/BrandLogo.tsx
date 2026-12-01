interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ variant = 'dark', size = 'md' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const iconSize = size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const titleSize =
    size === 'lg' ? 'text-2xl sm:text-3xl' : size === 'sm' ? 'text-base' : 'text-lg sm:text-xl';

  return (
    <div className="inline-flex items-center gap-3">
      {/* Monograma HL dentro de arco circular bicolor fiel à identidade visual */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${iconSize} shrink-0`}
      >
        {/* Arco esquerdo azul royal */}
        <path
          d="M32 5 A27 27 0 0 0 32 59"
          stroke={isLight ? '#60a5fa' : '#1d63b8'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Arco direito azul-marinho / ciano claro */}
        <path
          d="M32 5 A27 27 0 0 1 32 59"
          stroke={isLight ? '#e8f2fc' : '#0b2545'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="68 16"
        />
        {/* Letra H */}
        <path
          d="M17 20 V44 M17 32 H29 M29 20 V44"
          stroke={isLight ? '#60a5fa' : '#1d63b8'}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Letra L */}
        <path
          d="M36 20 V44 H48"
          stroke={isLight ? '#ffffff' : '#0b2545'}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${titleSize} ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          HL <span className={isLight ? 'text-sky-300' : 'text-royal'}>Serviços Médicos</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.22em] uppercase ${
            isLight ? 'text-sky-200/80' : 'text-slate-muted'
          }`}
        >
          Xerém · Duque de Caxias, RJ
        </span>
      </div>
    </div>
  );
}
