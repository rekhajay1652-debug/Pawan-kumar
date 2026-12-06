interface BrandLogoProps {
  variant?: 'header' | 'full';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width={variant === 'full' ? 46 : 32}
        height={variant === 'full' ? 46 : 32}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={`gold-brand-${variant}`}
            x1="4"
            y1="4"
            x2="44"
            y2="44"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#f5df8d" />
            <stop offset="48%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#9e7a22" />
          </linearGradient>
        </defs>

        {/* Outer Architectural Roof & Frame */}
        <path
          d="M6 16.5L23.5 5.5L42 15.5V39.5L23.5 43.5"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* Stylized Geometric 'S' Left Facade */}
        <path
          d="M21 9.5L7.5 17.5V22.5L19.5 27.5V37.5L8.5 40.5V28.5"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M7.5 22.5L19.5 16.5"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="2.2"
          strokeLinecap="square"
        />

        {/* Interior Pendant Lamp */}
        <line
          x1="28.5"
          y1="8.5"
          x2="28.5"
          y2="20"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="1.4"
        />
        <path
          d="M25.5 22.5C25.5 20.6 26.8 19.5 28.5 19.5C30.2 19.5 31.5 20.6 31.5 22.5H25.5Z"
          fill={`url(#gold-brand-${variant})`}
        />
        <circle cx="28.5" cy="23.2" r="1" fill="#f5df8d" />

        {/* Interior Vertical Wall Panelling Lines */}
        <line
          x1="34"
          y1="14.5"
          x2="34"
          y2="36.5"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="1.4"
        />
        <line
          x1="37.2"
          y1="15.8"
          x2="37.2"
          y2="37.6"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="1.4"
        />
        <line
          x1="40"
          y1="17"
          x2="40"
          y2="38.5"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="1.4"
        />

        {/* Interior Perspective Floor Line */}
        <path
          d="M23.5 39.5L34 36.5L42 39.5"
          stroke={`url(#gold-brand-${variant})`}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      {variant === 'full' ? (
        <span className="inline-flex items-center gap-3.5 text-left">
          <span
            aria-hidden="true"
            className="w-[1.5px] h-10 bg-gradient-to-b from-[#f5df8d] via-[#d4af37] to-[#9e7a22]"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl sm:text-3xl font-bold tracking-[0.08em] text-[#d4af37]">
              SHREE SHYAM
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#d4af37]/90 mt-1">
              DESIGNING INTERIORS
            </span>
          </span>
        </span>
      ) : (
        <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-[#d4af37]">
          SHREE SHYAM
        </span>
      )}
    </span>
  );
}
